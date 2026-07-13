import ButtonToggle from '@/shared/react-core-shared/components/buttons/button-toggle';
import { pallets } from '@/shared/react-core-shared/pages/docs/components/constants';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';
import { useState } from 'react';

const ButtonToggleSection = () => {
    const [controlled, setControlled] = useState(false);

    return (
        <section
            className={cn(
                // base
                'flex',
                'flex-col',
                'gap-4',
            )}
        >
            <PageTitle>Button Toggle</PageTitle>

            <SectionTitle>1. Uso Simples (não-controlado)</SectionTitle>

            <ExampleGrid>
                <ButtonToggle>Alternar</ButtonToggle>
            </ExampleGrid>

            <CodeBlock code={'<ButtonToggle>Alternar</ButtonToggle>'} />

            <SectionTitle>2. Controlado</SectionTitle>

            <ExampleGrid>
                <ButtonToggle onChange={setControlled} pressed={controlled}>
                    {controlled ? 'LIGADO' : 'DESLIGADO'}
                </ButtonToggle>
            </ExampleGrid>

            <CodeBlock
                code={`\
const [pressed, setPressed] = useState(false);

<ButtonToggle
    onChange={setPressed}
    pressed={pressed}
>
    {pressed ? 'LIGADO' : 'DESLIGADO'}
</ButtonToggle>`}
            />

            <SectionTitle>3. Paletas</SectionTitle>

            <ExampleGrid>
                {pallets.map((pallet) => (
                    <ButtonToggle defaultPressed key={pallet} pallet={pallet}>
                        {pallet.charAt(0).toUpperCase() + pallet.slice(1)}
                    </ButtonToggle>
                ))}
            </ExampleGrid>

            <CodeBlock
                code={`\
<ButtonToggle defaultPressed pallet="red">Red</ButtonToggle>
<ButtonToggle defaultPressed pallet="orange">Orange</ButtonToggle>
<ButtonToggle defaultPressed pallet="yellow">Yellow</ButtonToggle>
<ButtonToggle defaultPressed pallet="lime">Lime</ButtonToggle>
<ButtonToggle defaultPressed pallet="green">Green</ButtonToggle>
<ButtonToggle defaultPressed pallet="teal">Teal</ButtonToggle>
<ButtonToggle defaultPressed pallet="cyan">Cyan</ButtonToggle>
<ButtonToggle defaultPressed pallet="blue">Blue</ButtonToggle>
<ButtonToggle defaultPressed pallet="purple">Purple</ButtonToggle>
<ButtonToggle defaultPressed pallet="fuchsia">Fuchsia</ButtonToggle>
<ButtonToggle defaultPressed pallet="pink">Pink</ButtonToggle>
<ButtonToggle defaultPressed pallet="gray">Gray</ButtonToggle>`}
            />

            <SectionTitle>4. Estados</SectionTitle>

            <ExampleGrid>
                <ButtonToggle>Não pressionado</ButtonToggle>
                <ButtonToggle defaultPressed>Pressionado</ButtonToggle>
                <ButtonToggle disabled>Desabilitado</ButtonToggle>
            </ExampleGrid>

            <CodeBlock
                code={`\
<ButtonToggle>Não pressionado</ButtonToggle>
<ButtonToggle defaultPressed>Pressionado</ButtonToggle>
<ButtonToggle disabled>Desabilitado</ButtonToggle>`}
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
                                <code>defaultPressed</code>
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
                                Estado pressionado inicial.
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
                                <code>onChange</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                <code>{'(pressed: boolean) => void'}</code>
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
                                Callback ao alternar estado.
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
                                <code>pressed</code>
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
                                —
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                Estado pressionado (modo controlado).
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default ButtonToggleSection;
