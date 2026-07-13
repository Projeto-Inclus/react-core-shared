import type { FieldVariant } from '@/shared/react-core-shared/components/inputs/field';
import Field from '@/shared/react-core-shared/components/inputs/field';
import { getFieldErrorStyle } from '@/shared/react-core-shared/components/inputs/field/error-style';
import { inputSelectFlushedColors } from '@/shared/react-core-shared/components/inputs/input-select/variants/flushed';
import { inputSelectOutlineColors } from '@/shared/react-core-shared/components/inputs/input-select/variants/outline';
import { inputSelectSubtleColors } from '@/shared/react-core-shared/components/inputs/input-select/variants/subtle';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { SelectHTMLAttributes } from 'react';

export type VariantSelectType = FieldVariant;

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
    variant?: FieldVariant;
    label?: string;
    error?: string;
    placeholder?: string;
};

const selectVariants = {
    flushed: inputSelectFlushedColors,
    outline: inputSelectOutlineColors,
    subtle: inputSelectSubtleColors,
} as const;

const InputSelect = ({
    variant = 'subtle',
    className,
    label,
    error,
    placeholder,
    children,
    ...props
}: SelectProps) => {
    const selectStyle = selectVariants[variant];

    return (
        <Field error={error} label={label} variant={variant}>
            <div className={cn('relative')}>
                <select
                    className={cn(
                        // base
                        'appearance-none',
                        'py-2',
                        selectStyle,
                        variant !== 'flushed' && 'px-3',
                        variant === 'flushed' ? 'pr-6' : 'pr-8',
                        error && getFieldErrorStyle(variant),
                        className,
                    )}
                    defaultValue={''}
                    {...props}
                >
                    {placeholder && (
                        <option disabled hidden value={''}>
                            {placeholder}
                        </option>
                    )}
                    {children}
                </select>

                <svg
                    className={cn(
                        // base
                        '-translate-y-1/2',
                        'absolute',
                        'h-4',
                        'pointer-events-none',
                        'top-1/2',
                        'w-4',
                        variant === 'flushed' ? 'right-0' : 'right-2',
                    )}
                    fill={'none'}
                    stroke={'currentColor'}
                    strokeWidth={'2'}
                    viewBox={'0 0 24 24'}
                >
                    <path
                        d={'M19 9l-7 7-7-7'}
                        strokeLinecap={'round'}
                        strokeLinejoin={'round'}
                    />
                </svg>
            </div>
        </Field>
    );
};

export default InputSelect;
