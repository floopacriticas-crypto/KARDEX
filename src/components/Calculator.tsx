import React, { useState } from 'react';
import { Calculator as CalcIcon, X, Delete, RotateCcw } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface CalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CalculatorWidget: React.FC<CalculatorProps> = ({ isOpen, onClose }) => {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [history, setHistory] = useState<string[]>([]);

  if (!isOpen) return null;

  const handleNum = (num: string) => {
    soundFx.playClick();
    if (display === '0' || display === 'Error') {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOp = (op: string) => {
    soundFx.playClick();
    setExpression(`${display} ${op} `);
    setDisplay('0');
  };

  const handleClear = () => {
    soundFx.playClick();
    setDisplay('0');
    setExpression('');
  };

  const handleDelete = () => {
    soundFx.playClick();
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const handleEqual = () => {
    soundFx.playClick();
    try {
      const full = expression + display;
      // Sanitize expression for safe arithmetic evaluation
      const sanitized = full.replace(/×/g, '*').replace(/÷/g, '/');
      // eslint-disable-next-line no-eval
      const result = eval(sanitized);
      if (isNaN(result) || !isFinite(result)) {
        setDisplay('Error');
      } else {
        const formatted = Number(result.toFixed(2)).toString();
        setHistory([`${full} = ${formatted}`, ...history.slice(0, 4)]);
        setDisplay(formatted);
        setExpression('');
      }
    } catch {
      setDisplay('Error');
    }
  };

  const handleTaxAdd = (percent: number) => {
    soundFx.playClick();
    const val = parseFloat(display) || 0;
    const withTax = val * (1 + percent / 100);
    setDisplay(withTax.toFixed(2));
    setExpression(`${val} + ${percent}% IVA = `);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 dark:bg-slate-950 p-4 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2 font-bold text-sm">
            <CalcIcon className="w-5 h-5 text-emerald-400" />
            <span>Calculadora Contable</span>
          </div>
          <button
            onClick={() => { soundFx.playClick(); onClose(); }}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Display Screen */}
        <div className="p-4 bg-slate-100 dark:bg-slate-950 text-right border-b border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500 dark:text-slate-400 h-5 font-mono">
            {expression || ' '}
          </div>
          <div className="text-3xl font-bold font-mono tracking-tight text-slate-900 dark:text-emerald-400 truncate">
            {display}
          </div>
        </div>

        {/* Quick Accounting Tax Buttons */}
        <div className="p-2 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-1.5 text-xs">
          <button
            onClick={() => handleTaxAdd(19)}
            className="p-1.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-semibold rounded hover:bg-emerald-200 transition"
          >
            +19% IVA
          </button>
          <button
            onClick={() => handleTaxAdd(16)}
            className="p-1.5 bg-teal-100 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 font-semibold rounded hover:bg-teal-200 transition"
          >
            +16% IVA
          </button>
          <button
            onClick={() => {
              const val = parseFloat(display) || 0;
              const subtotal = val / 1.19;
              setDisplay(subtotal.toFixed(2));
              setExpression(`Sin 19% IVA: `);
            }}
            className="p-1.5 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold rounded hover:bg-slate-300 transition"
          >
            Desc. IVA
          </button>
        </div>

        {/* Keypad Grid */}
        <div className="p-3 grid grid-cols-4 gap-2 bg-white dark:bg-slate-900">
          <button
            onClick={handleClear}
            className="p-3 font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 rounded-xl flex items-center justify-center"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            className="p-3 font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-xl flex items-center justify-center"
          >
            <Delete className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleOp('÷')}
            className="p-3 font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 rounded-xl"
          >
            ÷
          </button>
          <button
            onClick={() => handleOp('×')}
            className="p-3 font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 rounded-xl"
          >
            ×
          </button>

          {['7', '8', '9'].map((n) => (
            <button
              key={n}
              onClick={() => handleNum(n)}
              className="p-3.5 font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl"
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => handleOp('-')}
            className="p-3 font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 rounded-xl"
          >
            -
          </button>

          {['4', '5', '6'].map((n) => (
            <button
              key={n}
              onClick={() => handleNum(n)}
              className="p-3.5 font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl"
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => handleOp('+')}
            className="p-3 font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 rounded-xl"
          >
            +
          </button>

          {['1', '2', '3'].map((n) => (
            <button
              key={n}
              onClick={() => handleNum(n)}
              className="p-3.5 font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl"
            >
              {n}
            </button>
          ))}
          <button
            onClick={handleEqual}
            rowSpan={2}
            className="p-3.5 row-span-2 font-extrabold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-md flex items-center justify-center text-xl"
          >
            =
          </button>

          <button
            onClick={() => handleNum('0')}
            className="col-span-2 p-3.5 font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl"
          >
            0
          </button>

          <button
            onClick={() => {
              if (!display.includes('.')) handleNum('.');
            }}
            className="p-3.5 font-bold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-xl"
          >
            .
          </button>
        </div>

        {/* History Log */}
        {history.length > 0 && (
          <div className="p-3 bg-slate-50 dark:bg-slate-950/80 border-t border-slate-200 dark:border-slate-800 text-xs">
            <div className="font-semibold text-slate-500 mb-1">Historial reciente:</div>
            <div className="space-y-0.5 max-h-20 overflow-y-auto font-mono text-slate-600 dark:text-slate-400">
              {history.map((h, idx) => (
                <div key={idx} className="truncate">{h}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
