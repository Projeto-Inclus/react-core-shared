import type { FieldVariant } from '@/shared/react-core-shared/components/inputs/field';
import Field from '@/shared/react-core-shared/components/inputs/field';
import { getFieldErrorStyle } from '@/shared/react-core-shared/components/inputs/field/error-style';
import { inputTimeFlushedColors } from '@/shared/react-core-shared/components/inputs/input-time/variants/flushed';
import { inputTimeOutlineColors } from '@/shared/react-core-shared/components/inputs/input-time/variants/outline';
import { inputTimeSubtleColors } from '@/shared/react-core-shared/components/inputs/input-time/variants/subtle';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { InputHTMLAttributes } from 'react';

export type VariantInputType = FieldVariant;

type TimePickerProps = InputHTMLAttributes<HTMLInputElement> & {
    variant?: FieldVariant;
    label?: string;
    error?: string;
};

const timePickerVariants = {
    flushed: inputTimeFlushedColors,
    outline: inputTimeOutlineColors,
    subtle: inputTimeSubtleColors,
} as const;

const InputTime = ({
    variant = 'subtle',
    className,
    label,
    error,
    ...props
}: TimePickerProps) => {
    const inputStyle = timePickerVariants[variant];

    return (
        <Field error={error} label={label} variant={variant}>
            <input
                type={'time'}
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

export default InputTime;
