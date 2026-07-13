import ButtonIcon from '@/shared/react-core-shared/components/buttons/button-icon';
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
import { mdiAccount, mdiBell, mdiCog, mdiHome, mdiMagnify } from '@mdi/js';

const ICONS = [
    { icon: mdiHome, label: 'Início' },
    { icon: mdiAccount, label: 'Conta' },
    { icon: mdiCog, label: 'Configurações' },
    { icon: mdiBell, label: 'Notificações' },
    { icon: mdiMagnify, label: 'Pesquisar' },
] as const;

const ButtonIconSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>Button Icon</PageTitle>

        <SectionTitle>1. Uso Simples</SectionTitle>

        <ExampleGrid>
            <ButtonIcon aria-label={'Configurações'} icon={mdiCog} />
            <ButtonIcon aria-label={'Notificações'} icon={mdiBell} />
        </ExampleGrid>

        <CodeBlock
            code={`\
<ButtonIcon aria-label="Configurações" icon={mdiCog} />

<ButtonIcon aria-label="Notificações" icon={mdiBell} />`}
        />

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

                    <ButtonIcon
                        aria-label={pallet}
                        icon={mdiCog}
                        pallet={pallet}
                    />
                </div>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<ButtonIcon aria-label="Configurações" icon={mdiCog} pallet="red" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} pallet="orange" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} pallet="yellow" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} pallet="lime" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} pallet="green" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} pallet="teal" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} pallet="cyan" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} pallet="blue" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} pallet="purple" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} pallet="fuchsia" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} pallet="pink" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} pallet="gray" />`}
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

                    <ButtonIcon
                        aria-label={variant}
                        icon={mdiCog}
                        variant={variant}
                    />
                </div>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<ButtonIcon aria-label="Configurações" icon={mdiCog} variant="solid" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} variant="subtle" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} variant="surface" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} variant="outline" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} variant="ghost" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} variant="plain" />`}
        />

        <SectionTitle>4. Ícones</SectionTitle>

        <ExampleGrid>
            {ICONS.map((item) => (
                <ButtonIcon
                    aria-label={item.label}
                    icon={item.icon}
                    key={item.icon}
                    variant={'subtle'}
                />
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<ButtonIcon aria-label="Início" icon={mdiHome} variant="subtle" />
<ButtonIcon aria-label="Conta" icon={mdiAccount} variant="subtle" />
<ButtonIcon aria-label="Configurações" icon={mdiCog} variant="subtle" />
<ButtonIcon aria-label="Notificações" icon={mdiBell} variant="subtle" />
<ButtonIcon aria-label="Pesquisar" icon={mdiMagnify} variant="subtle" />`}
        />

        <SectionTitle>5. Estados</SectionTitle>

        <ExampleGrid>
            <ButtonIcon aria-label={'Habilitado'} icon={mdiCog} />
            <ButtonIcon aria-label={'Desabilitado'} disabled icon={mdiCog} />
        </ExampleGrid>

        <CodeBlock
            code={`\
<ButtonIcon aria-label="Habilitado" icon={mdiCog} />
<ButtonIcon aria-label="Desabilitado" disabled icon={mdiCog} />`}
        />

        <SectionTitle>6. Tabela de Props</SectionTitle>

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
                            <code>icon</code>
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
                            —
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            Caminho do ícone MDI (required).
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
                            <code>size</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>number</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>1</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            Tamanho do ícone.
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

export default ButtonIconSection;
