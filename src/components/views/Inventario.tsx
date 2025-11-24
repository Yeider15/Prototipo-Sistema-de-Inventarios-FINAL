import { useState } from 'react';
import { DollarSign, Calendar, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { toast } from 'sonner';

interface InventoryItem {
  id: string;
  name: string;
  serialNumber: string;
  location: string;
  quantity: number;
  threshold: number;
  expiryDate?: string;
  priceHistory?: Array<{ date: string; price: number }>;
}

interface InventarioProps {
  items: InventoryItem[];
  onAddItem: (item: Omit<InventoryItem, 'id' | 'priceHistory'>) => void;
  userRole: string; // <--- 1. Agregamos el rol a las props
}

export function Inventario({ items, onAddItem, userRole }: InventarioProps) { // <--- Recibimos userRole
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [newItem, setNewItem] = useState({
    name: '',
    serialNumber: '',
    location: '',
    quantity: 0,
    threshold: 10,
    expiryDate: '',
  });

  // 2. Definimos lógica de permisos: Solo Admin y Gestor pueden crear
  const canCreateItems = ['Administrador', 'Gestor de Inventario'].includes(userRole);

  // Calcular si está próximo a vencer (menos de 30 días)
  const isExpiringSoon = (expiryDate?: string) => {
    if (!expiryDate) return false;
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffDays = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays < 30 && diffDays > 0;
  };

  const handleAddItem = () => {
    if (!newItem.name || !newItem.serialNumber || !newItem.location) {
      toast.error('Por favor complete todos los campos obligatorios');
      return;
    }

    onAddItem(newItem);
    setNewItem({ name: '', serialNumber: '', location: '', quantity: 0, threshold: 10, expiryDate: '' });
    setIsAddDialogOpen(false);
    toast.success('Producto agregado correctamente');
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-[#1A1A1A] mb-2">Inventario</h1>
          <p className="text-gray-600">Gestión completa de productos</p>
        </div>

        {/* 3. Renderizado condicional del botón Agregar */}
        {canCreateItems && (
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#FF8C00] hover:bg-[#e67e00] text-white">
                <Plus className="w-4 h-4 mr-2" />
                Agregar Producto
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Nuevo Producto</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Nombre del Producto</Label>
                  <Input
                    value={newItem.name}
                    onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                    placeholder="Ej: Tornillo Hexagonal"
                  />
                </div>
                <div>
                  <Label>N° de Serie / SKU</Label>
                  <Input
                    value={newItem.serialNumber}
                    onChange={(e) => setNewItem({ ...newItem, serialNumber: e.target.value })}
                    placeholder="SN-001"
                  />
                </div>
                <div>
                  <Label>Ubicación</Label>
                  <Input
                    value={newItem.location}
                    onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
                    placeholder="Almacén A - Estante 1"
                  />
                </div>
                <div>
                  <Label>Cantidad Inicial</Label>
                  <Input
                    type="number"
                    value={newItem.quantity}
                    onChange={(e) => setNewItem({ ...newItem, quantity: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div>
                  <Label>Stock Mínimo / Umbral de Alerta</Label>
                  <Input
                    type="number"
                    value={newItem.threshold}
                    onChange={(e) => setNewItem({ ...newItem, threshold: parseInt(e.target.value) || 10 })}
                    placeholder="Ej: 10"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Se generará alerta cuando el stock caiga por debajo de este valor
                  </p>
                </div>
                <div>
                  <Label>Fecha de Vencimiento (Opcional)</Label>
                  <Input
                    type="date"
                    value={newItem.expiryDate}
                    onChange={(e) => setNewItem({ ...newItem, expiryDate: e.target.value })}
                  />
                </div>
                <Button 
                  onClick={handleAddItem}
                  className="w-full bg-[#FF8C00] hover:bg-[#e67e00]"
                >
                  Agregar
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Tabla de Inventario */}
      <Card className="border-[#1A1A1A]">
        <CardHeader>
          <CardTitle className="text-[#1A1A1A]">Productos Registrados</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>SKU</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Ubicación</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono">{item.serialNumber}</TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.location}</TableCell>
                  <TableCell>
                    <span className={item.quantity <= item.threshold ? 'text-red-600' : ''}>
                      {item.quantity}
                    </span>
                  </TableCell>
                  <TableCell>
                    {isExpiringSoon(item.expiryDate) && (
                      <Badge className="bg-red-100 text-red-700 border-red-300">
                        <Calendar className="w-3 h-3 mr-1" />
                        Vence Pronto
                      </Badge>
                    )}
                    {item.quantity <= item.threshold && (
                      <Badge className="bg-red-100 text-red-700 border-red-300 ml-2">
                        Stock Bajo
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedItem(item)}
                          className="border-[#FF8C00] text-[#FF8C00] hover:bg-[#FF8C00] hover:text-white"
                        >
                          <DollarSign className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Historial de Precios - {item.name}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-3">
                          {item.priceHistory && item.priceHistory.length > 0 ? (
                            item.priceHistory.map((record, index) => (
                              <div key={index} className="flex justify-between p-3 bg-gray-50 rounded">
                                <span className="text-gray-600">{record.date}</span>
                                <span className="text-[#1A1A1A]">${record.price.toLocaleString()}</span>
                              </div>
                            ))
                          ) : (
                            <div className="p-4 text-center text-gray-500">
                              <p>No hay historial de precios disponible</p>
                              <p className="text-sm mt-2">Los precios se registrarán automáticamente con las compras</p>
                            </div>
                          )}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}