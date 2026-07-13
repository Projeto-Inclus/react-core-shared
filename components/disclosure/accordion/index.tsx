import Button from '@/shared/react-core-shared/components/buttons/button';
import { accordionGhostColors } from '@/shared/react-core-shared/components/disclosure/accordion/variants/ghost';
import { accordionOutlineColors } from '@/shared/react-core-shared/components/disclosure/accordion/variants/outline';
import { accordionPlainColors } from '@/shared/react-core-shared/components/disclosure/accordion/variants/plain';
import { accordionSolidColors } from '@/shared/react-core-shared/components/disclosure/accordion/variants/solid';
import { accordionSubtleColors } from '@/shared/react-core-shared/components/disclosure/accordion/variants/subtle';
import { accordionSurfaceColors } from '@/shared/react-core-shared/components/disclosure/accordion/variants/surface';
import type { ColorPalletType } from '@/shared/react-core-shared/types/color_pallets';
import { cn } from '@/shared/react-core-shared/util/cn';
import { mdiChevronDown } from '@mdi/js';
import { Icon } from '@mdi/react';
import {
    Children,
    createContext,
    useCallback,
    useContext,
    useState,
    type HTMLAttributes,
    type ReactNode,
} from 'react';

export type VariantAccordionType =
    | 'ghost'
    | 'outline'
    | 'plain'
    | 'solid'
    | 'subtle'
    | 'surface';

const variantsContainer = {
    ghost: accordionGhostColors,
    outline: accordionOutlineColors,
    plain: accordionPlainColors,
    solid: accordionSolidColors,
    subtle: accordionSubtleColors,
    surface: accordionSurfaceColors,
} as const;

// ── Contexts ──────────────────────────────────────────────────

type AccordionContextValue = {
    collapsible: boolean;
    isItemOpen: (_value: string) => boolean;
    multiple: boolean;
    pallet: ColorPalletType;
    toggleItem: (_value: string) => void;
    variant: VariantAccordionType;
};

const AccordionContext = createContext<AccordionContextValue>({
    collapsible: false,
    isItemOpen: () => false,
    multiple: false,
    pallet: 'blue',
    toggleItem: () => {},
    variant: 'solid',
});

type AccordionItemContextValue = {
    hasBody: boolean;
    isOpen: boolean;
    pallet: ColorPalletType;
    toggle: () => void;
    variant: VariantAccordionType;
};

const AccordionItemContext = createContext<AccordionItemContextValue>({
    hasBody: true,
    isOpen: false,
    pallet: 'blue',
    toggle: () => {},
    variant: 'solid',
});

// ── Accordion (root) ──────────────────────────────────────────

type AccordionProps = {
    children: ReactNode;
    className?: string;
    collapsible?: boolean;
    multiple?: boolean;
    pallet?: ColorPalletType;
    variant?: VariantAccordionType;
};

const Accordion = ({
    children,
    className,
    collapsible = false,
    multiple = false,
    pallet = 'blue',
    variant = 'solid',
}: AccordionProps) => {
    const [openValues, setOpenValues] = useState<string[]>([]);

    const toggleItem = useCallback(
        (value: string) => {
            setOpenValues((prev) => {
                if (!collapsible && prev.includes(value)) {
                    return prev;
                }

                if (multiple) {
                    return prev.includes(value)
                        ? prev.filter((v) => v !== value)
                        : [...prev, value];
                }

                return prev.includes(value) ? [] : [value];
            });
        },
        [collapsible, multiple],
    );

    const isItemOpen = useCallback(
        (value: string) => openValues.includes(value),
        [openValues],
    );

    return (
        <AccordionContext.Provider
            value={{
                collapsible,
                isItemOpen,
                multiple,
                pallet,
                toggleItem,
                variant,
            }}
        >
            <div
                className={cn(
                    // base
                    'flex',
                    'flex-col',
                    'gap-px',
                    className,
                )}
            >
                {children}
            </div>
        </AccordionContext.Provider>
    );
};

// ── Accordion Item ────────────────────────────────────────────

type AccordionItemProps = {
    children: ReactNode;
    className?: string;
    disabled?: boolean;
    onToggle?: (_isOpen: boolean) => void;
    open?: boolean;
    pallet?: ColorPalletType;
    title?: string;
    value: string;
    variant?: VariantAccordionType;
};

const AccordionItem = ({
    children,
    className,
    onToggle,
    open: openProp,
    pallet: itemPallet,
    title,
    value,
    variant: itemVariant,
}: AccordionItemProps) => {
    const ctx = useContext(AccordionContext);
    const variant = itemVariant ?? ctx.variant;
    const pallet = itemPallet ?? ctx.pallet;
    const isControlled = openProp !== undefined;
    const isOpen = isControlled ? openProp : ctx.isItemOpen(value);

    const toggle = useCallback(() => {
        if (isControlled) {
            onToggle?.(!openProp);
        } else {
            ctx.toggleItem(value);
        }
    }, [isControlled, openProp, onToggle, ctx, value]);

    let headerChild: ReactNode = null;
    let bodyChild: ReactNode = null;
    let otherChildren: ReactNode[] = [];

    for (const child of Children.toArray(children)) {
        if (
            typeof child === 'object' &&
            'type' in child &&
            child.type === AccordionHeader
        ) {
            headerChild = child;
        } else if (
            typeof child === 'object' &&
            'type' in child &&
            child.type === AccordionBody
        ) {
            bodyChild = child;
        } else {
            otherChildren.push(child);
        }
    }

    const header =
        headerChild ??
        (title ? <AccordionHeader>{title}</AccordionHeader> : null);
    const hasBody = bodyChild !== null || otherChildren.length > 0;
    const body = hasBody
        ? (bodyChild ?? <AccordionBody>{otherChildren}</AccordionBody>)
        : null;

    return (
        <AccordionItemContext.Provider
            value={{ hasBody, isOpen, pallet, toggle, variant }}
        >
            <div className={cn(className)}>
                {header}
                {body}
            </div>
        </AccordionItemContext.Provider>
    );
};

// ── Accordion Header ──────────────────────────────────────────

type AccordionHeaderProps = {
    children: ReactNode;
} & HTMLAttributes<HTMLButtonElement>;

const AccordionHeader = ({
    children,
    className,
    ...props
}: AccordionHeaderProps) => {
    const { hasBody, isOpen, pallet, toggle, variant } =
        useContext(AccordionItemContext);

    return (
        <Button
            className={cn(
                // base
                'duration-150',
                'ease-in-out',
                'flex',
                'flex-row',
                'overflow-hidden',
                'pr-2',
                'transition-all',
                'w-full',
                isOpen && 'rounded-b-none',
                className,
            )}
            onClick={toggle}
            pallet={pallet}
            variant={variant}
            {...props}
        >
            <span
                className={cn(
                    // base
                    'flex',
                    'flex-1',
                    'flex-row',
                    'gap-2',
                    'items-center',
                    'justify-start',
                    'text-left',
                )}
            >
                {children}
            </span>
            {hasBody && (
                <Icon
                    className={cn(
                        // base
                        'duration-500',
                        'ease-in-out',
                        'shrink-0',
                        'transition-transform',
                        isOpen && 'rotate-180',
                    )}
                    path={mdiChevronDown}
                    size={1}
                />
            )}
        </Button>
    );
};

// ── Accordion Body ────────────────────────────────────────────

type AccordionBodyProps = {
    children: ReactNode;
} & HTMLAttributes<HTMLDivElement>;

const AccordionBody = ({
    children,
    className,
    ...props
}: AccordionBodyProps) => {
    const { isOpen, pallet, variant } = useContext(AccordionItemContext);
    const containerStyle = variantsContainer[variant][pallet];

    return (
        <div
            className={cn(
                // base
                'duration-150',
                'ease-in-out',
                'grid',
                'mt-px',
                'overflow-hidden',
                'transition-all',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                isOpen ? 'rounded-b-md' : '',
                isOpen ? 'rounded-t-none' : 'rounded-t-md',
                containerStyle,
                isOpen && (variant === 'outline' || variant === 'surface')
                    ? 'outline'
                    : 'outline-none',
                className,
            )}
            {...props}
        >
            <div
                className={cn(
                    // base
                    'min-h-0',
                    'overflow-hidden',
                )}
            >
                {children}
            </div>
        </div>
    );
};

// ── Static properties ─────────────────────────────────────────

Accordion.Item = AccordionItem;
Accordion.Header = AccordionHeader;
Accordion.Body = AccordionBody;

export default Accordion;
