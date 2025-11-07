'use client';

import { useEffect, useState } from 'react';
import { FaPlus, FaEye, FaTimes, FaSearch } from 'react-icons/fa';
import { facturaService } from '@/services/facturaService';
import { proveedorService } from '@/services/proveedorService';
import { Factura, FacturaCreate, Proveedor } from '@/types';

export default function FacturasPage() {
  const [facturas, setFacturas] = useState<Factura[]>([]);
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState<FacturaCreate>({
    proveedorId: 0,
    descripcion: '',
    monto: 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [facturasData, proveedoresData] = await Promise.all([
        facturaService.getAll(),
        proveedorService.getAll(),
      ]);
      setFacturas(facturasData);
      setProveedores(proveedoresData);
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
      await facturaService.create(formData);
      alert('Factura creada exitosamente');
      closeModal();
      loadData();
    } catch (error) {
      console.error('Error al crear factura:', error);
      alert('Error al crear la factura');
    }
  };

  const handleCancelar = async (id: number) => {
    if (!confirm('¿Está seguro de cancelar esta factura?')) return;
    
    try {
      await facturaService.cancelar(id);
      alert('Factura cancelada exitosamente');
      loadData();
    } catch (error) {
      console.error('Error al cancelar factura:', error);
      alert('Error al cancelar la factura');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Está seguro de eliminar esta factura?')) return;
    
    try {
      await facturaService.delete(id);
      alert('Factura eliminada exitosamente');
      loadData();
    } catch (error) {
      console.error('Error al eliminar factura:', error);
      alert('Error al eliminar la factura');
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({
      proveedorId: 0,
      descripcion: '',
      monto: 0,
    });
  };

  const filteredFacturas = facturas.filter(factura =>
    factura.codigo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    factura.proveedorNombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    factura.descripcion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getEstadoBadge = (estado?: string) => {
    const colors: any = {
      PENDIENTE: 'bg-yellow-100 text-yellow-800',
      PAGADA: 'bg-green-100 text-green-800',
      VENCIDA: 'bg-red-100 text-red-800',
      CANCELADA: 'bg-gray-100 text-gray-800',
    };
    return colors[estado || 'PENDIENTE'] || colors.PENDIENTE;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando facturas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Gestión de Facturas</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition"
        >
          <FaPlus />
          <span>Nueva Factura</span>
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por código, proveedor o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Código</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Proveedor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Descripción</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Monto</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">IVA</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredFacturas.map((factura) => (
              <tr key={factura.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{factura.codigo}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{factura.proveedorNombre}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{factura.descripcion}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  ${factura.monto?.toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  ${factura.montoIva?.toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  ${factura.montoTotal?.toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getEstadoBadge(factura.estado)}`}>
                    {factura.estado}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  {factura.estado !== 'CANCELADA' && (
                    <button
                      onClick={() => handleCancelar(factura.id!)}
                      className="text-orange-600 hover:text-orange-900"
                      title="Cancelar"
                    >
                      <FaTimes className="inline" />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(factura.id!)}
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

        {filteredFacturas.length === 0 && (
          <div className="text-center py-8 text-gray-500">No se encontraron facturas</div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">Nueva Factura</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Proveedor *</label>
                  <select
                    required
                    value={formData.proveedorId}
                    onChange={(e) => setFormData({ ...formData, proveedorId: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value={0}>Seleccione un proveedor</option>
                    {proveedores.map((proveedor) => (
                      <option key={proveedor.id} value={proveedor.id}>
                        {proveedor.nombre}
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Monto *</label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={formData.monto}
                    onChange={(e) => setFormData({ ...formData, monto: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                {formData.monto > 0 && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">Monto: ${formData.monto.toFixed(2)}</p>
                    <p className="text-sm text-gray-600">IVA (13%): ${(formData.monto * 0.13).toFixed(2)}</p>
                    <p className="text-lg font-bold text-gray-800">Total: ${(formData.monto * 1.13).toFixed(2)}</p>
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
                  className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
                >
                  Crear Factura
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}