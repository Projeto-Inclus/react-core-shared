import Button from '@/shared/react-core-shared/components/buttons/button';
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

const ButtonSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>Button</PageTitle>

        <SectionTitle>1. Uso Simples</SectionTitle>

        <ExampleGrid>
            <Button>Clique aqui</Button>
        </ExampleGrid>

        <CodeBlock code={'<Button>Clique aqui</Button>'} />

        <SectionTitle>2. Paletas</SectionTitle>

        <ExampleGrid>
            {pallets.map((pallet) => (
                <Button key={pallet} pallet={pallet}>
                    {pallet.charAt(0).toUpperCase() + pallet.slice(1)}
                </Button>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Button pallet="red">Red</Button>
<Button pallet="orange">Orange</Button>
<Button pallet="yellow">Yellow</Button>
<Button pallet="lime">Lime</Button>
<Button pallet="green">Green</Button>
<Button pallet="teal">Teal</Button>
<Button pallet="cyan">Cyan</Button>
<Button pallet="blue">Blue</Button>
<Button pallet="purple">Purple</Button>
<Button pallet="fuchsia">Fuchsia</Button>
<Button pallet="pink">Pink</Button>
<Button pallet="gray">Gray</Button>`}
        />

        <SectionTitle>3. Variantes</SectionTitle>

        <ExampleGrid>
            {buttonVariants.map((variant) => (
                <Button key={variant} variant={variant}>
                    {variant.charAt(0).toUpperCase() + variant.slice(1)}
                </Button>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Button variant="solid">Solid</Button>
<Button variant="subtle">Subtle</Button>
<Button variant="surface">Surface</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="plain">Plain</Button>`}
        />

        <SectionTitle>4. Estados</SectionTitle>

        <ExampleGrid>
            <Button>Habilitado</Button>
            <Button disabled>Desabilitado</Button>
        </ExampleGrid>

        <CodeBlock
            code={`\
<Button>Habilitado</Button>
<Button disabled>Desabilitado</Button>`}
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
                            <code>children</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>ReactNode</code>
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
                            Conteúdo do botão.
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

export default ButtonSection;
