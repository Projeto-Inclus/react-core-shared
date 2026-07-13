import { codeSolidColors } from '@/shared/react-core-shared/components/typography/code/variants/solid';
import { codeSubtleColors } from '@/shared/react-core-shared/components/typography/code/variants/subtle';
import { codeSurfaceColors } from '@/shared/react-core-shared/components/typography/code/variants/surface';
import type { ColorPalletType } from '@/shared/react-core-shared/types/color_pallets';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { HTMLAttributes } from 'react';

export type VariantType = 'solid' | 'subtle' | 'surface';

type CodeProps = HTMLAttributes<HTMLElement> & {
    pallet?: ColorPalletType;
    variant?: VariantType;
};

const variants = {
    solid: codeSolidColors,
    subtle: codeSubtleColors,
    surface: codeSurfaceColors,
} as const;

const Code = ({
    pallet = 'blue',
    variant = 'subtle',
    className,
    children,
    ...props
}: CodeProps) => {
    return (
        <code
            className={cn(
                // base
                'px-1',
                'rounded',
                variants[variant][pallet],
                className,
            )}
            {...props}
        >
            {children}
        </code>
    );
};

export default Code;
