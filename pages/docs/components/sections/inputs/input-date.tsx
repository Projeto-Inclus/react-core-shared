import InputDate from '@/shared/react-core-shared/components/inputs/input-date';
import { fieldVariants } from '@/shared/react-core-shared/pages/docs/components/constants';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';

const InputDateSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>InputDate</PageTitle>

        <SectionTitle>1. Uso Simples</SectionTitle>

        <ExampleGrid>
            <InputDate label={'Data'} />
        </ExampleGrid>

        <CodeBlock code={'<InputDate label="Data" />'} />

        <SectionTitle>2. Variantes</SectionTitle>

        <ExampleGrid>
            {fieldVariants.map((variant) => (
                <InputDate
                    key={variant}
                    label={variant.charAt(0).toUpperCase() + variant.slice(1)}
                    variant={variant}
                />
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputDate label="Subtle" variant="subtle" />
<InputDate label="Outline" variant="outline" />
<InputDate label="Flushed" variant="flushed" />`}
        />

        <SectionTitle>3. Props (obrigatório, erro, desabilitado)</SectionTitle>

        <ExampleGrid>
            <InputDate label={'Normal'} />

            <InputDate label={'Obrigatório'} required />

            <InputDate error={'Mensagem de erro'} label={'Erro'} />

            <InputDate disabled label={'Desabilitado'} />

            <InputDate disabled label={'Obrigatório + Desabilitado'} required />

            <InputDate
                disabled
                error={'Mensagem de erro'}
                label={'Erro + Desabilitado'}
            />
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputDate label="Normal" />
<InputDate label="Obrigatório" required />
<InputDate error="Mensagem de erro" label="Erro" />
<InputDate disabled label="Desabilitado" />
<InputDate disabled label="Obrigatório + Desabilitado" required />
<InputDate disabled error="Mensagem de erro" label="Erro + Desabilitado" />`}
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
                            <code>error</code>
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
                            Mensagem de erro.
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
                            Rótulo do campo.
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
                            <code>FieldVariant</code>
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
                            Variante visual: subtle, outline, flushed.
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>
);

export default InputDateSection;
