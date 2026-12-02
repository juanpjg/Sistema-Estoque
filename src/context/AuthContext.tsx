import { createContext, useContext, useState, type PropsWithChildren } from "react";

const emailDemo = "admin@estoque.com";
const senhaDemo = "estoque123";

interface AuthContextValue {
  autenticado: boolean;
  entrar: (email: string, senha: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [autenticado, setAutenticado] = useState(false);

  async function entrar(email: string, senha: string) {
    await new Promise<void>((resolve) => setTimeout(resolve, 600));
    const valido = email.trim().toLowerCase() === emailDemo && senha === senhaDemo;
    if (valido) setAutenticado(true);
    return valido;
  }

  return <AuthContext.Provider value={{ autenticado, entrar }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) throw new Error("useAuth precisa de AuthProvider.");
  return contexto;
}
