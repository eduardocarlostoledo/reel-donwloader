const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const downloadAPI = {
  download: async (url) => {
    const response = await fetch(`${API_URL}/api/download`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Error en la descarga');
    }

    return response.json();
  },
};
