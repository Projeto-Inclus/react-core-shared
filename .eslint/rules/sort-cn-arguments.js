export default {
    meta: {
        docs: {
            description:
                'Sort string literal arguments in cn calls alphabetically',
        },
        fixable: 'code',
        schema: [],
        type: 'suggestion',
    },
    create(context) {
        const sourceCode = context.sourceCode;

        return {
            CallExpression(node) {
                if (
                    node.callee.type !== 'Identifier' ||
                    node.callee.name !== 'cn'
                ) {
                    return;
                }

                const stringArguments = node.arguments.filter(
                    (argument) =>
                        (argument.type === 'Literal' &&
                            typeof argument.value === 'string') ||
                        argument.type === 'TemplateLiteral',
                );

                if (stringArguments.length < 2) {
                    return;
                }

                const currentArguments = stringArguments.map((argument) => {
                    const text = sourceCode.getText(argument);
                    const cleanValue = text.replace(/^['"`]|['"`]$/g, '');
                    return {
                        text,
                        value: cleanValue,
                    };
                });

                const sortedArguments = [...currentArguments].sort(
                    (left, right) => left.value.localeCompare(right.value),
                );

                const isSorted = currentArguments.every(
                    (argument, index) =>
                        argument.value === sortedArguments[index].value,
                );

                if (isSorted) {
                    return;
                }

                context.report({
                    node,
                    message:
                        'Sort string literal arguments in cn alphabetically.',
                    fix(fixer) {
                        return stringArguments.map((argument, index) =>
                            fixer.replaceText(
                                argument,
                                sortedArguments[index].text,
                            ),
                        );
                    },
                });
            },
        };
    },
};
