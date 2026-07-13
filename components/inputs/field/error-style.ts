import { cn } from '@/shared/react-core-shared/util/cn';
import type { FieldVariant } from '@/shared/react-core-shared/components/inputs/field';

export function getFieldErrorStyle(variant: FieldVariant): string {
    return cn(
        variant === 'subtle' && 'bg-red-0',
        variant === 'subtle' && 'focus:outline-red-300',
        variant === 'outline' && 'outline-red-100',
        variant === 'outline' && 'focus:outline-red-300',
        variant === 'flushed' && 'border-red-100',
        variant === 'flushed' && 'focus:border-red-300',
        variant === 'flushed' &&
            'focus:shadow-[0_1px_0_0_var(--color-red-300)]',
    );
}
