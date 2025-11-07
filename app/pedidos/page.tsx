'use client';

import { useEffect, useState } from 'react';
import { FaPlus, FaEye, FaTimes, FaSearch } from 'react-icons/fa';
import { pedidoService } from '@/services/pedidoService';
import { clienteService } from '@/services/clienteService';
import { Pedido, PedidoCreate, Cliente } from '@/types';

export default function PedidosPage() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState<PedidoCreate>({
    clienteId: 0,
    descripcion: '',
    cantidad: 1,
    precioUnitario: 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [pedidosData, clientesData] = await Promise.all([
        pedidoService.getAll(),
        clienteService.getAll(),
      ]);
      setPedidos(pedidosData);
      setClientes(clientesData);
    } catch (error) {
      console.error('Error al cargar datos:', error);
      alert('Error al cargar los datos');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await pedidoService.create(formData);
      alert('Pedido creado exitosamente');
      closeModal();
      loadData();
    } catch (error) {
      console.error('Error al crear pedido:', error);
      alert('Error al crear el pedido');
    }
  };

  const handleCancelar = async (id: number) => {
    if (!confirm('¿Está seguro de cancelar este pedido?')) return;
    
    try {
      await pedidoService.cancelar(id);
      alert('Pedido cancelado exitosamente');
      loadData();
    } catch (error) {
      console.error('Error al cancelar pedido:', error);
      alert('Error al cancelar el pedido');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Está seguro de eliminar este pedido?')) return;
    
    try {
      await pedidoService.delete(id);
      alert('Pedido eliminado exitosamente');
      loadData();
    } catch (error) {
      console.error('Error al eliminar pedido:', error);
      alert('Error al eliminar el pedido');
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({
      clienteId: 0,
      descripcion: '',
      cantidad: 1,
      precioUnitario: 0,
    });
  };

  const filteredPedidos = pedidos.filter(pedido =>
    pedido.codigo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pedido.clienteNombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pedido.descripcion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getEstadoBadge = (estado?: string) => {
    const colors: any = {
      PENDIENTE: 'bg-yellow-100 text-yellow-800',
      EN_PROCESO: 'bg-blue-100 text-blue-800',
      COMPLETADO: 'bg-green-100 text-green-800',
      CANCELADO: 'bg-red-100 text-red-800',
    };
    return colors[estado || 'PENDIENTE'] || colors.PENDIENTE;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando pedidos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Gestión de Pedidos</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition"
        >
          <FaPlus />
          <span>Nuevo Pedido</span>
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por código, cliente o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Código</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Descripción</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cantidad</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredPedidos.map((pedido) => (
              <tr key={pedido.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{pedido.codigo}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{pedido.clienteNombre}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{pedido.descripcion}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pedido.cantidad}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  ${pedido.total?.toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getEstadoBadge(pedido.estado)}`}>
                    {pedido.estado}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  {pedido.estado !== 'CANCELADO' && (
                    <button
                      onClick={() => handleCancelar(pedido.id!)}
                      className="text-orange-600 hover:text-orange-900"
                      title="Cancelar"
                    >
                      <FaTimes className="inline" />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(pedido.id!)}
                    className="text-red-600 hover:text-red-900"
                    title="Eliminar"
                  >
                    <FaEye className="inline" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredPedidos.length === 0 && (
          <div className="text-center py-8 text-gray-500">No se encontraron pedidos</div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">Nuevo Pedido</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Cliente *</label>
                  <select
                    required
                    value={formData.clienteId}
                    onChange={(e) => setFormData({ ...formData, clienteId: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value={0}>Seleccione un cliente</option>
                    {clientes.map((cliente) => (
                      <option key={cliente.id} value={cliente.id}>
                        {cliente.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Descripción *</label>
                  <textarea
                    required
                    value={formData.descripcion}
                    onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={formData.cantidad}
                    onChange={(e) => setFormData({ ...formData, cantidad: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Precio Unitario *</label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={formData.precioUnitario}
                    onChange={(e) => setFormData({ ...formData, precioUnitario: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                {formData.cantidad > 0 && formData.precioUnitario > 0 && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">Subtotal: ${(formData.cantidad * formData.precioUnitario).toFixed(2)}</p>
                    <p className="text-sm text-gray-600">IVA (13%): ${((formData.cantidad * formData.precioUnitario) * 0.13).toFixed(2)}</p>
                    <p className="text-lg font-bold text-gray-800">Total: ${((formData.cantidad * formData.precioUnitario) * 1.13).toFixed(2)}</p>
                  </div>
                )}
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                >
                  Crear Pedido
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}