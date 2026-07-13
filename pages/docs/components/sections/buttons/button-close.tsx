import ButtonClose from '@/shared/react-core-shared/components/buttons/button-close';
import {
    buttonVariants,
    pallets,
} from '@/shared/react-core-shared/pages/docs/components/constants';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';

const ButtonCloseSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>Button Close</PageTitle>

        <SectionTitle>1. Uso Simples</SectionTitle>

        <ExampleGrid>
            <ButtonClose />
        </ExampleGrid>

        <CodeBlock code={'<ButtonClose />'} />

        <SectionTitle>2. Paletas</SectionTitle>

        <ExampleGrid>
            {pallets.map((pallet) => (
                <div
                    className={cn(
                        // base
                        'flex',
                        'flex-col',
                        'gap-1',
                        'items-center',
                    )}
                    key={pallet}
                >
                    <span
                        className={cn(
                            // base
                            'border',
                            'border-gray-100',
                            'capitalize',
                            'mb-1',
                            'text-center',
                            'text-xs',
                            'w-full',
                        )}
                    >
                        {pallet}
                    </span>

                    <ButtonClose pallet={pallet} />
                </div>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<ButtonClose pallet="red" />
<ButtonClose pallet="orange" />
<ButtonClose pallet="yellow" />
<ButtonClose pallet="lime" />
<ButtonClose pallet="green" />
<ButtonClose pallet="teal" />
<ButtonClose pallet="cyan" />
<ButtonClose pallet="blue" />
<ButtonClose pallet="purple" />
<ButtonClose pallet="fuchsia" />
<ButtonClose pallet="pink" />
<ButtonClose pallet="gray" />`}
        />

        <SectionTitle>3. Variantes</SectionTitle>

        <ExampleGrid>
            {buttonVariants.map((variant) => (
                <div
                    className={cn(
                        // base
                        'flex',
                        'flex-col',
                        'gap-1',
                        'items-center',
                    )}
                    key={variant}
                >
                    <span
                        className={cn(
                            // base
                            'border',
                            'border-gray-100',
                            'capitalize',
                            'mb-1',
                            'text-center',
                            'text-xs',
                            'w-full',
                        )}
                    >
                        {variant}
                    </span>

                    <ButtonClose variant={variant} />
                </div>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<ButtonClose variant="solid" />
<ButtonClose variant="subtle" />
<ButtonClose variant="surface" />
<ButtonClose variant="outline" />
<ButtonClose variant="ghost" />
<ButtonClose variant="plain" />`}
        />

        <SectionTitle>4. Estados</SectionTitle>

        <ExampleGrid>
            <ButtonClose />
            <ButtonClose disabled />
        </ExampleGrid>

        <CodeBlock
            code={`\
<ButtonClose />
<ButtonClose disabled />`}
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
                            <code>aria-label</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>string</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>Close</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            Rótulo de acessibilidade.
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
                            Paleta de cor do botão.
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
                            <code>VariantButtonType</code>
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
                            Variante visual: solid, subtle, surface, outline,
                            ghost, plain.
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>
);

export default ButtonCloseSection;
