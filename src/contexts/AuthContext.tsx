"use client";

import { createContext, useContext, useEffect, useState, ReactNode, useRef } from "react";
import type { Session, SupabaseClient, User } from "@supabase/supabase-js";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

interface AuthContextType {
  session: Session | null;
  user: User | null;
  role: "user" | "admin" | null;
  isAuthenticated: boolean;
  supabase: SupabaseClient;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (
    email: string,
    password: string,
    fullName?: string
  ) => Promise<{ error: Error | null; data: { user: User | null } | null }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: Error | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const supabase = createClientComponentClient();

  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<"user" | "admin" | null>(null);
  const [loading, setLoading] = useState(true);
  const logoutTimerRef = useRef<number | null>(null);

  const clearAutoLogout = () => {
    if (logoutTimerRef.current) {
      window.clearTimeout(logoutTimerRef.current);
      logoutTimerRef.current = null;
    }
  };

  const scheduleAutoLogout = (sess: Session) => {
    clearAutoLogout();
    const expMs = sess.expires_at ? sess.expires_at * 1000 : Date.now() + 60 * 60 * 1000;
    const delay = Math.max(0, expMs - Date.now());
    logoutTimerRef.current = window.setTimeout(async () => {
      try {
        await supabase.auth.signOut();
      } finally {
        setSession(null);
        setUser(null);
        setRole(null);
        window.location.href = '/login';
      }
    }, delay);
  };

  useEffect(() => {
    // Initialize session and derive role from profile using RLS-safe queries
    const load = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        setSession(session ?? null);
        setUser(session?.user ?? null);

        if (session?.user) {
          const meta = session.user.user_metadata as any;
          setRole(meta?.role ?? "user");
          scheduleAutoLogout(session);
        } else {
          setRole(null);
          clearAutoLogout();
        }
      } catch {
        setSession(null);
        setUser(null);
        setRole(null);
        clearAutoLogout();
      } finally {
        setLoading(false);
      }
    };

    load();

    // Keep session in sync and re-fetch role on changes
    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      try {
        setSession(session ?? null);
        setUser(session?.user ?? null);
        if (session?.user) {
          const meta = session.user.user_metadata as any;
          setRole(meta?.role ?? "user");
          scheduleAutoLogout(session);
        } else {
          setRole(null);
          clearAutoLogout();
        }
      } finally {
        setLoading(false);
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [supabase]);

  const signIn = async (email: string, password: string) => {
    try {
      const { error, data } = await supabase.auth.signInWithPassword({ email, password });
      if (!error && data.session) {
        scheduleAutoLogout(data.session);
      }
      return { error: error ?? null };
    } catch (e) {
      return { error: e as Error };
    }
  };

  const signUp = async (email: string, password: string, fullName?: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          // Send verification email; after confirmation, redirect user to login
          emailRedirectTo: `${window.location.origin}/login`,
          data: fullName ? { full_name: fullName, role: 'user' } : { role: 'user' },
        },
      });
      return { error: error ?? null, data: { user: data.user } };
    } catch (e) {
      return { error: e as Error, data: null };
    }
  };

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
      setSession(null);
      setUser(null);
      setRole(null);
      clearAutoLogout();
    } catch (e) {
      console.error("Error signing out:", e);
    }
  };

  const resetPassword = async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        // Supabase will send a magic link; user lands on /reset-password
        redirectTo: `${window.location.origin}/reset-password`,
      });
      return { error: error ?? null };
    } catch (e) {
      return { error: e as Error };
    }
  };

  const value: AuthContextType = {
    session,
    user,
    role,
    isAuthenticated: !!session?.user,
    supabase,
    loading,
    signIn,
    signUp,
    signOut,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
