import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Package, ArrowRight, Truck, Plus, Play, RefreshCw, CheckCircle2 } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface WarehouseBox {
  id: string;
  lote: string;
  costo: number;
  fecha: string;
  color: string;
}

export const WarehouseAnimation: React.FC = () => {
  const [queue, setQueue] = useState<WarehouseBox[]>([
    { id: 'b1', lote: '01/09 Lote #1', costo: 5, fecha: '01/09', color: 'bg-emerald-500' },
    { id: 'b2', lote: '01/09 Lote #1', costo: 5, fecha: '01/09', color: 'bg-emerald-500' },
    { id: 'b3', lote: '05/09 Lote #2', costo: 6, fecha: '05/09', color: 'bg-indigo-500' },
  ]);

  const [dispatched, setDispatched] = useState<WarehouseBox[]>([]);
  const [log, setLog] = useState<string>('Almacén listo. Haz clic en "Despachar Venta" para observar cómo la caja más ANTIGUA sale primero.');

  const handleAddBox = (costo: number, fecha: string, lote: string, color: string) => {
    soundFx.playClick();
    const newBox: WarehouseBox = {
      id: `box-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      lote,
      costo,
      fecha,
      color,
    };
    setQueue((prev) => [...prev, newBox]);
    setLog(`📥 Comprada nueva caja del ${lote} a $${costo}. Se ubica al FINAL de la cola.`);
  };

  const handleDispatch = () => {
    if (queue.length === 0) {
      soundFx.playError();
      setLog('⚠️ ¡Bodega vacía! No hay cajas disponibles para despachar.');
      return;
    }

    soundFx.playSuccess();
    // In FIFO, take index 0 (oldest box)
    const oldestBox = queue[0];
    setQueue((prev) => prev.slice(1));
    setDispatched((prev) => [oldestBox, ...prev]);

    setLog(
      `🚚 DESPACHO PEPS / FIFO: Sale la caja del ${oldestBox.lote} (Costo: $${oldestBox.costo}). ¡Esta fue la PRIMERA en ingresar!`
    );
  };

  const handleReset = () => {
    soundFx.playClick();
    setQueue([
      { id: 'b1', lote: '01/09 Lote #1', costo: 5, fecha: '01/09', color: 'bg-emerald-500' },
      { id: 'b2', lote: '01/09 Lote #1', costo: 5, fecha: '01/09', color: 'bg-emerald-500' },
      { id: 'b3', lote: '05/09 Lote #2', costo: 6, fecha: '05/09', color: 'bg-indigo-500' },
    ]);
    setDispatched([]);
    setLog('Almacén reiniciado con valores iniciales del ejemplo.');
  };

  return (
    <div className="w-full bg-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-2xl border border-slate-800 space-y-6">
      {/* Title & Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 font-extrabold text-xs">
              ANIMACIÓN EN TIEMPO REAL
            </span>
            <h3 className="text-lg font-bold text-white">Simulador Visual de Almacén FIFO</h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Visualiza cómo las unidades más antiguas en bodega son extraídas en estricto orden cronológico.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => handleAddBox(5, '01/09', 'Lote #1 ($5)', 'bg-emerald-500')}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-400 rounded-lg text-xs font-semibold flex items-center gap-1 border border-emerald-500/30 transition"
          >
            <Plus className="w-3.5 h-3.5" /> + Caja $5
          </button>
          <button
            onClick={() => handleAddBox(6, '05/09', 'Lote #2 ($6)', 'bg-indigo-500')}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-indigo-400 rounded-lg text-xs font-semibold flex items-center gap-1 border border-indigo-500/30 transition"
          >
            <Plus className="w-3.5 h-3.5" /> + Caja $6
          </button>

          <button
            onClick={handleDispatch}
            disabled={queue.length === 0}
            className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-600/30 transition"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> Despachar Venta (FIFO)
          </button>

          <button
            onClick={handleReset}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
            title="Reiniciar almacén"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Interactive Warehouse Visual Display */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Active Warehouse Queue */}
        <div className="lg:col-span-2 bg-slate-950/80 rounded-xl p-4 border border-slate-800/80 relative min-h-[220px] flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2 mb-3">
            <span className="font-bold text-slate-200 flex items-center gap-1.5">
              <Package className="w-4 h-4 text-emerald-400" /> Bodega de Existencias (Cola de Espera)
            </span>
            <span className="bg-slate-800 px-2.5 py-0.5 rounded-full text-emerald-400 font-mono font-bold">
              {queue.length} Cajas en Inventario
            </span>
          </div>

          {/* Queue Conveyor */}
          <div className="flex items-center space-x-3 overflow-x-auto py-4 min-h-[120px] px-2 scrollbar-thin">
            {queue.length === 0 ? (
              <div className="w-full text-center text-slate-500 text-xs py-8">
                Almacén vacío. Haz clic en los botones superiores para ingresar cajas.
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {queue.map((box, index) => (
                  <motion.div
                    key={box.id}
                    layout
                    initial={{ scale: 0.8, opacity: 0, x: -30 }}
                    animate={{ scale: 1, opacity: 1, x: 0 }}
                    exit={{ scale: 0.8, opacity: 0, y: -40 }}
                    transition={{ duration: 0.3 }}
                    className={`relative shrink-0 w-28 p-3 rounded-xl border border-white/10 shadow-lg text-center ${box.color} ${
                      index === 0 ? 'ring-2 ring-emerald-400 ring-offset-2 ring-offset-slate-900' : 'opacity-90'
                    }`}
                  >
                    {index === 0 && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow uppercase tracking-wider">
                        1ª EN SALIR
                      </span>
                    )}

                    <Package className="w-7 h-7 mx-auto text-white mb-1 opacity-90" />
                    <div className="text-[11px] font-bold text-white truncate">{box.lote}</div>
                    <div className="text-xs font-black text-white/90 mt-0.5">${box.costo}.00</div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-800/60">
            <span>← Próximas compras entran al final</span>
            <span className="text-emerald-400 font-semibold">Salida por este extremo →</span>
          </div>
        </div>

        {/* Right: Dispatched Truck Section */}
        <div className="bg-slate-950/80 rounded-xl p-4 border border-slate-800/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2 mb-3">
              <span className="font-bold text-slate-200 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-indigo-400" /> Camión de Despacho (Ventas)
              </span>
              <span className="text-indigo-400 font-mono font-bold">
                {dispatched.length} Vendidas
              </span>
            </div>

            <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
              {dispatched.length === 0 ? (
                <div className="text-center text-slate-500 text-xs py-6">
                  Sin despachos realizados aún.
                </div>
              ) : (
                dispatched.map((box, i) => (
                  <motion.div
                    key={`${box.id}-disp-${i}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div>
                        <div className="font-bold text-slate-200 text-[11px]">{box.lote}</div>
                        <div className="text-[10px] text-slate-400">Fecha ing: {box.fecha}</div>
                      </div>
                    </div>
                    <span className="font-extrabold text-emerald-400 text-xs">
                      Costo: ${box.costo}
                    </span>
                  </motion.div>
                ))
              )}
            </div>
          </div>

          {/* COGS Total for Animation */}
          <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-xs">
            <span className="text-slate-400 font-medium">Costo de Ventas Generado:</span>
            <span className="text-sm font-extrabold text-emerald-400 font-mono">
              ${dispatched.reduce((acc, b) => acc + b.costo, 0)}.00
            </span>
          </div>
        </div>
      </div>

      {/* Log Console Footer */}
      <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs flex items-center gap-2">
        <ArrowRight className="w-4 h-4 text-emerald-400 shrink-0" />
        <span className="text-slate-300">{log}</span>
      </div>
    </div>
  );
};
