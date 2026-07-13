import { buttonToggleOutlineColors } from '@/shared/react-core-shared/components/buttons/button-toggle/variants/outline';
import { buttonToggleSolidColors } from '@/shared/react-core-shared/components/buttons/button-toggle/variants/solid';
import type { ColorPalletType } from '@/shared/react-core-shared/types/color_pallets';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { useCallback, useState } from 'react';

type ButtonToggleProps = Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'onChange'
> & {
    children: ReactNode;
    defaultPressed?: boolean;
    // eslint-disable-next-line no-unused-vars
    onChange?: (pressed: boolean) => void;
    pallet?: ColorPalletType;
    pressed?: boolean;
};

const ButtonToggle = ({
    children,
    defaultPressed = false,
    onChange,
    pallet = 'blue',
    pressed: controlledPressed,
    className,
    ...props
}: ButtonToggleProps) => {
    const [internalPressed, setInternalPressed] = useState(defaultPressed);
    const isControlled = controlledPressed !== undefined;
    const pressed = isControlled ? controlledPressed : internalPressed;

    const handleClick = useCallback(() => {
        const next = !pressed;
        if (!isControlled) setInternalPressed(next);
        onChange?.(next);
    }, [pressed, isControlled, onChange]);

    return (
        <button
            aria-pressed={pressed}
            className={cn(
                // base
                'cursor-pointer',
                'disabled:cursor-not-allowed',
                'duration-200',
                'px-4',
                'py-2',
                'rounded-md',
                'transition-all',
                pressed
                    ? buttonToggleSolidColors[pallet]
                    : cn(buttonToggleOutlineColors[pallet], 'bg-transparent'),
                className,
            )}
            onClick={handleClick}
            type={'button'}
            {...props}
        >
            {children}
        </button>
    );
};

export default ButtonToggle;
