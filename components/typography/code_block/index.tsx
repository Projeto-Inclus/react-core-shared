import { codeBlockSolidColors } from '@/shared/react-core-shared/components/typography/code_block/variants/solid';
import { codeBlockSubtleColors } from '@/shared/react-core-shared/components/typography/code_block/variants/subtle';
import { codeBlockSurfaceColors } from '@/shared/react-core-shared/components/typography/code_block/variants/surface';
import type { ColorPalletType } from '@/shared/react-core-shared/types/color_pallets';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { HTMLAttributes } from 'react';

export type VariantType = 'solid' | 'subtle' | 'surface';

type CodeblockProps = HTMLAttributes<HTMLDivElement> & {
    pallet?: ColorPalletType;
    variant?: VariantType;
};

const variants = {
    solid: codeBlockSolidColors,
    subtle: codeBlockSubtleColors,
    surface: codeBlockSurfaceColors,
} as const;

const Codeblock = ({
    pallet = 'blue',
    variant = 'solid',
    className,
    children,
    ...props
}: CodeblockProps) => {
    return (
        <div
            className={cn(
                // base
                'pl-3',
                'pr-1',
                variants[variant][pallet],
                className,
            )}
            {...props}
        >
            <pre
                className={cn(
                    // base
                    'font-mono',
                    'overflow-x-auto',
                    'py-2',
                    'text-sm',
                )}
            >
                <code>{children}</code>
            </pre>
        </div>
    );
};

export default Codeblock;
