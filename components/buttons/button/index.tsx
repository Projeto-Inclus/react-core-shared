import { buttonGhostColors } from '@/shared/react-core-shared/components/buttons/button/variants/ghost';
import { buttonOutlineColors } from '@/shared/react-core-shared/components/buttons/button/variants/outline';
import { buttonPlainColors } from '@/shared/react-core-shared/components/buttons/button/variants/plain';
import { buttonSolidColors } from '@/shared/react-core-shared/components/buttons/button/variants/solid';
import { buttonSubtleColors } from '@/shared/react-core-shared/components/buttons/button/variants/subtle';
import { buttonSurfaceColors } from '@/shared/react-core-shared/components/buttons/button/variants/surface';
import type { ColorPalletType } from '@/shared/react-core-shared/types/color_pallets';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type VariantButtonType =
    | 'ghost'
    | 'outline'
    | 'plain'
    | 'solid'
    | 'subtle'
    | 'surface';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    pallet?: ColorPalletType;
    variant?: VariantButtonType;
    children: ReactNode;
};

const variants = {
    ghost: buttonGhostColors,
    outline: buttonOutlineColors,
    plain: buttonPlainColors,
    solid: buttonSolidColors,
    subtle: buttonSubtleColors,
    surface: buttonSurfaceColors,
} as const;

const Button = ({
    pallet = 'blue',
    variant = 'solid',
    className,
    children,
    ...props
}: ButtonProps) => {
    const buttonStyle = variants[variant][pallet];

    return (
        <button
            className={cn(
                // base
                'cursor-pointer',
                'disabled:cursor-not-allowed',
                'flex',
                'flex-row',
                'gap-2',
                'items-center',
                'justify-center',
                'px-4',
                'py-2',
                'rounded-md',
                buttonStyle,
                className,
            )}
            {...props}
        >
            {children}
        </button>
    );
};
export default Button;
