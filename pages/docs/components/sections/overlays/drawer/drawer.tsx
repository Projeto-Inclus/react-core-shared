import Button from '@/shared/react-core-shared/components/buttons/button';
import InputSelect from '@/shared/react-core-shared/components/inputs/input-select';
import Drawer from '@/shared/react-core-shared/components/overlays/drawer';
import {
    CodeBlock,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';
import { useState } from 'react';

const dummyLinks = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'users', label: 'Usuários' },
    { id: 'products', label: 'Produtos' },
    { id: 'settings', label: 'Configurações' },
];

const DrawerSection = () => {
    const [open, setOpen] = useState(false);
    const [location, setLocation] = useState<
        'left' | 'right' | 'top' | 'bottom'
    >('left');
    const [size, setSize] = useState<'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'>(
        'md',
    );

    return (
        <section
            className={cn(
                // base
                'flex',
                'flex-col',
                'gap-6',
            )}
        >
            <PageTitle>Drawer</PageTitle>

            <SectionTitle>1. Controles</SectionTitle>

            <div
                className={cn(
                    // base
                    'flex',
                    'flex-row',
                    'flex-wrap',
                    'gap-4',
                    'items-end',
                )}
            >
                <Button onClick={() => setOpen(true)}>Abrir Drawer</Button>

                <InputSelect
                    label={'Location'}
                    onChange={(e) =>
                        setLocation(e.target.value as typeof location)
                    }
                    value={location}
                >
                    <option value={'left'}>left</option>
                    <option value={'right'}>right</option>
                    <option value={'top'}>top</option>
                    <option value={'bottom'}>bottom</option>
                </InputSelect>

                <InputSelect
                    label={'Size'}
                    onChange={(e) => setSize(e.target.value as typeof size)}
                    value={size}
                >
                    <option value={'xs'}>xs</option>
                    <option value={'sm'}>sm</option>
                    <option value={'md'}>md</option>
                    <option value={'lg'}>lg</option>
                    <option value={'xl'}>xl</option>
                    <option value={'full'}>full</option>
                </InputSelect>
            </div>

            <CodeBlock
                code={`\
<Drawer
    location="${location}"
    onClose={() => setOpen(false)}
    open={open}
    size="${size}"
>
    {/* conteudo */}
</Drawer>`}
            />

            <Drawer
                location={location}
                onClose={() => setOpen(false)}
                open={open}
                size={size}
            >
                <div
                    className={cn(
                        // base
                        'flex',
                        'flex-col',
                        'gap-2',
                        'p-4',
                    )}
                >
                    <span
                        className={cn(
                            // base
                            'font-bold',
                            'mb-2',
                            'text-lg',
                        )}
                    >
                        Menu
                    </span>

                    {dummyLinks.map((link) => (
                        <Button
                            key={link.id}
                            onClick={() => setOpen(false)}
                            variant={'ghost'}
                        >
                            {link.label}
                        </Button>
                    ))}
                </div>
            </Drawer>

            <SectionTitle>2. Tabela de Props</SectionTitle>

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
                                <code>children</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                <code>ReactNode</code>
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
                                Conteúdo do drawer.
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
                                <code>location</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                <code>DrawerLocation</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                <code>left</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                Posição: left, right, top, bottom.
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
                                <code>onClose</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                <code>{'() => void'}</code>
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
                                Callback ao fechar o drawer.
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
                                <code>open</code>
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
                                —
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                Controla a visibilidade (required).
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
                                <code>DrawerSize</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                <code>md</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                Tamanho: xs, sm, md, lg, xl, full.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default DrawerSection;
