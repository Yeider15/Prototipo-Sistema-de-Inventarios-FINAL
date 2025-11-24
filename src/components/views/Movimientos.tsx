import { useState } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { toast } from 'sonner';

interface InventoryItem {
  id: string;
  name: string;
  serialNumber: string;
  quantity: number;
}

interface Movement {
  id: string;
  type: 'entrada' | 'salida';
  serialNumber: string;
  productName: string;
  quantity: number;
  location: string;
  date: string;
  user: string;
}

interface MovimientosProps {
  items: InventoryItem[];
  movements: Movement[];
  onAddMovement: (movement: Omit<Movement, 'id' | 'date' | 'productName'>) => void;
  userName: string;
}

export function Movimientos({ items, movements, onAddMovement, userName }: MovimientosProps) {
  const [movementType, setMovementType] = useState<'entrada' | 'salida'>('entrada');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedProduct || !quantity || !location) {
      toast.error('Por favor complete todos los campos');
      return;
    }

    const item = items.find(i => i.serialNumber === selectedProduct);
    if (!item) {
      toast.error('Producto no encontrado');
      return;
    }

    const qty = parseInt(quantity);
    if (movementType === 'salida' && qty > item.quantity) {
      toast.error('No hay suficiente stock disponible');
      return;
    }

    onAddMovement({
      type: movementType,
      serialNumber: selectedProduct,
      quantity: qty,
      location,
      user: userName,
    });

    setSelectedProduct('');
    setQuantity('');
    setLocation('');
    toast.success(`${movementType === 'entrada' ? 'Entrada' : 'Salida'} registrada correctamente`);
  };

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-[#1A1A1A] mb-2">Movimientos</h1>
        <p className="text-gray-600">Registro de entradas y salidas de inventario</p>
      </div>

      {/* Formulario de Registro */}
      <Card className="border-[#1A1A1A]">
        <CardHeader>
          <CardTitle className="text-[#1A1A1A]">Registrar Movimiento</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Tipo de Movimiento</Label>
                <Select value={movementType} onValueChange={(val) => setMovementType(val as 'entrada' | 'salida')}>
                  <SelectTrigger className="border-[#1A1A1A]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="entrada">
                      <span className="flex items-center gap-2">
                        <ArrowUp className="w-4 h-4 text-green-600" />
                        Entrada
                      </span>
                    </SelectItem>
                    <SelectItem value="salida">
                      <span className="flex items-center gap-2">
                        <ArrowDown className="w-4 h-4 text-red-600" />
                        Salida
                      </span>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Producto</Label>
                <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                  <SelectTrigger className="border-[#1A1A1A]">
                    <SelectValue placeholder="Seleccione un producto" />
                  </SelectTrigger>
                  <SelectContent>
                    {items.map((item) => (
                      <SelectItem key={item.id} value={item.serialNumber}>
                        {item.serialNumber} - {item.name} (Stock: {item.quantity})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Cantidad</Label>
                <Input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="0"
                  min="1"
                  className="border-[#1A1A1A]"
                />
              </div>

              <div>
                <Label>Ubicación / Destino</Label>
                <Input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={movementType === 'entrada' ? 'Almacén de destino' : 'Área de producción'}
                  className="border-[#1A1A1A]"
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-[#FF8C00] hover:bg-[#e67e00] text-white"
            >
              Registrar {movementType === 'entrada' ? 'Entrada' : 'Salida'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Historial de Movimientos */}
      <Card className="border-[#1A1A1A]">
        <CardHeader>
          <CardTitle className="text-[#1A1A1A]">Historial Reciente</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tipo</TableHead>
                <TableHead>Producto</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Cantidad</TableHead>
                <TableHead>Ubicación</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Usuario</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {movements.map((movement) => (
                <TableRow key={movement.id}>
                  <TableCell>
                    {movement.type === 'entrada' ? (
                      <Badge className="bg-green-100 text-green-700 border-green-300">
                        <ArrowUp className="w-3 h-3 mr-1" />
                        Entrada
                      </Badge>
                    ) : (
                      <Badge className="bg-red-100 text-red-700 border-red-300">
                        <ArrowDown className="w-3 h-3 mr-1" />
                        Salida
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>{movement.productName}</TableCell>
                  <TableCell className="font-mono">{movement.serialNumber}</TableCell>
                  <TableCell>{movement.quantity}</TableCell>
                  <TableCell>{movement.location}</TableCell>
                  <TableCell>{movement.date}</TableCell>
                  <TableCell>{movement.user}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
