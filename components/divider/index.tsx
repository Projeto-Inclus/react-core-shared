import { cn } from '@/shared/react-core-shared/util/cn';
import type { HTMLAttributes } from 'react';

type DividerProps = HTMLAttributes<HTMLDivElement> & {
    direction?: 'horizontal' | 'vertical';
};

const Divider = ({
    direction = 'horizontal',
    className,
    ...props
}: DividerProps) => {
    return (
        <div
            role={'separator'}
            aria-orientation={direction}
            className={cn(
                direction === 'horizontal'
                    ? 'w-full border-t'
                    : 'self-stretch border-l',
                'border-gray-300',
                className,
            )}
            {...props}
        />
    );
};

export default Divider;
