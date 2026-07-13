import InputText from '@/shared/react-core-shared/components/inputs/input-text';
import { fieldVariants } from '@/shared/react-core-shared/pages/docs/components/constants';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';

const InputTextSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>Input</PageTitle>

        <SectionTitle>1. Uso Simples</SectionTitle>

        <ExampleGrid>
            <InputText label={'Nome'} placeholder={'Digite seu nome'} />
        </ExampleGrid>

        <CodeBlock
            code={'<InputText label="Nome" placeholder="Digite seu nome" />'}
        />

        <SectionTitle>2. Variantes</SectionTitle>

        <ExampleGrid>
            {fieldVariants.map((variant) => (
                <InputText
                    key={variant}
                    label={variant.charAt(0).toUpperCase() + variant.slice(1)}
                    placeholder={'texto'}
                    variant={variant}
                />
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputText label="Subtle" placeholder="texto" variant="subtle" />
<InputText label="Outline" placeholder="texto" variant="outline" />
<InputText label="Flushed" placeholder="texto" variant="flushed" />`}
        />

        <SectionTitle>3. Props (obrigatório, erro, desabilitado)</SectionTitle>

        <ExampleGrid>
            <InputText label={'Normal'} placeholder={'normal'} />

            <InputText
                label={'Obrigatório'}
                placeholder={'obrigatório'}
                required
            />

            <InputText
                error={'Mensagem de erro'}
                label={'Erro'}
                placeholder={'erro'}
            />

            <InputText
                disabled
                label={'Desabilitado'}
                placeholder={'desabilitado'}
            />

            <InputText
                disabled
                label={'Obrigatório + Desabilitado'}
                placeholder={'obrigatório desabilitado'}
                required
            />

            <InputText
                disabled
                error={'Mensagem de erro'}
                label={'Erro + Desabilitado'}
                placeholder={'erro desabilitado'}
            />
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputText label="Normal" placeholder="normal" />
<InputText label="Obrigatório" placeholder="obrigatório" required />
<InputText error="Mensagem de erro" label="Erro" placeholder="erro" />
<InputText disabled label="Desabilitado" placeholder="desabilitado" />
<InputText disabled label="Obrigatório + Desabilitado" placeholder="obrigatório desabilitado" required />
<InputText disabled error="Mensagem de erro" label="Erro + Desabilitado" placeholder="erro desabilitado" />`}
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

export default InputTextSection;
