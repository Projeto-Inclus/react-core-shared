import Button from '@/shared/react-core-shared/components/buttons/button';
import Accordion from '@/shared/react-core-shared/components/disclosure/accordion';
import ButtonSection from '@/shared/react-core-shared/pages/docs/components/sections/buttons/button';
import ButtonCloseSection from '@/shared/react-core-shared/pages/docs/components/sections/buttons/button-close';
import ButtonIconSection from '@/shared/react-core-shared/pages/docs/components/sections/buttons/button-icon';
import ButtonSliderSection from '@/shared/react-core-shared/pages/docs/components/sections/buttons/button-slider';
import ButtonToggleSection from '@/shared/react-core-shared/pages/docs/components/sections/buttons/button-toggle';
import AvatarSection from '@/shared/react-core-shared/pages/docs/components/sections/data_display/avatar';
import IconSection from '@/shared/react-core-shared/pages/docs/components/sections/data_display/icon';
import AccordionSection from '@/shared/react-core-shared/pages/docs/components/sections/disclosure/accordion';
import InputCheckboxSection from '@/shared/react-core-shared/pages/docs/components/sections/inputs/input-checkbox';
import InputDateSection from '@/shared/react-core-shared/pages/docs/components/sections/inputs/input-date';
import InputDatetimeSection from '@/shared/react-core-shared/pages/docs/components/sections/inputs/input-datetime';
import InputPasswordSection from '@/shared/react-core-shared/pages/docs/components/sections/inputs/input-password';
import InputSelectSection from '@/shared/react-core-shared/pages/docs/components/sections/inputs/input-select';
import InputTextSection from '@/shared/react-core-shared/pages/docs/components/sections/inputs/input-text';
import InputTimeSection from '@/shared/react-core-shared/pages/docs/components/sections/inputs/input-time';
import MaskSection from '@/shared/react-core-shared/pages/docs/components/sections/masks/masks';
import DialogSection from '@/shared/react-core-shared/pages/docs/components/sections/overlays/dialog/dialog';
import DrawerSection from '@/shared/react-core-shared/pages/docs/components/sections/overlays/drawer/drawer';
import BlockquoteSection from '@/shared/react-core-shared/pages/docs/components/sections/typography/blockquote';
import CodeSection from '@/shared/react-core-shared/pages/docs/components/sections/typography/code';
import CodeblockSection from '@/shared/react-core-shared/pages/docs/components/sections/typography/code_block';
import HighlightSection from '@/shared/react-core-shared/pages/docs/components/sections/typography/highlight';
import KbdSection from '@/shared/react-core-shared/pages/docs/components/sections/typography/kbd';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

type ComponentId =
    | 'accordion'
    | 'avatar'
    | 'blockquote'
    | 'button'
    | 'button-close'
    | 'button-icon'
    | 'button-slider'
    | 'button-toggle'
    | 'code'
    | 'code-block'
    | 'dialog'
    | 'drawer'
    | 'highlight'
    | 'icon'
    | 'input'
    | 'input-checkbox'
    | 'input-date'
    | 'input-datetime'
    | 'input-password'
    | 'input-select'
    | 'input-time'
    | 'kbd'
    | 'masks';

const ALL_IDS: readonly ComponentId[] = [
    'accordion',
    'avatar',
    'blockquote',
    'button',
    'button-close',
    'button-icon',
    'button-slider',
    'button-toggle',
    'code',
    'code-block',
    'dialog',
    'drawer',
    'highlight',
    'icon',
    'input',
    'input-checkbox',
    'input-date',
    'input-datetime',
    'input-password',
    'input-select',
    'input-time',
    'kbd',
    'masks',
];

type NavItem = { id: ComponentId; label: string };

const navGroups: { label: string; items: NavItem[] }[] = [
    {
        items: [
            { id: 'button', label: 'Button' },
            { id: 'button-close', label: 'Close' },
            { id: 'button-icon', label: 'Icon' },
            { id: 'button-slider', label: 'Slider' },
            { id: 'button-toggle', label: 'Toggle' },
        ],
        label: 'Buttons',
    },
    {
        items: [
            { id: 'avatar', label: 'Avatar' },
            { id: 'icon', label: 'Icon' },
        ],
        label: 'Data Display',
    },
    {
        items: [{ id: 'accordion', label: 'Accordion' }],
        label: 'Disclosure',
    },
    {
        items: [
            { id: 'input-checkbox', label: 'Checkbox' },
            { id: 'input-date', label: 'Date' },
            { id: 'input-datetime', label: 'Datetime' },
            { id: 'input', label: 'Input' },
            { id: 'input-password', label: 'Password' },
            { id: 'input-select', label: 'Select' },
            { id: 'input-time', label: 'Time' },
        ],
        label: 'Inputs',
    },
    {
        items: [{ id: 'masks', label: 'Masks' }],
        label: 'Masks',
    },
    {
        items: [
            { id: 'dialog', label: 'Dialog' },
            { id: 'drawer', label: 'Drawer' },
        ],
        label: 'Overlays',
    },
    {
        items: [
            { id: 'blockquote', label: 'Blockquote' },
            { id: 'code', label: 'Code' },
            { id: 'code-block', label: 'Codeblock' },
            { id: 'highlight', label: 'Highlight' },
            { id: 'kbd', label: 'Kbd' },
        ],
        label: 'Typography',
    },
];

const sectionMap: Record<ComponentId, ReactNode> = {
    accordion: <AccordionSection />,
    avatar: <AvatarSection />,
    blockquote: <BlockquoteSection />,
    button: <ButtonSection />,
    'button-close': <ButtonCloseSection />,
    'button-icon': <ButtonIconSection />,
    'button-slider': <ButtonSliderSection />,
    'button-toggle': <ButtonToggleSection />,
    code: <CodeSection />,
    'code-block': <CodeblockSection />,
    dialog: <DialogSection />,
    drawer: <DrawerSection />,
    highlight: <HighlightSection />,
    icon: <IconSection />,
    input: <InputTextSection />,
    'input-checkbox': <InputCheckboxSection />,
    'input-date': <InputDateSection />,
    'input-datetime': <InputDatetimeSection />,
    'input-password': <InputPasswordSection />,
    'input-select': <InputSelectSection />,
    'input-time': <InputTimeSection />,
    kbd: <KbdSection />,
    masks: <MaskSection />,
};

const groupLabelFor = (id: ComponentId): string | null => {
    for (const group of navGroups) {
        if (group.items.some((item) => item.id === id)) {
            return group.label;
        }
    }

    return null;
};

const ComponentsPage = () => {
    const { componentId } = useParams<{ componentId: string }>();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [manualGroup, setManualGroup] = useState<string | undefined>(
        undefined,
    );

    const selected: ComponentId = ALL_IDS.includes(componentId as ComponentId)
        ? (componentId as ComponentId)
        : 'button';

    const openGroup = manualGroup ?? groupLabelFor(selected);

    const handleSelect = (id: ComponentId) => {
        navigate(`/docs/components/${id}`);
        setSidebarOpen(false);
    };

    const handleGroupToggle = (label: string) => (isOpen: boolean) => {
        setManualGroup(isOpen ? label : undefined);
    };

    return (
        <div
            className={cn(
                // base
                'flex',
                'h-screen',
            )}
        >
            <header
                className={cn(
                    // base
                    'bg-white',
                    'border-b',
                    'border-gray-200',
                    'fixed',
                    'flex',
                    'gap-2',
                    'h-16',
                    'items-center',
                    'left-0',
                    'p-4',
                    'right-0',
                    'top-0',
                    'z-30',
                )}
            >
                <button
                    className={cn(
                        // base
                        'bg-transparent',
                        'border-none',
                        'cursor-pointer',
                        'p-1',
                        // md
                        'md:hidden',
                    )}
                    onClick={() => setSidebarOpen((prev) => !prev)}
                    type={'button'}
                >
                    <svg
                        className={cn(
                            // base
                            'h-6',
                            'w-6',
                        )}
                        fill={'none'}
                        stroke={'currentColor'}
                        viewBox={'0 0 24 24'}
                    >
                        <path
                            d={'M4 6h16M4 12h16M4 18h16'}
                            strokeLinecap={'round'}
                            strokeLinejoin={'round'}
                            strokeWidth={2}
                        />
                    </svg>
                </button>

                <span
                    className={cn(
                        // base
                        'font-bold',
                        'text-xl',
                    )}
                >
                    Design System
                </span>
            </header>

            {sidebarOpen && (
                <div
                    className={cn(
                        // base
                        'bg-black/50',
                        'fixed',
                        'inset-0',
                        'z-10',
                        // md
                        'md:hidden',
                    )}
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside
                className={cn(
                    // base
                    'bg-white',
                    'border-gray-200',
                    'border-r',
                    'max-md:bottom-0',
                    'max-md:fixed',
                    'max-md:left-0',
                    'max-md:top-16',
                    'max-md:transition-transform',
                    'max-md:z-20',
                    'overflow-y-auto',
                    'p-4',
                    'shrink-0',
                    'w-64',
                    // md
                    'md:pt-20',
                    'md:sticky',
                    'md:top-16',
                    'md:translate-x-0',
                    sidebarOpen
                        ? 'max-md:translate-x-0'
                        : 'max-md:-translate-x-full',
                )}
            >
                <nav
                    className={cn(
                        // base
                        'flex',
                        'flex-col',
                        'gap-2',
                    )}
                >
                    {navGroups.map((group) => (
                        <Accordion
                            key={group.label}
                            pallet={'blue'}
                            variant={'subtle'}
                        >
                            <Accordion.Item
                                onToggle={handleGroupToggle(group.label)}
                                open={openGroup === group.label}
                                title={group.label}
                                value={group.label}
                            >
                                <Accordion.Body>
                                    <div
                                        className={cn(
                                            // base
                                            'flex',
                                            'flex-col',
                                        )}
                                    >
                                        {group.items.map((item) => (
                                            <Button
                                                className={cn(
                                                    // base
                                                    'rounded-none',
                                                    'text-left',
                                                    'w-full',
                                                )}
                                                key={item.id}
                                                onClick={() =>
                                                    handleSelect(item.id)
                                                }
                                                pallet={
                                                    selected === item.id
                                                        ? 'blue'
                                                        : 'gray'
                                                }
                                                variant={
                                                    selected === item.id
                                                        ? 'subtle'
                                                        : 'ghost'
                                                }
                                            >
                                                {item.label}
                                            </Button>
                                        ))}
                                    </div>
                                </Accordion.Body>
                            </Accordion.Item>
                        </Accordion>
                    ))}
                </nav>
            </aside>

            <main
                className={cn(
                    // base
                    'flex-1',
                    'overflow-y-auto',
                    'p-4',
                    'pt-20',
                )}
            >
                {sectionMap[selected]}
            </main>
        </div>
    );
};

export default ComponentsPage;
