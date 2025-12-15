import { useState } from 'react';
import { ShoppingCart, Clock, CheckCircle, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { toast } from 'sonner';

// Reutilizamos la interfaz
interface InventoryItem {
  id: string;
  name: string;
  serialNumber: string;
  quantity: number;
}

interface SolicitudesProps {
  items: InventoryItem[];
}

export function Solicitudes({ items }: SolicitudesProps) {
  const [cart, setCart] = useState<InventoryItem[]>([]);
  const [history, setHistory] = useState([
    { id: 101, item: 'Guantes de Seguridad', status: 'Listo para Retiro', date: 'Hoy' },
    { id: 102, item: 'Taladro Percutor', status: 'Pendiente', date: 'Hoy' }
  ]);

  const handleRequest = (item: InventoryItem) => {
    toast.success(`Solicitud enviada para: ${item.name}`, {
      description: 'El encargado de bodega ha recibido tu petición.'
    });
    // Agregamos al historial simulado
    setHistory([{ id: Date.now(), item: item.name, status: 'Pendiente', date: 'Ahora' }, ...history]);
  };

  return (
    <div className="p-8 space-y-6 h-full flex flex-col md:flex-row gap-6">
      
      {/* Columna Izquierda: Catálogo (Tipo Amazon) */}
      <div className="flex-1 space-y-6">
        <div>
          <h1 className="text-[#1A1A1A] mb-2 font-bold text-2xl">Catálogo de Bodega</h1>
          <p className="text-gray-600">Solicita herramientas e insumos para tu trabajo</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <Card key={item.id} className="hover:shadow-md transition-shadow border-gray-200">
              <CardContent className="p-4 flex flex-col items-center text-center space-y-3">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-2xl">
                  🛠️
                </div>
                <div>
                  <h3 className="font-bold text-[#1A1A1A]">{item.name}</h3>
                  <p className="text-xs text-gray-500">{item.serialNumber}</p>
                </div>
                <div className="text-sm">
                  Stock: <span className={item.quantity > 0 ? "text-green-600" : "text-red-600"}>{item.quantity} disp.</span>
                </div>
                <Button 
                  className="w-full bg-[#FF8C00] hover:bg-[#e67e00] text-white"
                  onClick={() => handleRequest(item)}
                  disabled={item.quantity === 0}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Solicitar
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Columna Derecha: Estado de mis pedidos */}
      <div className="w-full md:w-80">
        <Card className="h-full border-[#1A1A1A]">
          <CardHeader className="bg-[#1A1A1A] text-white rounded-t-lg">
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="w-5 h-5" /> Mis Solicitudes
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            {history.map((req) => (
              <div key={req.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                {req.status === 'Listo para Retiro' ? (
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                ) : (
                  <Clock className="w-5 h-5 text-orange-500 mt-1" />
                )}
                <div>
                  <p className="font-medium text-sm text-[#1A1A1A]">{req.item}</p>
                  <div className="flex items-center justify-between mt-1 gap-2">
                    <Badge variant="outline" className={req.status === 'Pendiente' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'}>
                      {req.status}
                    </Badge>
                    <span className="text-xs text-gray-400">{req.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}