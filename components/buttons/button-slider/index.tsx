import {
    buttonSlideGhostButton,
    buttonSlideGhostContainer,
    buttonSlideGhostIndicator,
} from '@/shared/react-core-shared/components/buttons/button-slider/variants/ghost';
import {
    buttonSlideOutlineButton,
    buttonSlideOutlineContainer,
    buttonSlideOutlineIndicator,
} from '@/shared/react-core-shared/components/buttons/button-slider/variants/outline';
import {
    buttonSlideSolidButton,
    buttonSlideSolidContainer,
    buttonSlideSolidIndicator,
} from '@/shared/react-core-shared/components/buttons/button-slider/variants/solid';
import {
    buttonSlideSubtleButton,
    buttonSlideSubtleContainer,
    buttonSlideSubtleIndicator,
} from '@/shared/react-core-shared/components/buttons/button-slider/variants/subtle';
import {
    buttonSlideSurfaceButton,
    buttonSlideSurfaceContainer,
    buttonSlideSurfaceIndicator,
} from '@/shared/react-core-shared/components/buttons/button-slider/variants/surface';
import type { ColorPalletType } from '@/shared/react-core-shared/types/color_pallets';
import { cn } from '@/shared/react-core-shared/util/cn';
import type { CSSProperties, ReactNode } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';

export type VariantSliderType =
    | 'ghost'
    | 'outline'
    | 'solid'
    | 'subtle'
    | 'surface';

type SliderColorMap = {
    container: Record<ColorPalletType, string>;
    button: Record<ColorPalletType, string>;
    indicator: Record<ColorPalletType, string>;
};

const sliderVariants: Record<VariantSliderType, SliderColorMap> = {
    ghost: {
        button: buttonSlideGhostButton,
        container: buttonSlideGhostContainer,
        indicator: buttonSlideGhostIndicator,
    },
    outline: {
        button: buttonSlideOutlineButton,
        container: buttonSlideOutlineContainer,
        indicator: buttonSlideOutlineIndicator,
    },
    solid: {
        button: buttonSlideSolidButton,
        container: buttonSlideSolidContainer,
        indicator: buttonSlideSolidIndicator,
    },
    subtle: {
        button: buttonSlideSubtleButton,
        container: buttonSlideSubtleContainer,
        indicator: buttonSlideSubtleIndicator,
    },
    surface: {
        button: buttonSlideSurfaceButton,
        container: buttonSlideSurfaceContainer,
        indicator: buttonSlideSurfaceIndicator,
    },
};

type SliderItem<T extends string> = {
    id: T;
    label: ReactNode;
};

type DirectionType = 'horizontal' | 'vertical';

type ButtonSliderProps<T extends string> = {
    activeId?: T;
    className?: string;
    defaultActiveId?: T;
    direction?: DirectionType;
    items: readonly SliderItem<T>[];
    // eslint-disable-next-line no-unused-vars
    onChange?: (id: T) => void;
    pallet?: ColorPalletType;
    variant?: VariantSliderType;
};

const ButtonSlider = <T extends string>({
    activeId: controlledActiveId,
    className,
    defaultActiveId,
    direction = 'horizontal',
    items,
    onChange,
    pallet = 'blue',
    variant = 'solid',
}: ButtonSliderProps<T>) => {
    const [internalActiveId, setInternalActiveId] = useState(
        defaultActiveId ?? (items[0]?.id as T | undefined) ?? undefined,
    );
    const isControlled = controlledActiveId !== undefined;
    const activeId = isControlled ? controlledActiveId : internalActiveId;

    const containerRef = useRef<HTMLDivElement>(null);
    const [indicatorStyle, setIndicatorStyle] = useState<CSSProperties>({});

    const updateIndicator = useCallback(() => {
        const container = containerRef.current;
        if (!container || activeId === undefined) return;

        const activeEl = container.querySelector<HTMLElement>(
            `[data-slider-id="${activeId}"]`,
        );
        if (!activeEl) return;

        const containerRect = container.getBoundingClientRect();
        const activeRect = activeEl.getBoundingClientRect();

        if (direction === 'horizontal') {
            setIndicatorStyle({
                height: activeRect.height,
                transform: `translateX(${activeRect.left - containerRect.left}px)`,
                width: activeRect.width,
            });
        } else {
            setIndicatorStyle({
                height: activeRect.height,
                transform: `translateY(${activeRect.top - containerRect.top}px)`,
                width: activeRect.width,
            });
        }
    }, [activeId, direction]);

    useEffect(() => {
        updateIndicator();
    }, [updateIndicator]);

    useEffect(() => {
        window.addEventListener('resize', updateIndicator);
        return () => window.removeEventListener('resize', updateIndicator);
    }, [updateIndicator]);

    const handleClick = useCallback(
        (id: T) => {
            if (!isControlled) setInternalActiveId(id);
            onChange?.(id);
        },
        [isControlled, onChange],
    );

    const colors = sliderVariants[variant];

    return (
        <div
            className={cn(
                // base
                'inline-flex',
                'overflow-hidden',
                'relative',
                'rounded-md',
                direction === 'horizontal' ? 'flex-row' : 'flex-col',
                colors.container[pallet],
                className,
            )}
            ref={containerRef}
        >
            {items.map((item) => (
                <button
                    className={cn(
                        // base
                        'cursor-pointer',
                        'disabled:cursor-not-allowed',
                        'duration-300',
                        'px-4',
                        'py-2',
                        'relative',
                        'rounded-none',
                        'transition-all',
                        'z-10',
                        colors.button[pallet],
                    )}
                    data-slider-id={item.id}
                    key={item.id}
                    onClick={() => handleClick(item.id)}
                    type={'button'}
                >
                    {item.label}
                </button>
            ))}

            <div
                className={cn(
                    // base
                    'absolute',
                    'duration-300',
                    'transition-all',
                    direction === 'horizontal' ? 'inset-y-0' : 'inset-x-0',
                    colors.indicator[pallet],
                )}
                style={indicatorStyle}
            />
        </div>
    );
};

export default ButtonSlider;
