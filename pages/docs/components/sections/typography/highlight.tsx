import Highlight from '@/shared/react-core-shared/components/typography/highlight';
import type { VariantType } from '@/shared/react-core-shared/components/typography/highlight';
import { pallets } from '@/shared/react-core-shared/pages/docs/components/constants';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';

const highlightVariants: VariantType[] = ['solid', 'subtle', 'surface'];

const HighlightSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>Highlight</PageTitle>

        <SectionTitle>1. Uso Simples</SectionTitle>

        <ExampleGrid>
            <p>
                Lorem ipsum dolor sit amet,{' '}
                <Highlight>consectetur adipiscing</Highlight> elit, sed do
                eiusmod tempor incididunt ut labore.
            </p>
        </ExampleGrid>

        <CodeBlock
            code={`\
<p>
    Lorem ipsum dolor sit amet, <Highlight>consectetur adipiscing</Highlight> elit, sed do eiusmod tempor incididunt ut labore.
</p>`}
        />

        <SectionTitle>2. Paletas</SectionTitle>

        <ExampleGrid>
            {pallets.map((pallet) => (
                <p key={pallet}>
                    Texto com{' '}
                    <Highlight pallet={pallet}>
                        {pallet.charAt(0).toUpperCase() + pallet.slice(1)}
                    </Highlight>
                </p>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Highlight pallet="red">Red</Highlight>
<Highlight pallet="orange">Orange</Highlight>
<Highlight pallet="yellow">Yellow</Highlight>
<Highlight pallet="lime">Lime</Highlight>
<Highlight pallet="green">Green</Highlight>
<Highlight pallet="teal">Teal</Highlight>
<Highlight pallet="cyan">Cyan</Highlight>
<Highlight pallet="blue">Blue</Highlight>
<Highlight pallet="purple">Purple</Highlight>
<Highlight pallet="fuchsia">Fuchsia</Highlight>
<Highlight pallet="pink">Pink</Highlight>
<Highlight pallet="gray">Gray</Highlight>`}
        />

        <SectionTitle>3. Variantes</SectionTitle>

        <ExampleGrid>
            {highlightVariants.map((variant) => (
                <p key={variant}>
                    Texto com{' '}
                    <Highlight variant={variant}>
                        {variant.charAt(0).toUpperCase() + variant.slice(1)}
                    </Highlight>
                </p>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Highlight variant="solid">Solid</Highlight>
<Highlight variant="subtle">Subtle</Highlight>
<Highlight variant="surface">Surface</Highlight>`}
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
                            Paleta de cor do highlight.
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

export default HighlightSection;
