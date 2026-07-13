import { highlightSolidColors } from '@/shared/react-core-shared/components/typography/highlight/variants/solid';
import { highlightSubtleColors } from '@/shared/react-core-shared/components/typography/highlight/variants/subtle';
import { highlightSurfaceColors } from '@/shared/react-core-shared/components/typography/highlight/variants/surface';
import type { ColorPalletType } from '@/shared/react-core-shared/types/color_pallets';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { HTMLAttributes } from 'react';

export type VariantType = 'solid' | 'subtle' | 'surface';

type HighlightProps = HTMLAttributes<HTMLDivElement> & {
    pallet?: ColorPalletType;
    variant?: VariantType;
};

const variants = {
    solid: highlightSolidColors,
    subtle: highlightSubtleColors,
    surface: highlightSurfaceColors,
} as const;

const Highlight = ({
    pallet = 'blue',
    variant = 'subtle',
    className,
    children,
    ...props
}: HighlightProps) => {
    return (
        <span
            className={cn(
                // base
                'px-px',
                'text-center',
                variants[variant][pallet],
                className,
            )}
            {...props}
        >
            {children}
        </span>
    );
};

export default Highlight;
