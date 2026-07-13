import Code from '@/shared/react-core-shared/components/typography/code';
import type { VariantType } from '@/shared/react-core-shared/components/typography/code';
import { pallets } from '@/shared/react-core-shared/pages/docs/components/constants';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';

const codeVariants: VariantType[] = ['solid', 'subtle', 'surface'];

const CodeSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>Code</PageTitle>

        <SectionTitle>1. Uso Simples</SectionTitle>

        <ExampleGrid>
            <p>
                Use o componente <Code>console.log('hello world')</Code> para
                exibir código inline.
            </p>
        </ExampleGrid>

        <CodeBlock
            code={`\
<p>
    Use o componente <Code>console.log('hello world')</Code> para exibir código inline.
</p>`}
        />

        <SectionTitle>2. Paletas</SectionTitle>

        <ExampleGrid>
            {pallets.map((pallet) => (
                <p key={pallet}>
                    <Code pallet={pallet}>
                        {pallet.charAt(0).toUpperCase() + pallet.slice(1)}
                    </Code>
                </p>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Code pallet="red">Red</Code>
<Code pallet="orange">Orange</Code>
<Code pallet="yellow">Yellow</Code>
<Code pallet="lime">Lime</Code>
<Code pallet="green">Green</Code>
<Code pallet="teal">Teal</Code>
<Code pallet="cyan">Cyan</Code>
<Code pallet="blue">Blue</Code>
<Code pallet="purple">Purple</Code>
<Code pallet="fuchsia">Fuchsia</Code>
<Code pallet="pink">Pink</Code>
<Code pallet="gray">Gray</Code>`}
        />

        <SectionTitle>3. Variantes</SectionTitle>

        <ExampleGrid>
            {codeVariants.map((variant) => (
                <p key={variant}>
                    <Code variant={variant}>
                        {variant.charAt(0).toUpperCase() + variant.slice(1)}
                    </Code>
                </p>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Code variant="solid">Solid</Code>
<Code variant="subtle">Subtle</Code>
<Code variant="surface">Surface</Code>`}
        />

        <SectionTitle>4. Tabela de Props</SectionTitle>

        <div className={cn('overflow-x-auto')}>
            <table
                className={cn(
                    // base
                    'border-collapse',
                    'min-w-full',
                    'text-left',
                    'text-sm',
                )}
            >
                <thead>
                    <tr className={cn('bg-gray-100')}>
                        <th
                            className={cn(
                                // base
                                'border',
                                'font-semibold',
                                'p-2',
                            )}
                        >
                            Prop
                        </th>
                        <th
                            className={cn(
                                // base
                                'border',
                                'font-semibold',
                                'p-2',
                            )}
                        >
                            Tipo
                        </th>
                        <th
                            className={cn(
                                // base
                                'border',
                                'font-semibold',
                                'p-2',
                            )}
                        >
                            Padrão
                        </th>
                        <th
                            className={cn(
                                // base
                                'border',
                                'font-semibold',
                                'p-2',
                            )}
                        >
                            Descrição
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>pallet</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>ColorPalletType</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>blue</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            Paleta de cor do código.
                        </td>
                    </tr>
                    <tr>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>variant</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>VariantType</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>subtle</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            Variante visual: solid, subtle, surface.
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>
);

export default CodeSection;
