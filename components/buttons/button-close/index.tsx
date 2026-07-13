import { buttonColseGhostColors } from '@/shared/react-core-shared/components/buttons/button-close/variants/ghost';
import { buttonColseOutlineColors } from '@/shared/react-core-shared/components/buttons/button-close/variants/outline';
import { buttonColsePlainColors } from '@/shared/react-core-shared/components/buttons/button-close/variants/plain';
import { buttonColseSolidColors } from '@/shared/react-core-shared/components/buttons/button-close/variants/solid';
import { buttonColseSubtleColors } from '@/shared/react-core-shared/components/buttons/button-close/variants/subtle';
import { buttonColseSurfaceColors } from '@/shared/react-core-shared/components/buttons/button-close/variants/surface';
import type { ColorPalletType } from '@/shared/react-core-shared/types/color_pallets';
import { cn } from '@/shared/react-core-shared/util/cn';
import { mdiClose } from '@mdi/js';
import { Icon } from '@mdi/react';
import type { ButtonHTMLAttributes } from 'react';

export type VariantButtonType =
    | 'ghost'
    | 'outline'
    | 'plain'
    | 'solid'
    | 'subtle'
    | 'surface';

const variants = {
    ghost: buttonColseGhostColors,
    outline: buttonColseOutlineColors,
    plain: buttonColsePlainColors,
    solid: buttonColseSolidColors,
    subtle: buttonColseSubtleColors,
    surface: buttonColseSurfaceColors,
} as const;

type ButtonCloseProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    pallet?: ColorPalletType;
    variant?: VariantButtonType;
};

const ButtonClose = ({
    pallet = 'blue',
    variant = 'solid',
    className,
    'aria-label': ariaLabel = 'Close',
    ...props
}: ButtonCloseProps) => {
    const buttonStyle = variants[variant][pallet];

    return (
        <button
            aria-label={ariaLabel}
            className={cn(
                // base
                'cursor-pointer',
                'disabled:cursor-not-allowed',
                'p-2',
                'rounded-md',
                buttonStyle,
                className,
            )}
            {...props}
        >
            <Icon path={mdiClose} size={1} />
        </button>
    );
};

export default ButtonClose;
