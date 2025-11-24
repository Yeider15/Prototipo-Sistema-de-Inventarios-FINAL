# Sistema de Control de Inventarios - Maestranzas Unidos S.A.

Sistema de gestión de inventarios desarrollado como prototipo académico con diseño limpio, funcional y enfocado en usuarios no técnicos.

## 🎨 Identidad Visual

- **Primario**: Naranja Intenso (#FF8C00)
- **Secundario**: Negro (#1A1A1A) - Barra lateral
- **Fondo**: Blanco (#FFFFFF) y Gris Claro (#F9FAFB)
- **Estilo**: Industrial, Limpio, Basado en Tarjetas

## 👥 Roles y Permisos

El sistema cuenta con 8 perfiles de usuario con acceso diferenciado:

### Administrador
- ✅ Acceso Total
- Dashboard, Inventario, Movimientos, Kits, Auditoría, Usuarios

### Gestor de Inventario
- Dashboard, Inventario (Edición Completa), Movimientos, Kits
- Puede editar stock y crear kits

### Comprador
- Dashboard, Inventario (Solo Lectura), Auditoría
- Foco en alertas de stock y reposición

### Encargado de Logística
- Dashboard, Movimientos
- Registra entradas y salidas

### Jefe de Producción
- Dashboard, Inventario (Solo Lectura), Kits
- Gestión de producción

### Auditor
- Dashboard, Auditoría
- Visualización de informes

### Gerente de Proyectos
- Dashboard, Auditoría
- Visualización estratégica

### Trabajador de Planta
- Dashboard, Inventario (solo lectura)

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

### PANTALLA 5: Auditoría (HU-06, HU-07)
Diseño específico con estructura limpia:
- **Sección Superior**: 3 tarjetas (Total Productos, Total Unidades, Productos en Stock Bajo)
- **Sección Media**: Resumen de Movimientos
  - Caja verde: Total Entradas
  - Caja roja: Total Salidas
- **Sección Inferior**: Detalle de Inventario
  - Tabla con columnas: Producto, N° Serie, Ubicación, Cantidad, Umbral, Estado
  - Badge "Crítico" en rojo para stock bajo

### PANTALLA 6: Admin Usuarios (HU-10)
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

4. Abrir el navegador en: `http://localhost:5173`

### Scripts Disponibles

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Compila el proyecto para producción
npm run preview  # Previsualiza la versión de producción
```

## 🛠️ Stack Tecnológico

- **React 18** con TypeScript
- **Vite** - Build tool
- **Tailwind CSS v4** - Estilos
- **Lucide React** - Iconos
- **Radix UI** - Componentes accesibles
- **Sonner** - Notificaciones toast

## 📦 Estructura del Proyecto

```
/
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
│   │   └── Usuarios.tsx          # Administración de usuarios
│   └── ui/                       # Componentes reutilizables
├── styles/
│   └── globals.css               # Estilos globales y variables CSS
├── App.tsx                       # Componente principal
└── package.json                  # Dependencias y scripts
```

## 🔐 Credenciales de Prueba

### Administrador
- Email: `admin@maestranzas.com`
- Password: `admin123`
- Acceso: TODAS las pantallas

### Gestor de Inventario
- Email: `gestor@maestranzas.com`
- Password: `gestor123`
- Acceso: Dashboard, Inventario, Movimientos, Kits

### Comprador
- Email: `comprador@maestranzas.com`
- Password: `comprador123`
- Acceso: Dashboard, Inventario (lectura), Auditoría

### Encargado de Logística
- Email: `logistica@maestranzas.com`
- Password: `logistica123`
- Acceso: Dashboard, Movimientos

### Jefe de Producción
- Email: `produccion@maestranzas.com`
- Password: `produccion123`
- Acceso: Dashboard, Inventario (lectura), Kits

**Nota**: También puedes crear nuevas cuentas usando el formulario de registro.

## ✨ Mejoras Recientes Implementadas

### 1. Matriz de Permisos de Vistas (Sidebar Condicional)
Cada rol de usuario ahora ve únicamente las pantallas a las que tiene permiso de acceso:
- **Administrador**: Ve TODAS las pantallas
- **Gestor de Inventario**: Dashboard, Inventario, Movimientos, Kits (SIN Auditoría ni Usuarios)
- **Comprador**: Dashboard, Inventario (lectura), Auditoría (SIN Movimientos ni Kits)
- **Encargado de Logística**: Dashboard, Movimientos (SIN Inventario ni otras pantallas)
- **Jefe de Producción**: Dashboard, Inventario (lectura), Kits

### 2. Sistema de Umbrales y Alertas Dinámicas
- **Formulario de Inventario**: Nuevo campo "Stock Mínimo / Umbral de Alerta" configurable por producto
- **Dashboard**: Las alertas ahora son dinámicas y filtran automáticamente productos donde `stock_actual <= stock_minimo`
- **Botón de Acción**: Cada alerta incluye un botón "Solicitar Reposición" con notificación toast

### 3. Validación de Cuentas Avanzada
- **Login**: Verifica primero si el email existe en el sistema
  - Si NO existe: "Error: Este correo no se encuentra registrado."
  - Si existe pero contraseña incorrecta: "Credenciales incorrectas"
- **Registro**: Valida duplicidad de email antes de crear la cuenta
  - Si ya existe: "Este correo no está disponible / Ya registrado"

## 📝 Notas Importantes

- **Prototipo Académico**: Este sistema es un prototipo académico y no debe usarse para datos sensibles o PII.
- **Estado Local**: Los datos se almacenan en memoria (state de React) y se pierden al recargar la página.
- **Responsive**: El diseño es completamente responsive y se adapta a diferentes tamaños de pantalla.
- **VS Code Compatible**: El proyecto está completamente configurado para trabajar con VS Code y TypeScript.

## 🎯 Historias de Usuario Implementadas

- ✅ HU-01: Visualización de inventario
- ✅ HU-02: Gestión de kits
- ✅ HU-03: Registro de movimientos
- ✅ HU-04: Alertas de vencimiento
- ✅ HU-05: Dashboard con KPIs
- ✅ HU-06: Auditoría de inventario
- ✅ HU-07: Detalle de auditoría
- ✅ HU-08: Registro con selección de rol
- ✅ HU-09: Historial de precios
- ✅ HU-10: Administración de usuarios
- ✅ HU-12: Sistema de roles y permisos

## 🤝 Contribución

Este es un proyecto académico. Para sugerencias o mejoras, contacta al equipo de desarrollo.

## 📄 Licencia

Proyecto Académico - Maestranzas Unidos S.A.