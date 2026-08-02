import React, { useState } from 'react';
import { TransactionInput } from '../types';
import { processFifoTransactions, formatCurrency } from '../utils/fifoEngine';
import { KardexTable } from '../components/KardexTable';
import { CheckCircle2, XCircle, Lightbulb, Edit3, Check, RotateCcw, Award } from 'lucide-react';
import { soundFx } from '../utils/audio';

export const ExercisesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'resuelto' | 'estudiante'>('resuelto');

  // Exercise 1 Solved (Memorias USB)
  const usbTransactions: TransactionInput[] = [
    { id: 'usb-1', fecha: '2025-10-01', tipo: 'INICIAL', detalle: 'Inventario Inicial Memorias USB 32GB', cantidad: 20, costoUnitario: 8 },
    { id: 'usb-2', fecha: '2025-10-05', tipo: 'COMPRA', detalle: 'Primera Compra Reposición', cantidad: 15, costoUnitario: 9 },
    { id: 'usb-3', fecha: '2025-10-10', tipo: 'COMPRA', detalle: 'Segunda Compra Reposición', cantidad: 10, costoUnitario: 10 },
    { id: 'usb-4', fecha: '2025-10-15', tipo: 'VENTA', detalle: 'Venta a Cliente Institucional', cantidad: 25 },
  ];

  const usbResult = processFifoTransactions(usbTransactions);

  // Exercise 2 Student Activity Inputs
  // Expected values for Student Practice (30 cuadernos @ $4 + 20 cuadernos @ $5, sale 35 cuadernos)
  // Sale: 30 @ $4 ($120) + 5 @ $5 ($25) = Cost of Sales = $145.00
  // Remaining inventory: 15 cuadernos @ $5 = $75.00
  const [inputCostoVenta, setInputCostoVenta] = useState('');
  const [inputInventarioUnids, setInputInventarioUnids] = useState('');
  const [inputInventarioValor, setInputInventarioValor] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const handleCheckAnswers = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playClick();

    const ansCogs = parseFloat(inputCostoVenta);
    const ansQty = parseFloat(inputInventarioUnids);
    const ansVal = parseFloat(inputInventarioValor);

    const isCogsCorrect = Math.abs(ansCogs - 145) < 0.1;
    const isQtyCorrect = Math.abs(ansQty - 15) < 0.1;
    const isValCorrect = Math.abs(ansVal - 75) < 0.1;

    let points = 0;
    if (isCogsCorrect) points += 40;
    if (isQtyCorrect) points += 30;
    if (isValCorrect) points += 30;

    setScore(points);
    setSubmitted(true);

    if (points === 100) {
      soundFx.playSuccess();
    } else {
      soundFx.playError();
    }
  };

  const handleResetStudentExercise = () => {
    soundFx.playClick();
    setInputCostoVenta('');
    setInputInventarioUnids('');
    setInputInventarioValor('');
    setSubmitted(false);
    setScore(null);
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          SECCIÓN DE PRÁCTICA
        </span>
        <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">
          Ejercicios Prácticos de Kardex
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
          Aprende con el ejercicio resuelto en detalle y luego demuestra tus conocimientos resolviendo la actividad interactiva con corrección automática.
        </p>
      </div>

      {/* Tabs Selector */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 space-x-4">
        <button
          onClick={() => { soundFx.playClick(); setActiveTab('resuelto'); }}
          className={`pb-3 font-extrabold text-sm transition-all border-b-2 ${
            activeTab === 'resuelto'
              ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          1. Ejercicio Resuelto (Memorias USB)
        </button>

        <button
          onClick={() => { soundFx.playClick(); setActiveTab('estudiante'); }}
          className={`pb-3 font-extrabold text-sm transition-all border-b-2 ${
            activeTab === 'estudiante'
              ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          2. Actividad para el Estudiante (Cuadernos)
        </button>
      </div>

      {/* TAB 1: SOLVED EXERCISE */}
      {activeTab === 'resuelto' && (
        <div className="space-y-8">
          {/* Problem Setup Statement */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-4">
            <h3 className="text-xl font-extrabold text-emerald-400 flex items-center gap-2">
              Enunciado del Ejercicio Resuelto
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px]">INVENTARIO INICIAL</span>
                <span className="font-bold text-white text-sm">20 Memorias USB</span>
                <span className="text-emerald-400 block">$8.00 c/u</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px]">COMPRA 1</span>
                <span className="font-bold text-white text-sm">15 Memorias USB</span>
                <span className="text-emerald-400 block">$9.00 c/u</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px]">COMPRA 2</span>
                <span className="font-bold text-white text-sm">10 Memorias USB</span>
                <span className="text-emerald-400 block">$10.00 c/u</span>
              </div>

              <div className="p-3 bg-amber-950/60 rounded-xl border border-amber-800/80 text-amber-200">
                <span className="text-amber-400 block text-[10px]">VENTA</span>
                <span className="font-bold text-white text-sm">25 Memorias USB</span>
                <span className="text-amber-300 block">Aplica PEPS</span>
              </div>
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 space-y-1">
              <span className="text-xs font-bold text-amber-800 dark:text-amber-300 uppercase">
                Costo de Ventas Resultante
              </span>
              <div className="text-3xl font-extrabold text-amber-900 dark:text-amber-200 font-mono">
                {formatCurrency(usbResult.summary.costoDeVentasTotal)}
              </div>
              <p className="text-xs text-amber-700 dark:text-amber-300">
                Desglose: (20 u. × $8 = $160) + (5 u. × $9 = $45) = $205.00
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 space-y-1">
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase">
                Inventario Final Resultante
              </span>
              <div className="text-3xl font-extrabold text-emerald-900 dark:text-emerald-200 font-mono">
                {formatCurrency(usbResult.summary.inventarioFinalValor)}
              </div>
              <p className="text-xs text-emerald-700 dark:text-emerald-300">
                Desglose: 10 u. restantes de $9 ($90) + 10 u. intactas de $10 ($100) = 20 u. ($190.00)
              </p>
            </div>
          </div>

          {/* Step-by-Step Explanation */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <h4 className="font-extrabold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-500" /> Explicación Paso por Paso del Proceso
            </h4>

            <ol className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-decimal list-inside font-medium">
              <li className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700">
                <strong>Ingreso de capas iniciales:</strong> Se registran 20 u. a $8 ($160), luego 15 u. a $9 ($135) y finalmente 10 u. a $10 ($100). Total disponible antes de vender = 45 unidades ($395 total).
              </li>
              <li className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700">
                <strong>Despacho Venta PEPS (25 unidades):</strong> Para vender 25 unidades, tomamos primero la capa más antigua disponible (las 20 unidades del inventario inicial a $8 = $160). Nos faltan 5 unidades para completar las 25 exigidas.
              </li>
              <li className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700">
                <strong>Extracción de la segunda capa:</strong> Las 5 unidades faltantes se extraen del lote de 15 unidades a $9 = $45. Costo de Ventas total = $160 + $45 = <strong>$205.00</strong>.
              </li>
              <li className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700">
                <strong>Cálculo del Saldo Final:</strong> Quedan en bodega 10 unidades de la capa de $9 ($90) y 10 unidades completas de la capa de $10 ($100). Total saldo final = 20 unidades equivalentes a <strong>$190.00</strong>.
              </li>
            </ol>
          </div>

          {/* Generated Kardex Table */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-slate-900 dark:text-white text-base">
              Tabla Kardex del Ejercicio Resuelto
            </h4>
            <KardexTable rows={usbResult.kardexRows} readOnly={true} />
          </div>
        </div>
      )}

      {/* TAB 2: STUDENT PRACTICE ACTIVITY */}
      {activeTab === 'estudiante' && (
        <div className="space-y-8">
          {/* Statement Box */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-emerald-400 flex items-center gap-2">
                <Edit3 className="w-5 h-5" /> Actividad Práctica para el Estudiante
              </h3>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold font-mono">
                Puntaje Máximo: 100 Pts
              </span>
            </div>

            <p className="text-xs text-slate-300">
              Analiza los siguientes movimientos de inventario de cuadernos y calcula los valores requeridos:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px]">COMPRA 1</span>
                <span className="font-bold text-white text-sm">30 Cuadernos</span>
                <span className="text-emerald-400 block">$4.00 c/u</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px]">COMPRA 2</span>
                <span className="font-bold text-white text-sm">20 Cuadernos</span>
                <span className="text-emerald-400 block">$5.00 c/u</span>
              </div>

              <div className="p-3 bg-amber-950/60 rounded-xl border border-amber-800/80 text-amber-200">
                <span className="text-amber-400 block text-[10px]">VENTA</span>
                <span className="font-bold text-white text-sm">35 Cuadernos</span>
                <span className="text-amber-300 block">Calcula por PEPS</span>
              </div>
            </div>
          </div>

          {/* Student Answer Form */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              Ingresa tus Respuestas:
            </h4>

            <form onSubmit={handleCheckAnswers} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    1) Costo de Ventas Total ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={inputCostoVenta}
                    onChange={(e) => setInputCostoVenta(e.target.value)}
                    placeholder="ej. 145"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    2) Unidades en Inventario Final
                  </label>
                  <input
                    type="number"
                    step="1"
                    value={inputInventarioUnids}
                    onChange={(e) => setInputInventarioUnids(e.target.value)}
                    placeholder="ej. 15"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    3) Valor de Inventario Final ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={inputInventarioValor}
                    onChange={(e) => setInputInventarioValor(e.target.value)}
                    placeholder="ej. 75"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-xl shadow-lg shadow-emerald-600/25 transition text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" /> Comprobar Respuestas
                </button>

                {submitted && (
                  <button
                    type="button"
                    onClick={handleResetStudentExercise}
                    className="px-4 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold rounded-xl text-xs flex items-center gap-1 transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reintentar
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Submitted Feedback Box */}
          {submitted && (
            <div
              className={`p-6 rounded-2xl border shadow-xl space-y-4 ${
                score === 100
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100'
                  : 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {score === 100 ? (
                    <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <XCircle className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                  )}
                  <div>
                    <h4 className="text-xl font-black">
                      {score === 100 ? '¡Excelente Trabajo! Ejercicio Correcto' : 'Ejercicio Incompleto o con Errores'}
                    </h4>
                    <p className="text-xs opacity-90">Puntaje obtenido: {score} de 100 puntos</p>
                  </div>
                </div>

                <div className="px-4 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 font-black text-xl font-mono">
                  {score}%
                </div>
              </div>

              {/* Step Step Solution Explanation */}
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-800 dark:text-slate-200 space-y-2">
                <span className="font-extrabold text-emerald-600 dark:text-emerald-400 block uppercase">
                  Explicación de la Solución Correcta:
                </span>
                <p>
                  <strong>1. Costo de Ventas:</strong> Para vender 35 cuadernos, tomamos primero los 30 cuadernos completos de $4 ($120) y luego 5 cuadernos del lote de $5 ($25). Total Costo de Ventas = $120 + $25 = <strong>$145.00</strong>.
                </p>
                <p>
                  <strong>2. Inventario Final:</strong> De la segunda compra de 20 cuadernos a $5, nos quedan 15 cuadernos en bodega. 15 u. × $5 = <strong>$75.00</strong>.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
