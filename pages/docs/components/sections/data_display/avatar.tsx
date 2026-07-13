import Avatar from '@/shared/react-core-shared/components/data_display/avatar';
import { pallets } from '@/shared/react-core-shared/pages/docs/components/constants';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';

const NAMES = [
    'Alice Silva',
    'Bruno Costa',
    'Carla Souza',
    'Diego Oliveira',
    'Elena Santos',
    'Felipe Lima',
    'Gabriela Rocha',
    'Henrique Almeida',
    'Isabela Pereira',
    'João Martins',
];

const AvatarSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>Avatar</PageTitle>

        <SectionTitle>1. Uso Simples</SectionTitle>

        <ExampleGrid>
            <Avatar src={'\\avatar\\avatar.png'} />
            <Avatar name={'Segun Adebayo'} />
        </ExampleGrid>

        <CodeBlock
            code={`\
<Avatar src="\\\\avatar\\\\avatar.png" />
<Avatar name="Segun Adebayo" />`}
        />

        <SectionTitle>2. Tamanhos</SectionTitle>

        <ExampleGrid>
            <Avatar name={'Segun Adebayo'} size={'xs'} />
            <Avatar name={'Segun Adebayo'} size={'sm'} />
            <Avatar name={'Segun Adebayo'} size={'md'} />
            <Avatar name={'Segun Adebayo'} size={'lg'} />
            <Avatar name={'Segun Adebayo'} size={'xl'} />
            <Avatar name={'Segun Adebayo'} size={'2xl'} />
        </ExampleGrid>

        <CodeBlock
            code={`\
<Avatar name="Segun Adebayo" size="xs" />
<Avatar name="Segun Adebayo" size="sm" />
<Avatar name="Segun Adebayo" size="md" />
<Avatar name="Segun Adebayo" size="lg" />
<Avatar name="Segun Adebayo" size="xl" />
<Avatar name="Segun Adebayo" size="2xl" />`}
        />

        <SectionTitle>3. Paletas</SectionTitle>

        <ExampleGrid>
            {pallets.map((pallet) => (
                <Avatar key={pallet} name={'Segun Adebayo'} pallet={pallet} />
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Avatar name="Segun Adebayo" pallet="red" />
<Avatar name="Segun Adebayo" pallet="orange" />
<Avatar name="Segun Adebayo" pallet="yellow" />
<Avatar name="Segun Adebayo" pallet="lime" />
<Avatar name="Segun Adebayo" pallet="green" />
<Avatar name="Segun Adebayo" pallet="teal" />
<Avatar name="Segun Adebayo" pallet="cyan" />
<Avatar name="Segun Adebayo" pallet="blue" />
<Avatar name="Segun Adebayo" pallet="purple" />
<Avatar name="Segun Adebayo" pallet="fuchsia" />
<Avatar name="Segun Adebayo" pallet="pink" />
<Avatar name="Segun Adebayo" pallet="gray" />`}
        />

        <SectionTitle>4. Variantes</SectionTitle>

        <ExampleGrid>
            <Avatar name={'Segun Adebayo'} pallet={'blue'} variant={'solid'} />
            <Avatar name={'Segun Adebayo'} pallet={'blue'} variant={'subtle'} />
            <Avatar
                name={'Segun Adebayo'}
                pallet={'blue'}
                variant={'surface'}
            />
            <Avatar
                name={'Segun Adebayo'}
                pallet={'blue'}
                variant={'outline'}
            />
        </ExampleGrid>

        <CodeBlock
            code={`\
<Avatar name="Segun Adebayo" variant="solid" />
<Avatar name="Segun Adebayo" variant="subtle" />
<Avatar name="Segun Adebayo" variant="surface" />
<Avatar name="Segun Adebayo" variant="outline" />`}
        />

        <SectionTitle>5. Paleta Aleatória</SectionTitle>

        <ExampleGrid>
            {NAMES.map((name) => (
                <Avatar key={name} name={name} palletRandom />
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Avatar name="Alice Silva" palletRandom />
<Avatar name="Bruno Costa" palletRandom />
<Avatar name="Carla Souza" palletRandom />`}
        />

        <SectionTitle>6. Shape</SectionTitle>

        <ExampleGrid>
            <Avatar name={'Segun Adebayo'} shape={'full'} />
            <Avatar name={'Segun Adebayo'} shape={'rounded'} />
            <Avatar name={'Segun Adebayo'} shape={'square'} />
        </ExampleGrid>

        <CodeBlock
            code={`\
<Avatar name="Segun Adebayo" shape="square" />
<Avatar name="Segun Adebayo" shape="rounded" />
<Avatar name="Segun Adebayo" shape="full" />`}
        />

        <SectionTitle>7. Ring</SectionTitle>

        <ExampleGrid>
            <Avatar name={'Segun Adebayo'} pallet={'blue'} ring />
            <Avatar
                name={'Segun Adebayo'}
                pallet={'blue'}
                ring
                shape={'rounded'}
            />
            <Avatar
                name={'Segun Adebayo'}
                pallet={'blue'}
                ring
                shape={'square'}
            />
        </ExampleGrid>

        <CodeBlock
            code={`\
<Avatar name="Segun Adebayo" pallet="blue" ring />
<Avatar name="Segun Adebayo" pallet="blue" ring shape="rounded" />
<Avatar name="Segun Adebayo" pallet="blue" ring shape="square" />`}
        />

        <SectionTitle>8. Ring + imagem</SectionTitle>

        <ExampleGrid>
            {pallets.map((pallet) => (
                <Avatar
                    key={pallet}
                    pallet={pallet}
                    ring
                    src={'\\avatar\\avatar.png'}
                />
            ))}
        </ExampleGrid>

        <CodeBlock
            code={`\
<Avatar ring pallet="red" src="\\\\avatar\\\\avatar.png" />
<Avatar ring pallet="blue" src="\\\\avatar\\\\avatar.png" />
<Avatar ring pallet="green" src="\\\\avatar\\\\avatar.png" />`}
        />

        <SectionTitle>9. Tabela de Props</SectionTitle>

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
                            <code>name</code>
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
                            Nome usado para extrair as iniciais.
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
                            <code>src</code>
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
                            URL da imagem. Fica sobreposta às iniciais.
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
                            <code>alt</code>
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
                            Texto alternativo da imagem.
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
                            <code>gray</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            Paleta de cor do avatar.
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
                            <code>palletRandom</code>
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
                            Define a paleta automaticamente a partir do nome.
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
                            <code>xs | sm | md | lg | xl | 2xl</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>lg</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            Tamanho do avatar.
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
                            <code>solid | subtle | surface | outline</code>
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
                            Variante visual do avatar.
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
                            <code>shape</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>square | rounded | full</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>full</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            Formato do avatar.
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
                            <code>ring</code>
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
                            Exibe um anel ao redor do avatar.
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>
);

export default AvatarSection;
