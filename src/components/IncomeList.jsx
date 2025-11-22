import React from 'react';

export default function IncomeList() {
    const incomes = [
        { id: '23214', provider: 'Adidas Peru', product: 'Air Max', quantity: '16', status: 'Ver Detalle' },
        { id: '23215', provider: 'Adidas Latam', product: 'Ultraboost', quantity: '30', status: 'Ver Detalle' },
        { id: '23208', provider: 'Nike Peru', product: 'Dunk SB', quantity: '25', status: 'Ver Detalle' },
        { id: '23199', provider: 'Adidas Peru', product: 'Campus', quantity: '25', status: 'Ver Detalle' },
    ];

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full">
            <h2 className="text-lg font-bold text-gray-800 mb-6 uppercase tracking-wide text-center">Lista de Ingresos</h2>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="bg-blue-600 text-white text-xs uppercase tracking-wider">
                            <th className="py-3 px-4 text-left rounded-l-lg">ID Ingreso</th>
                            <th className="py-3 px-4 text-left">Proveedor</th>
                            <th className="py-3 px-4 text-left">Producto</th>
                            <th className="py-3 px-4 text-left">Cantidad</th>
                            <th className="py-3 px-4 text-center rounded-r-lg">Detalle</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-gray-600">
                        {incomes.map((income, index) => (
                            <tr key={index} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                <td className="py-4 px-4 font-medium">{income.id}</td>
                                <td className="py-4 px-4 font-medium text-gray-800">{income.provider}</td>
                                <td className="py-4 px-4 font-bold">{income.product}</td>
                                <td className="py-4 px-4 font-medium">{income.quantity}</td>
                                <td className="py-4 px-4 text-center">
                                    <button className="text-green-500 font-medium hover:text-green-600 text-xs bg-green-50 px-3 py-1 rounded-full">
                                        {income.status}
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
