export default {
    meta: {
        docs: {
            description: 'Sort JSX props alphabetically',
        },
        fixable: 'code',
        schema: [],
        type: 'suggestion',
    },
    create(context) {
        const sourceCode = context.sourceCode;

        return {
            JSXOpeningElement(node) {
                if (node.attributes.length < 2) {
                    return;
                }

                if (
                    node.attributes.some(
                        (attribute) => attribute.type !== 'JSXAttribute',
                    )
                ) {
                    return;
                }

                const currentAttributes = node.attributes.map((attribute) => ({
                    name: attribute.name.name,
                    text: sourceCode.getText(attribute),
                }));

                const sortedAttributes = [...currentAttributes].sort(
                    (left, right) => left.name.localeCompare(right.name),
                );

                const isSorted = currentAttributes.every(
                    (attribute, index) =>
                        attribute.name === sortedAttributes[index].name,
                );

                if (isSorted) {
                    return;
                }

                context.report({
                    node,
                    message: 'Sort JSX props alphabetically.',
                    fix(fixer) {
                        return node.attributes.map((attribute, index) =>
                            fixer.replaceText(
                                attribute,
                                sortedAttributes[index].text,
                            ),
                        );
                    },
                });
            },
        };
    },
};
