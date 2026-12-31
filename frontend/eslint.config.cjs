const js = require('@eslint/js');
const ts = require('typescript-eslint');
const prettier = require('eslint-config-prettier');
const hooks = require('eslint-plugin-react-hooks');
const refresh = require('eslint-plugin-react-refresh').default;

module.exports = [
  { ignores: ['dist/**', 'coverage/**'] },
  js.configs.recommended,
  ...ts.configs.recommended,
  prettier,
  {
    plugins: { 'react-hooks': hooks, 'react-refresh': refresh },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
      ],
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
    },
  },
  {
    files: ['src/components/ui/**/*.{ts,tsx}'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
];
