export default {
    meta: {
        docs: {
            description: 'Wrap className string literals with cn()',
        },
        fixable: 'code',
        schema: [],
        type: 'suggestion',
    },
    create(context) {
        const sourceCode = context.sourceCode;
        const IMPORT_PATH = '@/util/cn';
        const IMPORT_SOURCE =
            "import { cn } from '@/shared/react-core-shared/util/cn';";

        function hasCnImport(ast) {
            return ast.body.some(
                (statement) =>
                    statement.type === 'ImportDeclaration' &&
                    statement.source.value === IMPORT_PATH &&
                    statement.specifiers.some(
                        (specifier) =>
                            specifier.type === 'ImportSpecifier' &&
                            specifier.imported.name === 'cn',
                    ),
            );
        }

        function ensureCnImport(fixer) {
            const ast = sourceCode.ast;

            if (hasCnImport(ast)) {
                return [];
            }

            const lastImport = ast.body
                .filter((statement) => statement.type === 'ImportDeclaration')
                .pop();

            if (lastImport) {
                return [
                    fixer.insertTextAfter(lastImport, `\n${IMPORT_SOURCE}`),
                ];
            }

            const firstStatement = ast.body[0];

            if (firstStatement) {
                return [
                    fixer.insertTextBefore(
                        firstStatement,
                        `${IMPORT_SOURCE}\n`,
                    ),
                ];
            }

            return [];
        }

        function splitClasses(stringLiteral) {
            return stringLiteral.split(/\s+/).filter(Boolean);
        }

        function joinClasses(classes) {
            return classes.map((className) => `"${className}"`).join(', ');
        }

        function reportAndFix(node, fixAttribute) {
            context.report({
                node,
                message: 'Wrap className with cn().',
                fix(fixer) {
                    const fixes = [];

                    fixes.push(fixer.replaceText(node, fixAttribute));

                    const importFixes = ensureCnImport(fixer);

                    fixes.push(...importFixes);

                    return fixes;
                },
            });
        }

        const visitors = {};

        // --- JSXAttribute handler: className="..." -> cn("...") com split ---
        visitors.JSXAttribute = function (node) {
            if (node.name.name !== 'className') {
                return;
            }

            if (!node.value) {
                return;
            }

            // className="foo bar"
            if (
                node.value.type === 'Literal' &&
                typeof node.value.value === 'string'
            ) {
                const text = node.value.value;
                const classes = splitClasses(text);
                const cnArg =
                    classes.length === 0 ? "''" : joinClasses(classes);

                reportAndFix(node, `className={cn(${cnArg})}`);

                return;
            }

            // className={"foo bar"} or className={`foo bar`}
            if (node.value.type === 'JSXExpressionContainer') {
                const expression = node.value.expression;

                // Already cn(...), skip
                if (
                    expression.type === 'CallExpression' &&
                    expression.callee.type === 'Identifier' &&
                    expression.callee.name === 'cn'
                ) {
                    return;
                }

                // String literal inside expression
                if (
                    expression.type === 'Literal' &&
                    typeof expression.value === 'string'
                ) {
                    const text = expression.value;
                    const classes = splitClasses(text);
                    const cnArg =
                        classes.length === 0 ? "''" : joinClasses(classes);

                    reportAndFix(node, `className={cn(${cnArg})}`);

                    return;
                }

                // Template literal without interpolation
                if (
                    expression.type === 'TemplateLiteral' &&
                    expression.expressions.length === 0
                ) {
                    const raw = expression.quasis[0].value.raw;
                    const classes = splitClasses(raw);
                    const cnArg =
                        classes.length === 0 ? "''" : joinClasses(classes);

                    reportAndFix(node, `className={cn(${cnArg})}`);

                    return;
                }
            }
        };

        return visitors;
    },
};
