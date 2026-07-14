import globals from 'globals';

export default {
    files: [
        'vite.config.ts',
        'eslint.config.js',
        'src/shared/theme/tokens/**/*.ts',
    ],
    languageOptions: {
        globals: {
            ...globals.node,
        },
    },
};
