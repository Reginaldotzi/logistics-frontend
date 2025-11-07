'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaHome, FaUsers, FaShoppingCart, FaTruck, FaFileInvoice } from 'react-icons/fa';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path ? 'bg-blue-700' : 'hover:bg-blue-600';
  };

  return (
    <nav className="bg-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <FaTruck className="text-2xl" />
            <span className="text-xl font-bold">Sistema de Logística</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex space-x-1">
            <Link
              href="/"
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition ${isActive('/')}`}
            >
              <FaHome />
              <span>Inicio</span>
            </Link>

            <Link
              href="/clientes"
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition ${isActive('/clientes')}`}
            >
              <FaUsers />
              <span>Clientes</span>
            </Link>

            <Link
              href="/pedidos"
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition ${isActive('/pedidos')}`}
            >
              <FaShoppingCart />
              <span>Pedidos</span>
            </Link>

            <Link
              href="/proveedores"
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition ${isActive('/proveedores')}`}
            >
              <FaTruck />
              <span>Proveedores</span>
            </Link>

            <Link
              href="/facturas"
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition ${isActive('/facturas')}`}
            >
              <FaFileInvoice />
              <span>Facturas</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}