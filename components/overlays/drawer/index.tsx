import type {
    DrawerLocation,
    DrawerSize,
} from '@/shared/react-core-shared/types/sidebar';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { ReactNode } from 'react';
import { useEffect } from 'react';

type DrawerProps = {
    children: ReactNode;
    location?: DrawerLocation;
    onClose?: () => void;
    open: boolean;
    size?: DrawerSize;
};

const sizeWidth: Record<DrawerSize, string> = {
    full: 'w-screen',
    lg: 'w-96',
    md: 'w-80',
    sm: 'w-64',
    xl: 'w-[32rem]',
    xs: 'w-48',
};

const sizeHeight: Record<DrawerSize, string> = {
    full: 'h-screen',
    lg: 'h-64',
    md: 'h-48',
    sm: 'h-32',
    xl: 'h-80',
    xs: 'h-24',
};

const position: Record<DrawerLocation, string> = {
    bottom: 'bottom-0 flex-row left-0 right-0',
    left: 'bottom-0 flex-col left-0 top-0',
    right: 'bottom-0 flex-col right-0 top-0',
    top: 'flex-row left-0 right-0 top-0',
};

const closedTranslate: Record<DrawerLocation, string> = {
    bottom: 'translate-y-full',
    left: '-translate-x-full',
    right: 'translate-x-full',
    top: '-translate-y-full',
};

const Drawer = ({
    children,
    location = 'left',
    onClose,
    open,
    size = 'md',
}: DrawerProps) => {
    useEffect(() => {
        if (!open || !onClose) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [open, onClose]);

    const isVertical = location === 'left' || location === 'right';
    const sizeClass = isVertical ? sizeWidth[size] : sizeHeight[size];

    return (
        <>
            {open && (
                <div
                    className={cn(
                        // base
                        'backdrop-blur-sm',
                        'bg-black/50',
                        'fixed',
                        'inset-0',
                        'z-40',
                    )}
                    onClick={onClose}
                />
            )}

            <div
                className={cn(
                    // base
                    'bg-white',
                    'fixed',
                    'flex',
                    'flex-col',
                    'overflow-y-auto',
                    'shrink-0',
                    'transition-transform',
                    'z-50',
                    position[location],
                    sizeClass,
                    open
                        ? 'translate-x-0 translate-y-0'
                        : closedTranslate[location],
                )}
            >
                {children}
            </div>
        </>
    );
};

export default Drawer;
