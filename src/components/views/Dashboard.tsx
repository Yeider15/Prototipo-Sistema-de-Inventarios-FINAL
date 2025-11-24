import { Package, TrendingUp, TrendingDown, AlertTriangle, ShoppingCart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { toast } from 'sonner';
import { useAuth } from '../auth/AuthProvider';

interface InventoryItem {
  id: string;
  name: string;
  serialNumber: string;
  quantity: number;
  threshold: number;
  location: string;
}

interface DashboardProps {
  inventoryItems: InventoryItem[];
  totalEntries: number;
  totalExits: number;
}

export function Dashboard({ inventoryItems, totalEntries, totalExits }: DashboardProps) {
  const { user } = useAuth();
  const criticalItems = inventoryItems.filter(item => item.quantity <= item.threshold);
  const totalProducts = inventoryItems.length;
  const totalUnits = inventoryItems.reduce((sum, item) => sum + item.quantity, 0);

  // Definimos los roles que pueden ver el botón de reposición
  const authorizedRoles = ['Administrador', 'Gestor de Inventario', 'Comprador'];
  const canRestock = user && authorizedRoles.includes(user.role);

  const handleRequestRestock = (item: InventoryItem) => {
    toast.success(`Solicitud de reposición enviada para: ${item.name}`, {
      description: `Se ha generado una orden de compra para reponer el stock.`,
    });
  };

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-[#1A1A1A] mb-2">Dashboard</h1>
        <p className="text-gray-600">Resumen general del inventario</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-[#1A1A1A]">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-gray-600">Total Productos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#1A1A1A]">{totalProducts}</p>
                <p className="text-xs text-gray-500">Productos registrados</p>
              </div>
              <Package className="w-8 h-8 text-[#FF8C00]" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#1A1A1A]">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-gray-600">Total Unidades</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#1A1A1A]">{totalUnits}</p>
                <p className="text-xs text-gray-500">Unidades en stock</p>
              </div>
              <Package className="w-8 h-8 text-[#FF8C00]" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#1A1A1A]">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-gray-600">Total Entradas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#1A1A1A]">{totalEntries}</p>
                <p className="text-xs text-gray-500">Unidades ingresadas</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#1A1A1A]">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-gray-600">Total Salidas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#1A1A1A]">{totalExits}</p>
                <p className="text-xs text-gray-500">Unidades despachadas</p>
              </div>
              <TrendingDown className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alertas de Stock Crítico */}
      <Card className="border-[#FF8C00] border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#1A1A1A]">
            <AlertTriangle className="w-5 h-5 text-[#FF8C00]" />
            Alertas de Stock Crítico
          </CardTitle>
        </CardHeader>
        <CardContent>
          {criticalItems.length === 0 ? (
            <p className="text-gray-600">No hay productos con stock crítico</p>
          ) : (
            <div className="space-y-3">
              {criticalItems.map((item) => (
                <div 
                  key={item.id} 
                  className="flex items-center justify-between p-4 bg-red-50 border border-[#FF8C00] rounded-lg"
                >
                  <div className="flex-1">
                    <p className="text-[#1A1A1A]">{item.name}</p>
                    <p className="text-sm text-gray-600">{item.serialNumber} - {item.location}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <Badge className="bg-red-100 text-red-700 border-red-300">
                        {item.quantity} / {item.threshold}
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">Stock Bajo</p>
                    </div>
                    {canRestock && (
                      <Button
                        className="bg-[#FF8C00] hover:bg-[#e67e00] text-white"
                        size="sm"
                        onClick={() => handleRequestRestock(item)}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Solicitar Reposición
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}