import conversionByRate from './conversion-by-rate.js'
import deprecationWarning, { maybeReportDifferentTypesDeprecated } from './deprecation-warning.js'
import isUnitType from './is-unit-type.js'
import BigIntWrapper from '@exodus/bigint'
import { createNumber, stringToNumberFraction } from './number-unit-utils.js'
import { CurrencyIdSymbol } from './constants.js'
import _isNumberUnit from './is-number-unit.js'
import type { ConversionUnitFn, ConversionUnitObject, NumberLike, Unit } from './types.js'
import type UnitType from './unit-type.js'

const TEN = BigIntWrapper.wrap(10)

export type ToUnitArg = string | Unit

export default class NumberUnit {
  static create(num: NumberLike, unit: Unit): NumberUnit {
    return new NumberUnit(num, unit)
  }

  static get [CurrencyIdSymbol](): string {
    return 'NumberUnit'
  }

  /**
   * @deprecated Use `instanceof` instead.
   */
  // allow: typeguard against arbitrary runtime value; canonical `unknown` parameter for predicate
  static isInstance(instance: unknown): boolean {
    return this[Symbol.hasInstance](instance)
  }

  // allow: Symbol.hasInstance protocol; the spec mandates `(instance: unknown) => boolean`
  static [Symbol.hasInstance](instance: unknown): boolean {
    if (
      !(instance as { constructor?: unknown } | null | undefined)?.constructor ||
      Object.hasOwn(instance as object, 'constructor')
    ) {
      return false
    }

    // This is the same as `instance instanceof NumberUnit`, but it avoids triggering
    // the custom `hasInstance` implementation, preventing infinite recursion.
    if (Function.prototype[Symbol.hasInstance].call(NumberUnit, instance)) {
      return true
    }

    // allow: cast; cross-copy brand check via constructor's static getter
    const considerInstance =
      NumberUnit.name === (instance as { constructor: { name: string } }).constructor.name

    return (
      considerInstance &&
      // allow: cast; static `[CurrencyIdSymbol]` getter is on the constructor at runtime
      (instance as { constructor: { [CurrencyIdSymbol]?: string } }).constructor[
        CurrencyIdSymbol
      ] === NumberUnit[CurrencyIdSymbol]
    )
  }

  /*
    Deprecated, use `instanceof` instead.
   */
  static isNumberUnit: typeof _isNumberUnit = _isNumberUnit

  // prop types
  _number!: BigIntWrapper
  unit: Unit
  unitType: UnitType
  baseUnit: Unit
  defaultUnit: Unit
  unitName: string

  // Set via Object.defineProperty in the constructor (non-enumerable). `private`
  // keyword keeps it off the public .d.ts surface while still letting TS check
  // intra-class access; ECMAScript `#field` is not usable here because the
  // runtime sets the property through `Object.defineProperty` with a string
  // name, and `#` allocates a separate private slot.
  // oxlint-disable-next-line @exodus/oxlint-plugin-hydra/no-ts-private-modifier -- see comment above
  private _numberStringMap?: Map<string, string>

  constructor(numberLike: NumberLike, unit: Unit) {
    // assert(unit instanceof Unit, 'Must specify type of Unit.')

    // @deprecated
    this.unit = unit

    this.unitType = unit.unitType
    this.baseUnit = unit.unitType.baseUnit
    this.defaultUnit = unit.unitType.defaultUnit
    this.unitName = this.unit.unitName // deprecated

    this._number = createNumber(numberLike, unit.power)
    Object.defineProperty(this, '_numberStringMap', {
      enumerable: false,
      value: new Map<string, string>(),
      writable: true,
    })
  }

  abs(): NumberUnit {
    return new NumberUnit(this._number.abs(), this.unit)
  }

  add(num: NumberLike | NumberUnit): NumberUnit {
    num = this._coerceToNumberUnit(num)
    maybeReportDifferentTypesDeprecated(this, num, 'add')

    if (num.isZero) return this
    if (this.isZero) return new NumberUnit(num._number, this.unit)
    return new NumberUnit(this._number.add(num._number), this.unit)
  }

  clampLowerZero(): NumberUnit {
    const zero = new NumberUnit(0, this.unit)
    if (this.gte(zero)) return this
    return zero
  }

  clone(): NumberUnit {
    return new NumberUnit(this._number, this.unit)
  }

  equals(num: NumberUnit): boolean {
    maybeReportDifferentTypesDeprecated(this, num, 'equals')
    return this._number.eq(num._number)
  }

  gt(num: NumberUnit): boolean {
    maybeReportDifferentTypesDeprecated(this, num, 'gt')
    return this._number.gt(num._number)
  }

  gte(num: NumberUnit): boolean {
    maybeReportDifferentTypesDeprecated(this, num, 'gte')
    return this._number.gte(num._number)
  }

  /*
  inspect() {
    return `<NumberUnit: ${this.toString()} >`
  }
  */

  lt(num: NumberUnit): boolean {
    maybeReportDifferentTypesDeprecated(this, num, 'lt')
    return this._number.lt(num._number)
  }

  lte(num: NumberUnit): boolean {
    maybeReportDifferentTypesDeprecated(this, num, 'lte')
    return this._number.lte(num._number)
  }

  mul(num: NumberLike | NumberUnit): NumberUnit {
    if (NumberUnit.isNumberUnit(num)) {
      throw new TypeError(`NumberUnit.mul does not support NumberUnit as argument.`)
    }

    if (BigIntWrapper.isUnderlyingInstance(num)) {
      num = BigIntWrapper.wrap(num)
    }

    if (num instanceof BigIntWrapper) {
      return new NumberUnit(this._number.mul(num), this.unit)
    }

    const { number, fraction, fractionLength } = stringToNumberFraction(num, 0)

    const result =
      number !== '0' && number !== '-0'
        ? this._number.mul(BigIntWrapper.wrap(number))
        : BigIntWrapper.wrap(0)

    if (fraction !== '0' && fraction !== '-0') {
      const fractionBN = BigIntWrapper.wrap(fraction)
        .mutateMul(this._number)
        .div(TEN.pow(BigIntWrapper.wrap(fractionLength)))
      result.mutateAdd(fractionBN)
    }

    return new NumberUnit(result, this.unit)
  }

  div(num: NumberLike | NumberUnit): NumberUnit {
    if (NumberUnit.isNumberUnit(num)) {
      throw new TypeError(`NumberUnit.div does not support NumberUnit as argument.`)
    }

    if (BigIntWrapper.isUnderlyingInstance(num)) {
      return new NumberUnit(this._number.div(num), this.unit)
    }

    const { number, fraction, fractionLength } = stringToNumberFraction(num, 0)

    // 10 / 1.52 => * 100 => 1000 / (100 + 52)
    const fractionPow = TEN.pow(BigIntWrapper.wrap(fractionLength))
    const divisor = BigIntWrapper.wrap(number)
      .mutateMul(fractionPow)
      .mutateAdd(BigIntWrapper.wrap(fraction))

    if (divisor.isZero()) throw new Error('Invalid division by 0')

    const bn = this._number.mul(fractionPow).div(divisor)

    return new NumberUnit(bn, this.unit)
  }

  floor(): NumberUnit {
    if (this.unit.power === 0) {
      return this
    }

    const num = this._toNumberString()
    const [whole, fraction] = num.split('.')
    const result = new NumberUnit(whole!, this.unit)

    // For negative numbers with a fractional part, truncation toward zero gives
    // the wrong result. floor(-1.7) should be -2, not -1.
    if (fraction && whole![0] === '-' && Number.parseFloat(`0.${fraction}`) > 0) {
      return result.sub(new NumberUnit(1, this.unit))
    }

    return result
  }

  round(): NumberUnit {
    if (this.unit.power === 0) {
      return this
    }

    const num = this._toNumberString()
    const [whole, fraction] = num.split('.')
    let newNumber = new NumberUnit(whole!, this.unit)

    if (fraction && Math.round(Number.parseFloat(`0.${fraction}`)) > 0) {
      // For negative numbers, subtract 1 (round away from zero) instead of adding.
      if (whole![0] === '-') {
        newNumber = newNumber.sub(new NumberUnit(1, this.unit))
      } else {
        newNumber = newNumber.add(new NumberUnit(1, this.unit))
      }
    }

    return newNumber
  }

  ceil(): NumberUnit {
    if (this.unit.power === 0) {
      return this
    }

    const num = this._toNumberString()
    const [whole, fraction] = num.split('.')
    let newNumber = new NumberUnit(whole!, this.unit)

    // For negative numbers, truncation toward zero is already the ceiling,
    // so we skip adding 1. For positive numbers, add 1 if there's a fraction.
    if (fraction && whole![0] !== '-' && Math.ceil(Number.parseFloat(`0.${fraction}`)) > 0) {
      newNumber = newNumber.add(new NumberUnit(1, this.unit))
    }

    return newNumber
  }

  // @deprecated
  toFixed(x: number, rm?: 'floor' | 'ceil' | 'round' | string): NumberUnit {
    const factor = BigIntWrapper.wrap(10).pow(BigIntWrapper.wrap(x))
    let num = new NumberUnit(this._number.mul(factor), this.unit)
    switch (rm) {
      case 'floor':
        num = num.floor()
        break
      case 'ceil':
        num = num.ceil()
        break
      default:
        num = num.round()
    }

    num = new NumberUnit(num._number.div(factor), this.unit)
    return num
  }

  negate(): NumberUnit {
    return new NumberUnit(this._number.negate(), this.unit)
  }

  sub(num: NumberLike | NumberUnit): NumberUnit {
    num = this._coerceToNumberUnit(num)
    maybeReportDifferentTypesDeprecated(this, num, 'sub')

    if (num.isZero) return this
    if (this.isZero) return new NumberUnit(num._number.negate(), this.unit)
    return new NumberUnit(this._number.sub(num._number), this.unit)
  }

  // always returns NumberUnit in base unit for consistency and ease of operation
  // this.unit will be deprecated/removed, at which point the above will be irrelevant
  // when casting to a UnitType with lower power we truncate the remaining decimals (not round)
  cast(unitType: UnitType): NumberUnit {
    if (!isUnitType(unitType)) throw new Error('unitType needs to be a UnitType instance')
    if (this.unitType.equals(unitType)) return this.toBase()

    const unit = unitType.baseUnit
    let number = this._number
    const thisPower = this.unitType.defaultUnit.power
    const otherPower = unitType.defaultUnit.power

    if (number.isZero() || thisPower === otherPower) return new NumberUnit(number, unit)

    const multiplier = TEN.pow(BigIntWrapper.wrap(Math.abs(otherPower - thisPower), 10))

    if (thisPower < otherPower) {
      number = number.mul(multiplier)
    } else if (thisPower > otherPower) {
      number = number.div(multiplier)
    }

    return new NumberUnit(number, unit)
  }

  // @deprecated
  toBase(): NumberUnit {
    // already is base
    if (this.unit.power === 0) {
      return this
    }

    return new NumberUnit(this._number, this.baseUnit)
  }

  // @deprecated
  toDefault(): NumberUnit {
    if (this.defaultUnit === this.unit) return this
    return this.to(this.defaultUnit)
  }

  // @deprecated
  to(unit: ToUnitArg, conversionUnit?: ConversionUnitFn | ConversionUnitObject): NumberUnit {
    if (unit === this.unit) return this
    // e.g. 'bits'
    if (typeof unit === 'string') {
      unit = this.unitType.units[unit]!
    }

    if (this.unit.unitType.equals(unit.unitType)) {
      // same unitType e.g. BTC to satoshis
      return new NumberUnit(this._number, unit)
    }

    if (!conversionUnit) throw new Error('Incompatible unit types. Must specify a conversion.')

    // deprecated
    if (typeof conversionUnit === 'function') {
      // new way
      return conversionUnit(this)
    }

    if (!this.unitType.equals(conversionUnit.from.unitType)) {
      throw new Error('Conversion unit from is of different type.')
    }

    // allow: cast; parseFloat coerces any input via ToString at runtime; the cast preserves the original `parseFloat(conversionUnit.toValue)` shape
    const rate =
      Number.parseFloat(conversionUnit.toValue as string) /
      Number.parseFloat(conversionUnit.fromValue as string)
    const convert = conversionByRate(
      conversionUnit.from.unitType,
      conversionUnit.to.unitType,
      rate,
      { unit1: conversionUnit.fromUnit, unit2: conversionUnit.toUnit }
    )
    return convert(this)
  }

  // this is only here to prevent JSON stringify circular error
  // you should probably use toString() in conjunction with parse()
  // a corresponding fromJSON probably won't ever be implemented
  toJSON(): { value: string; unit: string; unitType: string; type: 'NumberUnit' } {
    return {
      value: this._toNumberString(),
      unit: this.unitName,
      unitType: this.unitType.toString(),
      type: 'NumberUnit',
    }
  }

  toNumber(unit?: Unit | string): number {
    return Number.parseFloat(this._toNumberString(unit))
  }

  toDefaultNumber(): number {
    return this.toNumber(this.defaultUnit)
  }

  toBaseNumber(): number {
    return this.toNumber(this.baseUnit)
  }

  toBaseBufferLE(length?: number): Buffer {
    return this._number.toBaseBufferLE(length)
  }

  toBaseBufferBE(length?: number): Buffer {
    return this._number.toBaseBufferBE(length)
  }

  toNumberString(unit?: Unit | string): string {
    deprecationWarning(
      'DEPRECATION WARNING: number-unit.toNumberString usage will be removed soon. Use number-unit.toString({unit: false}) instead'
    )

    return this._toNumberString(unit)
  }

  // Accepts a Unit or a string unit-name; resolves the string via `this.to(unit)`.
  // oxlint-disable-next-line @exodus/oxlint-plugin-hydra/no-ts-private-modifier -- `_field` is the runtime property name set elsewhere via Object.defineProperty; `#field` would allocate a separate private slot
  private _toNumberString(unit: Unit | string = this.unit): string {
    const noInstanceWarning =
      'WARNING: number-unit was cloned improperly and is no longer a NumberUnit instance'
    const unitString = unit.toString()
    const cached = this._numberStringMap?.get(unitString)
    if (cached) return cached

    if (!this._numberStringMap) {
      deprecationWarning(noInstanceWarning)
    }

    let value = this._number
    let power = this.unit.power
    if (unit !== this.unit) {
      const resolvedUnit = typeof unit === 'string' ? this.unitType.units[unit] : unit
      if (resolvedUnit && resolvedUnit.unitType === this.unit.unitType) {
        // Units of the same currency share the same underlying integer.
        power = resolvedUnit.power
      } else {
        const numberUnit = this.to(unit)
        value = numberUnit._number
        power = numberUnit.unit.power
      }
    }

    let number = value.toString(10)
    if (power === 0 || number === '0') {
      if (this._numberStringMap) this._numberStringMap.set(unitString, number)
      else deprecationWarning(noInstanceWarning)

      return number
    }

    // strip minus sign
    const isNeg = number[0] === '-'
    if (isNeg) {
      number = number.slice(1)
    }

    // insert decimal point
    if (number.length < power + 1) {
      number = number.padStart(power + 1, '0')
    }

    number = number.slice(0, -power) + '.' + number.slice(-power)

    // remove extra zeros
    const pp = number.indexOf('.')
    if (pp !== -1) {
      let zp = number.length - 1
      while (number[zp] === '0' && zp > pp) zp -= 1

      // cut tail zeros
      if (zp !== number.length - 1) {
        // strip point if no symbols after it
        if (number[zp] === '.') zp--

        number = number.slice(0, zp + 1)
      }
    }

    // add the minus sign
    if (isNeg) {
      number = '-' + number
    }

    if (this._numberStringMap) this._numberStringMap.set(unitString, number)
    else deprecationWarning(noInstanceWarning)
    return number
  }

  toString({
    unit = true,
    format,
    unitInstance = this.unit,
  }: {
    unit?: boolean
    format?: (s: string, u: Unit) => string
    unitInstance?: Unit
  } = {}): string {
    if (unitInstance) {
      unitInstance = this.unitType.units[unitInstance.toString()]!
    }

    if (format) {
      // passing toNumberString here to maintain compatibility with previous versions
      return format(this._toNumberString(unitInstance), unitInstance)
    }

    return this._toNumberString(unitInstance) + (unit ? ' ' + unitInstance.unitName : '')
  }

  toDefaultString({ unit = false }: { unit?: boolean } = {}): string {
    return this.toString({ unitInstance: this.defaultUnit, unit })
  }

  toBaseString({ unit = false }: { unit?: boolean } = {}): string {
    return this.toString({ unitInstance: this.baseUnit, unit })
  }

  // @deprecated
  valueOf(): number {
    return this.toDefaultNumber()
  }

  get value(): string {
    return this.toString()
  }

  get isNegative(): boolean {
    return this._number.isNegative()
  }

  get isPositive(): boolean {
    // NOTE: zero is not considered to be a positive number
    return this._number.isPositive()
  }

  get isZero(): boolean {
    return this._number.isZero()
  }

  // convert 'number' / 'string' to NumberUnit
  // oxlint-disable-next-line @exodus/oxlint-plugin-hydra/no-ts-private-modifier -- internal helper; `private` strips it from the published .d.ts (the original hand-written index.d.ts also did not expose it)
  private _coerceToNumberUnit(number: NumberLike | NumberUnit): NumberUnit {
    if (NumberUnit.isNumberUnit(number)) return number

    deprecationWarning(
      'DEPRECATION WARNING: number-unit.add/sub usage with int or string param will be removed soon'
    )

    return new NumberUnit(number, this.unit)
  }
}
