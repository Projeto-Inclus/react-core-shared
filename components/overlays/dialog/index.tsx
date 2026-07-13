import ButtonClose from '@/shared/react-core-shared/components/buttons/button-close';
import { cn } from '@/shared/react-core-shared/util/cn';
import {
    Children,
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
    type HTMLAttributes,
    type ReactNode,
    type RefCallback,
} from 'react';

type DialogContextValue = {
    onClose?: () => void;
    size?: DialogSize;
    scroll?: 'inside' | 'outside';
    registerBodyRef?: RefCallback<HTMLDivElement>;
};

const DialogContext = createContext<DialogContextValue>({});

const DIALOG_SIZE_CONFIG = {
    '2xl': {
        align: 'items-start justify-center',
        dialogClass: 'h-auto rounded-lg w-2xl',
        overlayPad: 'p-10',
    },
    '3xl': {
        align: 'items-start justify-center',
        dialogClass: 'h-auto rounded-lg w-3xl',
        overlayPad: 'p-10',
    },
    '4xl': {
        align: 'items-start justify-center',
        dialogClass: 'h-auto rounded-lg w-4xl',
        overlayPad: 'p-10',
    },
    '5xl': {
        align: 'items-start justify-center',
        dialogClass: 'h-auto rounded-lg w-5xl',
        overlayPad: 'p-10',
    },
    '6xl': {
        align: 'items-start justify-center',
        dialogClass: 'h-auto rounded-lg w-6xl',
        overlayPad: 'p-10',
    },
    '7xl': {
        align: 'items-start justify-center',
        dialogClass: 'h-auto rounded-lg w-7xl',
        overlayPad: 'p-10',
    },
    cover: {
        align: 'items-stretch',
        dialogClass: 'flex-1 h-full rounded-lg',
        overlayPad: 'p-10',
    },
    full: {
        align: 'items-stretch',
        dialogClass: 'flex-1 h-full',
        overlayPad: 'p-0',
    },
    lg: {
        align: 'items-start justify-center',
        dialogClass: 'h-auto rounded-lg w-lg',
        overlayPad: 'p-10',
    },
    md: {
        align: 'items-start justify-center',
        dialogClass: 'h-auto rounded-lg w-md',
        overlayPad: 'p-10',
    },
    sm: {
        align: 'items-start justify-center',
        dialogClass: 'h-auto rounded-lg w-sm',
        overlayPad: 'p-10',
    },
    xl: {
        align: 'items-start justify-center',
        dialogClass: 'h-auto rounded-lg w-xl',
        overlayPad: 'p-10',
    },
    xs: {
        align: 'items-start justify-center',
        dialogClass: 'h-auto rounded-lg w-xs',
        overlayPad: 'p-10',
    },
} as const;

type DialogSize = keyof typeof DIALOG_SIZE_CONFIG;

type DialogPosition = 'top' | 'center' | 'bottom';

const DIALOG_MARGIN = {
    bottom: 'mt-auto',
    center: 'mb-auto mt-auto',
    top: '',
} as const satisfies Record<DialogPosition, string>;

type DialogProps = {
    children: ReactNode;
    open: boolean;
    onClose?: () => void;
    static?: boolean;
    size?: DialogSize;
    position?: DialogPosition;
    scroll?: 'inside' | 'outside';
} & HTMLAttributes<HTMLDivElement>;

const Dialog = ({
    children,
    className,
    onClose,
    open,
    static: staticProp = true,
    size: sizeProp = 'lg',
    position: positionProp = 'top',
    scroll: scrollProp = 'outside',
    ...props
}: DialogProps) => {
    const sizeConfig = DIALOG_SIZE_CONFIG[sizeProp];
    const isFluid = sizeProp === 'cover' || sizeProp === 'full';
    const dialogMargin = isFluid ? '' : DIALOG_MARGIN[positionProp];
    const scrollOverlay =
        scrollProp === 'outside'
            ? 'overflow-y-auto'
            : isFluid
              ? ''
              : 'overflow-y-hidden';
    const scrollDialog =
        scrollProp === 'inside' && !isFluid ? 'max-h-full' : '';
    const overlayRef = useRef<HTMLDivElement>(null);
    const bodyRef = useRef<HTMLDivElement | null>(null);
    const registerBodyRef = useCallback((el: HTMLDivElement | null) => {
        bodyRef.current = el;
    }, []);

    useEffect(() => {
        if (open) {
            if (scrollProp === 'inside') {
                bodyRef.current?.scrollTo(0, 0);
            } else if (scrollProp === 'outside') {
                overlayRef.current?.scrollTo(0, 0);
            }
        }
    }, [open, scrollProp]);

    const [visible, setVisible] = useState(open);

    useEffect(() => {
        if (open) {
            const id = requestAnimationFrame(() => setVisible(true));

            return () => cancelAnimationFrame(id);
        }

        const id = requestAnimationFrame(() => setVisible(false));

        return () => cancelAnimationFrame(id);
    }, [open]);

    let header: ReactNode = null;
    let body: ReactNode = null;
    let footer: ReactNode = null;

    for (const child of Children.toArray(children)) {
        if (
            typeof child === 'object' &&
            'type' in child &&
            child.type === DialogHeader
        ) {
            header = child;
        } else if (
            typeof child === 'object' &&
            'type' in child &&
            child.type === DialogBody
        ) {
            body = child;
        } else if (
            typeof child === 'object' &&
            'type' in child &&
            child.type === DialogFooter
        ) {
            footer = child;
        }
    }

    return (
        <DialogContext.Provider
            value={{
                onClose,
                registerBodyRef,
                scroll: scrollProp,
                size: sizeProp,
            }}
        >
            <div
                className={cn(
                    // base
                    'bg-black/50',
                    'duration-200',
                    'ease-out',
                    'fixed',
                    'flex',
                    'flex-row',
                    'h-screen',
                    'inset-0',
                    'transition-opacity',
                    'w-screen',
                    'z-9000',
                    visible ? 'opacity-100' : 'pointer-events-none opacity-0',
                    sizeConfig.align,
                    scrollOverlay,
                    sizeConfig.overlayPad,
                    className,
                )}
                aria-hidden={!visible}
                ref={overlayRef}
                onClick={staticProp ? undefined : onClose}
                {...props}
            >
                <div
                    className={cn(
                        // base
                        'bg-white',
                        'duration-200',
                        'ease-out',
                        'flex',
                        'flex-col',
                        'transition-all',
                        visible ? 'opacity-100' : 'opacity-0',
                        !isFluid && (visible ? 'scale-100' : 'scale-95'),
                        scrollDialog,
                        dialogMargin,
                        sizeConfig.dialogClass,
                    )}
                    onClick={(e) => e.stopPropagation()}
                >
                    {header || body || footer ? (
                        <>
                            {header}
                            {body}
                            {footer}
                        </>
                    ) : (
                        children
                    )}
                </div>
            </div>
        </DialogContext.Provider>
    );
};

type DialogHeaderProps = {
    children: ReactNode;
} & HTMLAttributes<HTMLDivElement>;

const DialogHeader = ({ children, className, ...props }: DialogHeaderProps) => {
    const { onClose } = useContext(DialogContext);

    return (
        <div
            className={cn(
                // base
                'border-b',
                'border-b-gray-0',
                'flex',
                'flex-row',
                'justify-between',
                'pl-4',
                'pr-2',
                'py-2',
                className,
            )}
            {...props}
        >
            <div className={cn('content-center')}>{children}</div>
            {onClose && (
                <ButtonClose
                    onClick={onClose}
                    pallet={'gray'}
                    variant={'ghost'}
                />
            )}
        </div>
    );
};

type DialogBodyProps = {
    children: ReactNode;
} & HTMLAttributes<HTMLDivElement>;

const DialogBody = ({ children, className, ...props }: DialogBodyProps) => {
    const { registerBodyRef, scroll, size } = useContext(DialogContext);
    const isFluid = size === 'cover' || size === 'full';
    const isScrollInside = scroll === 'inside';

    return (
        <div
            ref={registerBodyRef}
            className={cn(
                // base
                'flex',
                'gap-4',
                'overflow-x-hidden',
                'p-4',
                isScrollInside && 'min-h-0 flex-1 overflow-y-auto',
                isFluid && 'flex-1',
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
};

type DialogFooterProps = {
    children: ReactNode;
} & HTMLAttributes<HTMLDivElement>;

const DialogFooter = ({ children, className, ...props }: DialogFooterProps) => {
    return (
        <div
            className={cn(
                // base
                'border-t',
                'border-t-gray-0',
                'flex',
                'gap-4',
                'justify-end',
                'p-4',
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
};

Dialog.Header = DialogHeader;
Dialog.Body = DialogBody;
Dialog.Footer = DialogFooter;

export default Dialog;
