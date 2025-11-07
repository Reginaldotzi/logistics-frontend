'use client';

import { useEffect, useState } from 'react';
import { FaUsers, FaShoppingCart, FaTruck, FaFileInvoice } from 'react-icons/fa';
import { clienteService } from '@/services/clienteService';
import { pedidoService } from '@/services/pedidoService';
import { proveedorService } from '@/services/proveedorService';
import { facturaService } from '@/services/facturaService';

export default function Home() {
  const [stats, setStats] = useState({
    clientes: 0,
    pedidos: 0,
    proveedores: 0,
    facturas: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [clientes, pedidos, proveedores, facturas] = await Promise.all([
          clienteService.getAll(),
          pedidoService.getAll(),
          proveedorService.getAll(),
          facturaService.getAll(),
        ]);

        setStats({
          clientes: clientes.length,
          pedidos: pedidos.length,
          proveedores: proveedores.length,
          facturas: facturas.length,
        });
      } catch (error) {
        console.error('Error al cargar estadísticas:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    {
      title: 'Clientes',
      count: stats.clientes,
      icon: FaUsers,
      color: 'bg-blue-500',
      href: '/clientes',
    },
    {
      title: 'Pedidos',
      count: stats.pedidos,
      icon: FaShoppingCart,
      color: 'bg-green-500',
      href: '/pedidos',
    },
    {
      title: 'Proveedores',
      count: stats.proveedores,
      icon: FaTruck,
      color: 'bg-purple-500',
      href: '/proveedores',
    },
    {
      title: 'Facturas',
      count: stats.facturas,
      icon: FaFileInvoice,
      color: 'bg-orange-500',
      href: '/facturas',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando estadísticas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Bienvenido al Sistema de Logística
        </h1>
        <p className="text-gray-600">
          Gestión integral de clientes, pedidos, proveedores y facturas
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <a
            key={card.title}
            href={card.href}
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${card.color} p-3 rounded-lg`}>
                <card.icon className="text-white text-2xl" />
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-gray-800">{card.count}</p>
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-700">{card.title}</h3>
            <p className="text-gray-500 text-sm mt-1">Ver todos →</p>
          </a>
        ))}
      </div>

      {/* Info Section */}
      <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Arquitectura del Sistema
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border-l-4 border-blue-500 pl-4">
            <h3 className="font-bold text-lg text-gray-700 mb-2">
              Componente A - MariaDB
            </h3>
            <ul className="text-gray-600 space-y-1">
              <li>• Gestión de Clientes</li>
              <li>• Gestión de Pedidos</li>
              <li>• Puerto: 8081</li>
            </ul>
          </div>
          <div className="border-l-4 border-purple-500 pl-4">
            <h3 className="font-bold text-lg text-gray-700 mb-2">
              Componente B - PostgreSQL
            </h3>
            <ul className="text-gray-600 space-y-1">
              <li>• Gestión de Proveedores</li>
              <li>• Gestión de Facturas</li>
              <li>• Puerto: 8082</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}