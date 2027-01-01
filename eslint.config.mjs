import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default [
    { ignores: ['**/dist/**'] },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node
            },
            sourceType: 'module'
        },
        rules: {
            indent: ['error', 4, { SwitchCase: 1 }],
            'linebreak-style': 'off',
            quotes: ['error', 'single'],
            semi: ['error', 'always'],
            camelcase: 'off',
            'max-len': ['error', { code: 120 }],
            'no-empty': ['error', { allowEmptyCatch: true }],
            'no-constant-condition': ['error', { checkLoops: false }],
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/no-namespace': 'off',
            '@typescript-eslint/explicit-module-boundary-types': 'off'
        }
    }
];
