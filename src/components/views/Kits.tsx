import { useState } from 'react';
import { Plus, Trash2, Box } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { Badge } from '../ui/badge';
import { toast } from 'sonner';

interface InventoryItem {
  id: string;
  name: string;
  serialNumber: string;
  quantity: number;
}

interface KitItem {
  serialNumber: string;
  name: string;
  quantityNeeded: number;
  availableStock: number;
}

interface Kit {
  id: string;
  name: string;
  items: KitItem[];
  maxKits: number;
}

interface KitsProps {
  items: InventoryItem[];
}

export function Kits({ items }: KitsProps) {
  const [kits, setKits] = useState<Kit[]>([]);
  const [kitName, setKitName] = useState('');
  const [selectedItems, setSelectedItems] = useState<Map<string, number>>(new Map());

  const handleToggleItem = (serialNumber: string, checked: boolean) => {
    const newSelected = new Map(selectedItems);
    if (checked) {
      newSelected.set(serialNumber, 1);
    } else {
      newSelected.delete(serialNumber);
    }
    setSelectedItems(newSelected);
  };

  const handleQuantityChange = (serialNumber: string, quantity: number) => {
    const newSelected = new Map(selectedItems);
    newSelected.set(serialNumber, Math.max(1, quantity));
    setSelectedItems(newSelected);
  };

  const calculateMaxKits = (): number => {
    if (selectedItems.size === 0) return 0;
    
    let maxKits = Infinity;
    selectedItems.forEach((quantityNeeded, serialNumber) => {
      const item = items.find(i => i.serialNumber === serialNumber);
      if (item) {
        const possibleKits = Math.floor(item.quantity / quantityNeeded);
        maxKits = Math.min(maxKits, possibleKits);
      }
    });
    
    return maxKits === Infinity ? 0 : maxKits;
  };

  const handleCreateKit = () => {
    if (!kitName) {
      toast.error('Por favor ingrese un nombre para el kit');
      return;
    }

    if (selectedItems.size === 0) {
      toast.error('Por favor seleccione al menos un producto');
      return;
    }

    const kitItems: KitItem[] = [];
    selectedItems.forEach((quantityNeeded, serialNumber) => {
      const item = items.find(i => i.serialNumber === serialNumber);
      if (item) {
        kitItems.push({
          serialNumber,
          name: item.name,
          quantityNeeded,
          availableStock: item.quantity,
        });
      }
    });

    const newKit: Kit = {
      id: Date.now().toString(),
      name: kitName,
      items: kitItems,
      maxKits: calculateMaxKits(),
    };

    setKits([...kits, newKit]);
    setKitName('');
    setSelectedItems(new Map());
    toast.success('Kit creado correctamente');
  };

  const handleDeleteKit = (kitId: string) => {
    setKits(kits.filter(k => k.id !== kitId));
    toast.success('Kit eliminado');
  };

  const maxKits = calculateMaxKits();

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-[#1A1A1A] mb-2">Gestión de Kits</h1>
        <p className="text-gray-600">Arme kits de productos para producción o proyectos</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Panel Izquierdo: Selección de Piezas */}
        <Card className="border-[#1A1A1A]">
          <CardHeader>
            <CardTitle className="text-[#1A1A1A]">Piezas Disponibles</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Nombre del Kit</Label>
              <Input
                value={kitName}
                onChange={(e) => setKitName(e.target.value)}
                placeholder="Ej: Kit de Montaje A"
                className="border-[#1A1A1A]"
              />
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {items.map((item) => {
                const isSelected = selectedItems.has(item.serialNumber);
                const quantity = selectedItems.get(item.serialNumber) || 1;

                return (
                  <div key={item.id} className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg">
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={(checked) => handleToggleItem(item.serialNumber, checked as boolean)}
                    />
                    <div className="flex-1">
                      <p className="text-[#1A1A1A]">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        {item.serialNumber} - Stock: {item.quantity}
                      </p>
                    </div>
                    {isSelected && (
                      <Input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => handleQuantityChange(item.serialNumber, parseInt(e.target.value) || 1)}
                        className="w-20 border-[#1A1A1A]"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Panel Derecho: Kit Armado */}
        <Card className="border-[#1A1A1A]">
          <CardHeader>
            <CardTitle className="text-[#1A1A1A]">Kit en Construcción</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedItems.size === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Box className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p>Seleccione piezas de la lista izquierda</p>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  {Array.from(selectedItems.entries()).map(([serialNumber, quantityNeeded]) => {
                    const item = items.find(i => i.serialNumber === serialNumber);
                    if (!item) return null;

                    return (
                      <div key={serialNumber} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="text-[#1A1A1A]">{item.name}</p>
                          <p className="text-sm text-gray-500">{serialNumber}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[#FF8C00]">{quantityNeeded} unidades</p>
                          <p className="text-xs text-gray-500">Stock: {item.quantity}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="p-4 bg-[#FF8C00]/10 border border-[#FF8C00] rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Kits posibles con stock actual:</p>
                  <p className="text-[#1A1A1A]">{maxKits} kits</p>
                </div>

                <Button 
                  onClick={handleCreateKit}
                  className="w-full bg-[#FF8C00] hover:bg-[#e67e00] text-white"
                  disabled={!kitName || selectedItems.size === 0}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Crear Kit
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Kits Creados */}
      {kits.length > 0 && (
        <Card className="border-[#1A1A1A]">
          <CardHeader>
            <CardTitle className="text-[#1A1A1A]">Kits Creados</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {kits.map((kit) => (
              <div key={kit.id} className="p-4 border border-gray-300 rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-[#1A1A1A]">{kit.name}</h3>
                    <Badge className="bg-[#FF8C00]/10 text-[#FF8C00] border-[#FF8C00] mt-1">
                      Máximo: {kit.maxKits} kits
                    </Badge>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteKit(kit.id)}
                    className="text-red-600 border-red-300 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="space-y-2">
                  {kit.items.map((item) => (
                    <div key={item.serialNumber} className="flex justify-between text-sm">
                      <span className="text-gray-600">{item.name}</span>
                      <span className="text-[#1A1A1A]">{item.quantityNeeded} unidades</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
