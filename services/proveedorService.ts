import axios from 'axios';
import { Proveedor } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_COMPONENTE_B + '/api/proveedores';

export const proveedorService = {
  // Obtener todos los proveedores
  async getAll(): Promise<Proveedor[]> {
    const response = await axios.get(API_URL);
    return response.data;
  },

  // Obtener proveedor por ID
  async getById(id: number): Promise<Proveedor> {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

  // Crear nuevo proveedor
  async create(proveedor: Proveedor): Promise<Proveedor> {
    const response = await axios.post(API_URL, proveedor);
    return response.data;
  },

  // Actualizar proveedor
  async update(id: number, proveedor: Proveedor): Promise<Proveedor> {
    const response = await axios.put(`${API_URL}/${id}`, proveedor);
    return response.data;
  },

  // Eliminar proveedor
  async delete(id: number): Promise<void> {
    await axios.delete(`${API_URL}/${id}`);
  },

  // Obtener proveedores activos
  async getActivos(): Promise<Proveedor[]> {
    const response = await axios.get(`${API_URL}/activos`);
    return response.data;
  },

  // Buscar por nombre
  async buscarPorNombre(nombre: string): Promise<Proveedor[]> {
    const response = await axios.get(`${API_URL}/buscar`, {
      params: { nombre }
    });
    return response.data;
  }
};