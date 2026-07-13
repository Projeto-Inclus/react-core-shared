import Kbd from '@/shared/react-core-shared/components/typography/kbd';
import type { VariantType } from '@/shared/react-core-shared/components/typography/kbd';
import { pallets } from '@/shared/react-core-shared/pages/docs/components/constants';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';

const kbdVariants: VariantType[] = ['solid', 'subtle', 'surface'];

const KbdSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>Kbd</PageTitle>

        <SectionTitle>1. Uso Simples</SectionTitle>

        <ExampleGrid>
            <p>
                Pressione <Kbd>Ctrl + C</Kbd> para copiar.
            </p>
        </ExampleGrid>

        <CodeBlock
            code={`\
<p>
    Pressione <Kbd>Ctrl + C</Kbd> para copiar.
</p>`}
        />

        <SectionTitle>2. Paletas</SectionTitle>

        <ExampleGrid>
            {pallets.map((pallet) => (
                <p key={pallet}>
                    <Kbd pallet={pallet}>
                        {pallet.charAt(0).toUpperCase() + pallet.slice(1)}
                    </Kbd>
                </p>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Kbd pallet="red">Red</Kbd>
<Kbd pallet="orange">Orange</Kbd>
<Kbd pallet="yellow">Yellow</Kbd>
<Kbd pallet="lime">Lime</Kbd>
<Kbd pallet="green">Green</Kbd>
<Kbd pallet="teal">Teal</Kbd>
<Kbd pallet="cyan">Cyan</Kbd>
<Kbd pallet="blue">Blue</Kbd>
<Kbd pallet="purple">Purple</Kbd>
<Kbd pallet="fuchsia">Fuchsia</Kbd>
<Kbd pallet="pink">Pink</Kbd>
<Kbd pallet="gray">Gray</Kbd>`}
        />

        <SectionTitle>3. Variantes</SectionTitle>

        <ExampleGrid>
            {kbdVariants.map((variant) => (
                <p key={variant}>
                    <Kbd variant={variant}>
                        {variant.charAt(0).toUpperCase() + variant.slice(1)}
                    </Kbd>
                </p>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Kbd variant="solid">Solid</Kbd>
<Kbd variant="subtle">Subtle</Kbd>
<Kbd variant="surface">Surface</Kbd>`}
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
                            Paleta de cor do kbd.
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

export default KbdSection;
