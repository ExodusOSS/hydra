import type { Logger } from '@exodus/atoms'
import type { BalanceAsset, BalanceFieldConfig, FieldBalances } from './types.js'
import type NumberUnit from '@exodus/currency'

import { mapValues } from '@exodus/basic-utils'

function resolveFieldBalance({
  balances,
  fieldConfig,
  zero,
  processedBalances,
}: {
  balances: FieldBalances
  fieldConfig: BalanceFieldConfig
  zero: NumberUnit
  processedBalances: FieldBalances
}) {
  if (balances[fieldConfig.name]) {
    return balances[fieldConfig.name]!
  }

  if (fieldConfig.legacyName && balances[fieldConfig.legacyName]) {
    return balances[fieldConfig.legacyName]!
  }

  if (fieldConfig.default && fieldConfig.default === 'zero') {
    return zero
  }

  if (fieldConfig.default && processedBalances[fieldConfig.default] !== null) {
    if (processedBalances[fieldConfig.default] === undefined) {
      throw new Error(
        `Field config "${fieldConfig.default}" must be defined before "${fieldConfig.name}"`
      )
    }

    return processedBalances[fieldConfig.default]!
  }

  return null
}

export const processAssetBalances = ({
  balances,
  zero,
  balanceFieldsConfig,
}: {
  balances: FieldBalances
  zero: NumberUnit
  balanceFieldsConfig: BalanceFieldConfig[]
}) => {
  return balanceFieldsConfig.reduce<FieldBalances>((processedBalances, fieldConfig) => {
    const balance = resolveFieldBalance({
      balances,
      fieldConfig,
      zero,
      processedBalances,
    })
    if (balance !== null) {
      processedBalances[fieldConfig.name] = balance
      if (fieldConfig.legacyName) {
        processedBalances[fieldConfig.legacyName] = balance
      }
    }

    return processedBalances
  }, {})
}

export const validateBalances = ({
  balances,
  asset,
  logger,
}: {
  balances: FieldBalances
  asset: BalanceAsset
  logger: Pick<Logger, 'warn'>
}) => {
  const assetName = asset.name
  const zero = asset.currency.ZERO

  const log = (error: {
    fn: string
    error: string
    args: { balanceUnit: string; assetUnit: string } | { amount: string }
  }) => {
    logger.warn(error.fn, error.error, error.args)
  }

  return mapValues(balances, (balance, field) => {
    if (!balance) {
      return balance
    }

    if (!balance.unitType.equals(asset.currency)) {
      log({
        fn: 'getAssetBalances',
        error: `asset.api.getBalances ${assetName} returns different ${field} currency`,
        args: {
          balanceUnit: balance.unitType.defaultUnit.unitName,
          assetUnit: asset.currency.defaultUnit.unitName,
        },
      })
      return zero
    }

    if (balance.isNegative) {
      log({
        fn: 'getAssetBalances',
        error: `asset.api.getBalances ${assetName} returns negative ${field}`,
        args: {
          amount: balance.toDefaultString({ unit: true }),
        },
      })
      return zero
    }

    return balance
  })
}
