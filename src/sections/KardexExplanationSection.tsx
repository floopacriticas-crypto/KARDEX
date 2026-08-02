import React from 'react';
import { KardexTable } from '../components/KardexTable';
import { KardexRow } from '../types';
import { Table, Layers, CheckCircle2, ShieldCheck, FileSpreadsheet } from 'lucide-react';

const SAMPLE_KARDEX_ROWS: KardexRow[] = [
  {
    id: 'k-sample-1',
    fecha: '2025-09-01',
    detalle: 'Inventario Inicial',
    tipo: 'INICIAL',
    entrada: { cantidad: 10, costoUnitario: 5, total: 50 },
    saldo: {
      cantidadTotal: 10,
      costoUnitarioPonderado: 5,
      totalValor: 50,
      capasActivas: [
        { id: 'c1', fecha: '2025-09-01', cantidadOriginal: 10, cantidadDisponible: 10, costoUnitario: 5, total: 50 }
      ]
    }
  },
  {
    id: 'k-sample-2',
    fecha: '2025-09-05',
    detalle: 'Compra Lote #2',
    tipo: 'COMPRA',
    entrada: { cantidad: 15, costoUnitario: 6, total: 90 },
    saldo: {
      cantidadTotal: 25,
      costoUnitarioPonderado: 5.6,
      totalValor: 140,
      capasActivas: [
        { id: 'c1', fecha: '2025-09-01', cantidadOriginal: 10, cantidadDisponible: 10, costoUnitario: 5, total: 50 },
        { id: 'c2', fecha: '2025-09-05', cantidadOriginal: 15, cantidadDisponible: 15, costoUnitario: 6, total: 90 }
      ]
    }
  },
  {
    id: 'k-sample-3',
    fecha: '2025-09-10',
    detalle: 'Venta Factura #101',
    tipo: 'VENTA',
    salida: {
      cantidad: 12,
      costoUnitarioPromedio: 5.166,
      total: 62,
      desglose: [
        { capaId: 'c1', fechaEntrada: '2025-09-01', cantidad: 10, costoUnitario: 5, total: 50 },
        { capaId: 'c2', fechaEntrada: '2025-09-05', cantidad: 2, costoUnitario: 6, total: 12 }
      ]
    },
    saldo: {
      cantidadTotal: 13,
      costoUnitarioPonderado: 6,
      totalValor: 78,
      capasActivas: [
        { id: 'c2', fecha: '2025-09-05', cantidadOriginal: 15, cantidadDisponible: 13, costoUnitario: 6, total: 78 }
      ]
    }
  }
];

export const KardexExplanationSection: React.FC = () => {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          DOCUMENTO AUXILIAR DE CONTROL
        </span>
        <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">
          ¿Qué es y cómo se estructura un Kardex?
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-3xl">
          El Kardex es la herramienta contable fundamental para registrar los movimientos físicos y financieros de cada tipo de mercancía en inventario.
        </p>
      </div>

      {/* Concept & Importance cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 flex items-center justify-center">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-base">¿Qué es un Kardex?</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Es un tarjeta o registro organizado en columnas que permite realizar el seguimiento detallado de las entradas, salidas y existencias actuales de un artículo específico.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-base">¿Para qué sirve?</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Garantiza la exactitud monetaria de las cuentas del Activo, previene faltantes no justificados y provee los soportes exigidos por la revisoría fiscal.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600 flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Análisis de Capas</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Bajo el método PEPS, cada fila del Kardex permite desglosar las "capas" de lotes de compra para auditar exactamente a qué costo se extrae cada unidad.
          </p>
        </div>
      </div>

      {/* Structure Column Breakdown */}
      <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-4">
        <h3 className="text-lg font-bold flex items-center gap-2 text-emerald-400">
          <Table className="w-5 h-5" /> Columnas Estándar del Kardex Profesional
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
            <span className="font-extrabold text-emerald-400 block uppercase">1. ENTRADAS</span>
            <p className="text-slate-300 leading-relaxed">
              Registra las compras o inventario inicial.
            </p>
            <ul className="text-[11px] text-slate-400 space-y-1 font-mono">
              <li>• Cantidad física comprada</li>
              <li>• Costo Unitario de factura</li>
              <li>• Valor Total (Cant × Costo)</li>
            </ul>
          </div>

          <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
            <span className="font-extrabold text-amber-400 block uppercase">2. SALIDAS</span>
            <p className="text-slate-300 leading-relaxed">
              Registra el Costo de Ventas o despachos.
            </p>
            <ul className="text-[11px] text-slate-400 space-y-1 font-mono">
              <li>• Cantidad física despachada</li>
              <li>• Costo Unitario PEPS (Capa antigua)</li>
              <li>• Valor Total de Salida</li>
            </ul>
          </div>

          <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
            <span className="font-extrabold text-teal-400 block uppercase">3. SALDO DISPONIBLE</span>
            <p className="text-slate-300 leading-relaxed">
              Informa el inventario final acumulado.
            </p>
            <ul className="text-[11px] text-slate-400 space-y-1 font-mono">
              <li>• Cantidad total en bodega</li>
              <li>• Costo unitario promedio ponderado</li>
              <li>• Valor Monetario Total en Libros</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Interactive Kardex Table Live Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Modelo Profesional de Kardex Interactiva (Vista Previa)
          </h3>
          <span className="text-xs text-slate-500">Haz clic en los valores para desplegar el desglose de capas</span>
        </div>

        <KardexTable rows={SAMPLE_KARDEX_ROWS} readOnly={true} />
      </div>
    </div>
  );
};
