import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';
import {
    mdiAccount,
    mdiAccountCircle,
    mdiBicycle,
    mdiCheck,
    mdiClose,
    mdiCog,
    mdiEye,
    mdiFile,
    mdiHome,
    mdiMagnify,
    mdiMenu,
    mdiStar,
} from '@mdi/js';
import { Icon } from '@mdi/react';

const IconSection = () => (
    <section
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-4',
        )}
    >
        <PageTitle>Icon</PageTitle>

        <p
            className={cn(
                // base
                'text-gray-600',
            )}
        >
            Componente de ícone baseado na biblioteca <code>@mdi/react</code>{' '}
            (Material Design Icons). Os caminhos SVG são importados de{' '}
            <code>@mdi/js</code>.
        </p>

        <SectionTitle>1. Uso Simples</SectionTitle>

        <ExampleGrid>
            <Icon path={mdiHome} size={1} />
            <Icon path={mdiCog} size={1} />
            <Icon path={mdiFile} size={1} />
            <Icon path={mdiAccount} size={1} />
            <Icon path={mdiMagnify} size={1} />
        </ExampleGrid>

        <CodeBlock
            code={`\
import { Icon } from '@mdi/react';
import { mdiHome, mdiCog, mdiBell, mdiAccount, mdiMagnify } from '@mdi/js';

<Icon path={mdiHome} size={1} />
<Icon path={mdiCog} size={1} />
<Icon path={mdiBell} size={1} />
<Icon path={mdiAccount} size={1} />
<Icon path={mdiMagnify} size={1} />`}
        />

        <SectionTitle>2. Tamanhos</SectionTitle>

        <ExampleGrid>
            <Icon path={mdiStar} size={0.5} />
            <Icon path={mdiStar} size={0.75} />
            <Icon path={mdiStar} size={1} />
            <Icon path={mdiStar} size={1.5} />
            <Icon path={mdiStar} size={2} />
            <Icon path={mdiStar} size={2.5} />
            <Icon path={mdiStar} size={3} />
        </ExampleGrid>

        <CodeBlock
            code={`\
<Icon path={mdiStar} size={0.5} />
<Icon path={mdiStar} size={0.75} />
<Icon path={mdiStar} size={1} />
<Icon path={mdiStar} size={1.5} />
<Icon path={mdiStar} size={2} />
<Icon path={mdiStar} size={2.5} />
<Icon path={mdiStar} size={3} />`}
        />

        <SectionTitle>3. Cores</SectionTitle>

        <ExampleGrid>
            <Icon color={'#e53e3e'} path={mdiAccountCircle} size={1} />
            <Icon color={'#dd6b20'} path={mdiAccountCircle} size={1} />
            <Icon color={'#d69e2e'} path={mdiAccountCircle} size={1} />
            <Icon color={'#38a169'} path={mdiAccountCircle} size={1} />
            <Icon color={'#3182ce'} path={mdiAccountCircle} size={1} />
            <Icon color={'#805ad5'} path={mdiAccountCircle} size={1} />
            <Icon color={'#d53f8c'} path={mdiAccountCircle} size={1} />
        </ExampleGrid>

        <CodeBlock
            code={`\
<Icon path={mdiAccountCircle} size={1} color="#e53e3e" />
<Icon path={mdiAccountCircle} size={1} color="#dd6b20" />
<Icon path={mdiAccountCircle} size={1} color="#d69e2e" />
<Icon path={mdiAccountCircle} size={1} color="#38a169" />
<Icon path={mdiAccountCircle} size={1} color="#3182ce" />
<Icon path={mdiAccountCircle} size={1} color="#805ad5" />
<Icon path={mdiAccountCircle} size={1} color="#d53f8c" />`}
        />

        <SectionTitle>4. Rotação</SectionTitle>

        <ExampleGrid>
            <Icon path={mdiBicycle} rotate={0} size={1} />
            <Icon path={mdiBicycle} rotate={90} size={1} />
            <Icon path={mdiBicycle} rotate={180} size={1} />
            <Icon path={mdiBicycle} rotate={270} size={1} />
        </ExampleGrid>

        <CodeBlock
            code={`\
<Icon path={mdiBicycle} size={1} rotate={0} />
<Icon path={mdiBicycle} size={1} rotate={90} />
<Icon path={mdiBicycle} size={1} rotate={180} />
<Icon path={mdiBicycle} size={1} rotate={270} />`}
        />

        <SectionTitle>5. Espelhamento</SectionTitle>

        <ExampleGrid>
            <Icon path={mdiBicycle} size={1} />
            <Icon horizontal path={mdiBicycle} size={1} />
            <Icon path={mdiBicycle} size={1} vertical />
            <Icon horizontal path={mdiBicycle} size={1} vertical />
        </ExampleGrid>

        <CodeBlock
            code={`\
<Icon path={mdiBicycle} size={1} />
<Icon path={mdiBicycle} size={1} horiz />
<Icon path={mdiBicycle} size={1} vert />
<Icon path={mdiBicycle} size={1} horiz vert />`}
        />

        <SectionTitle>6. Animação Spin</SectionTitle>

        <ExampleGrid>
            <Icon path={mdiCog} size={2} spin />
            <Icon path={mdiCog} size={2} spin={10} />
        </ExampleGrid>

        <CodeBlock
            code={`\
{/* Animação de 1s (padrão) */}
<Icon path={mdiCog} size={2} spin />

{/* Animação de 2s */}
<Icon path={mdiCog} size={2} spin={2000} />`}
        />

        <SectionTitle>7. Exemplos Práticos</SectionTitle>

        <ExampleGrid>
            <Icon color={'#718096'} path={mdiClose} size={1} />
            <Icon color={'#38a169'} path={mdiCheck} size={1} />
            <Icon color={'#2d3748'} path={mdiMenu} size={1} />
            <Icon color={'#4a5568'} path={mdiEye} size={1} />
            <Icon color={'#d69e2e'} path={mdiStar} size={1} />
        </ExampleGrid>

        <CodeBlock
            code={`\
<Icon path={mdiClose} size={1} color="#718096" />
<Icon path={mdiCheck} size={1} color="#38a169" />
<Icon path={mdiMenu} size={1} color="#2d3748" />
<Icon path={mdiEye} size={1} color="#4a5568" />
<Icon path={mdiStar} size={1} color="#d69e2e" />`}
        />

        <SectionTitle>8. Tabela de Props</SectionTitle>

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
                            <code>path</code>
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
                            Caminho SVG do ícone (ex: <code>mdiHome</code>).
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
                            <code>number | string</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>1</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            Multiplicador de tamanho (1 = 24px).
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
                            <code>color</code>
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
                            <code>currentColor</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            Cor de preenchimento do SVG.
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
                            <code>rotate</code>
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
                            <code>0</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            Rotação em graus.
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
                            <code>horiz</code>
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
                            Espelha o ícone horizontalmente.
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
                            <code>vert</code>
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
                            Espelha o ícone verticalmente.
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
                            <code>spin</code>
                        </td>
                        <td
                            className={cn(
                                // base
                                'border',
                                'p-2',
                            )}
                        >
                            <code>boolean | number</code>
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
                            Animação de rotação. <code>true</code> = 1s, número
                            = duração em ms.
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
                            Classes CSS adicionais.
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>
);

export default IconSection;
