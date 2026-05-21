import React from 'react';

export default function ErrorMessage({ message }) {
  return (
    <div className="mb-6 p-4 bg-red-500 bg-opacity-20 border border-red-500 border-opacity-50 rounded-lg">
      <p className="text-red-200 text-sm font-medium">❌ Error</p>
      <p className="text-red-100 text-sm mt-1">{message}</p>
    </div>
  );
}
