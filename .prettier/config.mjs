/** @type {import("prettier").Config} */
export default {
    semi: true,
    singleQuote: true,
    trailingComma: 'all',
    printWidth: 80,
    tabWidth: 4,

    arrowParens: 'always',
    bracketSpacing: true,
    endOfLine: 'lf',

    plugins: ['prettier-plugin-tailwindcss'],
    tailwindFunctions: ['cn'],
};
