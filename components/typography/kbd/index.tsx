import { kbdSolidColors } from '@/shared/react-core-shared/components/typography/kbd/variants/solid';
import { kbdSubtleColors } from '@/shared/react-core-shared/components/typography/kbd/variants/subtle';
import { kbdSurfaceColors } from '@/shared/react-core-shared/components/typography/kbd/variants/surface';
import type { ColorPalletType } from '@/shared/react-core-shared/types/color_pallets';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { HTMLAttributes } from 'react';

export type VariantType = 'solid' | 'subtle' | 'surface';

type KbdProps = HTMLAttributes<HTMLElement> & {
    pallet?: ColorPalletType;
    variant?: VariantType;
};

const variants = {
    solid: kbdSolidColors,
    subtle: kbdSubtleColors,
    surface: kbdSurfaceColors,
} as const;

const Kbd = ({
    pallet = 'blue',
    variant = 'subtle',
    className,
    children,
    ...props
}: KbdProps) => {
    return (
        <kbd
            className={cn(
                // base
                'px-1.5',
                'py-0.5',
                'rounded',
                'text-xs',
                variants[variant][pallet],
                className,
            )}
            {...props}
        >
            {children}
        </kbd>
    );
};

export default Kbd;
