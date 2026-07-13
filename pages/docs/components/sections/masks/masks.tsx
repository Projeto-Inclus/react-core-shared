import InputText from '@/shared/react-core-shared/components/inputs/input-text';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';

const registryMasks = [
    { example: '01.010-010', key: 'cep', pattern: 'xx.xxx-xxx' },
    {
        example: '00.000.000/0000-00',
        key: 'cnpj',
        pattern: 'xx.xxx.xxx/xxxx-xx',
    },
    { example: '000.000.000-00', key: 'cpf', pattern: 'xxx.xxx.xxx-xx' },
    {
        example: '000.000.000-00',
        key: 'cpf_cnpj',
    },
    {
        example: '0300 123 4567',
        key: 'fone_0300_0800',
        pattern: 'xxxx xxx xxxx',
    },
    { example: '1234-5678', key: 'fone_8_digitos', pattern: 'xxxx-xxxx' },
    { example: '9 1234-5678', key: 'fone_9_digitos', pattern: 'x xxxx-xxxx' },
    {
        example: '(11) 1234-5678',
        key: 'fone_ddd_8_digitos',
        pattern: '(xx) xxxx-xxxx',
    },
    {
        example: '(11) 9 1234-5678',
        key: 'fone_ddd_9_digitos',
        pattern: '(xx) x xxxx-xxxx',
    },
] as const;

const MaskSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>Masks</PageTitle>

        <SectionTitle>1. Registry Masks</SectionTitle>

        <p
            className={cn(
                // base
                'text-gray-600',
                'text-sm',
            )}
        >
            Use <code>mask</code> com a chave do registro. O placeholder é
            gerado automaticamente a partir do padrão.
        </p>

        <ExampleGrid>
            {registryMasks.map((mask) => (
                <InputText
                    key={mask.key}
                    label={mask.key}
                    mask={mask.key}
                    placeholder={mask.example}
                />
            ))}
        </ExampleGrid>

        <SectionTitle>2. Number Masks</SectionTitle>

        <p
            className={cn(
                // base
                'text-gray-600',
                'text-sm',
            )}
        >
            Duas máscaras numéricas: <code>numero</code> (inteiro puro) e{' '}
            <code>decimal</code> (formatável).
        </p>

        <SectionTitle>2.1. numero</SectionTitle>

        <p
            className={cn(
                // base
                'text-gray-600',
                'text-sm',
            )}
        >
            Aceita apenas dígitos, sem formatação.
        </p>

        <ExampleGrid>
            <InputText label={'Numero'} mask={'numero'} placeholder={'0'} />
            <InputText
                label={'Numero com prefixo'}
                mask={'numero'}
                placeholder={'0'}
                prefix={'# '}
            />
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputText label="Numero" mask="numero" />
<InputText label="Numero com prefixo" mask="numero" prefix="# " />`}
        />

        <SectionTitle>2.2. decimal</SectionTitle>

        <p
            className={cn(
                // base
                'text-gray-600',
                'text-sm',
            )}
        >
            Formatação numérica configurável via props.
        </p>

        <SectionTitle>Padrão (BR)</SectionTitle>

        <ExampleGrid>
            <InputText label={'Decimal'} mask={'decimal'} />
            <InputText label={'Moeda BR'} mask={'decimal'} prefix={'R$ '} />
            <InputText decimals={0} label={'Inteiro'} mask={'decimal'} />
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputText label="Decimal" mask="decimal" />
<InputText label="Moeda BR" mask="decimal" prefix="R$ " />
<InputText label="Inteiro" mask="decimal" decimals={0} />`}
        />

        <SectionTitle>Formato EN</SectionTitle>

        <ExampleGrid>
            <InputText label={'Decimal'} mask={'decimal'} separator={'.'} />
            <InputText
                label={'Dollar'}
                mask={'decimal'}
                prefix={'$ '}
                separator={'.'}
            />
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputText label="Decimal" mask="decimal" separator="." />
<InputText label="Dollar" mask="decimal" prefix="$ " separator="." />`}
        />

        <SectionTitle>3. Prefix / Suffix</SectionTitle>

        <p
            className={cn(
                // base
                'text-gray-600',
                'text-sm',
            )}
        >
            <code>prefix</code> e <code>suffix</code> funcionam com qualquer{' '}
            <code>mask</code>. São puramente visuais — não fazem parte do valor
            do input. O espaçamento interno é calculado automaticamente de
            acordo com o conteúdo.
        </p>

        <ExampleGrid>
            <InputText
                label={'CNPJ com prefixo'}
                mask={'cnpj'}
                prefix={'CNPJ: '}
            />
            <InputText
                label={'Telefone com sufixo'}
                mask={'fone_ddd_9_digitos'}
                suffix={' (celular)'}
            />
            <InputText
                label={'CPF com prefixo e sufixo'}
                mask={'cpf'}
                prefix={'CPF: '}
                suffix={' (físico)'}
            />
            <InputText
                label={'Decimal completo'}
                mask={'decimal'}
                prefix={'R$ '}
                suffix={' br'}
            />
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputText label="CNPJ com prefixo" mask="cnpj" prefix="CNPJ: " />
<InputText label="Telefone com sufixo" mask="fone_ddd_9_digitos" suffix=" (celular)" />
<InputText label="CPF com prefixo e sufixo" mask="cpf" prefix="CPF: " suffix=" (físico)" />
<InputText label="Decimal completo" mask="decimal" prefix="R$ " suffix=" br" />`}
        />

        <SectionTitle>4. Props Table</SectionTitle>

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
                            <code>mask</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>MaskKey</code>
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
                            Chave do registro ou 'numero'/'decimal'.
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
                            <code>decimals</code>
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
                            <code>2</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            Quantidade de casas decimais (decimal).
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
                            <code>separator</code>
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
                            <code>,</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            Separador decimal. O milhar é automaticamente o
                            oposto.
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
                            <code>prefix</code>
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
                            Texto visual antes do valor (dentro do input).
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
                            <code>suffix</code>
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
                            Texto visual depois do valor (dentro do input).
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <SectionTitle>5. cpf_cnpj — Máscara Automática</SectionTitle>

        <p
            className={cn(
                // base
                'text-gray-600',
                'text-sm',
            )}
        >
            Alterna automaticamente entre máscara de CPF (≤ 11 dígitos) e CNPJ
            (≥ 12 dígitos). A validação no blur também se adapta: valida CPF
            para 11 dígitos, CNPJ para 14.
        </p>

        <ExampleGrid>
            <InputText label={'cpf_cnpj'} mask={'cpf_cnpj'} />
            <InputText
                label={'cpf_cnpj com prefixo'}
                mask={'cpf_cnpj'}
                prefix={'Doc: '}
            />
        </ExampleGrid>

        <CodeBlock
            code={`\
<InputText label="cpf_cnpj" mask="cpf_cnpj" />
<InputText label="cpf_cnpj com prefixo" mask="cpf_cnpj" prefix="Doc: " />`}
        />
    </section>
);

export default MaskSection;
