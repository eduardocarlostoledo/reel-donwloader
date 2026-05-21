import React, { useState } from 'react';
import { downloadAPI } from '../services/api';
import InputForm from './InputForm';
import LoadingSpinner from './LoadingSpinner';
import ResultCard from './ResultCard';
import ErrorMessage from './ErrorMessage';

export default function DownloadContainer() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = async (url) => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const data = await downloadAPI.download(url);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">Reel Downloader</h1>
          <p className="text-slate-300 text-lg">
            Descarga videos de Instagram y Facebook
          </p>
        </div>

        {/* Card Principal */}
        <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white border-opacity-20">
          {!result ? (
            <>
              {error && <ErrorMessage message={error} />}

              {!loading ? (
                <InputForm onSubmit={handleSubmit} disabled={loading} />
              ) : (
                <LoadingSpinner />
              )}
            </>
          ) : (
            <ResultCard result={result} onReset={handleReset} />
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-slate-400 text-sm">
          <p>💻 Uso local únicamente • No se guardan datos</p>
        </div>
      </div>
    </div>
  );
}
