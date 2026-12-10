module.exports = {
  extends: ['@primer/stylelint-config'],
  ignoreFiles: ['**/*.js', '**/*.cjs'],
  rules: {
    'at-rule-prelude-no-invalid': [true, {ignoreAtRules: ['mixin']}]
  }
}
