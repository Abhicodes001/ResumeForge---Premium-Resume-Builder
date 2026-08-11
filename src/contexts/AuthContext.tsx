import { ReactNode, createContext, useEffect, useState } from "react";
import { 
  User, onAuthStateChanged, signInWithPopup, 
  signInWithEmailAndPassword, createUserWithEmailAndPassword, 
  signOut as firebaseSignOut, updateProfile, sendEmailVerification
} from "firebase/auth";
import { auth, googleProvider } from "../lib/firebase";
import { useNavigate } from "react-router-dom";

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (e: string, p: string) => Promise<void>;
  signUpWithEmail: (n: string, e: string, p: string) => Promise<void>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const createMockUser = (email?: string, name?: string): User => ({
    uid: "demo-user-123",
    email: email || "demo@resumeforge.com",
    displayName: name || (email ? email.split("@")[0] : "Demo User"),
    emailVerified: true,
    isAnonymous: false,
    metadata: {},
    providerData: [],
    refreshToken: "",
    tenantId: null,
    delete: async () => {},
    getIdToken: async () => "mock-token",
    getIdTokenResult: async () => ({} as any),
    reload: async () => {},
    toJSON: () => ({}),
    phoneNumber: null,
    photoURL: null,
    providerId: "demo"
  });

  const isApiKeyError = (e: any) => {
    return e?.code === "auth/invalid-api-key" || 
           e?.code === "auth/api-key-not-valid" || 
           e?.code === "auth/api-key-not-valid.-please-pass-a-valid-api-key." ||
           (e?.message && String(e.message).includes("api-key"));
  };

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/dashboard");
    } catch (e: any) {
      if (isApiKeyError(e)) {
        setCurrentUser(createMockUser());
        navigate("/dashboard");
        return;
      }
      throw e;
    }
  };

  const signInWithEmail = async (email: string, pass: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      navigate("/dashboard");
    } catch (e: any) {
      if (isApiKeyError(e)) {
        setCurrentUser(createMockUser(email));
        navigate("/dashboard");
        return;
      }
      throw e;
    }
  };

  const signUpWithEmail = async (name: string, email: string, pass: string) => {
    try {
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      await updateProfile(res.user, { displayName: name });
      try {
        await sendEmailVerification(res.user);
      } catch (e) {
        console.error("Verification email sending failed: ", e);
      }
      setCurrentUser(auth.currentUser);
      navigate("/dashboard", { state: { newUser: true } });
    } catch (e: any) {
      if (isApiKeyError(e)) {
        setCurrentUser(createMockUser(email, name));
        navigate("/dashboard", { state: { newUser: true } });
        return;
      }
      throw e;
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (e) {
      // Ignore signout errors in demo mode
    }
    setCurrentUser(null);
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ currentUser, loading, signInWithGoogle, signInWithEmail, signUpWithEmail, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
