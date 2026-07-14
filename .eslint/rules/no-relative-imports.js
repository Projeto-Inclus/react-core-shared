export default {
    meta: {
        docs: {
            description: 'Use @/ alias instead of relative imports',
        },
        schema: [],
        type: 'suggestion',
    },
    create(context) {
        function checkSource(node, source) {
            if (
                source &&
                (source.startsWith('./') || source.startsWith('../'))
            ) {
                context.report({
                    message: 'Use @/ alias instead of relative imports.',
                    node,
                });
            }
        }

        return {
            ImportDeclaration(node) {
                checkSource(node, node.source.value);
            },
            ExportNamedDeclaration(node) {
                checkSource(node, node.source?.value);
            },
            ExportAllDeclaration(node) {
                checkSource(node, node.source.value);
            },
        };
    },
};
