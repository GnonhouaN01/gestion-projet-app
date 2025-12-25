import { useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { auth } from "../firebase/firebaseConfig";
import { onAuthStateChanged, type User } from "firebase/auth";
import { AuthContext } from "./Context";

interface PropsArg {
  readonly children: ReactNode;
}

export function AuthProvider({ children }: PropsArg) {

  const [user, setUser] = useState<User|null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;

  }, []);

  const value = useMemo(()=>({user}),[user]);

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if(context === undefined){
    throw new Error("useAuth ne doit pas être undefined");
  }
  return context;
}