import { useState } from 'react';
import { Shield, Lock, Unlock, Edit } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'blocked';
}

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

export function Usuarios() {
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'Admin Principal',
      email: 'admin@maestranzas.com',
      role: 'Administrador',
      status: 'active',
    },
    {
      id: '2',
      name: 'Juan Pérez',
      email: 'juan.perez@maestranzas.com',
      role: 'Gestor de Inventario',
      status: 'active',
    },
    {
      id: '3',
      name: 'María González',
      email: 'maria.gonzalez@maestranzas.com',
      role: 'Comprador',
      status: 'active',
    },
    {
      id: '4',
      name: 'Carlos Logística',
      email: 'logistica@maestranzas.com',
      role: 'Encargado de Logística',
      status: 'active',
    },
    {
      id: '5',
      name: 'Ana Producción',
      email: 'produccion@maestranzas.com',
      role: 'Jefe de Producción',
      status: 'active',
    },
    {
      id: '6',
      name: 'Pedro Auditor',
      email: 'auditor@maestranzas.com',
      role: 'Auditor',
      status: 'active',
    },
    {
      id: '7',
      name: 'Sofia Gerente',
      email: 'proyectos@maestranzas.com',
      role: 'Gerente de Proyectos',
      status: 'active',
    },
    {
      id: '8',
      name: 'Luis Operario',
      email: 'planta@maestranzas.com',
      role: 'Trabajador de Planta',
      status: 'active',
    },
  ]);

  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editForm, setEditForm] = useState({ name: '', email: '', role: '' });

  const handleToggleStatus = (userId: string) => {
    setUsers(users.map(user => {
      if (user.id === userId) {
        const newStatus = user.status === 'active' ? 'blocked' : 'active';
        toast.success(`Usuario ${newStatus === 'blocked' ? 'bloqueado' : 'activado'}`);
        return { ...user, status: newStatus };
      }
      return user;
    }));
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setEditForm({ name: user.name, email: user.email, role: user.role });
  };

  const handleSaveEdit = () => {
    if (!editingUser) return;

    setUsers(users.map(user => {
      if (user.id === editingUser.id) {
        return { ...user, ...editForm };
      }
      return user;
    }));

    setEditingUser(null);
    toast.success('Usuario actualizado correctamente');
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-3">
        <Shield className="w-8 h-8 text-[#FF8C00]" />
        <div>
          <h1 className="text-[#1A1A1A] mb-2">Gestión de Usuarios</h1>
          <p className="text-gray-600">Administración de usuarios y permisos del sistema</p>
        </div>
      </div>

      <Card className="border-[#1A1A1A]">
        <CardHeader>
          <CardTitle className="text-[#1A1A1A]">Usuarios Registrados</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="text-[#1A1A1A]">{user.name}</TableCell>
                  <TableCell className="text-gray-600">{user.email}</TableCell>
                  <TableCell>
                    <Badge className="bg-[#FF8C00]/10 text-[#FF8C00] border-[#FF8C00]">
                      {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {user.status === 'active' ? (
                      <Badge className="bg-green-100 text-green-700 border-green-300">
                        Activo
                      </Badge>
                    ) : (
                      <Badge className="bg-red-100 text-red-700 border-red-300">
                        Bloqueado
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditUser(user)}
                            className="border-[#FF8C00] text-[#FF8C00] hover:bg-[#FF8C00] hover:text-white"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Editar Usuario</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label>Nombre</Label>
                              <Input
                                value={editForm.name}
                                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                              />
                            </div>
                            <div>
                              <Label>Email</Label>
                              <Input
                                value={editForm.email}
                                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                              />
                            </div>
                            <div>
                              <Label>Rol</Label>
                              <Select 
                                value={editForm.role} 
                                onValueChange={(val) => setEditForm({ ...editForm, role: val })}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {roles.map((role) => (
                                    <SelectItem key={role} value={role}>
                                      {role}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <Button 
                              onClick={handleSaveEdit}
                              className="w-full bg-[#FF8C00] hover:bg-[#e67e00]"
                            >
                              Guardar Cambios
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleToggleStatus(user.id)}
                        className={
                          user.status === 'active'
                            ? 'border-red-300 text-red-600 hover:bg-red-50'
                            : 'border-green-300 text-green-600 hover:bg-green-50'
                        }
                      >
                        {user.status === 'active' ? (
                          <Lock className="w-4 h-4" />
                        ) : (
                          <Unlock className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="border-[#FF8C00] border-2 bg-[#FF8C00]/5">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-[#FF8C00] mt-1" />
            <div>
              <h3 className="text-[#1A1A1A] mb-1">Permisos por Rol</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li><strong>Administrador:</strong> Acceso total al sistema</li>
                <li><strong>Gerente de Proyectos:</strong> Dashboard, Proyectos, Auditoría</li>
                <li><strong>Gestor de Inventario:</strong> Dashboard, Inventario, Movimientos, Kits</li>
                <li><strong>Comprador:</strong> Dashboard, Inventario y Historial de Precios, Proveedores</li>
                <li><strong>Auditor:</strong> Dashboard, Auditoría</li>
                <li><strong>Encargado de Logística:</strong> Dashboard, Inventario, Movimientos</li>
                <li><strong>Jefe de Producción:</strong> Dashboard, Inventario, Kits</li>
                <li><strong>Trabajador de Planta:</strong> Dashboard, Inventario (solo lectura), Solicitudes</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}