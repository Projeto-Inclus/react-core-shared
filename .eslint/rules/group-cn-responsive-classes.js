export default {
    meta: {
        docs: {
            description:
                'Sort cn() classes by breakpoint order (base, xs, sm, md, lg, xl, 2xl) with comments, one class per argument',
        },
        fixable: 'code',
        schema: [],
        type: 'suggestion',
    },
    create(context) {
        const sourceCode = context.sourceCode;
        const RESPONSIVE_PREFIXES = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];

        function stripPrefix(className) {
            for (const prefix of RESPONSIVE_PREFIXES) {
                if (className.startsWith(prefix + ':')) {
                    return className.slice(prefix.length + 1);
                }
            }
            return className;
        }

        function extractClasses(arg) {
            if (arg.type === 'Literal' && typeof arg.value === 'string') {
                return arg.value.split(/\s+/).filter(Boolean);
            }
            if (
                arg.type === 'TemplateLiteral' &&
                arg.expressions.length === 0
            ) {
                return arg.quasis[0].value.raw.split(/\s+/).filter(Boolean);
            }
            return null;
        }

        function sortClasses(allClasses) {
            return [...allClasses].sort((a, b) => {
                const aIdx = RESPONSIVE_PREFIXES.findIndex((p) =>
                    a.startsWith(p + ':'),
                );
                const bIdx = RESPONSIVE_PREFIXES.findIndex((p) =>
                    b.startsWith(p + ':'),
                );

                const aOrder = aIdx === -1 ? -1 : aIdx;
                const bOrder = bIdx === -1 ? -1 : bIdx;

                if (aOrder !== bOrder) return aOrder - bOrder;

                return stripPrefix(a).localeCompare(stripPrefix(b));
            });
        }

        return {
            CallExpression(node) {
                if (
                    node.callee.type !== 'Identifier' ||
                    node.callee.name !== 'cn'
                ) {
                    return;
                }

                const stringArgNodes = [];
                const nonStringArgNodes = [];
                const allClasses = [];

                for (const arg of node.arguments) {
                    const classes = extractClasses(arg);
                    if (classes !== null) {
                        stringArgNodes.push(arg);
                        allClasses.push(...classes);
                    } else {
                        nonStringArgNodes.push(arg);
                    }
                }

                if (allClasses.length < 2) {
                    return;
                }

                const sorted = sortClasses(allClasses);
                const currentClasses = stringArgNodes.flatMap((arg) =>
                    extractClasses(arg),
                );

                const eachArgIsSingleClass = stringArgNodes.every(
                    (arg) => extractClasses(arg).length === 1,
                );
                const isAlreadyCorrect =
                    eachArgIsSingleClass &&
                    currentClasses.length === sorted.length &&
                    currentClasses.every((cls, i) => cls === sorted[i]);

                const cnBody = sourceCode
                    .getText()
                    .slice(node.range[0], node.range[1]);
                const breakpointLabels = ['base', ...RESPONSIVE_PREFIXES];
                const hasAllComments = breakpointLabels.every((label) => {
                    const hasClassWithLabel =
                        label === 'base'
                            ? currentClasses.some(
                                  (cls) =>
                                      !RESPONSIVE_PREFIXES.some((p) =>
                                          cls.startsWith(p + ':'),
                                      ),
                              )
                            : currentClasses.some((cls) =>
                                  cls.startsWith(label + ':'),
                              );
                    if (!hasClassWithLabel) return true;
                    const commentCount = cnBody.split(`// ${label}`).length - 1;
                    return commentCount === 1;
                });

                if (isAlreadyCorrect && hasAllComments) {
                    return;
                }

                context.report({
                    node,
                    message:
                        'Sort cn() classes by breakpoint order with comments.',
                    fix(fixer) {
                        const baseIndent = ' '.repeat(node.loc.start.column);
                        const argIndent = baseIndent + '    ';

                        const lines = [];
                        let prevBreakpoint = null;

                        for (let i = 0; i < sorted.length; i++) {
                            const cls = sorted[i];
                            const idx = RESPONSIVE_PREFIXES.findIndex((p) =>
                                cls.startsWith(p + ':'),
                            );
                            const breakpoint =
                                idx === -1 ? 'base' : RESPONSIVE_PREFIXES[idx];

                            if (breakpoint !== prevBreakpoint) {
                                lines.push(`${argIndent}// ${breakpoint}`);
                                prevBreakpoint = breakpoint;
                            }

                            const isLastClass = i === sorted.length - 1;
                            const hasNonStringArgs =
                                nonStringArgNodes.length > 0;
                            const needsComma = !isLastClass || hasNonStringArgs;
                            lines.push(
                                `${argIndent}"${cls}"${needsComma ? ',' : ''}`,
                            );
                        }

                        for (let i = 0; i < nonStringArgNodes.length; i++) {
                            const arg = nonStringArgNodes[i];
                            const isLast = i === nonStringArgNodes.length - 1;
                            lines.push(
                                `${argIndent}${sourceCode.getText(arg)}${isLast ? '' : ','}`,
                            );
                        }

                        const newCnCall = `cn(\n${lines.join('\n')}\n${baseIndent})`;

                        return fixer.replaceText(node, newCnCall);
                    },
                });
            },
        };
    },
};
