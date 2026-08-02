import React from 'react';
import { ActiveSection } from '../types';
import { 
  ArrowRight, 
  Layers, 
  Table, 
  Calculator, 
  Award, 
  FileCheck2, 
  TrendingUp, 
  CheckCircle2, 
  ShieldAlert,
  Sparkles
} from 'lucide-react';
import { soundFx } from '../utils/audio';

interface HomeSectionProps {
  onStart: () => void;
  onNavigate: (sec: ActiveSection) => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({ onStart, onNavigate }) => {
  return (
    <div className="space-y-12">
      {/* Hero Header Section */}
      <div className="relative overflow-hidden rounded-2xl bg-slate-900 text-white p-8 sm:p-12 border border-slate-800 shadow-2xl">
        {/* Decorative Background Mesh */}
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />Plataforma Educativa Interactiva
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                CONTABILIDAD BÁSICA
              </h1>
              <h2 className="text-xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-300">
                Métodos de Valoración de Inventarios (FIFO / PEPS y Kardex)
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Aprende de forma intuitiva, visual y práctica cómo gestionar el control de existencias, determinar el costo de ventas y estructurar tablas Kardex bajo Normas Internacionales de Contabilidad (NIC 2).
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => { soundFx.playSuccess(); onStart(); }}
                className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-base rounded-xl shadow-lg shadow-blue-600/30 transition-all hover:scale-105 flex items-center gap-2 cursor-pointer"
              >
                <span>Comenzar Ahora</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => { soundFx.playClick(); onNavigate('simulador'); }}
                className="px-6 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm rounded-xl border border-slate-700 transition"
              >
                Ir Directo al Simulador
              </button>
            </div>
          </div>

          {/* Hero Illustration Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md bg-slate-950/80 p-6 rounded-2xl border border-slate-800 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-blue-400 flex items-center gap-1.5">
                  <Table className="w-4 h-4" /> Kardex Virtual PEPS
                </span>
                <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full font-mono font-bold">
                  Saldos en tiempo real
                </span>
              </div>

              {/* Sample Mini Kardex Box */}
              <div className="space-y-2 text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
                  <div>
                    <div className="text-slate-300 font-bold">01/09 Lote #1 (Entrada)</div>
                    <div className="text-[10px] text-slate-400">10 u. × $5.00</div>
                  </div>
                  <span className="text-green-400 font-extrabold">$50.00</span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
                  <div>
                    <div className="text-slate-300 font-bold">05/09 Lote #2 (Entrada)</div>
                    <div className="text-[10px] text-slate-400">15 u. × $6.00</div>
                  </div>
                  <span className="text-green-400 font-extrabold">$90.00</span>
                </div>

                <div className="p-2.5 rounded-lg bg-blue-950/40 border border-blue-800/60 flex justify-between items-center text-blue-300">
                  <div>
                    <div className="font-bold">10/09 Venta 12 u. (PEPS)</div>
                    <div className="text-[10px] text-blue-400">Descuenta de Lote #1 primero</div>
                  </div>
                  <span className="font-extrabold text-red-400">COGS: $62.00</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 text-slate-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Cálculo automático de saldos y capas de inventario.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What You Will Learn Grid */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            ¿Qué aprenderás en esta aplicación?
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Un recorrido estructurado pedagógicamente desde la teoría básica hasta la práctica profesional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            onClick={() => { soundFx.playClick(); onNavigate('teoria'); }}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-xl transition-all cursor-pointer group space-y-3"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Fundamentos y Teoría</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Comprende qué es el control de existencias, el costo de ventas y el marco legal NIC 2 / NIIF.
            </p>
          </div>

          <div
            onClick={() => { soundFx.playClick(); onNavigate('fifo'); }}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-xl transition-all cursor-pointer group space-y-3"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Método PEPS / FIFO</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Descubre la regla de salida de las unidades más antiguas mediante animación en tiempo real.
            </p>
          </div>

          <div
            onClick={() => { soundFx.playClick(); onNavigate('simulador'); }}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-xl transition-all cursor-pointer group space-y-3"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Calculator className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Simulador de Kardex</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Ingresa compras y ventas ilimitadas para generar y actualizar el Kardex de manera automática.
            </p>
          </div>

          <div
            onClick={() => { soundFx.playClick(); onNavigate('evaluacion'); }}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-xl transition-all cursor-pointer group space-y-3"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Evaluación y Certificado</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Ponte a prueba con 15 preguntas contables y descarga tu reporte en formato PDF listo para presentar.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
