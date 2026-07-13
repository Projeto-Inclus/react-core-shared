import { cn } from '@/shared/react-core-shared/util/cn';
import type { ReactNode } from 'react';

export const PageTitle = ({ children }: { children: string }) => (
    <div
        className={cn(
            // base
            'flex',
            'flex-col',
            'gap-2',
        )}
    >
        <h2
            className={cn(
                // base
                'font-bold',
                'text-xl',
            )}
        >
            {children}
        </h2>
        <hr className={cn('border-gray-200')} />
    </div>
);

export const SectionTitle = ({ children }: { children: string }) => (
    <h3
        className={cn(
            // base
            'font-semibold',
            'text-lg',
        )}
    >
        {children}
    </h3>
);

export const ExampleGrid = ({ children }: { children: ReactNode }) => (
    <div
        className={cn(
            // base
            'flex',
            'flex-row',
            'flex-wrap',
            'gap-4',
            'items-start',
        )}
    >
        {children}
    </div>
);

export const CodeBlock = ({ code }: { code: string }) => (
    <pre
        className={cn(
            // base
            'bg-gray-50',
            'border',
            'border-gray-300',
            'font-mono',
            'overflow-x-auto',
            'p-3',
            'rounded',
            'text-sm',
        )}
    >
        <code>{code}</code>
    </pre>
);
