import React, { useState } from 'react';
import { Search, X, BookOpen, Layers, Calculator, ChevronRight } from 'lucide-react';
import { ActiveSection, TransactionInput } from '../types';
import { THEORY_CARDS, GLOSSARY_ITEMS } from '../data/theoryData';
import { soundFx } from '../utils/audio';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sec: ActiveSection) => void;
  transactions: TransactionInput[];
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  onClose,
  onNavigate,
  transactions,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const handleSelectResult = (sec: ActiveSection) => {
    soundFx.playClick();
    onNavigate(sec);
    onClose();
  };

  const cleanQuery = query.toLowerCase().trim();

  const matchingTheory = THEORY_CARDS.filter(
    (t) =>
      t.titulo.toLowerCase().includes(cleanQuery) ||
      t.resumen.toLowerCase().includes(cleanQuery)
  );

  const matchingGlossary = GLOSSARY_ITEMS.filter(
    (g) =>
      g.termino.toLowerCase().includes(cleanQuery) ||
      g.definicion.toLowerCase().includes(cleanQuery)
  );

  const matchingTxs = transactions.filter(
    (tx) =>
      tx.detalle.toLowerCase().includes(cleanQuery) ||
      tx.tipo.toLowerCase().includes(cleanQuery)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[75vh]">
        {/* Search Bar Input */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar conceptos (ej. PEPS, Kardex, Costo de ventas, NIC 2)..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={() => { soundFx.playClick(); onClose(); }}
            className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Results Area */}
        <div className="p-4 overflow-y-auto space-y-6 flex-1 text-xs">
          {cleanQuery === '' ? (
            <div className="text-center py-8 text-slate-400">
              Escribe cualquier término contable o movimiento para buscar.
            </div>
          ) : (
            <>
              {/* Theory Results */}
              {matchingTheory.length > 0 && (
                <div className="space-y-2">
                  <span className="font-extrabold text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" /> Secciones de Teoría
                  </span>
                  <div className="space-y-1">
                    {matchingTheory.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => handleSelectResult('teoria')}
                        className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-left flex justify-between items-center transition"
                      >
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">{t.titulo}</div>
                          <div className="text-[11px] text-slate-500 truncate max-w-md">{t.resumen}</div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Glossary Results */}
              {matchingGlossary.length > 0 && (
                <div className="space-y-2">
                  <span className="font-extrabold text-[11px] uppercase tracking-wider text-teal-600 dark:text-teal-400 flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5" /> Términos del Glosario
                  </span>
                  <div className="space-y-1">
                    {matchingGlossary.map((g, i) => (
                      <button
                        key={i}
                        onClick={() => handleSelectResult('teoria')}
                        className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-left flex justify-between items-center transition"
                      >
                        <div>
                          <div className="font-bold text-emerald-600 dark:text-emerald-400">{g.termino}</div>
                          <div className="text-[11px] text-slate-600 dark:text-slate-300">{g.definicion}</div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Simulator Operations Results */}
              {matchingTxs.length > 0 && (
                <div className="space-y-2">
                  <span className="font-extrabold text-[11px] uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1">
                    <Calculator className="w-3.5 h-3.5" /> Movimientos en Simulador
                  </span>
                  <div className="space-y-1">
                    {matchingTxs.map((tx) => (
                      <button
                        key={tx.id}
                        onClick={() => handleSelectResult('simulador')}
                        className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-left flex justify-between items-center transition"
                      >
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">
                            {tx.fecha} — {tx.tipo}: {tx.detalle}
                          </div>
                          <div className="text-[11px] text-slate-500 font-mono">
                            {tx.cantidad} u. {tx.costoUnitario ? `@ $${tx.costoUnitario}` : ''}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchingTheory.length === 0 && matchingGlossary.length === 0 && matchingTxs.length === 0 && (
                <div className="text-center py-8 text-slate-400">
                  No se encontraron resultados para "{query}". Prueba buscar palabras como "FIFO", "Kardex" o "Costo".
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
