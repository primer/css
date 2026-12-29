module.exports = {
  extends: ['@primer/stylelint-config'],
  ignoreFiles: ['**/*.js', '**/*.cjs'],
  rules: {
    'at-rule-prelude-no-invalid': [true, {ignoreAtRules: ['mixin']}],
    'declaration-property-value-no-unknown': [
      true,
      {
        ignoreProperties: {
          'margin-left': ['/^\\(\\d+ \\* 0\\.0833333333 \\* 100%\\)$/'],
          width: ['/^\\( \\d+ \\* 0\\.0833333333 \\* 100%\\)$/'],
        },
      },
    ],
    'selector-no-deprecated': [true, {ignoreSelectors: ['tt', 'dir']}],
    'value-no-invalid': null,
  },
}
