import { createContext, useContext, useState, ReactNode } from 'react';

export interface User {
  email: string;
  name: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: string) => { success: boolean; error?: string };
  register: (name: string, email: string, password: string, role: string) => { success: boolean; error?: string };
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsers: Array<User & { password: string }> = [
  { email: 'admin@maestranzas.com', password: 'admin123', name: 'Administrador', role: 'Administrador' },
  { email: 'gestor@maestranzas.com', password: 'gestor123', name: 'Carlos Gestor', role: 'Gestor de Inventario' },
  { email: 'comprador@maestranzas.com', password: 'comprador123', name: 'María Comprador', role: 'Comprador' },
  { email: 'logistica@maestranzas.com', password: 'logistica123', name: 'Juan Logística', role: 'Encargado de Logística' },
  { email: 'produccion@maestranzas.com', password: 'produccion123', name: 'Ana Producción', role: 'Jefe de Producción' },
  { email: 'auditor@maestranzas.com', password: 'auditor123', name: 'Pedro Auditor', role: 'Auditor' },
  { email: 'proyectos@maestranzas.com', password: 'proyectos123', name: 'Sofia Gerente', role: 'Gerente de Proyectos' },
  { email: 'planta@maestranzas.com', password: 'planta123', name: 'Luis Operario', role: 'Trabajador de Planta' },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string, role: string): { success: boolean; error?: string } => {
    const userExists = mockUsers.find(u => u.email === email);
    
    if (!userExists) {
      return { success: false, error: 'email_not_found' };
    }

    if (userExists.password !== password) {
      return { success: false, error: 'wrong_password' };
    }

    setUser({ email: userExists.email, name: userExists.name, role: userExists.role });
    return { success: true };
  };

  const register = (name: string, email: string, password: string, role: string): { success: boolean; error?: string } => {
    const existingUser = mockUsers.find(u => u.email === email);
    if (existingUser) {
      return { success: false, error: 'email_already_exists' };
    }

    const newUser = { email, password, name, role };
    mockUsers.push(newUser);
    setUser({ email, name, role });
    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}