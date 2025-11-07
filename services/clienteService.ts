import axios from 'axios';
import { Cliente } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_COMPONENTE_A + '/api/clientes';

export const clienteService = {
  // Obtener todos los clientes
  async getAll(): Promise<Cliente[]> {
    const response = await axios.get(API_URL);
    return response.data;
  },

  // Obtener cliente por ID
  async getById(id: number): Promise<Cliente> {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

  // Crear nuevo cliente
  async create(cliente: Cliente): Promise<Cliente> {
    const response = await axios.post(API_URL, cliente);
    return response.data;
  },

  // Actualizar cliente
  async update(id: number, cliente: Cliente): Promise<Cliente> {
    const response = await axios.put(`${API_URL}/${id}`, cliente);
    return response.data;
  },

  // Eliminar cliente
  async delete(id: number): Promise<void> {
    await axios.delete(`${API_URL}/${id}`);
  },

  // Buscar clientes activos
  async getActivos(): Promise<Cliente[]> {
    const response = await axios.get(`${API_URL}/activos`);
    return response.data;
  },

  // Buscar por nombre
  async buscarPorNombre(nombre: string): Promise<Cliente[]> {
    const response = await axios.get(`${API_URL}/buscar`, {
      params: { nombre }
    });
    return response.data;
  }
};