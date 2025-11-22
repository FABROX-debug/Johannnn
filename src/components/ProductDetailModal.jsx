import React from 'react';

export default function ProductDetailModal({ onClose }) {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-blue-600">Detalle de Producto</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-6 space-y-6 overflow-y-auto max-h-[80vh]">
                    {/* Datos del Producto */}
                    <div>
                        <h3 className="text-gray-800 font-bold mb-4">Datos del producto</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-start space-x-3">
                                <div className="text-blue-500 mt-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">ID del Producto</p>
                                    <p className="text-sm font-bold text-gray-800">50001</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-3">
                                <div className="text-blue-500 mt-1">
                                    {/* Shoe Icon Placeholder */}
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Modelo</p>
                                    <p className="text-sm font-bold text-gray-800">Nike Dunk SB</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-3">
                                <div className="text-blue-500 mt-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Color</p>
                                    <p className="text-sm font-bold text-gray-800">Negro</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-3">
                                <div className="text-blue-500 mt-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Stock Disponible</p>
                                    <p className="text-sm font-bold text-gray-800">20 unidades</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-3">
                                <div className="text-blue-500 mt-1">
                                    <span className="font-bold text-lg leading-none">XL</span>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Talla</p>
                                    <p className="text-sm font-bold text-gray-800">41</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-3">
                                <div className="text-blue-500 mt-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Costo Unitario</p>
                                    <p className="text-sm font-bold text-gray-800">S/. 180.00</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-3 col-span-2">
                                <div className="text-blue-500 mt-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Ultimo Ingreso</p>
                                    <p className="text-sm font-bold text-gray-800">15 - 11 - 2025</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <hr className="border-gray-100" />

                    {/* Datos del Proveedor */}
                    <div>
                        <h3 className="text-gray-800 font-bold mb-4">Datos del Proveedor</h3>
                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <div className="text-blue-500 mt-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Proveedor</p>
                                    <p className="text-sm font-bold text-gray-800">Nike Peru</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-3">
                                <div className="text-blue-500 mt-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Costo Unitario</p>
                                    <p className="text-sm font-bold text-gray-800">S/. 180.00</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-3">
                                <div className="text-blue-500 mt-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Teléfono</p>
                                    <p className="text-sm font-bold text-gray-800">+51 987 321 654</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <hr className="border-gray-100" />

                    {/* Ingresos Relacionados */}
                    <div>
                        <h3 className="text-gray-800 font-bold mb-4">Ingresos Relacionados</h3>
                        <div className="bg-blue-50 rounded-lg p-1">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="bg-blue-600 text-white text-xs">
                                        <th className="py-2 px-3 text-left rounded-l-md">ID Ingreso</th>
                                        <th className="py-2 px-3 text-center">Cantidad</th>
                                        <th className="py-2 px-3 text-center">Costo Total (S/.)</th>
                                        <th className="py-2 px-3 text-center rounded-r-md">Detalle</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="bg-white border-b border-gray-100">
                                        <td className="py-2 px-3 font-medium">23214</td>
                                        <td className="py-2 px-3 text-center">10</td>
                                        <td className="py-2 px-3 text-center">1,800.00</td>
                                        <td className="py-2 px-3 text-center">
                                            <button className="text-orange-500 border border-orange-500 rounded-full px-3 py-0.5 text-xs hover:bg-orange-50">
                                                Ver detalle
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-gray-50 p-4 border-t border-gray-200">
                    <h3 className="text-gray-800 font-bold mb-2">Resumen del Producto</h3>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Stock Actual</span>
                        <span className="font-bold text-gray-800">10 unidades</span>
                    </div>
                    <div className="flex justify-between text-sm mt-1">
                        <span className="text-gray-600">Ultimo Costo</span>
                        <span className="font-bold text-gray-800">S/.180.00</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
