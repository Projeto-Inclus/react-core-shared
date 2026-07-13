import type { ReactNode } from 'react';

export type DrawerItem = {
    id: string;
    label: string;
    path: string;
    icon?: ReactNode;
};

export type DrawerGroup = {
    label: string;
    items: DrawerItem[];
};

export type DrawerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

export type DrawerLocation = 'left' | 'right' | 'top' | 'bottom';
