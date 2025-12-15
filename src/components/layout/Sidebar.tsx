import { 
  LayoutDashboard, 
  Package, 
  ArrowLeftRight, 
  Box, 
  ClipboardCheck,
  Users,
  LogOut,
  Truck,
  Briefcase,
  ShoppingCart
} from 'lucide-react';
import { Button } from '../ui/button';
import { useAuth } from '../auth/AuthProvider';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

// Definir qué vistas puede ver cada rol
const rolePermissions: Record<string, string[]> = {
  // Se agrega 'proyectos' y 'solicitudes' al Admin para control total
  'Administrador': ['dashboard', 'inventario', 'movimientos', 'kits', 'proveedores', 'auditoria', 'usuarios', 'proyectos', 'solicitudes'],
  'Gestor de Inventario': ['dashboard', 'inventario', 'movimientos', 'kits'],
  'Comprador': ['dashboard', 'inventario', 'proveedores'],
  'Encargado de Logística': ['dashboard', 'movimientos'],
  'Jefe de Producción': ['dashboard', 'inventario', 'kits'],
  'Auditor': ['dashboard', 'auditoria'],
  // ACTUALIZADO: Se agrega la vista 'proyectos'
  'Gerente de Proyectos': ['dashboard', 'auditoria', 'proyectos'],
  // ACTUALIZADO: Se agrega la vista 'solicitudes'
  'Trabajador de Planta': ['dashboard', 'inventario', 'solicitudes'],
};

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const { user, logout } = useAuth();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'inventario', label: 'Inventario', icon: Package },
    // NUEVOS ÍTEMS AGREGADOS
    { id: 'solicitudes', label: 'Mis Solicitudes', icon: ShoppingCart },
    { id: 'proyectos', label: 'Gestión Proyectos', icon: Briefcase },
    // FIN NUEVOS ÍTEMS
    { id: 'movimientos', label: 'Movimientos', icon: ArrowLeftRight },
    { id: 'kits', label: 'Kits', icon: Box },
    { id: 'auditoria', label: 'Auditoría', icon: ClipboardCheck },
    { id: 'usuarios', label: 'Usuarios', icon: Users },
    { id: 'proveedores', label: 'Proveedores', icon: Truck },
  ];

  // Filtrar menú según permisos del rol
  const allowedViews = rolePermissions[user?.role || ''] || ['dashboard'];
  const visibleMenuItems = menuItems.filter(item => allowedViews.includes(item.id));

  return (
    <div className="h-screen w-64 bg-[#1A1A1A] text-white flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-white mb-2">Maestranzas Unidos</h1>
        <p className="text-sm text-gray-400">{user?.name}</p>
        <p className="text-xs text-[#FF8C00]">{user?.role}</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {visibleMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-[#FF8C00] text-white' 
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-700">
        <Button
          onClick={logout}
          variant="outline"
          className="w-full border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Cerrar Sesión
        </Button>
      </div>
    </div>
  );
}