import { useAuthStore } from '@/stores/auth.store';

export { type AuthUser } from '@/stores/auth.store';

export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const setToken = useAuthStore((state) => state.setToken);

  return { user, token, logout, setToken };
}
