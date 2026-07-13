import type { InputHTMLAttributes } from 'react';
import type { ColorPalletType } from '@/shared/react-core-shared/types/color_pallets';
import { cn } from '@/shared/react-core-shared/util/cn';
import {
    inputCheckboxOutlineColors,
    checkmarkOutlineColors,
} from '@/shared/react-core-shared/components/inputs/input-checkbox/variants/outline';
import {
    inputCheckboxSolidColors,
    checkmarkSolidColors,
} from '@/shared/react-core-shared/components/inputs/input-checkbox/variants/solid';
import {
    inputCheckboxSubtleColors,
    checkmarkSubtleColors,
} from '@/shared/react-core-shared/components/inputs/input-checkbox/variants/subtle';
import {
    inputCheckboxSurfaceColors,
    checkmarkSurfaceColors,
} from '@/shared/react-core-shared/components/inputs/input-checkbox/variants/surface';

export type VariantCheckboxType = 'outline' | 'solid' | 'subtle' | 'surface';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    pallet?: ColorPalletType;
    variant?: VariantCheckboxType;
};

const checkboxVariants = {
    outline: inputCheckboxOutlineColors,
    solid: inputCheckboxSolidColors,
    subtle: inputCheckboxSubtleColors,
    surface: inputCheckboxSurfaceColors,
} as const;

const checkmarkVariants = {
    outline: checkmarkOutlineColors,
    solid: checkmarkSolidColors,
    subtle: checkmarkSubtleColors,
    surface: checkmarkSurfaceColors,
} as const;

const InputCheckbox = ({
    label,
    pallet = 'blue',
    variant = 'outline',
    className,
    ...props
}: InputProps) => {
    const checkboxStyle = checkboxVariants[variant][pallet];
    const checkmarkStyle = checkmarkVariants[variant][pallet];

    return (
        <label
            className={cn(
                // base
                'cursor-pointer',
                'flex',
                'gap-1.5',
                'items-center',
                'peer-disabled:cursor-not-allowed',
                'relative',
            )}
        >
            <input
                type={'checkbox'}
                className={cn(
                    // base
                    'appearance-none',
                    'border',
                    'min-h-4.5',
                    'min-w-4.5',
                    'peer',
                    'rounded-sm',
                    checkboxStyle,
                    className,
                )}
                {...props}
            />
            <svg
                className={cn(
                    // base
                    'absolute',
                    'h-3.5',
                    'hidden',
                    'left-0.5',
                    'peer-checked:block',
                    'pointer-events-none',
                    'top-0.5',
                    'w-3.5',
                    checkmarkStyle,
                )}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'3'}
                viewBox={'0 0 16 16'}
            >
                <path d={'M3 8L6.5 11.5L13 5'} />
            </svg>
            {label && (
                <span
                    className={cn(
                        // base
                        'select-none',
                        'text-sm',
                        props.disabled && 'text-gray-200',
                    )}
                >
                    {label}
                </span>
            )}
        </label>
    );
};
export default InputCheckbox;
