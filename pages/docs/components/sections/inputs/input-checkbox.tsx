import InputCheckbox from '@/shared/react-core-shared/components/inputs/input-checkbox';
import { pallets } from '@/shared/react-core-shared/pages/docs/components/constants';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';

const checkboxVariants = ['solid', 'subtle', 'surface', 'outline'] as const;

const InputCheckboxSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>Checkbox</PageTitle>

        <SectionTitle>1. Uso Simples</SectionTitle>

        <ExampleGrid>
            <InputCheckbox label={'Opção'} />
        </ExampleGrid>

        <CodeBlock code={'<InputCheckbox label="Opção" />'} />

        <SectionTitle>2. Paletas</SectionTitle>

        <ExampleGrid>
            {pallets.map((pallet) => (
                <InputCheckbox
                    defaultChecked
                    key={pallet}
                    label={pallet.at(0)?.toUpperCase() + pallet.slice(1)}
                    pallet={pallet}
                />
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputCheckbox defaultChecked label="Red" pallet="red" />
<InputCheckbox defaultChecked label="Orange" pallet="orange" />
<InputCheckbox defaultChecked label="Yellow" pallet="yellow" />
<InputCheckbox defaultChecked label="Lime" pallet="lime" />
<InputCheckbox defaultChecked label="Green" pallet="green" />
<InputCheckbox defaultChecked label="Teal" pallet="teal" />
<InputCheckbox defaultChecked label="Cyan" pallet="cyan" />
<InputCheckbox defaultChecked label="Blue" pallet="blue" />
<InputCheckbox defaultChecked label="Purple" pallet="purple" />
<InputCheckbox defaultChecked label="Fuchsia" pallet="fuchsia" />
<InputCheckbox defaultChecked label="Pink" pallet="pink" />
<InputCheckbox defaultChecked label="Gray" pallet="gray" />`}
        />

        <SectionTitle>3. Variantes</SectionTitle>

        <ExampleGrid>
            {checkboxVariants.map((variant) => (
                <InputCheckbox
                    defaultChecked
                    key={variant}
                    label={variant.at(0)?.toUpperCase() + variant.slice(1)}
                    variant={variant}
                />
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputCheckbox defaultChecked label="Solid" variant="solid" />
<InputCheckbox defaultChecked label="Subtle" variant="subtle" />
<InputCheckbox defaultChecked label="Surface" variant="surface" />
<InputCheckbox defaultChecked label="Outline" variant="outline" />`}
        />

        <SectionTitle>4. Estados</SectionTitle>

        <ExampleGrid>
            <InputCheckbox defaultChecked label={'Habilitado'} />
            <InputCheckbox defaultChecked disabled label={'Desabilitado'} />
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputCheckbox defaultChecked label="Habilitado" />
<InputCheckbox defaultChecked disabled label="Desabilitado" />`}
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
                            <code>label</code>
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
                            Texto ao lado do checkbox.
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
                            Paleta de cor do checkbox.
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
                            <code>VariantCheckboxType</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>outline</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            Variante visual: outline, solid, subtle, surface.
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>
);

export default InputCheckboxSection;
