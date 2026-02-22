import { create } from 'zustand';

const ACCESS_TOKEN_KEY = 'access_token';

interface JwtPayload {
  sub: string;
  role: 'user' | 'admin' | 'nikita';
  exp: number;
}

export interface AuthUser {
  login: string;
  role: 'user' | 'admin' | 'nikita';
}

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  setToken: (token: string) => void;
  clearAuth: () => void;
  logout: () => void;
}

function removeStoredToken() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
  }
}

function readStoredToken(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }

  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

function parseUserFromToken(token: string): AuthUser | null {
  try {
    const payload = JSON.parse(atob(token.split('.')[1])) as JwtPayload;

    if (payload.exp * 1000 < Date.now()) {
      return null;
    }

    return { login: payload.sub, role: payload.role };
  } catch {
    return null;
  }
}

function getInitialAuthState(): Pick<AuthState, 'token' | 'user'> {
  const token = readStoredToken();

  if (!token) {
    return { token: null, user: null };
  }

  const user = parseUserFromToken(token);

  if (!user) {
    removeStoredToken();
    return { token: null, user: null };
  }

  return { token, user };
}

const initialAuthState = getInitialAuthState();

export const useAuthStore = create<AuthState>((set) => ({
  token: initialAuthState.token,
  user: initialAuthState.user,
  setToken: (token: string) => {
    const user = parseUserFromToken(token);

    if (!user) {
      removeStoredToken();
      set({ token: null, user: null });
      return;
    }

    localStorage.setItem(ACCESS_TOKEN_KEY, token);
    set({ token, user });
  },
  clearAuth: () => {
    removeStoredToken();
    set({ token: null, user: null });
  },
  logout: () => {
    removeStoredToken();
    set({ token: null, user: null });
  },
}));
