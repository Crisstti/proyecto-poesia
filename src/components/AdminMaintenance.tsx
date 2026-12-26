import React, { useState } from 'react';
import { adminService } from '../services';
import { Wrench, CheckCircle, AlertCircle } from 'lucide-react';

export const AdminMaintenance: React.FC = () => {
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSync = async () => {
    if (!confirm('¿Ajustar los permisos de lectura de todas las poesías?')) return;

    setRunning(true);
    setResult(null);
    setError(null);
    try {
      const r = await adminService.syncPoemPermissions();
      setResult(
        `Listo: ${r.updated} de ${r.total} poesías actualizadas` +
        (r.failed > 0 ? ` (${r.failed} con error)` : '') + '.'
      );
    } catch (err) {
      console.error('Error syncing poem permissions:', err);
      setError('No se pudo completar el ajuste. Revisa los logs de la función.');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2 flex items-center gap-2">
          <Wrench size={20} />
          Mantenimiento
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Deja las poesías publicadas visibles para los usuarios con sesión y los
          borradores visibles solo para su autor. Es seguro repetirlo.
        </p>

        {result && (
          <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg p-3 mb-4 flex items-center gap-2">
            <CheckCircle className="text-green-600" size={18} />
            <p className="text-sm text-green-700 dark:text-green-400">{result}</p>
          </div>
        )}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg p-3 mb-4 flex items-center gap-2">
            <AlertCircle className="text-red-600" size={18} />
            <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
          </div>
        )}

        <button
          onClick={handleSync}
          disabled={running}
          className="px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition disabled:opacity-50"
        >
          {running ? 'Ajustando...' : 'Sincronizar permisos de poesías'}
        </button>
      </div>
    </div>
  );
};
