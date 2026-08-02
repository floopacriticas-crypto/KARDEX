import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, CheckCircle, Lightbulb, ArrowRight, Table } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { formatCurrency } from '../utils/fifoEngine';

export const InteractiveExample: React.FC = () => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      titulo: 'Paso 1: Compra del 01/09',
      subtitulo: 'Se adquieren 10 unidades a $5 cada una',
      operacion: 'COMPRA: 10 unids × $5.00 = $50.00',
      explicacion: 'Ingresa la primera capa al almacén. No hay salidas previas, por lo que el saldo del inventario queda registrado con 10 unidades a $5 = $50.00.',
      entradas: [{ fecha: '01/09', cant: 10, costo: 5, total: 50 }],
      salidas: [],
      saldos: [{ fecha: '01/09', cant: 10, costo: 5, total: 50 }],
      highlightCogs: false,
    },
    {
      titulo: 'Paso 2: Compra del 05/09',
      subtitulo: 'Se adquieren 15 unidades a $6 cada una',
      operacion: 'COMPRA: 15 unids × $6.00 = $90.00',
      explicacion: 'Se agrega una segunda capa con un costo unitario más alto ($6). Ahora la bodega tiene dos capas separadas: 10 u. a $5 y 15 u. a $6. Total unidades = 25 | Total valor = $140.00.',
      entradas: [{ fecha: '05/09', cant: 15, costo: 6, total: 90 }],
      salidas: [],
      saldos: [
        { fecha: '01/09', cant: 10, costo: 5, total: 50 },
        { fecha: '05/09', cant: 15, costo: 6, total: 90 },
      ],
      highlightCogs: false,
    },
    {
      titulo: 'Paso 3: Venta del 10/09 (Aplicación Algoritmo PEPS)',
      subtitulo: 'Se venden 12 unidades al cliente',
      operacion: 'VENTA: 12 unidades',
      explicacion: '¡Aquí actúa FIFO! Se requiere entregar 12 unidades:\n1) Descontamos las 10 unidades completas del Lote del 01/09 ($5 c/u) = $50.00.\n2) Descontamos 2 unidades del Lote del 05/09 ($6 c/u) = $12.00.\nCosto de Ventas Total = $50 + $12 = $62.00.',
      entradas: [],
      salidas: [
        { fecha: '01/09', cant: 10, costo: 5, total: 50, note: 'Lote 01/09 agotado' },
        { fecha: '05/09', cant: 2, costo: 6, total: 12, note: 'Tomado de Lote 05/09' },
      ],
      saldos: [{ fecha: '05/09', cant: 13, costo: 6, total: 78 }],
      highlightCogs: true,
    },
  ];

  const current = steps[step];

  const handleNext = () => {
    soundFx.playClick();
    if (step < steps.length - 1) setStep(step + 1);
  };

  const handlePrev = () => {
    soundFx.playClick();
    if (step > 0) setStep(step - 1);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            EJEMPLO GUIADO PASO A PASO
          </span>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Resolución Automática con Explicación Detallada
          </h3>
        </div>

        {/* Step Stepper Pills */}
        <div className="flex items-center space-x-2">
          {steps.map((s, idx) => (
            <button
              key={idx}
              onClick={() => { soundFx.playClick(); setStep(idx); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                step === idx
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              Paso {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Main Step Box */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.25 }}
          className="space-y-6"
        >
          {/* Step Banner */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">{current.titulo}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{current.subtitulo}</p>
            </div>
            <div className="px-3.5 py-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 font-mono text-xs font-bold border border-emerald-300 dark:border-emerald-800">
              {current.operacion}
            </div>
          </div>

          {/* Explanation Box */}
          <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-200 text-xs sm:text-sm leading-relaxed flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="whitespace-pre-line font-medium">{current.explicacion}</div>
          </div>

          {/* Mini Kardex Partial Preview for this step */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-900 text-white font-bold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3">Sección</th>
                  <th className="p-3">Detalle del Movimiento</th>
                  <th className="p-3">Cantidad</th>
                  <th className="p-3">Costo Unit.</th>
                  <th className="p-3 text-right">Total ($)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                {current.entradas.map((e, idx) => (
                  <tr key={`ent-${idx}`} className="bg-emerald-50/50 dark:bg-emerald-950/20">
                    <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">ENTRADA</td>
                    <td className="p-3 text-slate-800 dark:text-slate-200">Compra de mercancía ({e.fecha})</td>
                    <td className="p-3 font-mono font-bold">{e.cant} u.</td>
                    <td className="p-3 font-mono">${e.costo}.00</td>
                    <td className="p-3 font-mono font-bold text-emerald-700 dark:text-emerald-400 text-right">${e.total}.00</td>
                  </tr>
                ))}

                {current.salidas.map((s, idx) => (
                  <tr key={`sal-${idx}`} className="bg-amber-50/50 dark:bg-amber-950/20">
                    <td className="p-3 font-bold text-amber-700 dark:text-amber-400">SALIDA (PEPS)</td>
                    <td className="p-3 text-slate-800 dark:text-slate-200">{s.note}</td>
                    <td className="p-3 font-mono font-bold">{s.cant} u.</td>
                    <td className="p-3 font-mono">${s.costo}.00</td>
                    <td className="p-3 font-mono font-bold text-amber-700 dark:text-amber-400 text-right">${s.total}.00</td>
                  </tr>
                ))}

                {current.saldos.map((sd, idx) => (
                  <tr key={`sd-${idx}`} className="bg-slate-50 dark:bg-slate-800/40 font-semibold">
                    <td className="p-3 text-slate-500">SALDO DISPONIBLE</td>
                    <td className="p-3 text-slate-700 dark:text-slate-300">Capa almacenada ({sd.fecha})</td>
                    <td className="p-3 font-mono">{sd.cant} u.</td>
                    <td className="p-3 font-mono">${sd.costo}.00</td>
                    <td className="p-3 font-mono text-slate-900 dark:text-white text-right">${sd.total}.00</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Final Summary Card when Step 3 is reached */}
          {step === 2 && (
            <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-xl grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                  Costo de Ventas Resultante
                </div>
                <div className="text-3xl font-extrabold font-mono">
                  {formatCurrency(62)}
                </div>
                <div className="text-[11px] text-emerald-100">
                  (10 × $5 = $50) + (2 × $6 = $12)
                </div>
              </div>

              <div className="space-y-1 sm:border-l sm:border-emerald-500/50 sm:pl-4">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                  Inventario Final Valor
                </div>
                <div className="text-3xl font-extrabold font-mono">
                  {formatCurrency(78)}
                </div>
                <div className="text-[11px] text-emerald-100">
                  13 Unidades restantes a $6.00 c/u
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Controls Footer */}
      <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-4">
        <button
          onClick={handlePrev}
          disabled={step === 0}
          className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 disabled:opacity-40 flex items-center gap-1 transition"
        >
          <ChevronLeft className="w-4 h-4" /> Anterior
        </button>

        <span className="text-xs font-bold text-slate-400">
          Paso {step + 1} de {steps.length}
        </span>

        <button
          onClick={handleNext}
          disabled={step === steps.length - 1}
          className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white disabled:opacity-40 flex items-center gap-1 transition"
        >
          Siguiente <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
