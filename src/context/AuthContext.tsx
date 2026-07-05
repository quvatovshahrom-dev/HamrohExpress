/**
 * AuthContext — идораи ҳолати аутентификация.
 *
 * Мувофиқи auth-context-и лоиҳаи веб:
 *   - loading: ҳолати боркунии аввал (splash screen)
 *   - profile: профили корбар (null агар guest/log out)
 *   - role: 'admin' | 'user'
 *   - isGuest: true агар корбар бе login ворид шуда бошад
 *
 * Ҳама амалиётҳо тавассути `api.auth` (mock ё supabase) анҷом мешаванд.
 */
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react';
import { api } from '@/services';
import type { Profile, AppRole } from '@/types';

interface AuthContextValue {
  profile: Profile | null;
  role: AppRole;
  loading: boolean;
  isGuest: boolean;
  /** true агар корбар login карда бошад (на guest) */
  isAuthenticated: boolean;
  signIn: (phone: string, password: string) => Promise<void>;
  register: (input: {
    phone: string;
    fullName: string;
    password: string;
    sessionId: string;
    code: string;
  }) => Promise<void>;
  /** ҳамчун меҳмон идома додан */
  continueAsGuest: () => void;
  signOut: () => Promise<void>;
  /** refresh profile (баъди update) */
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [role, setRole] = useState<AppRole>('user');
  const [loading, setLoading] = useState(true);
  const [isGuest, setIsGuest] = useState(false);

  // Аввалайди loading: session-ро аз backend мегирем
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const session = await api.auth.getCurrentSession();
        if (mounted) {
          if (session) {
            setProfile(session.profile);
            setRole(session.role);
          } else {
            // Дар веб мувофиқи router: агар session набошад → guest
            setIsGuest(true);
          }
        }
      } catch {
        if (mounted) setIsGuest(true);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const signIn = useCallback(async (phone: string, password: string) => {
    const result = await api.auth.signInWithPhone(phone, password);
    setProfile(result.profile);
    setRole(result.role);
    setIsGuest(false);
  }, []);

  const register = useCallback(
    async (input: {
      phone: string;
      fullName: string;
      password: string;
      sessionId: string;
      code: string;
    }) => {
      const result = await api.auth.register(input);
      setProfile(result.profile);
      setRole(result.role);
      setIsGuest(false);
    },
    [],
  );

  const continueAsGuest = useCallback(() => {
    setProfile(null);
    setRole('user');
    setIsGuest(true);
  }, []);

  const signOut = useCallback(async () => {
    await api.auth.signOut();
    setProfile(null);
    setRole('user');
    setIsGuest(true);
  }, []);

  const refresh = useCallback(async () => {
    if (!profile) return;
    const updated = await api.profile.getProfile(profile.id);
    if (updated) setProfile(updated);
  }, [profile]);

  const value = useMemo<AuthContextValue>(
    () => ({
      profile,
      role,
      loading,
      isGuest,
      isAuthenticated: !!profile && !isGuest,
      signIn,
      register,
      continueAsGuest,
      signOut,
      refresh,
    }),
    [profile, role, loading, isGuest, signIn, register, continueAsGuest, signOut, refresh],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
