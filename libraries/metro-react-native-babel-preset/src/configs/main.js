/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 * @format
 * @oncall react_native
 */

'use strict'

const passthroughSyntaxPlugins = require('../passthrough-syntax-plugins')
const lazyImports = require('./lazy-imports')

function isTypeScriptSource(fileName) {
  return !!fileName && fileName.endsWith('.ts')
}

function isTSXSource(fileName) {
  return !!fileName && fileName.endsWith('.tsx')
}

// use `this.foo = bar` instead of `this.defineProperty('foo', ...)`
const loose = true

const defaultPlugins = [
  [require('babel-plugin-syntax-hermes-parser'), { parseLangTypes: 'flow' }],
  [require('babel-plugin-transform-flow-enums')],
  [require('@babel/plugin-transform-block-scoping')],
  [require('@babel/plugin-transform-class-properties'), { loose }],
  [require('@babel/plugin-transform-private-methods'), { loose }],
  [require('@babel/plugin-transform-private-property-in-object'), { loose }],
  [require('@babel/plugin-syntax-dynamic-import')],
  [require('@babel/plugin-syntax-export-default-from')],
  ...passthroughSyntaxPlugins,
  [require('@babel/plugin-transform-unicode-regex')],
]

const getPreset = (src, options) => {
  const transformProfile = (options && options.unstable_transformProfile) || 'default'
  if (transformProfile !== 'hermes-stable') {
    throw new Error(
      `Unsupported unstable_transformProfile "${transformProfile}", expected "hermes-stable"`
    )
  }

  const isNull = src == null
  const hasClass = isNull || src.includes('class')

  const extraPlugins = []
  if (!options.useTransformReactJSXExperimental) {
    extraPlugins.push([require('@babel/plugin-transform-react-jsx'), { runtime: 'automatic' }])
  }

  if (
    !options.disableStaticViewConfigsCodegen &&
    (src === null || /\bcodegenNativeComponent</u.test(src))
  ) {
    extraPlugins.push([require('@react-native/babel-plugin-codegen')])
  }

  if (!options || !options.disableImportExportTransform) {
    extraPlugins.push(
      [require('@babel/plugin-proposal-export-default-from')],
      [
        require('@babel/plugin-transform-modules-commonjs'),
        {
          strict: false,
          strictMode: false, // prevent "use strict" injections
          lazy:
            options && options.lazyImportExportTransform != null
              ? options.lazyImportExportTransform
              : (importSpecifier) => lazyImports.has(importSpecifier),
          allowTopLevelThis: true, // dont rewrite global `this` -> `undefined`
        },
      ]
    )
  }

  if (hasClass) {
    extraPlugins.push([require('@babel/plugin-transform-classes')])
  }

  extraPlugins.push([require('@babel/plugin-transform-named-capturing-groups-regex')])

  extraPlugins.push([require('@babel/plugin-transform-destructuring'), { useBuiltIns: true }])

  if (isNull || src.includes('async')) {
    extraPlugins.push([require('@babel/plugin-transform-async-generator-functions')])
    extraPlugins.push([require('@babel/plugin-transform-async-to-generator')])
  }

  if (isNull || src.includes('React.createClass') || src.includes('createReactClass')) {
    extraPlugins.push([require('@babel/plugin-transform-react-display-name')])
  }

  if (options && options.dev && !options.useTransformReactJSXExperimental) {
    extraPlugins.push([require('@babel/plugin-transform-react-jsx-source')])
    extraPlugins.push([require('@babel/plugin-transform-react-jsx-self')])
  }

  if (!options || options.enableBabelRuntime !== false) {
    // Allows configuring a specific runtime version to optimize output
    const isVersion = typeof options?.enableBabelRuntime === 'string'

    extraPlugins.push([
      require('@babel/plugin-transform-runtime'),
      {
        helpers: true,
        regenerator: false,
        ...(isVersion && { version: options.enableBabelRuntime }),
      },
    ])
  }

  return {
    comments: false,
    compact: true,
    overrides: [
      // the flow strip types plugin must go BEFORE class properties!
      // there'll be a test case that fails if you don't.
      {
        plugins: [require('@babel/plugin-transform-flow-strip-types')],
      },
      {
        plugins: defaultPlugins,
      },
      {
        test: isTypeScriptSource,
        plugins: [
          [
            require('@babel/plugin-transform-typescript'),
            {
              isTSX: false,
              allowNamespaces: true,
            },
          ],
        ],
      },
      {
        test: isTSXSource,
        plugins: [
          [
            require('@babel/plugin-transform-typescript'),
            {
              isTSX: true,
              allowNamespaces: true,
            },
          ],
        ],
      },
      {
        plugins: extraPlugins,
      },
    ],
  }
}

module.exports = (options) => {
  if (options.withDevTools == null) {
    const env = process.env.BABEL_ENV || process.env.NODE_ENV
    if (!env || env === 'development') {
      return getPreset(null, { ...options, dev: true })
    }
  }

  return getPreset(null, options)
}

module.exports.getPreset = getPreset
