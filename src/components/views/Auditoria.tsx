import { Package, TrendingUp, TrendingDown, AlertTriangle, FileDown } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { toast } from 'sonner';

interface InventoryItem {
  id: string;
  name: string;
  serialNumber: string;
  location: string;
  quantity: number;
  threshold: number;
}

interface AuditoriaProps {
  items: InventoryItem[];
  totalEntries: number;
  totalExits: number;
}

export function Auditoria({ items, totalEntries, totalExits }: AuditoriaProps) {
  const totalProducts = items.length;
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  const criticalProducts = items.filter(item => item.quantity <= item.threshold).length;

  const handleExport = () => {
    // 1. Notificación inicial de carga
    const toastId = toast.loading('Generando informe de auditoría...', {
      description: 'Preparando archivos PDF y Excel para descarga.'
    });

    // 2. Simulación del proceso (2 segundos)
    setTimeout(() => {
      // 3. Notificación de éxito
      toast.dismiss(toastId);
      toast.success('Informe exportado exitosamente', {
        description: 'El archivo "Auditoria_2025.pdf" se ha descargado correctamente.',
      });
    }, 2000);
  };

  return (
    <div className="p-8 space-y-6 bg-[#F9FAFB]">
      {/* Encabezado con Botón de Exportar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[#1A1A1A] mb-2 font-bold text-2xl">Auditoría de Inventario</h1>
          <p className="text-gray-600">Informe completo del estado del inventario</p>
        </div>
        <Button 
          onClick={handleExport}
          className="bg-[#1A1A1A] hover:bg-gray-800 text-white"
        >
          <FileDown className="w-4 h-4 mr-2" />
          Exportar informe a PDF/EXCEL
        </Button>
      </div>

      {/* Sección Superior: 3 Tarjetas Horizontales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Tarjeta 1: Total de Productos */}
        <div className="bg-white border border-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total de Productos</p>
              <p className="text-[#1A1A1A] text-2xl font-bold">{totalProducts}</p>
            </div>
            <Package className="w-8 h-8 text-[#FF8C00]" />
          </div>
        </div>

        {/* Tarjeta 2: Total Unidades */}
        <div className="bg-white border border-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Unidades</p>
              <p className="text-[#1A1A1A] text-2xl font-bold">{totalUnits}</p>
            </div>
            <Package className="w-8 h-8 text-[#FF8C00]" />
          </div>
        </div>

        {/* Tarjeta 3: Productos en Stock Bajo */}
        <div className="bg-white border border-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Productos en Stock Bajo</p>
              <p className="text-red-600 text-2xl font-bold">{criticalProducts}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Sección Media: Resumen de Movimientos */}
      <div className="bg-white border border-gray-800 rounded-lg p-6">
        <h2 className="text-[#1A1A1A] mb-4 font-semibold text-lg">Resumen de Movimientos</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Caja Izquierda: Entradas (Verde suave) */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-700 mb-1">Total Entradas</p>
                <p className="text-green-900 text-xl font-bold">{totalEntries} unidades</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>

          {/* Caja Derecha: Salidas (Rojo suave) */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-700 mb-1">Total Salidas</p>
                <p className="text-red-900 text-xl font-bold">{totalExits} unidades</p>
              </div>
              <TrendingDown className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Sección Inferior: Detalle de Inventario */}
      <div className="bg-white border border-gray-800 rounded-lg p-6">
        <h2 className="text-[#1A1A1A] mb-4 font-semibold text-lg">Detalle de Inventario</h2>
        
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-[#1A1A1A]">Producto</TableHead>
                <TableHead className="text-[#1A1A1A]">N° Serie</TableHead>
                <TableHead className="text-[#1A1A1A]">Ubicación</TableHead>
                <TableHead className="text-[#1A1A1A]">Cantidad</TableHead>
                <TableHead className="text-[#1A1A1A]">Umbral</TableHead>
                <TableHead className="text-[#1A1A1A]">Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => {
                const isCritical = item.quantity <= item.threshold;
                
                return (
                  <TableRow key={item.id}>
                    <TableCell className="text-gray-900 font-medium">{item.name}</TableCell>
                    <TableCell className="font-mono text-gray-700">{item.serialNumber}</TableCell>
                    <TableCell className="text-gray-700">{item.location}</TableCell>
                    <TableCell className={isCritical ? 'text-red-600 font-bold' : 'text-gray-900'}>
                      {item.quantity}
                    </TableCell>
                    <TableCell className="text-gray-700">{item.threshold}</TableCell>
                    <TableCell>
                      {isCritical ? (
                        <Badge className="bg-red-50 text-red-600 border-red-200">
                          Crítico
                        </Badge>
                      ) : (
                        <Badge className="bg-green-50 text-green-600 border-green-200">
                          Normal
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}