import type { FieldVariant } from '@/shared/react-core-shared/components/inputs/field';
import Field from '@/shared/react-core-shared/components/inputs/field';
import { getFieldErrorStyle } from '@/shared/react-core-shared/components/inputs/field/error-style';
import { inputDateFlushedColors } from '@/shared/react-core-shared/components/inputs/input-date/variants/flushed';
import { inputDateOutlineColors } from '@/shared/react-core-shared/components/inputs/input-date/variants/outline';
import { inputDateSubtleColors } from '@/shared/react-core-shared/components/inputs/input-date/variants/subtle';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { InputHTMLAttributes } from 'react';

export type VariantInputType = FieldVariant;

type DatePickerProps = InputHTMLAttributes<HTMLInputElement> & {
    variant?: FieldVariant;
    label?: string;
    error?: string;
};

const datePickerVariants = {
    flushed: inputDateFlushedColors,
    outline: inputDateOutlineColors,
    subtle: inputDateSubtleColors,
} as const;

const InputDate = ({
    variant = 'subtle',
    className,
    label,
    error,
    ...props
}: DatePickerProps) => {
    const inputStyle = datePickerVariants[variant];

    return (
        <Field error={error} label={label} variant={variant}>
            <input
                type={'date'}
                className={cn(
                    inputStyle,
                    error && getFieldErrorStyle(variant),
                    className,
                )}
                {...props}
            />
        </Field>
    );
};

export default InputDate;
