import React from 'react';

export default function IncomeSearch() {
    return (
        <div className="bg-blue-600 p-6 rounded-xl shadow-lg h-full text-white">
            <h2 className="text-lg font-bold mb-6 uppercase tracking-wide">Buscar Ingreso</h2>

            <div className="space-y-4">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Proveedor"
                        className="w-full pl-4 pr-10 py-2.5 bg-white text-gray-800 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all placeholder-gray-400"
                    />
                    <div className="absolute right-3 top-2.5 text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>

                <div className="relative">
                    <input
                        type="text"
                        placeholder="Fecha"
                        className="w-full pl-4 pr-10 py-2.5 bg-white text-gray-800 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all placeholder-gray-400"
                    />
                    <div className="absolute right-3 top-2.5 text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>

                <div className="relative">
                    <input
                        type="text"
                        placeholder="Sucursal"
                        className="w-full pl-4 pr-10 py-2.5 bg-white text-gray-800 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all placeholder-gray-400"
                    />
                    <div className="absolute right-3 top-2.5 text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>

                <div className="relative">
                    <input
                        type="text"
                        placeholder="Tipo de Ingreso"
                        className="w-full pl-4 pr-10 py-2.5 bg-white text-gray-800 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all placeholder-gray-400"
                    />
                    <div className="absolute right-3 top-2.5 text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>

                <div className="flex space-x-3 pt-4">
                    <button className="flex-1 py-2 px-4 bg-orange-300 text-gray-900 rounded-full text-sm font-bold hover:bg-orange-400 shadow-md hover:shadow-lg transition-all">
                        Registrar Ingreso
                    </button>
                    <button className="flex-1 py-2 px-4 bg-gray-200 text-gray-600 rounded-full text-sm font-medium hover:bg-gray-300 transition-colors">
                        Limpiar Filtros
                    </button>
                    <button className="flex-1 py-2 px-4 bg-white text-blue-600 rounded-full text-sm font-bold hover:bg-gray-100 shadow-md hover:shadow-lg transition-all">
                        Buscar
                    </button>
                </div>
            </div>
        </div>
    );
}
