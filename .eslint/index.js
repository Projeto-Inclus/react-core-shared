import base from './base.js';
import nodeGlobals from './node-globals.js';
import prettier from './prettier.js';
import react from './react.js';

import groupCnResponsive from './rules/group-cn-responsive-classes.js';
import noRelativeImports from './rules/no-relative-imports.js';
import sortCnArguments from './rules/sort-cn-arguments.js';
import sortJsxProps from './rules/sort-jsx-props.js';
import sortObjectKeys from './rules/sort-object-keys.js';
import wrapClassnameWithCn from './rules/wrap-classname-with-cn.js';

const localRules = {
    rules: {
        'group-cn-responsive-classes': groupCnResponsive,
        'no-relative-imports': noRelativeImports,
        'sort-cn-arguments': sortCnArguments,
        'sort-jsx-props': sortJsxProps,
        'sort-object-keys': sortObjectKeys,
        'wrap-classname-with-cn': wrapClassnameWithCn,
    },
};

/**
 * @param {{ nodeGlobalsFiles?: string[] }} options
 */
export default function defineConfig({
    nodeGlobalsFiles = ['vite.config.ts'],
} = {}) {
    return [
        ...base,
        {
            ...react,
            plugins: {
                ...react.plugins,
                local: localRules,
            },
            rules: {
                ...react.rules,
                'local/group-cn-responsive-classes': 'warn',
                'local/no-relative-imports': 'error',
                'local/sort-cn-arguments': 'off',
                'local/sort-jsx-props': 'warn',
                'local/sort-object-keys': 'warn',
                'local/wrap-classname-with-cn': 'warn',
            },
        },
        {
            files: ['eslint.config.js', 'eslint/**/*.js', '**/.eslint/**/*.js'],
            rules: {
                'local/no-relative-imports': 'off',
            },
        },
        prettier,
        {
            ...nodeGlobals,
            files: nodeGlobalsFiles,
        },
    ];
}
