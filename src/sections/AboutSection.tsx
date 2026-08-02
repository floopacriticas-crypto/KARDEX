import React from 'react';
import { BookOpenCheck, ShieldCheck, Heart, Sparkles, Award, FileCode, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          INFORMACIÓN INSTITUCIONAL Y PEDAGÓGICA
        </span>
        <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">
          Acerca de la Aplicación Educativa
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
          Diseñado por desarrolladores Full Stack y educadores contables para la enseñanza activa de métodos de valoración de inventarios.
        </p>
      </div>

      {/* Formulas Cheat-Sheet Section */}
      <div className="p-8 rounded-3xl bg-slate-900 text-white shadow-2xl border border-slate-800 space-y-6">
        <div className="flex items-center space-x-3">
          <BookOpenCheck className="w-7 h-7 text-emerald-400" />
          <div>
            <h3 className="text-xl font-extrabold">Formulario Técnico Contable (Fórmulas Clave)</h3>
            <p className="text-xs text-slate-400">Ecuaciones fundamentales en la contabilidad de costos e inventarios.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
            <span className="text-emerald-400 font-bold block text-[11px] uppercase">1. Ecuación del Costo de Ventas</span>
            <div className="text-sm font-bold text-white bg-slate-900 p-2.5 rounded-lg border border-slate-800">
              Costo de Ventas = Inv. Inicial + Compras Netas - Inv. Final
            </div>
            <p className="text-slate-400 font-sans text-[11px]">
              Ecuación básica de control que consolida las mercancías vendidas durante un periodo.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
            <span className="text-teal-400 font-bold block text-[11px] uppercase">2. Ecuación de Utilidad Bruta</span>
            <div className="text-sm font-bold text-white bg-slate-900 p-2.5 rounded-lg border border-slate-800">
              Utilidad Bruta = Ingresos por Ventas - Costo de Ventas
            </div>
            <p className="text-slate-400 font-sans text-[11px]">
              Margen bruto generado antes de deducir gastos de administración y ventas.
            </p>
          </div>
        </div>
      </div>

      {/* Pedagogical Purpose */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Propósito Pedagógico</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Eliminar la brecha entre la teoría teórica abstracta y la práctica operativa real, proporcionando herramientas interactivas donde el estudiante visualiza instantáneamente el impacto de sus decisiones contables.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Alineación Normativa NIC 2</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Todos los algoritmos de esta aplicación cumplen rigurosamente los lineamientos de las Normas Internacionales de Información Financiera (NIIF / IFRS) para la medición inicial y posterior del costo de inventarios.
          </p>
        </div>
      </div>

      {/* Application Footer Credits */}
      <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-center space-y-2">
        <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
          <span>Desarrollado con</span>
          <Heart className="w-4 h-4 text-rose-500 fill-current" />
          <span>para la Educación Contable Superior</span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          Versión 2.0.0 — Modular, Responsiva y Completa
        </p>
      </div>
    </div>
  );
};
