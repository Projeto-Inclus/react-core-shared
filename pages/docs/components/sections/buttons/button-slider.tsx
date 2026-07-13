import ButtonSlider from '@/shared/react-core-shared/components/buttons/button-slider';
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
import { useState } from 'react';

const ITEMS = [
    { id: 'day', label: 'Dia' },
    { id: 'week', label: 'Semana' },
    { id: 'month', label: 'Mês' },
    { id: 'year', label: 'Ano' },
] as const;

const VERTICAL_ITEMS = [
    { id: 'small', label: 'Pequeno' },
    { id: 'medium', label: 'Médio' },
    { id: 'large', label: 'Grande' },
] as const;

const ButtonSliderSection = () => {
    const [activeControlled, setActiveControlled] = useState<string>('month');

    return (
        <section
            className={cn(
                // base
                'flex',
                'flex-col',
                'gap-4',
            )}
        >
            <PageTitle>Button Slider</PageTitle>

            <SectionTitle>1. Uso Simples (não-controlado)</SectionTitle>

            <ExampleGrid>
                <ButtonSlider items={ITEMS} />
            </ExampleGrid>

            <CodeBlock
                code={`\
const ITEMS = [
    { id: 'day', label: 'Dia' },
    { id: 'week', label: 'Semana' },
    { id: 'month', label: 'Mês' },
    { id: 'year', label: 'Ano' },
];

<ButtonSlider items={ITEMS} />`}
            />

            <SectionTitle>2. Controlado</SectionTitle>

            <ExampleGrid>
                <ButtonSlider
                    activeId={activeControlled}
                    items={ITEMS}
                    onChange={setActiveControlled}
                />
            </ExampleGrid>

            <CodeBlock
                code={`\
const [active, setActive] = useState('month');

<ButtonSlider
    activeId={active}
    items={ITEMS}
    onChange={setActive}
/>`}
            />

            <SectionTitle>3. Vertical</SectionTitle>

            <ExampleGrid>
                <ButtonSlider direction={'vertical'} items={VERTICAL_ITEMS} />
            </ExampleGrid>

            <CodeBlock
                code={`\
const ITEMS = [
    { id: 'small', label: 'Pequeno' },
    { id: 'medium', label: 'Médio' },
    { id: 'large', label: 'Grande' },
];

<ButtonSlider
    direction="vertical"
    items={ITEMS}
/>`}
            />

            <SectionTitle>4. Paletas</SectionTitle>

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

                        <ButtonSlider
                            defaultActiveId={'day'}
                            items={ITEMS}
                            pallet={pallet}
                        />
                    </div>
                ))}
            </ExampleGrid>

            <CodeBlock
                code={`\
<ButtonSlider defaultActiveId="day" items={ITEMS} pallet="red" />
<ButtonSlider defaultActiveId="day" items={ITEMS} pallet="orange" />
<ButtonSlider defaultActiveId="day" items={ITEMS} pallet="yellow" />
<ButtonSlider defaultActiveId="day" items={ITEMS} pallet="lime" />
<ButtonSlider defaultActiveId="day" items={ITEMS} pallet="green" />
<ButtonSlider defaultActiveId="day" items={ITEMS} pallet="teal" />
<ButtonSlider defaultActiveId="day" items={ITEMS} pallet="cyan" />
<ButtonSlider defaultActiveId="day" items={ITEMS} pallet="blue" />
<ButtonSlider defaultActiveId="day" items={ITEMS} pallet="purple" />
<ButtonSlider defaultActiveId="day" items={ITEMS} pallet="fuchsia" />
<ButtonSlider defaultActiveId="day" items={ITEMS} pallet="pink" />
<ButtonSlider defaultActiveId="day" items={ITEMS} pallet="gray" />`}
            />

            <SectionTitle>5. Variantes</SectionTitle>

            <ExampleGrid>
                {buttonVariants
                    .filter((v) => v !== 'plain')
                    .map((variant) => (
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

                            <ButtonSlider
                                defaultActiveId={'day'}
                                items={ITEMS}
                                variant={variant}
                            />
                        </div>
                    ))}
            </ExampleGrid>

            <CodeBlock
                code={`\
<ButtonSlider defaultActiveId="day" items={ITEMS} variant="solid" />
<ButtonSlider defaultActiveId="day" items={ITEMS} variant="subtle" />
<ButtonSlider defaultActiveId="day" items={ITEMS} variant="surface" />
<ButtonSlider defaultActiveId="day" items={ITEMS} variant="outline" />
<ButtonSlider defaultActiveId="day" items={ITEMS} variant="ghost" />`}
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
                                <code>items</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                <code>{'SliderItem<T>[]'}</code>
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
                                Lista de itens do slider (required).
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
                                <code>activeId</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                <code>T</code>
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
                                Item ativo (modo controlado).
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
                                <code>className</code>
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
                                Classes adicionais.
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
                                <code>defaultActiveId</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                <code>T</code>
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
                                Item ativo inicial (modo não-controlado).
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
                                <code>direction</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                <code>DirectionType</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                <code>horizontal</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                Direção: horizontal ou vertical.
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
                                <code>{'(id: T) => void'}</code>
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
                                Callback ao selecionar item.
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
                                Paleta de cor do slider.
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
                                <code>VariantSliderType</code>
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
                                Variante visual: solid, subtle, surface,
                                outline, ghost.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default ButtonSliderSection;
