export interface AuthUser {
    id: number;
    name: string;
    email: string;
}

export interface AuthData {
    permissions: string[];
    source: string;
}

export interface SignInPayload {
    user?: AuthUser | null;
    data?: AuthData;
    stay?: boolean;
}

export interface AuthContextValue {
    isAuthenticated: boolean;
    user: AuthUser | null;
    data: AuthData;
    // eslint-disable-next-line no-unused-vars
    signIn: (payload?: SignInPayload) => void;
    signOut: () => void;
    // eslint-disable-next-line no-unused-vars
    setUser: (user: AuthUser | null) => void;
    // eslint-disable-next-line no-unused-vars
    setData: (data: AuthData) => void;
}
