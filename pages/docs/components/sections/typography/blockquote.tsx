import Blockquote from '@/shared/react-core-shared/components/typography/blockquote';
import type { VariantType } from '@/shared/react-core-shared/components/typography/blockquote';
import { pallets } from '@/shared/react-core-shared/pages/docs/components/constants';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';

const blockquoteVariants: VariantType[] = ['solid', 'subtle', 'surface'];

const BlockquoteSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>Blockquote</PageTitle>

        <SectionTitle>1. Uso Simples</SectionTitle>

        <ExampleGrid>
            <Blockquote>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </Blockquote>
        </ExampleGrid>

        <CodeBlock
            code={`\
<Blockquote>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
</Blockquote>`}
        />

        <SectionTitle>2. Paletas</SectionTitle>

        <ExampleGrid>
            {pallets.map((pallet) => (
                <Blockquote key={pallet} pallet={pallet}>
                    <p>{pallet.charAt(0).toUpperCase() + pallet.slice(1)}</p>
                </Blockquote>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Blockquote pallet="red">Red</Blockquote>
<Blockquote pallet="orange">Orange</Blockquote>
<Blockquote pallet="yellow">Yellow</Blockquote>
<Blockquote pallet="lime">Lime</Blockquote>
<Blockquote pallet="green">Green</Blockquote>
<Blockquote pallet="teal">Teal</Blockquote>
<Blockquote pallet="cyan">Cyan</Blockquote>
<Blockquote pallet="blue">Blue</Blockquote>
<Blockquote pallet="purple">Purple</Blockquote>
<Blockquote pallet="fuchsia">Fuchsia</Blockquote>
<Blockquote pallet="pink">Pink</Blockquote>
<Blockquote pallet="gray">Gray</Blockquote>`}
        />

        <SectionTitle>3. Variantes</SectionTitle>

        <ExampleGrid>
            {blockquoteVariants.map((variant) => (
                <Blockquote key={variant} variant={variant}>
                    <p>{variant.charAt(0).toUpperCase() + variant.slice(1)}</p>
                </Blockquote>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Blockquote variant="solid">Solid</Blockquote>
<Blockquote variant="subtle">Subtle</Blockquote>
<Blockquote variant="surface">Surface</Blockquote>`}
        />

        <SectionTitle>4. Transparente</SectionTitle>

        <ExampleGrid>
            {blockquoteVariants.map((variant) => (
                <Blockquote key={`${variant}-bg`} variant={variant}>
                    <p>
                        {variant.charAt(0).toUpperCase() + variant.slice(1)}{' '}
                        (padrão)
                    </p>
                </Blockquote>
            ))}
            {blockquoteVariants.map((variant) => (
                <Blockquote
                    key={`${variant}-transparent`}
                    transparent
                    variant={variant}
                >
                    <p>
                        {variant.charAt(0).toUpperCase() + variant.slice(1)}{' '}
                        transparent
                    </p>
                </Blockquote>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Blockquote variant="solid">Solid (padrão)</Blockquote>
<Blockquote variant="solid" transparent>Solid transparent</Blockquote>
<Blockquote variant="subtle" transparent>Subtle transparent</Blockquote>
<Blockquote variant="surface" transparent>Surface transparent</Blockquote>`}
        />

        <SectionTitle>5. Tabela de Props</SectionTitle>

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
                            Paleta de cor do blockquote.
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
                            <code>transparent</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>boolean</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>false</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            Remove o fundo do blockquote.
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

export default BlockquoteSection;
