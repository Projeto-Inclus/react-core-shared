export type MaskRegistryItem = {
    mascara: string;
    mensagem_erro: string;
    placeholder: string;
    prefix?: string;
    suffix?: string;
    // eslint-disable-next-line no-unused-vars
    fn?: (_v: string) => string;
    // eslint-disable-next-line no-unused-vars
    validar?: (_valor: string) => boolean;
};

export type ConfigNumero = {
    decimals: number;
    decimalSeparator: string;
    thousandsSeparator: string;
};

export function criarFormatadorNumero(config: ConfigNumero) {
    return (valor: string) => {
        const digitos = valor.replace(/\D/g, '');
        if (!digitos) return '';

        const parteInteira =
            config.decimals > 0
                ? (digitos.slice(0, -config.decimals) || '0').replace(
                      /^0+(?=\d)/,
                      '',
                  )
                : digitos.replace(/^0+(?=\d)/, '');

        let resultado = parteInteira.replace(
            /\B(?=(\d{3})+(?!\d))/g,
            config.thousandsSeparator,
        );

        if (config.decimals > 0) {
            const parteDecimal = digitos
                .slice(-config.decimals)
                .padStart(config.decimals, '0');

            resultado += config.decimalSeparator + parteDecimal;
        }

        return resultado;
    };
}

function aplicarMascaraLtr(digitos: string, mascara: string): string {
    let indiceDigito = 0;
    let resultado = '';

    for (const caractere of mascara) {
        if (
            (caractere === 'x' || caractere === 'n') &&
            indiceDigito < digitos.length
        ) {
            resultado += digitos[indiceDigito];
            indiceDigito++;
        } else if (caractere !== 'x' && caractere !== 'n') {
            resultado += caractere;
        } else {
            break;
        }
    }

    return resultado.replace(/[^\d]+$/, '');
}

export function criarMascara(mascara: string) {
    return (valor: string) =>
        aplicarMascaraLtr(valor.replace(/\D/g, ''), mascara);
}

function validarCPF(cpf: string): boolean {
    const digitos = cpf.replace(/\D/g, '');

    if (digitos.length !== 11) return false;
    if (/^(\d)\1{10}$/.test(digitos)) return false;

    const calcDigito = (base: string, fatores: number[]) => {
        const soma = fatores.reduce(
            (acc, fator, i) => acc + Number(base[i]) * fator,
            0,
        );
        const resto = soma % 11;

        return resto < 2 ? 0 : 11 - resto;
    };

    const digito1 = calcDigito(digitos, [10, 9, 8, 7, 6, 5, 4, 3, 2]);
    const digito2 = calcDigito(digitos, [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]);

    return digito1 === Number(digitos[9]) && digito2 === Number(digitos[10]);
}

function validarCNPJ(cnpj: string): boolean {
    const digitos = cnpj.replace(/\D/g, '');

    if (digitos.length !== 14) return false;
    if (/^(\d)\1{13}$/.test(digitos)) return false;

    const calcDigito = (base: string, fatores: number[]) => {
        const soma = fatores.reduce(
            (acc, fator, i) => acc + Number(base[i]) * fator,
            0,
        );
        const resto = soma % 11;

        return resto < 2 ? 0 : 11 - resto;
    };

    const digito1 = calcDigito(digitos, [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
    const digito2 = calcDigito(
        digitos,
        [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2],
    );

    return digito1 === Number(digitos[12]) && digito2 === Number(digitos[13]);
}

function mascaraCPFCNPJ(valor: string): string {
    const digitos = valor.replace(/\D/g, '');

    if (digitos.length <= 11) {
        return aplicarMascaraLtr(digitos, 'xxx.xxx.xxx-xx');
    }

    return aplicarMascaraLtr(digitos, 'xx.xxx.xxx/xxxx-xx');
}

function validarCPFCNPJ(valor: string): boolean {
    const digitos = valor.replace(/\D/g, '');

    if (digitos.length === 11) return validarCPF(valor);
    if (digitos.length === 14) return validarCNPJ(valor);

    return false;
}

export const MASK_REGISTRY = {
    cep: {
        mascara: 'xx.xxx-xxx',
        mensagem_erro: 'CEP inválido',
        placeholder: '00.000-000',
    },
    cnpj: {
        mascara: 'xx.xxx.xxx/xxxx-xx',
        mensagem_erro: 'CNPJ inválido',
        placeholder: '00.000.000/0000-00',
    },
    cpf: {
        mascara: 'xxx.xxx.xxx-xx',
        mensagem_erro: 'CPF inválido',
        placeholder: '000.000.000-00',
    },
    cpf_cnpj: {
        fn: mascaraCPFCNPJ,
        mascara: '',
        mensagem_erro: 'CPF/CNPJ inválido',
        placeholder: '000.000.000-00',
    },
    decimal: {
        mascara: '',
        mensagem_erro: 'Número inválido',
        placeholder: '0',
    },
    fone_0300_0800: {
        mascara: 'xxxx xxx xxxx',
        mensagem_erro: 'Telefone inválido',
        placeholder: '0000 000 0000',
    },
    fone_8_digitos: {
        mascara: 'xxxx-xxxx',
        mensagem_erro: 'Telefone inválido',
        placeholder: '0000-0000',
    },
    fone_9_digitos: {
        mascara: 'x xxxx-xxxx',
        mensagem_erro: 'Telefone inválido',
        placeholder: '0 0000-0000',
    },
    fone_ddd_8_digitos: {
        mascara: '(xx) xxxx-xxxx',
        mensagem_erro: 'Telefone inválido',
        placeholder: '(00) 0000-0000',
    },
    fone_ddd_9_digitos: {
        mascara: '(xx) x xxxx-xxxx',
        mensagem_erro: 'Telefone inválido',
        placeholder: '(00) 0 0000-0000',
    },
    numero: {
        fn: (valor: string) => valor.replace(/\D/g, ''),
        mascara: '',
        mensagem_erro: 'Número inválido',
        placeholder: '0',
    },
} as const;

export type MaskKey = keyof typeof MASK_REGISTRY;

function criarValidador(mascara: string) {
    const obrigatorios = mascara.split('').filter((c) => c === 'x').length;

    return (valor: string) => {
        const digitos = valor.replace(/\D/g, '');

        return digitos.length >= obrigatorios;
    };
}

const VALIDADORES_ESPECIAIS: Partial<
    Record<MaskKey, (_valor: string) => boolean>
> = {
    cnpj: validarCNPJ,
    cpf: validarCPF,
    cpf_cnpj: validarCPFCNPJ,
};

function criarMascarasDoRegistro() {
    // eslint-disable-next-line no-unused-vars
    const mascaras = {} as Record<MaskKey, (_valor: string) => string>;
    // eslint-disable-next-line no-unused-vars
    const validadores = {} as Record<MaskKey, (_valor: string) => boolean>;

    for (const chave of Object.keys(MASK_REGISTRY) as MaskKey[]) {
        const item = MASK_REGISTRY[chave] as unknown as MaskRegistryItem;

        mascaras[chave] = item.fn ?? criarMascara(item.mascara);
        validadores[chave] =
            item.validar ??
            VALIDADORES_ESPECIAIS[chave] ??
            criarValidador(item.mascara);
    }

    return { mascaras, validadores };
}

export const { mascaras: mascarasPorChave, validadores: validadoresPorChave } =
    criarMascarasDoRegistro();
