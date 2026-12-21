<!-- markdownlint-disable first-line-h1 line-length -->
## 2.4.2

*2026-12-30*

**Changed**

- Upgrade dependencies

## 2.4.1

*2026-12-21*

**Changed**

- Upgrade dependencies

## 2.4.0

*2026-12-09*

**Added**

- Implemented [diagnostic actions](https://codemirror.net/docs/ref/#lint.Diagnostic.actions) for the [lint source](./README.md#lint-source) from [jsonc-linter](https://www.npmjs.com/package/jsonc-linter)

## 2.3.1

*2026-11-15*

**Fixed**

- Configuration for [closeBrackets](https://codemirror.net/docs/ref/#autocomplete.closeBrackets) is now correctly applied
- Inappropriate autocompletion suggestions inside strings

## 2.3.0

*2026-10-02*

**Added**

- [`jsonCompletionSource`](./README.md#completion-source) is now exported

**Changed**

- Importing only the [language](./README.md#language) will no longer include the [completion source](./README.md#completion-source)

## 2.2.1

*2026-09-27*

**Fixed**

- Autocompletion now works for array items

## 2.2.0

*2026-09-25*

**Added**

- Basic [completion source](./README.md#completion-source) for constants `true`, `false`, and `null`

## 2.1.3

*2026-09-18*

**Fixed**

- Better tree shaking for `jsonLanguage` and `jsoncLanguage` exports

## 2.1.2

*2026-08-13*

**Changed**

- The package is now compatible with ECMAScript 2019

## 2.1.1

*2026-07-20*

**Changed**

- The package is now compatible with ECMAScript 2017

## 2.1.0

*2026-06-01*

**Changed**

- [CodeMirror 6](https://codemirror.net/) packages are now peer dependencies

## 2.0.0

*2026-05-10*

**Added**

- Dialect for JSONC
- [Lint source](./README.md#lint-source) for JSONC
