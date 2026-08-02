import React, { useState } from 'react';
import { THEORY_CARDS, GLOSSARY_ITEMS } from '../data/theoryData';
import { BookOpen, TrendingUp, ShieldCheck, Zap, Search, HelpCircle, CheckCircle2 } from 'lucide-react';
import { soundFx } from '../utils/audio';

export const TheorySection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGlossary = GLOSSARY_ITEMS.filter(
    (item) =>
      item.termino.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.definicion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />;
      case 'Zap': return <Zap className="w-6 h-6 text-amber-600 dark:text-amber-400" />;
      default: return <BookOpen className="w-6 h-6 text-emerald-600" />;
    }
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          MARCO TEÓRICO Y CONCEPTUAL
        </span>
        <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">
          Métodos de Valoración de Inventarios
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-3xl">
          Aprende las bases teóricas necesarias para comprender cómo influye la asignación de costos en la contabilidad financiera y fiscal de una empresa.
        </p>
      </div>

      {/* Main Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {THEORY_CARDS.map((card) => (
          <div
            key={card.id}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-4 hover:border-emerald-500/50 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
                {getIcon(card.iconoName)}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-lg">{card.titulo}</h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">{card.subtitulo}</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              {card.resumen}
            </p>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Puntos Clave:
              </span>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {card.puntosClave.map((punto, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{punto}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 italic">
              {card.detalles}
            </p>
          </div>
        ))}
      </div>

      {/* Importance Breakdown Section */}
      <div className="p-8 rounded-3xl bg-slate-900 text-white space-y-6">
        <div className="flex items-center space-x-3">
          <HelpCircle className="w-7 h-7 text-emerald-400" />
          <div>
            <h3 className="text-xl font-extrabold">Los 4 Pilares de la Valoración de Inventarios</h3>
            <p className="text-xs text-slate-400">¿Por qué es indispensable para cualquier administrador o contador?</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-emerald-400 font-extrabold text-sm block">1. Control de Existencias</span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Mantiene un registro exacto de las unidades en bodega para prevenir desabastecimientos o excesos de inventario.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-teal-400 font-extrabold text-sm block">2. Costo de Ventas (COGS)</span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Determina el valor exacto de la mercancía vendida que se descuenta de las ventas en el Estado de Resultados.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-indigo-400 font-extrabold text-sm block">3. Utilidades Brutas</span>
            <p className="text-xs text-slate-300 leading-relaxed">
              El método elegido altera directamente la ganancia bruta y la base imponible sobre la cual se calculan los impuestos.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-amber-400 font-extrabold text-sm block">4. Toma de Decisiones</span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Proporciona información confiable para fijar precios de venta adecuados e identificar productos de alta rotación.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Glossary */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Glosario de Términos Contables</h3>
            <p className="text-xs text-slate-500">Consulta rápidamente las definiciones técnicas clave.</p>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar término..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredGlossary.map((item, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-1">
              <span className="font-extrabold text-xs text-emerald-600 dark:text-emerald-400 block">{item.termino}</span>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-normal">{item.definicion}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
