import InputSelect from '@/shared/react-core-shared/components/inputs/input-select';
import { fieldVariants } from '@/shared/react-core-shared/pages/docs/components/constants';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';

const InputSelectSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>Select</PageTitle>

        <SectionTitle>1. Uso Simples</SectionTitle>

        <ExampleGrid>
            <InputSelect
                label={'Estado'}
                placeholder={'Selecione um estado...'}
            >
                <option value={'ac'}>Acre</option>
                <option value={'al'}>Alagoas</option>
                <option value={'am'}>Amazonas</option>
                <option value={'ap'}>Amapá</option>
                <option value={'ba'}>Bahia</option>
                <option value={'ce'}>Ceará</option>
                <option value={'df'}>Distrito Federal</option>
                <option value={'es'}>Espírito Santo</option>
                <option value={'go'}>Goiás</option>
                <option value={'ma'}>Maranhão</option>
                <option value={'mg'}>Minas Gerais</option>
                <option value={'ms'}>Mato Grosso do Sul</option>
                <option value={'mt'}>Mato Grosso</option>
                <option value={'pa'}>Pará</option>
                <option value={'pb'}>Paraíba</option>
                <option value={'pe'}>Pernambuco</option>
                <option value={'pi'}>Piauí</option>
                <option value={'pr'}>Paraná</option>
                <option value={'rj'}>Rio de Janeiro</option>
                <option value={'rn'}>Rio Grande do Norte</option>
                <option value={'ro'}>Rondônia</option>
                <option value={'rr'}>Roraima</option>
                <option value={'rs'}>Rio Grande do Sul</option>
                <option value={'sc'}>Santa Catarina</option>
                <option value={'se'}>Sergipe</option>
                <option value={'sp'}>São Paulo</option>
                <option value={'to'}>Tocantins</option>
            </InputSelect>
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputSelect label="Estado" placeholder="Selecione um estado...">
    <option value="ac">Acre</option>
    <option value="al">Alagoas</option>
    <option value="am">Amazonas</option>
    <option value="ap">Amapá</option>
    <option value="ba">Bahia</option>
    <option value="ce">Ceará</option>
    <option value="df">Distrito Federal</option>
    <option value="es">Espírito Santo</option>
    <option value="go">Goiás</option>
    <option value="ma">Maranhão</option>
    <option value="mg">Minas Gerais</option>
    <option value="ms">Mato Grosso do Sul</option>
    <option value="mt">Mato Grosso</option>
    <option value="pa">Pará</option>
    <option value="pb">Paraíba</option>
    <option value="pe">Pernambuco</option>
    <option value="pi">Piauí</option>
    <option value="pr">Paraná</option>
    <option value="rj">Rio de Janeiro</option>
    <option value="rn">Rio Grande do Norte</option>
    <option value="ro">Rondônia</option>
    <option value="rr">Roraima</option>
    <option value="rs">Rio Grande do Sul</option>
    <option value="sc">Santa Catarina</option>
    <option value="se">Sergipe</option>
    <option value="sp">São Paulo</option>
    <option value="to">Tocantins</option>
</InputSelect>`}
        />

        <SectionTitle>2. Variantes</SectionTitle>

        <ExampleGrid>
            {fieldVariants.map((variant) => (
                <InputSelect
                    key={variant}
                    label={variant.charAt(0).toUpperCase() + variant.slice(1)}
                    placeholder={'Selecione...'}
                    variant={variant}
                >
                    <option value={'1'}>Opção 1</option>
                    <option value={'2'}>Opção 2</option>
                </InputSelect>
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputSelect label="Subtle" placeholder="Selecione..." variant="subtle">
    <option value="1">Opção 1</option>
    <option value="2">Opção 2</option>
</InputSelect>
<InputSelect label="Outline" placeholder="Selecione..." variant="outline">
    <option value="1">Opção 1</option>
    <option value="2">Opção 2</option>
</InputSelect>
<InputSelect label="Flushed" placeholder="Selecione..." variant="flushed">
    <option value="1">Opção 1</option>
    <option value="2">Opção 2</option>
</InputSelect>`}
        />

        <SectionTitle>3. Props (obrigatório, erro, desabilitado)</SectionTitle>

        <ExampleGrid>
            <InputSelect label={'Normal'} placeholder={'Selecione...'}>
                <option value={'1'}>Opção 1</option>
            </InputSelect>

            <InputSelect
                label={'Obrigatório'}
                placeholder={'Selecione...'}
                required
            >
                <option value={'1'}>Opção 1</option>
            </InputSelect>

            <InputSelect
                error={'Mensagem de erro'}
                label={'Erro'}
                placeholder={'Selecione...'}
            >
                <option value={'1'}>Opção 1</option>
            </InputSelect>

            <InputSelect
                disabled
                label={'Desabilitado'}
                placeholder={'Selecione...'}
            >
                <option value={'1'}>Opção 1</option>
            </InputSelect>

            <InputSelect
                disabled
                label={'Obrigatório + Desabilitado'}
                placeholder={'Selecione...'}
                required
            >
                <option value={'1'}>Opção 1</option>
            </InputSelect>

            <InputSelect
                disabled
                error={'Mensagem de erro'}
                label={'Erro + Desabilitado'}
                placeholder={'Selecione...'}
            >
                <option value={'1'}>Opção 1</option>
            </InputSelect>
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputSelect label="Normal" placeholder="Selecione...">
    <option value="1">Opção 1</option>
</InputSelect>
<InputSelect label="Obrigatório" placeholder="Selecione..." required>
    <option value="1">Opção 1</option>
</InputSelect>
<InputSelect error="Mensagem de erro" label="Erro" placeholder="Selecione...">
    <option value="1">Opção 1</option>
</InputSelect>
<InputSelect disabled label="Desabilitado" placeholder="Selecione...">
    <option value="1">Opção 1</option>
</InputSelect>
<InputSelect disabled label="Obrigatório + Desabilitado" placeholder="Selecione..." required>
    <option value="1">Opção 1</option>
</InputSelect>
<InputSelect disabled error="Mensagem de erro" label="Erro + Desabilitado" placeholder="Selecione...">
    <option value="1">Opção 1</option>
</InputSelect>`}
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
                            <code>placeholder</code>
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
                            Texto exibido como placeholder.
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

export default InputSelectSection;
