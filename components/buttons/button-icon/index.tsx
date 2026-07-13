import { buttonIconGhostColors } from '@/shared/react-core-shared/components/buttons/button-icon/variants/ghost';
import { buttonIconOutlineColors } from '@/shared/react-core-shared/components/buttons/button-icon/variants/outline';
import { buttonIconPlainColors } from '@/shared/react-core-shared/components/buttons/button-icon/variants/plain';
import { buttonIconSolidColors } from '@/shared/react-core-shared/components/buttons/button-icon/variants/solid';
import { buttonIconSubtleColors } from '@/shared/react-core-shared/components/buttons/button-icon/variants/subtle';
import { buttonIconSurfaceColors } from '@/shared/react-core-shared/components/buttons/button-icon/variants/surface';
import type { ColorPalletType } from '@/shared/react-core-shared/types/color_pallets';
import { cn } from '@/shared/react-core-shared/util/cn';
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
    ghost: buttonIconGhostColors,
    outline: buttonIconOutlineColors,
    plain: buttonIconPlainColors,
    solid: buttonIconSolidColors,
    subtle: buttonIconSubtleColors,
    surface: buttonIconSurfaceColors,
} as const;

type ButtonIconProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    icon: string;
    pallet?: ColorPalletType;
    size?: number;
    variant?: VariantButtonType;
};

const ButtonIcon = ({
    icon,
    pallet = 'blue',
    size = 1,
    variant = 'solid',
    className,
    ...props
}: ButtonIconProps) => {
    const buttonStyle = variants[variant][pallet];

    return (
        <button
            className={cn(
                // base
                'cursor-pointer',
                'disabled:cursor-not-allowed',
                'flex',
                'items-center',
                'justify-center',
                'p-2',
                'rounded-md',
                buttonStyle,
                className,
            )}
            {...props}
        >
            <Icon path={icon} size={size} />
        </button>
    );
};

export default ButtonIcon;
