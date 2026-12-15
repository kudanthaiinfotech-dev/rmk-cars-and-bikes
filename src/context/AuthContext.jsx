import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [adminProfile, setAdminProfile] = useState(null);
  const [loading, setLoading] = useState(Boolean(isSupabaseConfigured && supabase));
  const [authError, setAuthError] = useState("");

  const verifyAdminUser = useCallback(async (sessionUser) => {
    if (!sessionUser || !supabase) {
      setAdminProfile(null);
      return null;
    }

    const { data, error } = await supabase
      .from("admin_users")
      .select("id, email, full_name, role, created_at")
      .eq("id", sessionUser.id)
      .maybeSingle();

    if (error) {
      console.error("Failed to verify admin user:", error.message);
      setAdminProfile(null);
      return null;
    }

    setAdminProfile(data || null);
    return data || null;
  }, []);

  useEffect(() => {
    let mounted = true;

    if (!isSupabaseConfigured || !supabase) {
      return;
    }

    const initAuth = async () => {
      try {
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error) throw error;

        if (mounted) {
          const currentUser = session?.user ?? null;
          setUser(currentUser);
          if (currentUser) {
            await verifyAdminUser(currentUser);
          } else {
            setAdminProfile(null);
          }
        }
      } catch (err) {
        if (mounted) {
          setAuthError(err.message || "Failed to initialize authentication.");
          setUser(null);
          setAdminProfile(null);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    initAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!mounted) return;
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        await verifyAdminUser(currentUser);
      } else {
        setAdminProfile(null);
      }
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [verifyAdminUser]);

  const signIn = async (email, password) => {
    setAuthError("");
    if (!supabase) {
      const msg =
        "Supabase is not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your .env file.";
      setAuthError(msg);
      throw new Error(msg);
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setAuthError(error.message);
      throw error;
    }

    const profile = await verifyAdminUser(data.user);
    if (!profile) {
      await supabase.auth.signOut();
      const unauthorizedMsg =
        "This account is not authorized to access the RMK Admin Dashboard.";
      setAuthError(unauthorizedMsg);
      throw new Error(unauthorizedMsg);
    }

    setUser(data.user);
    return { user: data.user, adminProfile: profile };
  };

  const signOut = async () => {
    setAuthError("");
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUser(null);
    setAdminProfile(null);
  };

  const value = {
    user,
    adminProfile,
    isAuthenticated: Boolean(user),
    isAdmin: Boolean(user && adminProfile),
    loading,
    authError,
    isSupabaseConfigured,
    signIn,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};
