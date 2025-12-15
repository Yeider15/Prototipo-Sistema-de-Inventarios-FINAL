import { useState } from "react";
import { Toaster } from "sonner";

// Imports de componentes
import { AuthProvider, useAuth } from "./components/auth/AuthProvider";
import { LoginRegister } from "./components/auth/LoginRegister";
import { Layout } from "./components/layout/Layout";
import { Dashboard } from "./components/views/Dashboard";
import { Inventario } from "./components/views/Inventario";
import { Movimientos } from "./components/views/Movimientos";
import { Kits } from "./components/views/Kits";
import { Auditoria } from "./components/views/Auditoria";
import { Usuarios } from "./components/views/Usuarios";
import { Proveedores } from "./components/views/Proveedores";
// NUEVOS IMPORTS
import { Proyectos } from "./components/views/Proyectos";
import { Solicitudes } from "./components/views/Solicitudes";

// Interfaces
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

interface Movement {
  id: string;
  type: "entrada" | "salida";
  serialNumber: string;
  productName: string;
  quantity: number;
  location: string;
  date: string;
  user: string;
}

function AppContent() {
  const { user } = useAuth();
  const [currentView, setCurrentView] = useState("dashboard");

  // Estado del inventario
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([
    {
      id: "1",
      name: "Tornillo Hexagonal M10",
      serialNumber: "SN-001",
      location: "Almacén A - Estante 1",
      quantity: 45,
      threshold: 50,
      expiryDate: "2025-12-15",
      priceHistory: [
        { date: "01/10/2025", price: 250 },
        { date: "15/10/2025", price: 275 },
      ],
    },
    {
      id: "2",
      name: "Tuerca M10",
      serialNumber: "SN-002",
      location: "Almacén A - Estante 2",
      quantity: 30,
      threshold: 40,
      expiryDate: "2025-11-30",
      priceHistory: [{ date: "01/10/2025", price: 150 }],
    },
    {
      id: "3",
      name: "Arandela Plana 10mm",
      serialNumber: "SN-003",
      location: "Almacén B - Estante 1",
      quantity: 15,
      threshold: 25,
      priceHistory: [],
    },
  ]);

  // Estado de movimientos
  const [movements, setMovements] = useState<Movement[]>([
    {
      id: "1",
      type: "entrada",
      serialNumber: "SN-001",
      productName: "Tornillo Hexagonal M10",
      quantity: 100,
      location: "Almacén A",
      date: "01/10/2025",
      user: "admin",
    },
    {
      id: "2",
      type: "salida",
      serialNumber: "SN-001",
      productName: "Tornillo Hexagonal M10",
      quantity: 55,
      location: "Área de Producción",
      date: "05/10/2025",
      user: "admin",
    },
  ]);

  const handleAddItem = (item: Omit<InventoryItem, "id" | "priceHistory">) => {
    const newItem: InventoryItem = {
      ...item,
      id: Date.now().toString(),
      priceHistory: [],
    };
    setInventoryItems((prev) => [...prev, newItem]);
  };

  const handleAddMovement = (
    movement: Omit<Movement, "id" | "date" | "productName">
  ) => {
    const item = inventoryItems.find(
      (i) => i.serialNumber === movement.serialNumber
    );
    if (!item) return;

    const newMovement: Movement = {
      ...movement,
      id: Date.now().toString(),
      productName: item.name,
      date: new Date().toLocaleDateString("es-ES"),
    };

    setMovements((prev) => [newMovement, ...prev]);

    setInventoryItems((prev) =>
      prev.map((i) => {
        if (i.serialNumber === movement.serialNumber) {
          const newQuantity =
            movement.type === "entrada"
              ? i.quantity + movement.quantity
              : i.quantity - movement.quantity;
          return { ...i, quantity: Math.max(0, newQuantity) };
        }
        return i;
      })
    );
  };

  const totalEntries = movements
    .filter((m) => m.type === "entrada")
    .reduce((sum, m) => sum + m.quantity, 0);

  const totalExits = movements
    .filter((m) => m.type === "salida")
    .reduce((sum, m) => sum + m.quantity, 0);

  if (!user) {
    return <LoginRegister />;
  }

  return (
    <Layout currentView={currentView} onViewChange={setCurrentView}>
      
      {/* INTEGRACIÓN DEL DASHBOARD */}
      {currentView === "dashboard" && (
        <Dashboard
          inventoryItems={inventoryItems}
          totalEntries={totalEntries}
          totalExits={totalExits}
        />
      )}

      {currentView === "inventario" && (
        <Inventario
          items={inventoryItems}
          onAddItem={handleAddItem}
          userRole={user.role}
        />
      )}

      {currentView === "movimientos" && (
        <Movimientos
          items={inventoryItems}
          movements={movements}
          onAddMovement={handleAddMovement}
          userName={user.name}
        />
      )}

      {currentView === "kits" && <Kits items={inventoryItems} />}
      
      {currentView === 'proveedores' && (
        <Proveedores />
      )}

      {currentView === "auditoria" && (
        <Auditoria
          items={inventoryItems}
          totalEntries={totalEntries}
          totalExits={totalExits}
        />
      )}
      
      {currentView === "usuarios" && <Usuarios />}

      {/* NUEVAS VISTAS AGREGADAS */}
      {currentView === "proyectos" && (
        <Proyectos />
      )}

      {currentView === "solicitudes" && (
        <Solicitudes items={inventoryItems} />
      )}

    </Layout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster position="top-right" richColors />
    </AuthProvider>
  );
}