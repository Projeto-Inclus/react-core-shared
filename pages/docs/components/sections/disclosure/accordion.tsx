import Button from '@/shared/react-core-shared/components/buttons/button';
import Accordion from '@/shared/react-core-shared/components/disclosure/accordion';
import { pallets } from '@/shared/react-core-shared/pages/docs/components/constants';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';
import { useState } from 'react';

const accordionVariants = [
    'solid',
    'subtle',
    'surface',
    'outline',
    'ghost',
    'plain',
] as const;

const AccordionSection = () => {
    const [controlledValue, setControlledValue] = useState<string | null>(null);
    const [externalId, setExternalId] = useState<string | null>(null);

    return (
        <section
            className={cn(
                // base
                'flex',
                'flex-col',
                'gap-4',
            )}
        >
            <PageTitle>Accordion</PageTitle>

            <SectionTitle>1. Uso Simples</SectionTitle>

            <ExampleGrid>
                <div
                    className={cn(
                        // base
                        'flex',
                        'flex-col',
                        'gap-2',
                        'w-full',
                    )}
                >
                    <Accordion>
                        <Accordion.Item
                            title={'O que é accordion?'}
                            value={'1'}
                        >
                            <Accordion.Body>
                                <div className={cn('p-3')}>
                                    Este é um componente de accordion. Clique no
                                    título para expandir/recolher o conteúdo.
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </div>
            </ExampleGrid>

            <CodeBlock
                code={`\
<Accordion>
    <Accordion.Item title="O que é accordion?" value="1">
        <Accordion.Body>
            <div className="p-3">Conteúdo</div>
        </Accordion.Body>
    </Accordion.Item>
</Accordion>`}
            />

            <SectionTitle>2. Paletas</SectionTitle>

            <ExampleGrid>
                {pallets.map((pallet) => (
                    <div
                        className={cn(
                            // base
                            'flex',
                            'flex-col',
                            'gap-2',
                            'w-72',
                        )}
                        key={pallet}
                    >
                        <Accordion pallet={pallet}>
                            <Accordion.Item
                                title={
                                    pallet.charAt(0).toUpperCase() +
                                    pallet.slice(1)
                                }
                                value={pallet}
                            >
                                <Accordion.Body>
                                    <div className={cn('p-3')}>
                                        Conteúdo da paleta {pallet}.
                                    </div>
                                </Accordion.Body>
                            </Accordion.Item>
                        </Accordion>
                    </div>
                ))}
            </ExampleGrid>

            <CodeBlock
                code={`\
<Accordion pallet="red">
    <Accordion.Item title="Red" value="red">
        <Accordion.Body>...</Accordion.Body>
    </Accordion.Item>
</Accordion>`}
            />

            <SectionTitle>3. Variantes</SectionTitle>

            <ExampleGrid>
                {accordionVariants.map((variant) => (
                    <div
                        className={cn(
                            // base
                            'flex',
                            'flex-col',
                            'gap-2',
                            'w-72',
                        )}
                        key={variant}
                    >
                        <Accordion variant={variant}>
                            <Accordion.Item
                                title={
                                    variant.charAt(0).toUpperCase() +
                                    variant.slice(1)
                                }
                                value={variant}
                            >
                                <Accordion.Body>
                                    <div className={cn('p-3')}>
                                        Conteúdo com variante {variant}.
                                    </div>
                                </Accordion.Body>
                            </Accordion.Item>
                        </Accordion>
                    </div>
                ))}
            </ExampleGrid>

            <CodeBlock
                code={`\
<Accordion variant="solid">
    <Accordion.Item title="Solid" value="solid">...</Accordion.Item>
</Accordion>`}
            />

            <SectionTitle>4. Múltiplos Itens</SectionTitle>

            <ExampleGrid>
                <div
                    className={cn(
                        // base
                        'flex',
                        'flex-col',
                        'gap-2',
                        'w-full',
                    )}
                >
                    <Accordion>
                        <Accordion.Item title={'Funcionalidades'} value={'f1'}>
                            <Accordion.Body>
                                <div className={cn('p-3')}>
                                    Gestão de clientes, fornecedores, produtos e
                                    usuários.
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item
                            pallet={'teal'}
                            title={'Relatórios'}
                            value={'f2'}
                        >
                            <Accordion.Body>
                                <div className={cn('p-3')}>
                                    Relatórios detalhados de clientes,
                                    fornecedores, produtos e usuários.
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item
                            pallet={'fuchsia'}
                            title={'Configurações'}
                            value={'f3'}
                            variant={'subtle'}
                        >
                            <Accordion.Body>
                                <div className={cn('p-3')}>
                                    Personalize o sistema conforme sua
                                    necessidade.
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </div>
            </ExampleGrid>

            <CodeBlock
                code={`\
<Accordion>
    <Accordion.Item title="Funcionalidades" value="f1">...</Accordion.Item>
    <Accordion.Item pallet="teal" title="Relatórios" value="f2">...</Accordion.Item>
    <Accordion.Item pallet="fuchsia" title="Configurações" variant="subtle" value="f3">...</Accordion.Item>
</Accordion>`}
            />

            <SectionTitle>
                5. Apenas um aberto (controlled / single)
            </SectionTitle>

            <ExampleGrid>
                <div
                    className={cn(
                        // base
                        'flex',
                        'flex-col',
                        'gap-2',
                        'w-full',
                    )}
                >
                    <Accordion>
                        <Accordion.Item
                            onToggle={(next) =>
                                setControlledValue(
                                    next ? 'funcionalidades' : null,
                                )
                            }
                            open={controlledValue === 'funcionalidades'}
                            title={'Funcionalidades'}
                            value={'funcionalidades'}
                        >
                            <Accordion.Body>
                                <div className={cn('p-3')}>
                                    Gestão de clientes, fornecedores, produtos e
                                    usuários.
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item
                            onToggle={(next) =>
                                setControlledValue(next ? 'relatorios' : null)
                            }
                            open={controlledValue === 'relatorios'}
                            pallet={'teal'}
                            title={'Relatórios'}
                            value={'relatorios'}
                        >
                            <Accordion.Body>
                                <div className={cn('p-3')}>
                                    Relatórios detalhados de clientes,
                                    fornecedores, produtos e usuários.
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item
                            onToggle={(next) =>
                                setControlledValue(
                                    next ? 'configuracoes' : null,
                                )
                            }
                            open={controlledValue === 'configuracoes'}
                            pallet={'fuchsia'}
                            title={'Configurações'}
                            value={'configuracoes'}
                            variant={'subtle'}
                        >
                            <Accordion.Body>
                                <div className={cn('p-3')}>
                                    Personalize o sistema conforme sua
                                    necessidade.
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </div>
            </ExampleGrid>

            <CodeBlock
                code={`\
const [value, setValue] = useState<string | null>(null);

<Accordion>
    <Accordion.Item
        open={value === 'f1'}
        onToggle={(next) => setValue(next ? 'f1' : null)}
        title="Funcionalidades"
        value="f1"
    />
    <Accordion.Item
        open={value === 'f2'}
        onToggle={(next) => setValue(next ? 'f2' : null)}
        title="Relatórios"
        value="f2"
    />
</Accordion>`}
            />

            <SectionTitle>6. Múltiplos abertos (multiple)</SectionTitle>

            <ExampleGrid>
                <div
                    className={cn(
                        // base
                        'flex',
                        'flex-col',
                        'gap-2',
                        'w-full',
                    )}
                >
                    <Accordion multiple>
                        <Accordion.Item title={'Funcionalidades'} value={'m1'}>
                            <Accordion.Body>
                                <div className={cn('p-3')}>
                                    Gestão de clientes, fornecedores, produtos e
                                    usuários.
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item
                            pallet={'teal'}
                            title={'Relatórios'}
                            value={'m2'}
                        >
                            <Accordion.Body>
                                <div className={cn('p-3')}>
                                    Relatórios detalhados de clientes,
                                    fornecedores, produtos e usuários.
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item
                            pallet={'fuchsia'}
                            title={'Configurações'}
                            value={'m3'}
                            variant={'subtle'}
                        >
                            <Accordion.Body>
                                <div className={cn('p-3')}>
                                    Personalize o sistema conforme sua
                                    necessidade.
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </div>
            </ExampleGrid>

            <CodeBlock
                code={`\
<Accordion multiple>
    <Accordion.Item title="Funcionalidades" value="f1">...</Accordion.Item>
    <Accordion.Item title="Relatórios" value="f2">...</Accordion.Item>
    <Accordion.Item title="Configurações" value="f3">...</Accordion.Item>
</Accordion>`}
            />

            <SectionTitle>
                7. Header customizado (com Accordion.Header)
            </SectionTitle>

            <ExampleGrid>
                <div
                    className={cn(
                        // base
                        'flex',
                        'flex-col',
                        'gap-2',
                        'w-full',
                    )}
                >
                    <Accordion>
                        <Accordion.Item value={'custom'}>
                            <Accordion.Header>
                                <div
                                    className={cn(
                                        // base
                                        'flex',
                                        'gap-2',
                                        'items-center',
                                    )}
                                >
                                    <span
                                        className={cn(
                                            // base
                                            'bg-blue-500',
                                            'flex',
                                            'h-6',
                                            'items-center',
                                            'justify-center',
                                            'rounded-full',
                                            'text-white',
                                            'w-6',
                                        )}
                                    >
                                        !
                                    </span>
                                    <span>Header Customizado</span>
                                </div>
                            </Accordion.Header>
                            <Accordion.Body>
                                <div className={cn('p-3')}>
                                    Você pode personalizar completamente o
                                    header usando Accordion.Header.
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </div>
            </ExampleGrid>

            <CodeBlock
                code={`\
<Accordion>
    <Accordion.Item value="custom">
        <Accordion.Header>
            <div className="flex items-center gap-2">
                <span className="...">!</span>
                <span>Header Customizado</span>
            </div>
        </Accordion.Header>
        <Accordion.Body>...</Accordion.Body>
    </Accordion.Item>
</Accordion>`}
            />

            <SectionTitle>8. Auto-abrir por ação externa</SectionTitle>

            <ExampleGrid>
                <div
                    className={cn(
                        // base
                        'flex',
                        'flex-col',
                        'gap-2',
                        'w-full',
                    )}
                >
                    <div
                        className={cn(
                            // base
                            'flex',
                            'flex-row',
                            'flex-wrap',
                            'gap-2',
                        )}
                    >
                        <Button
                            onClick={() => setExternalId('ext1')}
                            pallet={'blue'}
                            variant={'solid'}
                        >
                            Abrir Funcionalidades
                        </Button>
                        <Button
                            onClick={() => setExternalId('ext2')}
                            pallet={'teal'}
                            variant={'solid'}
                        >
                            Abrir Relatórios
                        </Button>
                        <Button
                            onClick={() => setExternalId(null)}
                            pallet={'gray'}
                            variant={'ghost'}
                        >
                            Fechar
                        </Button>
                    </div>

                    <Accordion>
                        <Accordion.Item
                            onToggle={(next) =>
                                setExternalId(next ? 'ext1' : null)
                            }
                            open={externalId === 'ext1'}
                            title={'Funcionalidades'}
                            value={'ext1'}
                        >
                            <Accordion.Body>
                                <div className={cn('p-3')}>
                                    Gestão de clientes, fornecedores, produtos e
                                    usuários.
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item
                            onToggle={(next) =>
                                setExternalId(next ? 'ext2' : null)
                            }
                            open={externalId === 'ext2'}
                            pallet={'teal'}
                            title={'Relatórios'}
                            value={'ext2'}
                        >
                            <Accordion.Body>
                                <div className={cn('p-3')}>
                                    Relatórios detalhados de clientes,
                                    fornecedores, produtos e usuários.
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </div>
            </ExampleGrid>

            <CodeBlock
                code={`\
const [externalId, setExternalId] = useState<string | null>(null);

<Button onClick={() => setExternalId('ext1')}>Abrir Funcionalidades</Button>

<Accordion>
    <Accordion.Item
        open={externalId === 'ext1'}
        onToggle={(next) => setExternalId(next ? 'ext1' : null)}
        title="Funcionalidades"
        value="ext1"
    />
</Accordion>`}
            />
        </section>
    );
};

export default AccordionSection;
