import { AuthContext } from '@/shared/react-core-shared/contexts/auth-context';
import type {
    AuthContextValue,
    AuthData,
    AuthUser,
    SignInPayload,
} from '@/shared/react-core-shared/types/auth';
import { type PropsWithChildren, useMemo, useState } from 'react';

const STORAGE_KEY = 'auth';

function salvar(stay: boolean, user: AuthUser | null, data: AuthData) {
    const storage = stay ? localStorage : sessionStorage;
    storage.setItem(STORAGE_KEY, JSON.stringify({ data, user }));
}

function carregar(): {
    data: AuthData;
    user: AuthUser | null;
} | null {
    const raw =
        localStorage.getItem(STORAGE_KEY) ??
        sessionStorage.getItem(STORAGE_KEY);

    if (!raw) return null;

    try {
        return JSON.parse(raw) as { data: AuthData; user: AuthUser | null };
    } catch {
        return null;
    }
}

function limpar() {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
}

const salvo = carregar();

export function AuthProvider({ children }: PropsWithChildren) {
    const [isAuthenticated, setIsAuthenticated] = useState(!!salvo);
    const [user, setUser] = useState<AuthUser | null>(salvo?.user ?? null);
    const [data, setData] = useState<AuthData>(
        salvo?.data ?? { permissions: [], source: '' },
    );

    const signIn = (payload?: SignInPayload) => {
        const novoUser = payload?.user ?? null;
        const novoData = payload?.data ?? { permissions: [], source: '' };

        setUser(novoUser);
        setData(novoData);
        setIsAuthenticated(true);

        salvar(payload?.stay ?? false, novoUser, novoData);
    };

    const signOut = () => {
        setUser(null);
        setData({ permissions: [], source: '' });
        setIsAuthenticated(false);
        limpar();
    };

    const value = useMemo<AuthContextValue>(
        () => ({
            data,
            isAuthenticated,
            setData,
            setUser,
            signIn,
            signOut,
            user,
        }),
        [data, isAuthenticated, user],
    );

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
}
