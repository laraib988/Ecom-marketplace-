import React from 'react';
import { Outlet } from 'react-router-dom';
import SupplierSidebar from '@/components/SupplierSidebar';

const SupplierLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <SupplierSidebar />

      {/* Main Content */}
      <div className="flex-1 md:ml-64">
        {/* Top Bar for Mobile */}
        <div className="md:hidden h-16 bg-white border-b border-gray-200 flex items-center px-4">
          <h1 className="text-lg font-semibold text-gray-800">Seller Dashboard</h1>
        </div>

        {/* Main Content Area */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default SupplierLayout;
