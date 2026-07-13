import { blockquoteSolidColors } from '@/shared/react-core-shared/components/typography/blockquote/variants/solid';
import { blockquoteSubtleColors } from '@/shared/react-core-shared/components/typography/blockquote/variants/subtle';
import { blockquoteSurfaceColors } from '@/shared/react-core-shared/components/typography/blockquote/variants/surface';
import type { ColorPalletType } from '@/shared/react-core-shared/types/color_pallets';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { HTMLAttributes } from 'react';

export type VariantType = 'solid' | 'subtle' | 'surface';

type BlockquoteProps = HTMLAttributes<HTMLDivElement> & {
    pallet?: ColorPalletType;
    variant?: VariantType;
    transparent?: boolean;
};

const variants = {
    solid: blockquoteSolidColors,
    subtle: blockquoteSubtleColors,
    surface: blockquoteSurfaceColors,
} as const;

const Blockquote = ({
    pallet = 'blue',
    variant = 'solid',
    transparent = false,
    className,
    children,
    ...props
}: BlockquoteProps) => {
    return (
        <div
            className={cn(
                // base
                'pl-3',
                'pr-1',
                variants[variant][pallet],
                className,
                transparent && 'bg-transparent',
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export default Blockquote;
