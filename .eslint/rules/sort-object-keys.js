export default {
    meta: {
        docs: {
            description:
                'Sort keys in object destructuring and object expressions alphabetically',
        },
        fixable: 'code',
        schema: [],
        type: 'suggestion',
    },
    create(context) {
        const sourceCode = context.sourceCode;

        function getKeyName(prop) {
            if (prop.key.type === 'Identifier') {
                return prop.key.name;
            }
            if (prop.key.type === 'Literal') {
                return String(prop.key.value);
            }
            return null;
        }

        function checkProperties(node, properties) {
            if (properties.length < 2) {
                return;
            }

            const isSortable = properties.every(
                (prop) =>
                    prop.type === 'Property' &&
                    !prop.computed &&
                    !prop.method &&
                    (prop.key.type === 'Identifier' ||
                        prop.key.type === 'Literal'),
            );

            if (!isSortable) {
                return;
            }

            const currentItems = properties.map((prop) => ({
                name: getKeyName(prop),
                text: sourceCode.getText(prop),
            }));

            if (currentItems.some((item) => item.name === null)) {
                return;
            }

            const sortedItems = [...currentItems].sort((a, b) =>
                a.name.localeCompare(b.name),
            );

            const isSorted = currentItems.every(
                (item, idx) => item.name === sortedItems[idx].name,
            );

            if (isSorted) {
                return;
            }

            context.report({
                node,
                message: 'Sort object keys alphabetically.',
                fix(fixer) {
                    return properties.map((prop, idx) =>
                        fixer.replaceText(prop, sortedItems[idx].text),
                    );
                },
            });
        }

        return {
            ObjectPattern(node) {
                checkProperties(node, node.properties);
            },
            ObjectExpression(node) {
                checkProperties(node, node.properties);
            },
        };
    },
};
