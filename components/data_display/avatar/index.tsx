import {
    avatarOutlineColorsIn,
    avatarOutlineColorsOut,
} from '@/shared/react-core-shared/components/data_display/avatar/variants/outline';
import {
    avatarSolidColorsIn,
    avatarSolidColorsOut,
} from '@/shared/react-core-shared/components/data_display/avatar/variants/solid';
import {
    avatarSubtleColorsIn,
    avatarSubtleColorsOut,
} from '@/shared/react-core-shared/components/data_display/avatar/variants/subtle';
import {
    avatarSurfaceColorsIn,
    avatarSurfaceColorsOut,
} from '@/shared/react-core-shared/components/data_display/avatar/variants/surface';
import type { ColorPalletType } from '@/shared/react-core-shared/types/color_pallets';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { ImgHTMLAttributes } from 'react';

export type VariantAvatarType = 'outline' | 'solid' | 'subtle' | 'surface';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

type AvatarShape = 'square' | 'rounded' | 'full';

type AvatarProps = {
    alt?: string;
    name?: string;
    pallet?: ColorPalletType;
    palletRandom?: boolean;
    size?: AvatarSize;
    src?: string;
    variant?: VariantAvatarType;
    shape?: AvatarShape;
    ring?: boolean;
} & ImgHTMLAttributes<HTMLImageElement>;

const avatarSizesOut: Record<AvatarSize, string> = {
    '2xl': 'h-14 text-2xl w-14',
    lg: 'h-12 text-xl w-12',
    md: 'h-11 text-lg w-11',
    sm: 'h-10 text-md w-10',
    xl: 'h-13 text-2xl w-13',
    xs: 'h-9 text-sm w-9',
};

const avatarSizesIn: Record<AvatarSize, string> = {
    '2xl': 'h-13 text-2xl w-13',
    lg: 'h-11 text-xl w-11',
    md: 'h-10 text-lg w-10',
    sm: 'h-9 text-md w-9',
    xl: 'h-12 text-2xl w-12',
    xs: 'h-8 text-sm w-8',
};

const avatarShapes: Record<AvatarShape, string> = {
    full: 'rounded-full',
    rounded: 'rounded-xl',
    square: 'rounded-none',
};

const variantsOut = {
    outline: avatarOutlineColorsOut,
    solid: avatarSolidColorsOut,
    subtle: avatarSubtleColorsOut,
    surface: avatarSurfaceColorsOut,
} as const;

const variantsIn = {
    outline: avatarOutlineColorsIn,
    solid: avatarSolidColorsIn,
    subtle: avatarSubtleColorsIn,
    surface: avatarSurfaceColorsIn,
} as const;

function getInitials(name: string): string {
    const words = name.trim().split(/\s+/);

    if (words.length === 0) {
        return '';
    }

    if (words.length === 1) {
        return words[0].charAt(0).toUpperCase();
    }

    return `${words[0].charAt(0)}${words[words.length - 1].charAt(0)}`.toUpperCase();
}

const palletList: ColorPalletType[] = [
    'blue',
    'cyan',
    'fuchsia',
    'gray',
    'green',
    'lime',
    'orange',
    'pink',
    'purple',
    'red',
    'teal',
    'yellow',
];

function getPalletRandom(name: string): ColorPalletType {
    let hash = 0;

    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }

    return palletList[Math.abs(hash) % palletList.length];
}

const Avatar = ({
    alt,
    className,
    name,
    pallet = 'gray',
    palletRandom = false,
    size = 'lg',
    src,
    variant = 'solid',
    shape = 'full',
    ring = false,
    ...props
}: AvatarProps) => {
    const initials = name ? getInitials(name) : '';
    const resolvedPallet =
        palletRandom && name ? getPalletRandom(name) : pallet;

    const avatarStyleOut = variantsOut[variant][resolvedPallet];
    const avatarStyleIn = variantsIn[variant][resolvedPallet];

    return (
        <div
            className={cn(
                ring && 'outline-2 outline-blue-500',
                'overflow-hidden',
                ring && 'p-0.5',
                avatarShapes[shape],
                avatarSizesOut[size],
                ring && avatarStyleOut,
                className,
            )}
        >
            <div
                className={cn(
                    // ring && 'border-transparent',
                    // ring && 'outline',
                    // ring && 'outline-2',
                    // base
                    'outline-blue-500',
                    'overflow-hidden',
                    'relative',
                    'shrink-0',
                    avatarShapes[shape],
                    avatarStyleIn,
                    ring ? avatarSizesIn[size] : avatarSizesOut[size],
                )}
            >
                {initials && (
                    <span
                        className={cn(
                            // base
                            'absolute',
                            'flex',
                            'font-medium',
                            'inset-0',
                            'items-center',
                            'justify-center',
                        )}
                    >
                        {initials}
                    </span>
                )}
                {src && (
                    <img
                        alt={alt ?? name ?? 'avatar'}
                        className={cn(
                            // base
                            'h-full',
                            'object-cover',
                            'relative',
                            'w-full',
                            'z-10',
                        )}
                        src={src}
                        {...props}
                    />
                )}
            </div>
        </div>
    );
};

export default Avatar;
