import axios from 'axios';
import { Factura, FacturaCreate } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_COMPONENTE_B + '/api/facturas';

export const facturaService = {
  // Obtener todas las facturas
  async getAll(): Promise<Factura[]> {
    const response = await axios.get(API_URL);
    return response.data;
  },

  // Obtener factura por ID
  async getById(id: number): Promise<Factura> {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

  // Crear nueva factura
  async create(factura: FacturaCreate): Promise<Factura> {
    const response = await axios.post(API_URL, factura);
    return response.data;
  },

  // Obtener facturas por proveedor
  async getByProveedor(proveedorId: number): Promise<Factura[]> {
    const response = await axios.get(`${API_URL}/proveedor/${proveedorId}`);
    return response.data;
  },

  // Obtener facturas por estado
  async getByEstado(estado: string): Promise<Factura[]> {
    const response = await axios.get(`${API_URL}/estado/${estado}`);
    return response.data;
  },

  // Actualizar estado de la factura
  async actualizarEstado(id: number, estado: string): Promise<Factura> {
    const response = await axios.patch(`${API_URL}/${id}/estado`, null, {
      params: { estado }
    });
    return response.data;
  },

  // Cancelar factura
  async cancelar(id: number): Promise<Factura> {
    const response = await axios.patch(`${API_URL}/${id}/cancelar`);
    return response.data;
  },

  // Eliminar factura
  async delete(id: number): Promise<void> {
    await axios.delete(`${API_URL}/${id}`);
  }
};