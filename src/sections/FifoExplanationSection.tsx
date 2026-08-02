import React from 'react';
import { WarehouseAnimation } from '../components/WarehouseAnimation';
import { InteractiveExample } from '../components/InteractiveExample';
import { CheckCircle2, ArrowRight, ShieldAlert, Sparkles, PackageCheck } from 'lucide-react';

export const FifoExplanationSection: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          MÉTODO DE VALORACIÓN PRINCIPAL
        </span>
        <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">
          Método FIFO / PEPS (First In, First Out)
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-3xl">
          El método PEPS asume un flujo de inventario ordenado cronológicamente: los primeros productos en entrar a la bodega son los primeros en salir a los clientes.
        </p>
      </div>

      {/* Main Meaning & Acronym Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-900 to-slate-900 text-white shadow-xl space-y-3">
          <div className="px-3 py-1 bg-emerald-500/20 text-emerald-300 font-extrabold text-xs rounded-full inline-block border border-emerald-500/30">
            Acrónimo en Inglés
          </div>
          <h3 className="text-2xl font-black">FIFO (First In, First Out)</h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            "Lo primero en entrar es lo primero en salir". Es la nomenclatura estándar utilizada internacionalmente en la literatura financiera y sistemas ERP como SAP o Oracle.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-teal-900 to-slate-900 text-white shadow-xl space-y-3">
          <div className="px-3 py-1 bg-teal-500/20 text-teal-300 font-extrabold text-xs rounded-full inline-block border border-teal-500/30">
            Acrónimo en Español
          </div>
          <h3 className="text-2xl font-black">PEPS (Primeras Entradas, Primeras Salidas)</h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Nomenclatura hispana equivalente aprobada por las administraciones tributarias de Latinoamérica y España para la preparación de balances comerciales.
          </p>
        </div>
      </div>

      {/* 4 Core Characteristics */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-4">
        <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <PackageCheck className="w-5 h-5 text-emerald-600" /> Características Fundamentales del Método
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
            <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 flex items-center justify-center font-bold text-xs">
              1
            </span>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
              Salida por Orden Antiguo
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Las primeras mercancías ingresadas al almacén son las primeras en venderse.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
            <span className="w-7 h-7 rounded-lg bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 flex items-center justify-center font-bold text-xs">
              2
            </span>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
              Valoración Reciente
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              El inventario final en bodega permanece valuado a los costos de compra más recientes.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
            <span className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 flex items-center justify-center font-bold text-xs">
              3
            </span>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
              Ampliamente Utilizado
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Es el método preferido por auditores e instituciones fiscales por su objetividad.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
            <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 flex items-center justify-center font-bold text-xs">
              4
            </span>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
              Ideal para Perecederos
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Perfecto para alimentos, medicamentos o artículos sujetos a caducidad o moda.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Warehouse Animation */}
      <WarehouseAnimation />

      {/* Interactive Walkthrough Example Section */}
      <InteractiveExample />
    </div>
  );
};
