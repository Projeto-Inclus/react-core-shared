import type { ReactNode } from 'react';
import { cn } from '@/shared/react-core-shared/util/cn';

export type FieldVariant = 'outline' | 'subtle' | 'flushed';

type FieldProps = {
    label?: string;
    error?: string;
    variant?: FieldVariant;
    children: ReactNode;
};

const Field = ({ children, error, label, variant = 'subtle' }: FieldProps) => {
    return (
        <div
            className={cn(
                // base
                'flex',
                'flex-col',
                'gap-0',
                'relative',
            )}
        >
            {label && (
                <label
                    className={cn('text-sm', variant !== 'flushed' && 'mb-1')}
                >
                    {label}
                </label>
            )}

            {children}

            {error && (
                <span
                    className={cn(
                        // base
                        'bottom-[-1.2rem]',
                        'mt-1',
                        'text-red-500',
                        'text-xs',
                    )}
                >
                    {error}
                </span>
            )}
        </div>
    );
};

export { Field };
export default Field;
