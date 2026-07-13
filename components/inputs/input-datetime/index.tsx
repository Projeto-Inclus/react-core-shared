import type { FieldVariant } from '@/shared/react-core-shared/components/inputs/field';
import Field from '@/shared/react-core-shared/components/inputs/field';
import { getFieldErrorStyle } from '@/shared/react-core-shared/components/inputs/field/error-style';
import { inputDatetimeFlushedColors } from '@/shared/react-core-shared/components/inputs/input-datetime/variants/flushed';
import { inputDatetimeOutlineColors } from '@/shared/react-core-shared/components/inputs/input-datetime/variants/outline';
import { inputDatetimeSubtleColors } from '@/shared/react-core-shared/components/inputs/input-datetime/variants/subtle';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { InputHTMLAttributes } from 'react';

export type VariantInputType = FieldVariant;

type DatetimePickerProps = InputHTMLAttributes<HTMLInputElement> & {
    variant?: FieldVariant;
    label?: string;
    error?: string;
};

const dateTimePickerVariants = {
    flushed: inputDatetimeFlushedColors,
    outline: inputDatetimeOutlineColors,
    subtle: inputDatetimeSubtleColors,
} as const;

const InputDatetime = ({
    variant = 'subtle',
    className,
    label,
    error,
    ...props
}: DatetimePickerProps) => {
    const inputStyle = dateTimePickerVariants[variant];

    return (
        <Field error={error} label={label} variant={variant}>
            <input
                type={'datetime-local'}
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

export default InputDatetime;
