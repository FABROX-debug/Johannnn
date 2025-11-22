import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import ProductSearch from '../components/ProductSearch';
import ProductList from '../components/ProductList';
import IncomeSearch from '../components/IncomeSearch';
import IncomeList from '../components/IncomeList';
import ProductDetailModal from '../components/ProductDetailModal';

export default function InventoryPage() {
    const [showProductDetail, setShowProductDetail] = useState(false);

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            <Sidebar />

            <main className="flex-1 overflow-y-auto relative">
                <div className="p-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="bg-white rounded-full px-6 py-3 shadow-sm inline-block w-full border border-gray-200">
                            <h1 className="text-gray-800 font-bold text-lg">Inventario</h1>
                        </div>
                    </div>

                    {/* Grid Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Top Row */}
                        <div className="lg:col-span-4">
                            <ProductSearch />
                        </div>
                        <div className="lg:col-span-8">
                            <ProductList onDetailClick={() => setShowProductDetail(true)} />
                        </div>

                        {/* Bottom Row */}
                        <div className="lg:col-span-4">
                            <IncomeSearch />
                        </div>
                        <div className="lg:col-span-8">
                            <IncomeList />
                        </div>
                    </div>
                </div>

                {/* Modals */}
                {showProductDetail && (
                    <ProductDetailModal onClose={() => setShowProductDetail(false)} />
                )}
            </main>
        </div>
    );
}
