import type { ColorPalletType } from '@/shared/react-core-shared/types/color_pallets';

export const pallets: ColorPalletType[] = [
    'red',
    'orange',
    'yellow',
    'lime',
    'green',
    'teal',
    'cyan',
    'blue',
    'purple',
    'fuchsia',
    'pink',
    'gray',
];

export const buttonVariants = [
    'solid',
    'subtle',
    'surface',
    'outline',
    'ghost',
    'plain',
] as const;

export const fieldVariants = ['subtle', 'outline', 'flushed'] as const;
