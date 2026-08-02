import React, { useState } from 'react';
import { TransactionInput, KardexRow, FifoSummary } from '../types';
import { processFifoTransactions, formatCurrency } from '../utils/fifoEngine';
import { KardexTable } from '../components/KardexTable';
import { PRESET_SCENARIOS } from '../data/presets';
import { 
  Plus, 
  Trash2, 
  AlertCircle, 
  Sparkles, 
  DollarSign, 
  ShoppingBag, 
  Calculator, 
  RotateCcw,
  CheckCircle2
} from 'lucide-react';
import { soundFx } from '../utils/audio';

interface SimulatorSectionProps {
  transactions: TransactionInput[];
  setTransactions: React.Dispatch<React.SetStateAction<TransactionInput[]>>;
}

export const SimulatorSection: React.FC<SimulatorSectionProps> = ({
  transactions,
  setTransactions,
}) => {
  const [fecha, setFecha] = useState(() => new Date().toISOString().split('T')[0]);
  const [tipo, setTipo] = useState<'INICIAL' | 'COMPRA' | 'VENTA'>('COMPRA');
  const [detalle, setDetalle] = useState('');
  const [cantidad, setCantidad] = useState<string>('10');
  const [costoUnitario, setCostoUnitario] = useState<string>('5');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Run the FIFO engine on the transaction array in real-time
  const { kardexRows, summary, error: engineError } = processFifoTransactions(transactions);

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const qtyNum = parseFloat(cantidad);
    const costNum = parseFloat(costoUnitario);

    if (isNaN(qtyNum) || qtyNum <= 0) {
      soundFx.playError();
      setErrorMessage('La cantidad debe ser un número entero mayor que 0.');
      return;
    }

    if ((tipo === 'INICIAL' || tipo === 'COMPRA') && (isNaN(costNum) || costNum <= 0)) {
      soundFx.playError();
      setErrorMessage('Para compras o inventario inicial, debes especificar un costo unitario mayor que 0.');
      return;
    }

    // Check inventory stock guard for sales
    if (tipo === 'VENTA') {
      const currentAvailableStock = summary.inventarioFinalUnidades;
      if (qtyNum > currentAvailableStock) {
        soundFx.playError();
        setErrorMessage(
          `Stock insuficiente: Intentas vender ${qtyNum} unidades, pero solo hay ${currentAvailableStock} unidades disponibles en existencia.`
        );
        return;
      }
    }

    soundFx.playSuccess();

    const newTx: TransactionInput = {
      id: `tx-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      fecha: fecha || new Date().toISOString().split('T')[0],
      tipo,
      detalle: detalle.trim() || (tipo === 'INICIAL' ? 'Inventario Inicial' : tipo === 'COMPRA' ? 'Compra de Mercancía' : 'Venta de Mercancía'),
      cantidad: qtyNum,
      costoUnitario: tipo === 'VENTA' ? undefined : costNum,
    };

    setTransactions((prev) => [...prev, newTx]);

    // Reset inputs gracefully
    setDetalle('');
    if (tipo === 'COMPRA') {
      setCantidad('10');
    } else {
      setCantidad('5');
    }
  };

  const handleDeleteTransaction = (id: string) => {
    soundFx.playClick();
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleClearAll = () => {
    soundFx.playClick();
    if (window.confirm('¿Deseas reiniciar y borrar todas las operaciones del simulador?')) {
      setTransactions([]);
      setErrorMessage(null);
    }
  };

  const handleLoadPreset = (presetId: string) => {
    soundFx.playSuccess();
    const found = PRESET_SCENARIOS.find((p) => p.id === presetId);
    if (found) {
      setTransactions(found.transacciones);
      setErrorMessage(null);
    }
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            HERRAMIENTA PRÁCTICA PRINCIPAL
          </span>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">
            Simulador de Kardex FIFO
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
            Agrega operaciones ilimitadas de compras y ventas para observar la generación automática y dinámica del Kardex.
          </p>
        </div>

        {/* Quick presets menu */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleClearAll}
            disabled={transactions.length === 0}
            className="px-3 py-2 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 disabled:opacity-40 flex items-center gap-1 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Limpiar Todo
          </button>
        </div>
      </div>

      {/* Preset Scenarios Buttons Bar */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center gap-2 text-xs font-extrabold text-slate-700 dark:text-slate-300">
          <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" /> Cargar Escenarios Preconfigurados de Ejemplo:
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PRESET_SCENARIOS.map((p) => (
            <button
              key={p.id}
              onClick={() => handleLoadPreset(p.id)}
              className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 text-left hover:border-blue-500 transition group space-y-1 shadow-2xs"
            >
              <div className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                {p.nombre}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {p.descripcion}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Form & Live Metrics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Form (5 Cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-5">
          <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <Plus className="w-5 h-5 text-blue-600" />
            <h3 className="font-extrabold text-slate-900 dark:text-white text-base">
              Registrar Operación
            </h3>
          </div>

          <form onSubmit={handleAddTransaction} className="space-y-4">
            {/* Tipo de Operación Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                Tipo de Operación
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['INICIAL', 'COMPRA', 'VENTA'] as const).map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => {
                      soundFx.playClick();
                      setTipo(t);
                      setErrorMessage(null);
                    }}
                    className={`py-2 px-2 text-xs font-extrabold rounded-xl border transition ${
                      tipo === t
                        ? t === 'INICIAL'
                          ? 'bg-slate-900 text-white border-slate-900'
                          : t === 'COMPRA'
                          ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                          : 'bg-red-600 text-white border-red-600 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {t === 'INICIAL' ? 'Inicial' : t === 'COMPRA' ? '+ Compra' : '- Venta'}
                  </button>
                ))}
              </div>
            </div>

            {/* Fecha & Cantidad */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Fecha
                </label>
                <input
                  type="date"
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Cantidad (Unids)
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={cantidad}
                  onChange={(e) => setCantidad(e.target.value)}
                  placeholder="ej. 10"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            {/* Costo Unitario (Disabled for Sales) */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Costo Unitario ($)
                </label>
                {tipo === 'VENTA' && (
                  <span className="text-[10px] text-red-600 dark:text-red-400 font-semibold">
                    * Calculado automáticamente por PEPS
                  </span>
                )}
              </div>
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={tipo === 'VENTA' ? '' : costoUnitario}
                onChange={(e) => setCostoUnitario(e.target.value)}
                disabled={tipo === 'VENTA'}
                placeholder={tipo === 'VENTA' ? 'Auto por PEPS' : 'ej. 5.00'}
                className={`w-full px-3 py-2 rounded-xl border text-xs font-mono text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 ${
                  tipo === 'VENTA'
                    ? 'bg-slate-100 dark:bg-slate-800/40 text-slate-400 border-slate-200 dark:border-slate-800 cursor-not-allowed'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
                required={tipo !== 'VENTA'}
              />
            </div>

            {/* Detalle Opcional */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Detalle / Concepto (Opcional)
              </label>
              <input
                type="text"
                value={detalle}
                onChange={(e) => setDetalle(e.target.value)}
                placeholder="ej. Factura #104 o Compra Proveedor A"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Elegant Error Alert */}
            {(errorMessage || engineError) && (
              <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <div className="font-medium">{errorMessage || engineError}</div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl shadow-md shadow-blue-600/20 transition text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Agregar Operación
            </button>
          </form>
        </div>

        {/* Right Live Metrics Summary (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Metric 1: COGS */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Costo de Ventas
              </span>
              <div className="text-2xl font-black text-red-600 dark:text-red-400 font-mono">
                {formatCurrency(summary.costoDeVentasTotal)}
              </div>
              <span className="text-[10px] text-slate-500 font-semibold block">
                {summary.totalSalidasUnidades} Unids Despachadas
              </span>
            </div>

            {/* Metric 2: Inventario Final Valor */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Inventario Final
              </span>
              <div className="text-2xl font-black text-blue-600 dark:text-blue-400 font-mono">
                {formatCurrency(summary.inventarioFinalValor)}
              </div>
              <span className="text-[10px] text-slate-500 font-semibold block">
                {summary.inventarioFinalUnidades} Unids en Bodega
              </span>
            </div>

            {/* Metric 3: Total Operaciones */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Movimientos
              </span>
              <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
                {summary.numeroOperaciones}
              </div>
              <span className="text-[10px] text-slate-500 font-semibold block">
                Operaciones Registradas
              </span>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-slate-900 text-white text-xs flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
            <span className="text-slate-300">
              * El Kardex inferior se recalcula automáticamente cada vez que agregas o eliminas un registro.
            </span>
            <span className="px-3 py-1 bg-blue-950 text-blue-400 text-xs font-bold rounded-full border border-blue-800/60 font-mono shrink-0">
              Algoritmo PEPS Activo
            </span>
          </div>
        </div>
      </div>

      {/* Generated Kardex Table Display */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Calculator className="w-5 h-5 text-blue-600" /> Kardex Resultante Generado
          </h3>
          <span className="text-xs text-slate-500">
            {kardexRows.length} {kardexRows.length === 1 ? 'fila' : 'filas'} en tabla
          </span>
        </div>

        <KardexTable rows={kardexRows} onDeleteRow={handleDeleteTransaction} />
      </div>
    </div>
  );
};
