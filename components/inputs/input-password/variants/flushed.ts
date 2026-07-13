import { cn } from '@/shared/react-core-shared/util/cn';

export const inputPasswordFlushedColors = cn(
    // base
    'border-b',
    'border-gray-200',
    'disabled:text-gray-200',
    'focus:border-gray-300',
    'focus:ring-0',
    'focus:shadow-[0_1px_0_0_var(--color-gray-300)]',
    'outline-none',
    'px-0',
    'py-2',
    'required:border-amber-200',
    'required:focus:border-amber-300',
    'required:focus:shadow-[0_1px_0_0_var(--color-amber-300)]',
    'rounded-none',
);
