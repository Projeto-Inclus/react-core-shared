import Field, {
    type FieldVariant,
} from '@/shared/react-core-shared/components/inputs/field';
import { getFieldErrorStyle } from '@/shared/react-core-shared/components/inputs/field/error-style';
import { inputTextFlushedColors } from '@/shared/react-core-shared/components/inputs/input-text/variants/flushed';
import { inputTextOutlineColors } from '@/shared/react-core-shared/components/inputs/input-text/variants/outline';
import { inputTextSubtleColors } from '@/shared/react-core-shared/components/inputs/input-text/variants/subtle';
import { cn } from '@/shared/react-core-shared/util/cn';
import type {
    MaskKey,
    MaskRegistryItem,
} from '@/shared/react-core-shared/util/mask';
import {
    criarFormatadorNumero,
    mascarasPorChave,
    MASK_REGISTRY,
    validadoresPorChave,
} from '@/shared/react-core-shared/util/mask';
import type { ChangeEvent, FocusEvent, InputHTMLAttributes } from 'react';
import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';

export type VariantInputType = FieldVariant;

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
    variant?: FieldVariant;
    label?: string;
    error?: string;
    mask?: MaskKey;
    decimals?: number;
    prefix?: string;
    suffix?: string;
    separator?: string;
};

const inputVariants = {
    flushed: inputTextFlushedColors,
    outline: inputTextOutlineColors,
    subtle: inputTextSubtleColors,
} as const;

const InputText = ({
    variant = 'subtle',
    className,
    label,
    error: errorExterno,
    mask,
    onChange,
    onBlur,
    placeholder,
    decimals,
    prefix: prefixProp,
    suffix: suffixProp,
    separator,
    ...props
}: InputProps) => {
    const inputStyle = inputVariants[variant];
    const [erroInterno, setErroInterno] = useState<string | undefined>(
        undefined,
    );

    const isDecimal = mask === 'decimal';
    const decimalSep = separator ?? ',';
    const thousandsSep = decimalSep === ',' ? '.' : ',';
    const maskEntry = mask
        ? (MASK_REGISTRY[mask] as unknown as MaskRegistryItem | undefined)
        : undefined;

    const maskFn = useMemo(() => {
        if (isDecimal) {
            return criarFormatadorNumero({
                decimals: decimals ?? 2,
                decimalSeparator: decimalSep,
                thousandsSeparator: thousandsSep,
            });
        }

        return mask ? mascarasPorChave[mask] : undefined;
    }, [isDecimal, mask, decimals, decimalSep, thousandsSep]);

    const validador = useMemo(() => {
        if (isDecimal) {
            const minDigitos = (decimals ?? 2) + 1;

            return (valor: string) => {
                const digitos = valor.replace(/\D/g, '');

                return digitos.length >= minDigitos;
            };
        }

        return mask ? validadoresPorChave[mask] : undefined;
    }, [isDecimal, mask, decimals]);

    const error = errorExterno ?? erroInterno;

    const placeholderFinal = useMemo(() => {
        if (isDecimal) {
            if (placeholder) return placeholder;

            const d = decimals ?? 2;

            if (d === 0) return '0';

            return `0${decimalSep}${'0'.repeat(d)}`;
        }

        return placeholder ?? maskEntry?.placeholder ?? maskEntry?.mascara;
    }, [isDecimal, placeholder, decimals, decimalSep, maskEntry]);

    const visualPrefix = prefixProp ?? maskEntry?.prefix;
    const visualSuffix = suffixProp ?? maskEntry?.suffix;

    function estimarPadding(texto: string | undefined): number {
        if (!texto) return 0;
        return texto.length * 8 + 16;
    }

    const prefixRef = useRef<HTMLSpanElement>(null);
    const suffixRef = useRef<HTMLSpanElement>(null);
    const [prefixPad, setPrefixPad] = useState(() =>
        estimarPadding(visualPrefix),
    );
    const [suffixPad, setSuffixPad] = useState(() =>
        estimarPadding(visualSuffix),
    );

    useLayoutEffect(() => {
        setPrefixPad(prefixRef.current ? prefixRef.current.offsetWidth + 4 : 0);
        setSuffixPad(suffixRef.current ? suffixRef.current.offsetWidth + 4 : 0);
    }, [visualPrefix, visualSuffix]);

    const handleChange = useCallback(
        (e: ChangeEvent<HTMLInputElement>) => {
            if (maskFn) {
                e.target.value = maskFn(e.target.value);
            }

            onChange?.(e);
            setErroInterno(undefined);
        },
        [maskFn, onChange],
    );

    const handleBlur = useCallback(
        (e: FocusEvent<HTMLInputElement>) => {
            if (mask) {
                const temDados = e.target.value.replace(/\D/g, '').length > 0;
                const completo = validador?.(e.target.value) ?? true;

                setErroInterno(
                    temDados && !completo
                        ? maskEntry!.mensagem_erro
                        : undefined,
                );
            }

            onBlur?.(e);
        },
        [mask, maskEntry, onBlur, validador],
    );

    return (
        <Field error={error} label={label} variant={variant}>
            <div className={cn('relative')}>
                {visualPrefix && (
                    <span
                        className={cn(
                            // base
                            'absolute',
                            'flex',
                            'inset-y-0',
                            'items-center',
                            'left-0',
                            'pl-3',
                            'pointer-events-none',
                            'text-gray-400',
                        )}
                        ref={prefixRef}
                    >
                        {visualPrefix}
                    </span>
                )}
                <input
                    className={cn(
                        inputStyle,
                        'w-full',
                        error && getFieldErrorStyle(variant),
                        className,
                    )}
                    style={{
                        paddingLeft: prefixPad || undefined,
                        paddingRight: suffixPad || undefined,
                    }}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder={placeholderFinal}
                    type={'text'}
                    {...props}
                />
                {visualSuffix && (
                    <span
                        className={cn(
                            // base
                            'absolute',
                            'flex',
                            'inset-y-0',
                            'items-center',
                            'pointer-events-none',
                            'pr-3',
                            'right-0',
                            'text-gray-400',
                        )}
                        ref={suffixRef}
                    >
                        {visualSuffix}
                    </span>
                )}
            </div>
        </Field>
    );
};

export default InputText;
