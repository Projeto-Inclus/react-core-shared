import InputPassword from '@/shared/react-core-shared/components/inputs/input-password';
import { fieldVariants } from '@/shared/react-core-shared/pages/docs/components/constants';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';

const InputPasswordSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>Input Password</PageTitle>

        <SectionTitle>1. Uso Simples</SectionTitle>

        <ExampleGrid>
            <InputPassword label={'Senha'} placeholder={'Digite sua senha'} />
        </ExampleGrid>

        <CodeBlock
            code={
                '<InputPassword label="Senha" placeholder="Digite sua senha" />'
            }
        />

        <SectionTitle>2. Variantes</SectionTitle>

        <ExampleGrid>
            {fieldVariants.map((variant) => (
                <InputPassword
                    key={variant}
                    label={variant.charAt(0).toUpperCase() + variant.slice(1)}
                    placeholder={'senha'}
                    variant={variant}
                />
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputPassword label="Subtle" placeholder="senha" variant="subtle" />
<InputPassword label="Outline" placeholder="senha" variant="outline" />
<InputPassword label="Flushed" placeholder="senha" variant="flushed" />`}
        />

        <SectionTitle>3. Props (obrigatório, erro, desabilitado)</SectionTitle>

        <ExampleGrid>
            <InputPassword label={'Normal'} placeholder={'normal'} />

            <InputPassword
                label={'Obrigatório'}
                placeholder={'obrigatório'}
                required
            />

            <InputPassword
                error={'Mensagem de erro'}
                label={'Erro'}
                placeholder={'erro'}
            />

            <InputPassword
                disabled
                label={'Desabilitado'}
                placeholder={'desabilitado'}
            />

            <InputPassword
                disabled
                label={'Obrigatório + Desabilitado'}
                placeholder={'obrigatório desabilitado'}
                required
            />

            <InputPassword
                disabled
                error={'Mensagem de erro'}
                label={'Erro + Desabilitado'}
                placeholder={'erro desabilitado'}
            />
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputPassword label="Normal" placeholder="normal" />
<InputPassword label="Obrigatório" placeholder="obrigatório" required />
<InputPassword error="Mensagem de erro" label="Erro" placeholder="erro" />
<InputPassword disabled label="Desabilitado" placeholder="desabilitado" />
<InputPassword disabled label="Obrigatório + Desabilitado" placeholder="obrigatório desabilitado" required />
<InputPassword disabled error="Mensagem de erro" label="Erro + Desabilitado" placeholder="erro desabilitado" />`}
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

export default InputPasswordSection;
