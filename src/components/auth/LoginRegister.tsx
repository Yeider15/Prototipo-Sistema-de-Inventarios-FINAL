import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useAuth } from './AuthProvider';
import { toast } from 'sonner';

const roles = [
  'Administrador',
  'Gestor de Inventario',
  'Comprador',
  'Encargado de Logística',
  'Jefe de Producción',
  'Auditor',
  'Gerente de Proyectos',
  'Trabajador de Planta',
];

export function LoginRegister() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const { login, register } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isLogin) {
      // Login
      if (!email || !password || !role) {
        toast.error('Por favor complete todos los campos');
        return;
      }
      const result = login(email, password, role);
      if (result.success) {
        toast.success('Inicio de sesión exitoso');
      } else {
        if (result.error === 'email_not_found') {
          toast.error('Error: Este correo no se encuentra registrado.');
        } else if (result.error === 'wrong_password') {
          toast.error('Credenciales incorrectas');
        }
      }
    } else {
      // Registro
      if (!name || !email || !password || !role) {
        toast.error('Por favor complete todos los campos');
        return;
      }
      const result = register(name, email, password, role);
      if (result.success) {
        toast.success('Registro exitoso');
      } else {
        if (result.error === 'email_already_exists') {
          toast.error('Este correo no está disponible / Ya registrado');
        }
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAFB] p-4">
      <Card className="w-full max-w-md border-2 border-[#1A1A1A] shadow-lg">
        <CardHeader className="space-y-1 bg-[#1A1A1A] text-white rounded-t-lg">
          <CardTitle className="text-center">Maestranzas Unidos S.A.</CardTitle>
          <CardDescription className="text-center text-gray-300">
            Sistema de Control de Inventarios
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[#1A1A1A]">Nombre Completo</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Ingrese su nombre completo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border-[#1A1A1A]"
                  required
                />
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#1A1A1A]">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="correo@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-[#1A1A1A]"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-[#1A1A1A]">Contraseña</Label>
              <Input
                id="password"
                type="password"
                placeholder="Ingrese su contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-[#1A1A1A]"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="role" className="text-[#1A1A1A]">
                Rol <span className="text-[#FF8C00]">*</span>
              </Label>
              <Select value={role} onValueChange={setRole} required>
                <SelectTrigger className="border-[#1A1A1A]">
                  <SelectValue placeholder="Seleccione su rol" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <Button 
              type="submit" 
              className="w-full bg-[#FF8C00] hover:bg-[#e67e00] text-white"
            >
              {isLogin ? 'Iniciar Sesión' : 'Registrarse'}
            </Button>
          </form>
          
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setName('');
                setEmail('');
                setPassword('');
                setRole('');
              }}
              className="text-[#FF8C00] hover:underline"
            >
              {isLogin ? '¿No tienes cuenta? Crear cuenta' : '¿Ya tienes cuenta? Iniciar sesión'}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}