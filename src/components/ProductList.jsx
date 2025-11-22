import React from 'react';

export default function ProductList({ onDetailClick }) {
    const products = [
        { sku: '50012', name: 'Nike Air Force', color: 'Verde', size: '42', status: 'Ver Detalle' },
        { sku: '44001', name: 'Adidas Samba', color: 'Blanco', size: '40', status: 'Ver Detalle' },
        { sku: '50315', name: 'NB 560 Grey', color: 'Gris', size: '41', status: 'Ver Detalle' },
        { sku: '48934', name: 'Adidas Gazelle', color: 'Negro', size: '39', status: 'Ver Detalle' },
    ];

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full">
            <h2 className="text-lg font-bold text-gray-800 mb-6 uppercase tracking-wide text-center">Lista de Productos</h2>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="bg-blue-600 text-white text-xs uppercase tracking-wider">
                            <th className="py-3 px-4 text-left rounded-l-lg">SKU</th>
                            <th className="py-3 px-4 text-left">Producto</th>
                            <th className="py-3 px-4 text-left">Color</th>
                            <th className="py-3 px-4 text-left">Talla</th>
                            <th className="py-3 px-4 text-center rounded-r-lg">Estado</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-gray-600">
                        {products.map((product, index) => (
                            <tr key={index} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                <td className="py-4 px-4 font-medium">{product.sku}</td>
                                <td className="py-4 px-4 font-medium text-gray-800">{product.name}</td>
                                <td className="py-4 px-4">{product.color}</td>
                                <td className="py-4 px-4">{product.size}</td>
                                <td className="py-4 px-4 text-center">
                                    <button
                                        onClick={onDetailClick}
                                        className="text-green-500 font-medium hover:text-green-600 text-xs bg-green-50 px-3 py-1 rounded-full transition-colors"
                                    >
                                        {product.status}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
