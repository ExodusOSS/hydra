import isUnitType from './is-unit-type.js'
import type NumberUnit from './number-unit.js'
import type UnitType from './unit-type.js'
import type { ConversionUnitFn } from './types.js'

export interface ConversionByRateOpts {
  unit1?: string
  unit2?: string
}

export default function conversionByRate(
  ut1: UnitType,
  ut2: UnitType,
  rate: number | string,
  opts: ConversionByRateOpts = Object.create(null)
): ConversionUnitFn {
  // ut1 * rate = ut2

  if (!isUnitType(ut1) || !isUnitType(ut2)) {
    throw new Error('Must pass in an instance of UnitType for ut1 and ut2.')
  }

  const { unit1, unit2 } = {
    unit1: String(ut1.defaultUnit),
    unit2: String(ut2.defaultUnit),
    ...opts,
  } // allows you to specify what units the rate is for

  const u1 = ut1.units[unit1]
  const u2 = ut2.units[unit2]
  if (!u1) throw new Error(`unit1 (${unit1}) is not from ut1`)
  if (!u2) throw new Error(`unit2 (${unit2}) is not from ut2`)
  const isFiniteRate = Number.isFinite(rate)

  return function converter(someNumberUnit: NumberUnit): NumberUnit {
    const ut = someNumberUnit.unitType

    if (ut.equals(ut1)) {
      if (rate === 0 || (isFiniteRate && someNumberUnit.isZero)) return u2(0)

      const scaled = ut2.baseUnit(someNumberUnit._number.mul(u2.multiplier)).mul(rate)
      return u2(scaled._number.div(u1.multiplier))
    }

    if (ut.equals(ut2)) {
      if (rate === 0 || (isFiniteRate && someNumberUnit.isZero)) return u1(0)

      const scaled = ut1.baseUnit(someNumberUnit._number.mul(u1.multiplier))
      let exchanged
      try {
        exchanged = scaled.div(rate)
      } catch (err) {
        if (String((err as Error).message) !== 'Invalid division by 0') throw err
        return u1(0)
      }

      return u1(exchanged._number.div(u2.multiplier))
    }

    throw new Error('Conversion error')
  }
}
