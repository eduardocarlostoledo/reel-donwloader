import React from 'react';

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-16 h-16 mb-6">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full animate-spin"></div>
        <div className="absolute inset-2 bg-slate-800 rounded-full"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
        </div>
      </div>
      <p className="text-white font-medium text-center">
        Descargando tu video...
      </p>
      <p className="text-slate-400 text-sm mt-2">
        Esto puede tomar unos momentos
      </p>
    </div>
  );
}
