// ============================================
// TIPOS PARA COMPONENTE A (MariaDB)
// ============================================

// Cliente
export interface Cliente {
  id?: number;
  codigo?: string;
  nombre: string;
  email: string;
  telefono?: string;
  direccion?: string;
  activo?: boolean;
  fechaRegistro?: string;
}

// Pedido
export interface Pedido {
  id?: number;
  codigo?: string;
  clienteId: number;
  clienteNombre?: string;
  descripcion: string;
  cantidad: number;
  precioUnitario: number;
  subtotal?: number;
  iva?: number;
  total?: number;
  estado?: 'PENDIENTE' | 'EN_PROCESO' | 'COMPLETADO' | 'CANCELADO';
  fechaPedido?: string;
  fechaActualizacion?: string;
}

// ============================================
// TIPOS PARA COMPONENTE B (PostgreSQL)
// ============================================

// Proveedor
export interface Proveedor {
  id?: number;
  codigo?: string;
  nombre: string;
  email: string;
  telefono?: string;
  direccion?: string;
  nit?: string;
  activo?: boolean;
  fechaRegistro?: string;
}

// Factura
export interface Factura {
  id?: number;
  codigo?: string;
  proveedorId: number;
  proveedorNombre?: string;
  descripcion: string;
  monto: number;
  montoIva?: number;
  montoTotal?: number;
  estado?: 'PENDIENTE' | 'PAGADA' | 'VENCIDA' | 'CANCELADA';
  fechaFactura?: string;
  fechaActualizacion?: string;
}

// ============================================
// TIPOS PARA FORMULARIOS DE CREACIÓN
// ============================================

// Para crear un pedido (sin campos auto-generados)
export interface PedidoCreate {
  clienteId: number;
  descripcion: string;
  cantidad: number;
  precioUnitario: number;
}

// Para crear una factura (sin campos auto-generados)
export interface FacturaCreate {
  proveedorId: number;
  descripcion: string;
  monto: number;
}