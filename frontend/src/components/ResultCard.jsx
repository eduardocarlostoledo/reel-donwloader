import React from 'react';

export default function ResultCard({ result, onReset }) {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = `http://localhost:3000${result.downloadUrl}`;
    link.download = result.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Success Message */}
      <div className="p-4 bg-green-500 bg-opacity-20 border border-green-500 border-opacity-50 rounded-lg">
        <p className="text-green-200 font-medium">✅ ¡Listo!</p>
        <p className="text-green-100 text-sm mt-1">
          {result.message}
        </p>
      </div>

      {/* File Info */}
      <div className="bg-white bg-opacity-5 rounded-lg p-4 border border-white border-opacity-10">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            <span className="text-2xl">🎬</span>
          </div>
          <div className="flex-grow min-w-0">
            <p className="text-white text-sm font-medium truncate">
              {result.filename}
            </p>
            <p className="text-slate-400 text-xs mt-1">
              Archivo MP4 listo para descargar
            </p>
          </div>
        </div>
      </div>

      {/* Download Button */}
      <button
        onClick={handleDownload}
        className="w-full py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-green-700 active:scale-95 transition transform"
      >
        ⬇️ Descargar MP4
      </button>

      {/* New Download Button */}
      <button
        onClick={onReset}
        className="w-full py-2 bg-white bg-opacity-10 text-white font-medium rounded-lg hover:bg-opacity-20 transition border border-white border-opacity-20"
      >
        ➕ Descargar otro
      </button>
    </div>
  );
}
