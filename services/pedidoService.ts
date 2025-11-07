import axios from 'axios';
import { Pedido, PedidoCreate } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_COMPONENTE_A + '/api/pedidos';

export const pedidoService = {
  // Obtener todos los pedidos
  async getAll(): Promise<Pedido[]> {
    const response = await axios.get(API_URL);
    return response.data;
  },

  // Obtener pedido por ID
  async getById(id: number): Promise<Pedido> {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

// Crear nuevo pedido
async create(pedido: PedidoCreate): Promise<Pedido> {
  // El backend espera "monto" en lugar de "precioUnitario"
  const payload = {
    clienteId: Number(pedido.clienteId),
    descripcion: String(pedido.descripcion).trim(),
    cantidad: Number(pedido.cantidad),
    monto: Number(pedido.precioUnitario)  // ← Cambio aquí
  };

  console.log('Enviando pedido:', payload);
  
  const response = await axios.post(API_URL, payload);
  return response.data;
},

  // Obtener pedidos por cliente
  async getByCliente(clienteId: number): Promise<Pedido[]> {
    const response = await axios.get(`${API_URL}/cliente/${clienteId}`);
    return response.data;
  },

  // Obtener pedidos por estado
  async getByEstado(estado: string): Promise<Pedido[]> {
    const response = await axios.get(`${API_URL}/estado/${estado}`);
    return response.data;
  },

  // Actualizar estado del pedido
  async actualizarEstado(id: number, estado: string): Promise<Pedido> {
    const response = await axios.patch(`${API_URL}/${id}/estado`, null, {
      params: { estado }
    });
    return response.data;
  },

  // Cancelar pedido
  async cancelar(id: number): Promise<Pedido> {
    const response = await axios.patch(`${API_URL}/${id}/cancelar`);
    return response.data;
  },

  // Eliminar pedido
  async delete(id: number): Promise<void> {
    await axios.delete(`${API_URL}/${id}`);
  }
};