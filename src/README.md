# Sistema de Control de Inventarios - Maestranzas Unidos S.A.

Sistema de gestión de inventarios desarrollado como prototipo académico con diseño limpio, funcional y enfocado en usuarios no técnicos.

## Identidad Visual

- **Primario**: Naranja Intenso (#FF8C00)
- **Secundario**: Negro (#1A1A1A) - Barra lateral
- **Fondo**: Blanco (#FFFFFF) y Gris Claro (#F9FAFB)
- **Estilo**: Industrial, Limpio, Basado en Tarjetas

## Roles y Permisos

El sistema cuenta con 8 perfiles de usuario con acceso diferenciado:

### Administrador
- Acceso Total
- Dashboard, Inventario, Movimientos, Kits, Auditoría, Usuarios, Proyectos, Proveedores

### Gerente de Proyectos
- Dashboard, Auditoría, Gestión de Proyectos
- Visualización estratégica y planificación

### Gestor de Inventario
- Dashboard, Inventario (Edición Completa), Movimientos, Kits
- Puede editar stock y crear kits

### Comprador
- Dashboard, Inventario (Solo Lectura), Proveedores
- Foco en alertas de stock, precios y gestión de proveedores

### Encargado de Logística
- Dashboard, Movimientos
- Registra entradas y salidas

### Jefe de Producción
- Dashboard, Inventario (Solo Lectura), Kits
- Gestión de producción

### Auditor
- Dashboard, Auditoría
- Visualización de informes

### Trabajador de Planta
- Dashboard, Inventario (solo lectura)
- Portal de Solicitudes de Insumos

## 📋 Funcionalidades

### PANTALLA 0: Login y Registro
- Login con email y contraseña
- Registro público con selector de rol obligatorio
- **Validación de autenticación avanzada**:
  - En Login: Verifica primero si el email existe (mensaje específico si no)
  - En Login: Si el email existe pero la contraseña es incorrecta (mensaje diferenciado)
  - En Registro: Valida duplicidad de email (mensaje de error si ya existe)
- Notificaciones toast con Sonner para feedback inmediato

### PANTALLA 1: Dashboard (HU-05)
- KPIs generales (Total Productos, Total Unidades, Entradas, Salidas)
- Sección de Alertas de Stock Crítico con resaltado naranja
- **NUEVO**: Botón "Solicitar Reposición" en cada alerta de stock bajo
- Alertas dinámicas basadas en umbrales configurables por producto
- Vista en tiempo real del estado del inventario

### PANTALLA 2: Inventario (HU-01, HU-04, HU-09)
- Tabla completa de productos (SKU, Nombre, Ubicación, Stock)
- **NUEVO**: Campo "Stock Mínimo / Umbral de Alerta" configurable por producto
- **HU-04**: Badge ROJO si fecha de vencimiento < 30 días
- **HU-09**: Botón de historial de precios con modal
- Agregar nuevos productos con formulario completo
- Indicación visual cuando stock actual <= stock mínimo

### PANTALLA 3: Movimientos (HU-03)
- Formulario para registrar Entrada/Salida
- Selección de producto, cantidad y destino
- Tabla con historial reciente de movimientos
- Actualización automática del stock

### PANTALLA 4: Kits (HU-02)
- Panel izquierdo: Lista de piezas disponibles con checkbox
- Panel derecho: Kit en construcción
- Cálculo automático de disponibilidad
- Visualización de kits máximos posibles

### PANTALLA 5: Proveedores (HU-06)
- Gestión de cartera de proveedores
- Buscador por nombre o categoría
- Tarjetas de contacto con estado Activo/Inactivo

### PANTALLA 6: Auditoría (HU-07)
Diseño específico con estructura limpia:
- **Sección Superior**: 3 tarjetas (Total Productos, Total Unidades, Productos en Stock Bajo)
- **Sección Media**: Resumen de Movimientos (Entradas vs Salidas)
- **Sección Inferior**: Detalle de Inventario con semáforo de estado
- Botón simulado de exportación a PDF/Excel

### PANTALLA 7: Agenda de Proyectos (HU-11)
- Organización visual de trabajos en curso mediante tarjetas
- Indicadores de **Prioridad** (Alta, Media, Baja) y **Estado** (Pendiente, En Proceso, Terminado)
- Formulario modal para agendar nuevos proyectos con plazos definidos
- Edición rápida de estados y eliminación de proyectos

### PANTALLA 8: Portal de Solicitudes (HU-12)
- Catálogo visual tipo e-commerce para trabajadores
- **Stock en tiempo real**: Botón de solicitud se bloquea si el stock es 0
- Panel lateral "Mis Solicitudes" con historial de pedidos y estado

### PANTALLA 9: Admin Usuarios (HU-10)
- Tabla de usuarios registrados
- Solo visible para Administrador
- Acciones: Editar usuario, Bloquear/Desbloquear
- Información de permisos por rol

## 🚀 Instalación y Ejecución

### Requisitos Previos
- Node.js (v16 o superior)
- npm o yarn

### Instalación

1. Clonar o descargar el proyecto

2. Instalar dependencias:
```bash
npm install
```

3. Iniciar el servidor de desarrollo:
```bash
npm run dev
```
4. Abrir el navegador en: http://localhost:5173

## Scripts Disponibles
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Compila el proyecto para producción
npm run preview  # Previsualiza la versión de producción

## Stack Tecnológico
React 18 con TypeScript
Vite - Build tool
Tailwind CSS v4 - Estilos
Lucide React - Iconos
Radix UI - Componentes accesibles
Sonner - Notificaciones toast

## Estructura del Proyecto

```text
src/
├── components/
│   ├── auth/
│   │   ├── AuthProvider.tsx      # Contexto de autenticación
│   │   └── LoginRegister.tsx     # Pantalla de login/registro
│   ├── layout/
│   │   ├── Layout.tsx            # Layout principal
│   │   └── Sidebar.tsx           # Barra lateral condicional
│   ├── views/
│   │   ├── Dashboard.tsx         # Vista principal
│   │   ├── Inventario.tsx        # Gestión de inventario
│   │   ├── Movimientos.tsx       # Entradas y salidas
│   │   ├── Kits.tsx              # Armado de kits
│   │   ├── Auditoria.tsx         # Auditoría de inventario
│   │   ├── Usuarios.tsx          # Administración de usuarios
│   │   ├── Proyectos.tsx         # Agenda de proyectos
│   │   ├── Solicitudes.tsx       # Portal de insumos
│   │   └── Proveedores.tsx       # Gestión de proveedores
│   └── ui/                       # Componentes reutilizables (Botones, Inputs, etc.)
├── styles/
│   └── globals.css               # Estilos globales y variables CSS
├── App.tsx                       # Componente principal y Rutas
└── main.tsx                      # Punto de entrada de la aplicación
```

## Credenciales de Prueba

## Administrador
Email: admin@maestranzas.com
Password: admin123
Acceso: TODAS las pantallas

## Gestor de Inventario
Email: gestor@maestranzas.com
Password: gestor123
Acceso: Dashboard, Inventario, Movimientos, Kits

## Comprador
Email: comprador@maestranzas.com
Password: comprador123
Acceso: Dashboard, Inventario (lectura), Auditoría, Proveedores

## Encargado de Logística
Email: logistica@maestranzas.com
Password: logistica123
Acceso: Dashboard, Movimientos

## Jefe de Producción
Email: produccion@maestranzas.com
Password: produccion123
Acceso: Dashboard, Inventario (lectura), Kits

## Auditor
Email: auditor@maestranzas.com
Password: auditor123
Acceso: Dashboard, Auditoría

## Gerente de Proyectos
Email: proyectos@maestranzas.com
Password: proyectos123
Acceso: Dashboard, Agenda Proyectos, Auditoría

##  Trabajador de Planta
Email: planta@maestranzas.com
Password: planta123
Acceso: Dashboard, Inventario (lectura), Solicitudes

Nota: También puedes crear nuevas cuentas usando el formulario de registro.

## 📝 Notas Importantes
Prototipo Académico: Este sistema es un prototipo académico y no debe usarse para datos sensibles o PII.
Estado Local: Los datos se almacenan en memoria (state de React) y se pierden al recargar la página.
Responsive: El diseño es completamente responsive.

## Historias de Usuario Implementadas
```
✅ HU-01: Registro de nuevos artículos
✅ HU-02: Gestión de kits de ensamblaje
✅ HU-03: Registro de entradas y salidas
✅ HU-04: Control de lotes y vencimiento
✅ HU-05: Alerta de stock crítico
✅ HU-06: Gestión de proveedores
✅ HU-07: Reporte de estado de inventario
✅ HU-08: Acceso seguro por roles
✅ HU-09: Consulta de historial de precios
✅ HU-10: Administración de usuarios
✅ HU-11: Gestión de agenda de proyectos
✅ HU-12: Portal de solicitudes de insumos
```

🤝 Contribución
Este es un proyecto académico. Para sugerencias o mejoras, contacta al desarrollador - Yeider Catari

📄 Licencia
Proyecto Académico - Yeider Catari / Maestranza