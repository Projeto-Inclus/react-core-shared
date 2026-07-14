import tsParser from '@typescript-eslint/parser';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';

export const pluginImports = { react, reactHooks, reactRefresh };

export default {
    files: ['**/*.{js,jsx,ts,tsx}'],

    languageOptions: {
        ecmaVersion: 'latest',
        globals: {
            ...globals.browser,
            ...globals.node,
        },
        parser: tsParser,
        parserOptions: {
            ecmaFeatures: {
                jsx: true,
            },
        },

        sourceType: 'module',
    },

    plugins: {
        react,
        'react-hooks': reactHooks,
        'react-refresh': reactRefresh,
    },

    rules: {
        ...reactHooks.configs.recommended.rules,

        'react-refresh/only-export-components': [
            'warn',
            {
                allowConstantExport: true,
            },
        ],

        'no-unused-vars': 'warn',

        'react/jsx-curly-brace-presence': [
            'error',
            { children: 'never', props: 'always' },
        ],
        eqeqeq: 'error',
    },

    settings: {
        react: {
            version: 'detect',
        },
    },
};
