import Codeblock from '@/shared/react-core-shared/components/typography/code_block';
import type { VariantType } from '@/shared/react-core-shared/components/typography/code_block';
import { pallets } from '@/shared/react-core-shared/pages/docs/components/constants';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';

const codeblockVariants: VariantType[] = ['solid', 'subtle', 'surface'];

const CodeblockSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>Codeblock</PageTitle>

        <SectionTitle>1. Uso Simples</SectionTitle>

        <ExampleGrid>
            <Codeblock>
                {`const greeting = 'Hello, World!';
console.log(greeting);`}
            </Codeblock>
        </ExampleGrid>

        <CodeBlock
            code={
                "<Codeblock>\n    const greeting = 'Hello, World!';\n    console.log(greeting);\n</Codeblock>"
            }
        />

        <SectionTitle>2. Paletas</SectionTitle>

        <ExampleGrid>
            {pallets.map((pallet) => (
                <Codeblock key={pallet} pallet={pallet}>
                    {`// ${pallet.charAt(0).toUpperCase() + pallet.slice(1)}
console.log('exemplo');`}
                </Codeblock>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Codeblock pallet="red">// Red...</Codeblock>
<Codeblock pallet="orange">// Orange...</Codeblock>
<Codeblock pallet="yellow">// Yellow...</Codeblock>
<Codeblock pallet="lime">// Lime...</Codeblock>
<Codeblock pallet="green">// Green...</Codeblock>
<Codeblock pallet="teal">// Teal...</Codeblock>
<Codeblock pallet="cyan">// Cyan...</Codeblock>
<Codeblock pallet="blue">// Blue...</Codeblock>
<Codeblock pallet="purple">// Purple...</Codeblock>
<Codeblock pallet="fuchsia">// Fuchsia...</Codeblock>
<Codeblock pallet="pink">// Pink...</Codeblock>
<Codeblock pallet="gray">// Gray...</Codeblock>`}
        />

        <SectionTitle>3. Variantes</SectionTitle>

        <ExampleGrid>
            {codeblockVariants.map((variant) => (
                <Codeblock key={variant} variant={variant}>
                    {`// ${variant.charAt(0).toUpperCase() + variant.slice(1)}
console.log('exemplo');`}
                </Codeblock>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Codeblock variant="solid">// Solid...</Codeblock>
<Codeblock variant="subtle">// Subtle...</Codeblock>
<Codeblock variant="surface">// Surface...</Codeblock>`}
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
                            Paleta de cor do codeblock.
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
                            <code>solid</code>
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

export default CodeblockSection;
