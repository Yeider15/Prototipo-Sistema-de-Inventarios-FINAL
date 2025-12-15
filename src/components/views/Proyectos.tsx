import { useState } from 'react';
import { Briefcase, Calendar, Plus, User, Trash2, Edit } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { toast } from 'sonner';

interface Project {
  id: string | number;
  name: string;
  client: string;
  startDate: string;
  deadline: string;
  priority: 'Alta' | 'Media' | 'Baja';
  status: 'Pendiente' | 'En Proceso' | 'Terminado';
}

export function Proyectos() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [projectToEdit, setProjectToEdit] = useState<Project | null>(null);

  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      name: 'Mantención Grúa Horquilla',
      client: 'Bodega Central',
      startDate: '2025-10-01',
      deadline: '2025-10-20',
      priority: 'Alta',
      status: 'En Proceso'
    },
    {
      id: 2,
      name: 'Fabricación Estanterías Metálicas',
      client: 'Logística Express',
      startDate: '2025-10-15',
      deadline: '2025-11-05',
      priority: 'Media',
      status: 'Pendiente'
    },
    {
      id: 3,
      name: 'Reparación Portón Principal',
      client: 'Constructora Civil',
      startDate: '2025-09-01',
      deadline: '2025-09-15',
      priority: 'Baja',
      status: 'Terminado'
    }
  ]);

  const [newProject, setNewProject] = useState<Partial<Project>>({
    name: '',
    client: '',
    startDate: '',
    deadline: '',
    priority: 'Media',
    status: 'Pendiente'
  });

  const handleCreateProject = () => {
    if (!newProject.name || !newProject.client || !newProject.deadline || !newProject.startDate) {
      toast.error('Faltan datos obligatorios');
      return;
    }

    const project: Project = {
      id: Date.now(),
      name: newProject.name || '',
      client: newProject.client || '',
      startDate: newProject.startDate || '',
      deadline: newProject.deadline || '',
      priority: (newProject.priority as any) || 'Media',
      status: (newProject.status as any) || 'Pendiente'
    };

    setProjects([...projects, project]);
    setNewProject({ name: '', client: '', startDate: '', deadline: '', priority: 'Media', status: 'Pendiente' });
    setIsCreateDialogOpen(false);
    toast.success('Proyecto agendado');
  };

  const handleUpdateStatus = (newStatus: string) => {
    if (!projectToEdit) return;

    setProjects(projects.map(p => 
      p.id === projectToEdit.id ? { ...p, status: newStatus as any } : p
    ));
    
    setProjectToEdit(null);
    toast.success('Estado del proyecto actualizado');
  };

  const handleDeleteProject = (id: string | number) => {
    setProjects(projects.filter(p => p.id !== id));
    toast.success('Proyecto eliminado de la agenda');
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Alta': return 'text-red-600 bg-red-50 border-red-200';
      case 'Media': return 'text-[#FF8C00] bg-orange-50 border-orange-200';
      default: return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'En Proceso': return 'bg-blue-100 text-blue-700 hover:bg-blue-200';
      case 'Terminado': return 'bg-gray-100 text-gray-600 hover:bg-gray-200';
      default: return 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200';
    }
  };

  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-[#1A1A1A] mb-2 font-bold text-2xl">Agenda de Proyectos</h1>
          <p className="text-gray-600">Organización interna de trabajos y plazos</p>
        </div>

        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#FF8C00] hover:bg-[#e67e00] text-white shadow-sm">
              <Plus className="w-4 h-4 mr-2" />
              Nuevo Proyecto
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Agendar Nuevo Proyecto</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Nombre del Proyecto</Label>
                <Input 
                  placeholder="Ej: Mantención Preventiva"
                  value={newProject.name}
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                  className="border-[#1A1A1A]"
                />
              </div>
              <div className="space-y-2">
                <Label>Cliente</Label>
                <Input 
                  placeholder="Ej: Cliente X"
                  value={newProject.client}
                  onChange={(e) => setNewProject({...newProject, client: e.target.value})}
                  className="border-[#1A1A1A]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Fecha de Inicio</Label>
                  <Input 
                    type="date"
                    value={newProject.startDate}
                    onChange={(e) => setNewProject({...newProject, startDate: e.target.value})}
                    className="border-[#1A1A1A]"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Fecha de Entrega</Label>
                  <Input 
                    type="date"
                    value={newProject.deadline}
                    onChange={(e) => setNewProject({...newProject, deadline: e.target.value})}
                    className="border-[#1A1A1A]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Prioridad</Label>
                  <Select 
                    value={newProject.priority} 
                    onValueChange={(val: string) => setNewProject({...newProject, priority: val as any})}
                  >
                    <SelectTrigger className="border-[#1A1A1A]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Alta">Alta</SelectItem>
                      <SelectItem value="Media">Media</SelectItem>
                      <SelectItem value="Baja">Baja</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Estado Inicial</Label>
                  <Select 
                    value={newProject.status} 
                    onValueChange={(val: string) => setNewProject({...newProject, status: val as any})}
                  >
                    <SelectTrigger className="border-[#1A1A1A]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pendiente">Pendiente</SelectItem>
                      <SelectItem value="En Proceso">En Proceso</SelectItem>
                      <SelectItem value="Terminado">Terminado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button onClick={handleCreateProject} className="w-full bg-[#FF8C00] hover:bg-[#e67e00] mt-2">
                Guardar en Agenda
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Dialog open={!!projectToEdit} onOpenChange={(open) => !open && setProjectToEdit(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Actualizar Estado</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Nuevo Estado para: <span className="font-bold text-[#FF8C00]">{projectToEdit?.name}</span></Label>
              <Select 
                value={projectToEdit?.status} 
                onValueChange={handleUpdateStatus}
              >
                <SelectTrigger className="border-[#1A1A1A]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pendiente">Pendiente</SelectItem>
                  <SelectItem value="En Proceso">En Proceso</SelectItem>
                  <SelectItem value="Terminado">Terminado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <div className="flex flex-col gap-4">
        {projects.length === 0 ? (
          <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
            <p>No tienes proyectos agendados actualmente.</p>
          </div>
        ) : (
          projects.map((project) => (
            <Card key={project.id} className="border-l-4 border-l-[#FF8C00] shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-3">
                      <Briefcase className="w-5 h-5 text-[#FF8C00]" />
                      <h3 className="text-lg font-bold text-[#1A1A1A]">{project.name}</h3>
                      <Badge className={getStatusBadge(project.status)}>
                        {project.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 pl-8">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" /> {project.client}
                      </span>
                      <span className={`px-2 py-0.5 rounded border ${getPriorityColor(project.priority)} text-xs font-medium`}>
                        Prioridad {project.priority}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end mt-4 md:mt-0">
                    
                    <div className="flex flex-col gap-1 text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-md border border-gray-100">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-gray-400 text-xs uppercase font-semibold">Inicio:</span>
                        <span className="font-mono">{project.startDate}</span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-1 text-[#FF8C00]">
                            <Calendar className="w-3 h-3" />
                            <span className="text-xs uppercase font-semibold">Entrega:</span>
                        </div>
                        <span className="font-mono font-medium text-[#1A1A1A]">{project.deadline}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="icon"
                        onClick={() => setProjectToEdit(project)}
                        className="text-gray-500 hover:text-[#FF8C00] hover:bg-orange-50 border-gray-200"
                        title="Editar Estado"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>

                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleDeleteProject(project.id)}
                        className="text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Eliminar Proyecto"
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>

                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}