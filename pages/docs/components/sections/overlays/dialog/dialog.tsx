import Button from '@/shared/react-core-shared/components/buttons/button';
import Dialog from '@/shared/react-core-shared/components/overlays/dialog';
import {
    CodeBlock,
    ExampleGrid,
    PageTitle,
    SectionTitle,
} from '@/shared/react-core-shared/pages/docs/components/shared';
import { cn } from '@/shared/react-core-shared/util/cn';
import { useState } from 'react';

const lorem = Array.from({ length: 8 }).map(
    () =>
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut recusandae inventore aut, eaque temporibus modi ducimus autem, molestias non, facere eos doloribus quo deserunt. Ea illum animi dolorem facere unde!',
);

const DialogSection = () => {
    const [openBasic, setOpenBasic] = useState(false);
    const [openSize, setOpenSize] = useState(false);
    const [sizeValue, setSizeValue] = useState<string>('lg');
    const [openPosition, setOpenPosition] = useState(false);
    const [positionValue, setPositionValue] = useState<string>('top');
    const [openScroll, setOpenScroll] = useState(false);
    const [scrollValue, setScrollValue] = useState<string>('outside');
    const [openStatic, setOpenStatic] = useState(false);
    const [staticValue, setStaticValue] = useState<string>('true');

    return (
        <section
            className={cn(
                // base
                'flex',
                'flex-col',
                'gap-6',
            )}
        >
            <PageTitle>Dialog</PageTitle>

            <SectionTitle>1. Uso Simples</SectionTitle>

            <ExampleGrid>
                <Button onClick={() => setOpenBasic(true)}>Abrir Dialog</Button>
            </ExampleGrid>

            <CodeBlock
                code={`\
<Dialog onClose={handleClose} open={open}>
    <Dialog.Header>Título</Dialog.Header>
    <Dialog.Body>Conteúdo</Dialog.Body>
    <Dialog.Footer>
        <Button>Ação</Button>
    </Dialog.Footer>
</Dialog>`}
            />

            <SectionTitle>2. Size</SectionTitle>

            <p className={cn('text-gray-600')}>
                O diálogo pode assumir 13 tamanhos diferentes: xs, sm, md, lg,
                xl, 2xl, 3xl, 4xl, 5xl, 6xl, 7xl, cover e full.
            </p>

            <ExampleGrid>
                <Button
                    onClick={() => {
                        setSizeValue('xs');
                        setOpenSize(true);
                    }}
                    pallet={'blue'}
                >
                    xs
                </Button>
                <Button
                    onClick={() => {
                        setSizeValue('sm');
                        setOpenSize(true);
                    }}
                    pallet={'blue'}
                >
                    sm
                </Button>
                <Button
                    onClick={() => {
                        setSizeValue('md');
                        setOpenSize(true);
                    }}
                    pallet={'blue'}
                >
                    md
                </Button>
                <Button
                    onClick={() => {
                        setSizeValue('lg');
                        setOpenSize(true);
                    }}
                    pallet={'blue'}
                >
                    lg
                </Button>
                <Button
                    onClick={() => {
                        setSizeValue('xl');
                        setOpenSize(true);
                    }}
                    pallet={'blue'}
                >
                    xl
                </Button>
                <Button
                    onClick={() => {
                        setSizeValue('2xl');
                        setOpenSize(true);
                    }}
                    pallet={'blue'}
                >
                    2xl
                </Button>
                <Button
                    onClick={() => {
                        setSizeValue('3xl');
                        setOpenSize(true);
                    }}
                    pallet={'blue'}
                >
                    3xl
                </Button>
                <Button
                    onClick={() => {
                        setSizeValue('cover');
                        setOpenSize(true);
                    }}
                    pallet={'teal'}
                >
                    cover
                </Button>
                <Button
                    onClick={() => {
                        setSizeValue('full');
                        setOpenSize(true);
                    }}
                    pallet={'teal'}
                >
                    full
                </Button>
            </ExampleGrid>

            <CodeBlock
                code={`\
<Dialog onClose={handleClose} open={open} size="lg">
    ...
</Dialog>`}
            />

            <SectionTitle>3. Position</SectionTitle>

            <p className={cn('text-gray-600')}>
                Controla a posição vertical do diálogo: top, center ou bottom.
            </p>

            <ExampleGrid>
                <Button
                    onClick={() => {
                        setPositionValue('top');
                        setOpenPosition(true);
                    }}
                    pallet={'blue'}
                >
                    Top
                </Button>
                <Button
                    onClick={() => {
                        setPositionValue('center');
                        setOpenPosition(true);
                    }}
                    pallet={'blue'}
                >
                    Center
                </Button>
                <Button
                    onClick={() => {
                        setPositionValue('bottom');
                        setOpenPosition(true);
                    }}
                    pallet={'blue'}
                >
                    Bottom
                </Button>
            </ExampleGrid>

            <CodeBlock
                code={`\
<Dialog onClose={handleClose} open={open} position="center">
    ...
</Dialog>`}
            />

            <SectionTitle>4. Scroll</SectionTitle>

            <p className={cn('text-gray-600')}>
                Define onde a rolagem ocorre quando o conteúdo excede o tamanho
                do diálogo. <code>outside</code> (padrão) rola o overlay
                inteiro; <code>inside</code> rola apenas o Body.
            </p>

            <ExampleGrid>
                <Button
                    onClick={() => {
                        setScrollValue('outside');
                        setOpenScroll(true);
                    }}
                    pallet={'blue'}
                >
                    Scroll Outside
                </Button>
                <Button
                    onClick={() => {
                        setScrollValue('inside');
                        setOpenScroll(true);
                    }}
                    pallet={'blue'}
                >
                    Scroll Inside
                </Button>
            </ExampleGrid>

            <CodeBlock
                code={`\
<Dialog onClose={handleClose} open={open} scroll="inside">
    <Dialog.Body>Conteúdo extenso...</Dialog.Body>
</Dialog>`}
            />

            <SectionTitle>5. Static</SectionTitle>

            <p className={cn('text-gray-600')}>
                Quando <code>static</code> é <code>true</code> (padrão), clicar
                no overlay <strong>não</strong> fecha o diálogo. Quando{' '}
                <code>false</code>, clicar no overlay fecha o diálogo.
            </p>

            <ExampleGrid>
                <Button
                    onClick={() => {
                        setStaticValue('true');
                        setOpenStatic(true);
                    }}
                    pallet={'blue'}
                >
                    Static (não fecha)
                </Button>
                <Button
                    onClick={() => {
                        setStaticValue('false');
                        setOpenStatic(true);
                    }}
                    pallet={'orange'}
                >
                    Não Static (fecha no overlay)
                </Button>
            </ExampleGrid>

            <CodeBlock
                code={`\
<Dialog onClose={handleClose} open={open} static={false}>
    ...
</Dialog>`}
            />

            <SectionTitle>6. Tabela de Props</SectionTitle>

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
                                Controla a visibilidade do diálogo.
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
                                Callback chamado ao fechar o diálogo.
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
                                <code>static</code>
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
                                <code>true</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                Se <code>true</code>, clicar no overlay não
                                fecha o diálogo.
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
                                <code>DialogSize</code>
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
                                Tamanhos: xs, sm, md, lg, xl, 2xl, 3xl, 4xl,
                                5xl, 6xl, 7xl, cover, full.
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
                                <code>position</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                <code>DialogPosition</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                <code>top</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                Posição vertical: top, center, bottom.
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
                                <code>scroll</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                <code>inside | outside</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                <code>outside</code>
                            </td>
                            <td
                                className={cn(
                                    // base
                                    'border',
                                    'p-2',
                                )}
                            >
                                Define onde a rolagem ocorre:{' '}
                                <code>inside</code> (no Body) ou{' '}
                                <code>outside</code> (no overlay).
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* Dialogs */}
            <Dialog onClose={() => setOpenBasic(false)} open={openBasic}>
                <Dialog.Header>Dialog Simples</Dialog.Header>
                <Dialog.Body>
                    <p>Este é um diálogo básico com as props padrão.</p>
                </Dialog.Body>
                <Dialog.Footer>
                    <Button onClick={() => setOpenBasic(false)} pallet={'gray'}>
                        Fechar
                    </Button>
                    <Button onClick={() => setOpenBasic(false)} pallet={'blue'}>
                        OK
                    </Button>
                </Dialog.Footer>
            </Dialog>

            <Dialog
                onClose={() => setOpenSize(false)}
                open={openSize}
                size={
                    sizeValue as
                        | 'xs'
                        | 'sm'
                        | 'md'
                        | 'lg'
                        | 'xl'
                        | '2xl'
                        | '3xl'
                        | 'cover'
                        | 'full'
                }
            >
                <Dialog.Header>Size: {sizeValue}</Dialog.Header>
                <Dialog.Body>
                    <p>Diálogo com size=&quot;{sizeValue}&quot;.</p>
                </Dialog.Body>
                <Dialog.Footer>
                    <Button onClick={() => setOpenSize(false)} pallet={'gray'}>
                        Fechar
                    </Button>
                </Dialog.Footer>
            </Dialog>

            <Dialog
                onClose={() => setOpenPosition(false)}
                open={openPosition}
                position={positionValue as 'top' | 'center' | 'bottom'}
            >
                <Dialog.Header>Position: {positionValue}</Dialog.Header>
                <Dialog.Body>
                    <p>Diálogo com position=&quot;{positionValue}&quot;.</p>
                </Dialog.Body>
                <Dialog.Footer>
                    <Button
                        onClick={() => setOpenPosition(false)}
                        pallet={'gray'}
                    >
                        Fechar
                    </Button>
                </Dialog.Footer>
            </Dialog>

            <Dialog
                onClose={() => setOpenScroll(false)}
                open={openScroll}
                scroll={scrollValue as 'inside' | 'outside'}
            >
                <Dialog.Header>Scroll: {scrollValue}</Dialog.Header>
                <Dialog.Body
                    className={cn(
                        // base
                        'flex',
                        'flex-col',
                        'gap-4',
                    )}
                >
                    {lorem.map((texto, index) => (
                        <p className={cn('text-justify')} key={index}>
                            {texto}
                        </p>
                    ))}
                </Dialog.Body>
                <Dialog.Footer>
                    <Button
                        onClick={() => setOpenScroll(false)}
                        pallet={'gray'}
                    >
                        Fechar
                    </Button>
                </Dialog.Footer>
            </Dialog>

            <Dialog
                onClose={() => setOpenStatic(false)}
                open={openStatic}
                static={staticValue === 'true'}
            >
                <Dialog.Header>
                    Static: {staticValue === 'true' ? 'true' : 'false'}
                </Dialog.Header>
                <Dialog.Body>
                    <p>
                        {staticValue === 'true'
                            ? 'Este diálogo não fecha ao clicar no overlay.'
                            : 'Clique no overlay para fechar este diálogo.'}
                    </p>
                </Dialog.Body>
                <Dialog.Footer>
                    <Button
                        onClick={() => setOpenStatic(false)}
                        pallet={'gray'}
                    >
                        Fechar
                    </Button>
                </Dialog.Footer>
            </Dialog>
        </section>
    );
};

export default DialogSection;
