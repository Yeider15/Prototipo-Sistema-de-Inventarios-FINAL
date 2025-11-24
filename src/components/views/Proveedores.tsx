import { useState } from 'react';
import { 
  Truck, 
  Plus, 
  Phone, 
  Mail, 
  Search, 
  FileText 
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '../ui/card'; // Importamos CardHeader
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Label } from '../ui/label';
import { toast } from 'sonner';

interface Provider {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  address: string;
  category: string;
  status: 'Activo' | 'Inactivo';
}

export function Proveedores() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Datos simulados iniciales
  const [providers, setProviders] = useState<Provider[]>([
    {
      id: '1',
      companyName: 'Aceros Industriales S.A.',
      contactName: 'Roberto Gómez',
      email: 'ventas@acerosind.com',
      phone: '+56 2 2345 6789',
      address: 'Av. Industrial 1234, Santiago',
      category: 'Materias Primas',
      status: 'Activo'
    },
    {
      id: '2',
      companyName: 'Ferretería Industrial Master',
      contactName: 'Ana María Pérez',
      email: 'ana.perez@masterfer.cl',
      phone: '+56 9 8765 4321',
      address: 'Calle Nueva 555, Maipú',
      category: 'Insumos',
      status: 'Activo'
    },
    {
      id: '3',
      companyName: 'Lubricantes del Sur',
      contactName: 'Carlos Ruiz',
      email: 'contacto@lubrisur.cl',
      phone: '+56 41 222 3333',
      address: 'Ruta 5 Sur Km 20',
      category: 'Químicos',
      status: 'Inactivo'
    }
  ]);

  const [newProvider, setNewProvider] = useState<Partial<Provider>>({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    address: '',
    category: '',
    status: 'Activo'
  });

  const handleAddProvider = () => {
    if (!newProvider.companyName || !newProvider.email) {
      toast.error('El nombre de la empresa y el email son obligatorios');
      return;
    }

    const provider: Provider = {
      id: Date.now().toString(),
      companyName: newProvider.companyName || '',
      contactName: newProvider.contactName || '',
      email: newProvider.email || '',
      phone: newProvider.phone || '',
      address: newProvider.address || '',
      category: newProvider.category || 'General',
      status: 'Activo'
    };

    setProviders([...providers, provider]);
    setNewProvider({ companyName: '', contactName: '', email: '', phone: '', address: '', category: '' });
    setIsDialogOpen(false);
    toast.success('Proveedor registrado exitosamente');
  };

  const filteredProviders = providers.filter(p => 
    p.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Encabezado Principal */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 py-6">
        <div className="mt-4 pl-4">
          <h1 className="text-3xl font-bold text-[#1A1A1A]">|____Proveedores</h1>
          <p className="text-gray-500 mt-1">Gestión de cartera de proveedores y contactos</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#FF8C00] hover:bg-[#e67e00] text-white shadow-sm gap-2">
              <Plus className="w-4 h-4" />
              Nuevo Proveedor
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Registrar Nuevo Proveedor</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Empresa</Label>
                  <Input 
                    placeholder="Ej: Aceros S.A." 
                    value={newProvider.companyName}
                    onChange={(e) => setNewProvider({...newProvider, companyName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Categoría</Label>
                  <Input 
                    placeholder="Ej: Insumos" 
                    value={newProvider.category}
                    onChange={(e) => setNewProvider({...newProvider, category: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Nombre de Contacto</Label>
                <Input 
                  placeholder="Ej: Juan Pérez" 
                  value={newProvider.contactName}
                  onChange={(e) => setNewProvider({...newProvider, contactName: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input 
                    type="email" 
                    placeholder="contacto@empresa.com" 
                    value={newProvider.email}
                    onChange={(e) => setNewProvider({...newProvider, email: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Teléfono</Label>
                  <Input 
                    placeholder="+56 9 ..." 
                    value={newProvider.phone}
                    onChange={(e) => setNewProvider({...newProvider, phone: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Dirección</Label>
                <Input 
                  placeholder="Av. Principal 123" 
                  value={newProvider.address}
                  onChange={(e) => setNewProvider({...newProvider, address: e.target.value})}
                />
              </div>
              <Button onClick={handleAddProvider} className="w-full bg-[#FF8C00] hover:bg-[#e67e00] mt-2">
                Guardar Proveedor
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Tarjeta Unificada: Buscador + Tabla */}
      <Card className="border-gray-200 shadow-sm overflow-hidden">
        {/* Header de la Tarjeta con Buscador Integrado */}
        <CardHeader className="bg-gray-50/50 border-b border-gray-100 p-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                <h3 className="font-semibold text-gray-700">Listado General</h3>
                <div className="relative w-full sm:max-w-xs">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                    <Input
                        placeholder="Buscar por nombre o categoría..."
                        className="pl-9 bg-white border-gray-200 focus:border-[#FF8C00] h-9"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>
        </CardHeader>

        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-white">
              <TableRow className="hover:bg-transparent">
                <TableHead>Empresa / Categoría</TableHead>
                <TableHead>Contacto Principal</TableHead>
                <TableHead>Datos de Contacto</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProviders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-gray-500">
                    <div className="flex flex-col items-center gap-2">
                        <Search className="h-8 w-8 text-gray-300" />
                        <p>No se encontraron proveedores</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredProviders.map((provider) => (
                  <TableRow key={provider.id} className="hover:bg-orange-50/30 transition-colors">
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-bold text-[#1A1A1A] flex items-center gap-2">
                          <Truck className="w-4 h-4 text-[#FF8C00]" />
                          {provider.companyName}
                        </span>
                        <span className="text-xs text-gray-500 mt-1 bg-gray-100 w-fit px-2 py-0.5 rounded-full border border-gray-200">
                          {provider.category}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-[#FF8C00]/10 flex items-center justify-center text-[#FF8C00] font-bold text-xs ring-2 ring-white">
                          {provider.contactName.charAt(0)}
                        </div>
                        <span className="text-sm font-medium text-gray-700">{provider.contactName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col text-sm text-gray-600 gap-1.5">
                        <div className="flex items-center gap-2 group">
                          <Mail className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#FF8C00] transition-colors" /> 
                          <span className="group-hover:text-gray-900 transition-colors">{provider.email}</span>
                        </div>
                        <div className="flex items-center gap-2 group">
                          <Phone className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#FF8C00] transition-colors" /> 
                          <span className="group-hover:text-gray-900 transition-colors">{provider.phone}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={provider.status === 'Activo' 
                          ? 'bg-green-50 text-green-700 border-green-200 font-medium' 
                          : 'bg-gray-100 text-gray-500 border-gray-200'}
                      >
                        {provider.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-orange-100 hover:text-[#FF8C00]">
                        <FileText className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}