# 🚚 Sistema de Logística - Frontend

Sistema de gestión integral de clientes, pedidos, proveedores y facturas desarrollado con Next.js 14, React, TypeScript y Tailwind CSS.

## 🏗️ Arquitectura del Sistema

Este frontend se conecta a dos backends Spring Boot:

- **Componente A** (Puerto 8081) - MariaDB
  - Gestión de Clientes
  - Gestión de Pedidos

- **Componente B** (Puerto 8082) - PostgreSQL
  - Gestión de Proveedores
  - Gestión de Facturas

## 🛠️ Tecnologías Utilizadas

- **Framework:** Next.js 14 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **HTTP Client:** Axios
- **Iconos:** React Icons
- **UI Components:** Headless UI

## 📦 Instalación

### Prerrequisitos

- Node.js 18+ y npm instalados
- Backends corriendo en puertos 8081 y 8082

### Pasos

1. Clonar el repositorio:
```bash
git clone <url-del-repo>
cd logistics-frontend
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:

Crear archivo `.env.local` en la raíz:
```env
NEXT_PUBLIC_API_COMPONENTE_A=http://localhost:8081
NEXT_PUBLIC_API_COMPONENTE_B=http://localhost:8082
```

4. Ejecutar en modo desarrollo:
```bash
npm run dev
```

5. Abrir en el navegador:
```
http://localhost:3000
```

## 📂 Estructura del Proyecto

```
logistics-frontend/
├── app/                      # Páginas (App Router)
│   ├── clientes/            # Gestión de clientes
│   ├── pedidos/             # Gestión de pedidos
│   ├── proveedores/         # Gestión de proveedores
│   ├── facturas/            # Gestión de facturas
│   ├── layout.tsx           # Layout principal
│   └── page.tsx             # Dashboard
├── components/              # Componentes reutilizables
│   └── layout/
│       └── Navbar.tsx       # Barra de navegación
├── services/                # Servicios API
│   ├── clienteService.ts
│   ├── pedidoService.ts
│   ├── proveedorService.ts
│   └── facturaService.ts
├── types/                   # Tipos TypeScript
│   └── index.ts
├── .env.local              # Variables de entorno
└── package.json
```

## ✨ Funcionalidades

### Dashboard
- Vista general con estadísticas
- Contadores en tiempo real de clientes, pedidos, proveedores y facturas

### Clientes
- Listar todos los clientes
- Crear nuevo cliente
- Editar cliente existente
- Eliminar cliente
- Búsqueda por nombre o email
- Ver estado (activo/inactivo)

### Pedidos
- Listar todos los pedidos
- Crear nuevo pedido
- Selección de cliente desde dropdown
- Cálculo automático de subtotal, IVA (13%) y total
- Estados: PENDIENTE, EN_PROCESO, COMPLETADO, CANCELADO
- Cancelar pedido
- Eliminar pedido

### Proveedores
- Listar todos los proveedores
- Crear nuevo proveedor
- Editar proveedor
- Eliminar proveedor
- Búsqueda por nombre, email o NIT
- Ver estado (activo/inactivo)

### Facturas
- Listar todas las facturas
- Crear nueva factura
- Selección de proveedor desde dropdown
- Cálculo automático de IVA (13%) y total
- Estados: PENDIENTE, PAGADA, VENCIDA, CANCELADA
- Cancelar factura
- Eliminar factura

## 🔗 Endpoints de API

### Componente A (localhost:8081)
- `GET /api/clientes` - Listar clientes
- `POST /api/clientes` - Crear cliente
- `PUT /api/clientes/{id}` - Actualizar cliente
- `DELETE /api/clientes/{id}` - Eliminar cliente
- `GET /api/pedidos` - Listar pedidos
- `POST /api/pedidos` - Crear pedido
- `PATCH /api/pedidos/{id}/cancelar` - Cancelar pedido
- `DELETE /api/pedidos/{id}` - Eliminar pedido

### Componente B (localhost:8082)
- `GET /api/proveedores` - Listar proveedores
- `POST /api/proveedores` - Crear proveedor
- `PUT /api/proveedores/{id}` - Actualizar proveedor
- `DELETE /api/proveedores/{id}` - Eliminar proveedor
- `GET /api/facturas` - Listar facturas
- `POST /api/facturas` - Crear factura
- `PATCH /api/facturas/{id}/cancelar` - Cancelar factura
- `DELETE /api/facturas/{id}` - Eliminar factura

## 🎨 Características de Diseño

- **Responsive Design:** Funciona en desktop, tablet y móvil
- **Colores por módulo:**
  - Clientes: Azul
  - Pedidos: Verde
  - Proveedores: Púrpura
  - Facturas: Naranja
- **Estados visuales:** Badges de colores para estados
- **Formularios modales:** Experiencia de usuario fluida
- **Búsqueda en tiempo real**
- **Feedback visual:** Spinners de carga, alertas de éxito/error

## 🚀 Comandos

```bash
# Desarrollo
npm run dev

# Compilar para producción
npm run build

# Ejecutar en producción
npm start

# Linting
npm run lint
```

## 👨‍💻 Autor

**Reginaldotzi**

## 📅 Fecha

Noviembre 2025