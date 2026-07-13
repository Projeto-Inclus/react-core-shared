import Field, {
    type FieldVariant,
} from '@/shared/react-core-shared/components/inputs/field';
import { getFieldErrorStyle } from '@/shared/react-core-shared/components/inputs/field/error-style';
import { inputPasswordFlushedColors } from '@/shared/react-core-shared/components/inputs/input-password/variants/flushed';
import { inputPasswordOutlineColors } from '@/shared/react-core-shared/components/inputs/input-password/variants/outline';
import { inputPasswordSubtleColors } from '@/shared/react-core-shared/components/inputs/input-password/variants/subtle';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { InputHTMLAttributes } from 'react';
import { useCallback, useState } from 'react';

export type VariantInputType = FieldVariant;

type InputPasswordProps = InputHTMLAttributes<HTMLInputElement> & {
    variant?: FieldVariant;
    label?: string;
    error?: string;
};

const inputVariants = {
    flushed: inputPasswordFlushedColors,
    outline: inputPasswordOutlineColors,
    subtle: inputPasswordSubtleColors,
} as const;

const InputPassword = ({
    variant = 'subtle',
    className,
    label,
    error,
    ...props
}: InputPasswordProps) => {
    const [visible, setVisible] = useState(false);
    const toggle = useCallback(() => setVisible((v) => !v), []);

    const inputStyle = inputVariants[variant];

    return (
        <Field error={error} label={label} variant={variant}>
            <div className={cn('relative')}>
                <input
                    type={visible ? 'text' : 'password'}
                    className={cn(
                        // base
                        'pr-10',
                        'w-full',
                        inputStyle,
                        error && getFieldErrorStyle(variant),
                        className,
                    )}
                    {...props}
                />

                <button
                    className={cn(
                        // base
                        '-translate-y-1/2',
                        'absolute',
                        'focus:outline-none',
                        'hover:text-gray-600',
                        'p-1',
                        'rounded',
                        'text-gray-400',
                        'top-1/2',
                        variant === 'flushed' ? 'right-0' : 'right-2',
                    )}
                    onClick={toggle}
                    tabIndex={-1}
                    type={'button'}
                >
                    {visible ? <EyeOffIcon /> : <EyeOnIcon />}
                </button>
            </div>
        </Field>
    );
};

const EyeOnIcon = () => (
    <svg
        className={cn(
            // base
            'h-5',
            'w-5',
        )}
        fill={'none'}
        stroke={'currentColor'}
        strokeLinecap={'round'}
        strokeLinejoin={'round'}
        strokeWidth={2}
        viewBox={'0 0 24 24'}
    >
        <path d={'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z'} />
        <circle cx={12} cy={12} r={3} />
    </svg>
);

const EyeOffIcon = () => (
    <svg
        className={cn(
            // base
            'h-5',
            'w-5',
        )}
        fill={'none'}
        stroke={'currentColor'}
        strokeLinecap={'round'}
        strokeLinejoin={'round'}
        strokeWidth={2}
        viewBox={'0 0 24 24'}
    >
        <path
            d={
                'M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94'
            }
        />
        <path
            d={
                'M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19'
            }
        />
        <line x1={1} x2={23} y1={1} y2={23} />
        <path d={'M14.12 14.12a3 3 0 1 1-4.24-4.24'} />
    </svg>
);

export default InputPassword;
