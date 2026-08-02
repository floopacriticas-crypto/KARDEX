import React, { useState } from 'react';
import { KardexRow } from '../types';
import { formatCurrency, formatNumber } from '../utils/fifoEngine';
import { Layers, AlertTriangle, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface KardexTableProps {
  rows: KardexRow[];
  onDeleteRow?: (id: string) => void;
  readOnly?: boolean;
}

export const KardexTable: React.FC<KardexTableProps> = ({
  rows,
  onDeleteRow,
  readOnly = false,
}) => {
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    soundFx.playClick();
    setExpandedRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (rows.length === 0) {
    return (
      <div className="p-12 text-center bg-slate-50 dark:bg-slate-900/50 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 text-slate-400">
        <Layers className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-600 mb-2" />
        <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
          No hay movimientos en el Kardex.
        </p>
        <p className="text-xs text-slate-400 mt-1">
          Agrega operaciones en el simulador o carga un escenario preseteado para generar la tabla.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-3">
      <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-900">
        <table className="w-full text-xs text-left border-collapse">
          {/* Main Table Header Grouping */}
          <thead className="sticky top-0 bg-white dark:bg-slate-900 z-10">
            <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-[11px] uppercase tracking-wider text-center border-b border-slate-200 dark:border-slate-700">
              <th className="p-3 text-left w-24 border-r border-slate-200 dark:border-slate-700">Fecha</th>
              <th className="p-3 text-left min-w-[140px] border-r border-slate-200 dark:border-slate-700">Detalle / Concepto</th>
              
              {/* ENTRADAS GROUP */}
              <th colSpan={3} className="p-2 bg-green-50 dark:bg-green-950/80 border-r border-slate-200 dark:border-slate-700 text-green-700 dark:text-green-300 font-extrabold">
                ENTRADAS (COMPRAS)
              </th>

              {/* SALIDAS GROUP */}
              <th colSpan={3} className="p-2 bg-red-50 dark:bg-red-950/80 border-r border-slate-200 dark:border-slate-700 text-red-700 dark:text-red-300 font-extrabold">
                SALIDAS (COSTO VENTAS)
              </th>

              {/* SALDO GROUP */}
              <th colSpan={3} className="p-2 bg-blue-50 dark:bg-blue-950/80 border-r border-slate-200 dark:border-slate-700 text-blue-700 dark:text-blue-300 font-extrabold">
                SALDOS DISPONIBLES
              </th>

              {!readOnly && <th className="p-3 w-12">Acción</th>}
            </tr>

            {/* Sub-Header Columns */}
            <tr className="bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 font-bold text-[9px] uppercase border-b border-slate-200 dark:border-slate-800">
              <th className="p-1.5 text-left border-r border-slate-200 dark:border-slate-800"></th>
              <th className="p-1.5 text-left border-r border-slate-200 dark:border-slate-800"></th>

              {/* Entradas sub */}
              <th className="p-1.5 text-center w-12 border-r border-slate-200 dark:border-slate-800 text-green-700 dark:text-green-400">Cant.</th>
              <th className="p-1.5 text-center w-14 border-r border-slate-200 dark:border-slate-800 text-green-700 dark:text-green-400">V.Unit</th>
              <th className="p-1.5 text-center w-16 border-r border-slate-200 dark:border-slate-800 text-green-800 dark:text-green-300 font-extrabold">Total</th>

              {/* Salidas sub */}
              <th className="p-1.5 text-center w-12 border-r border-slate-200 dark:border-slate-800 text-red-700 dark:text-red-400">Cant.</th>
              <th className="p-1.5 text-center w-14 border-r border-slate-200 dark:border-slate-800 text-red-700 dark:text-red-400">V.Unit*</th>
              <th className="p-1.5 text-center w-16 border-r border-slate-200 dark:border-slate-800 text-red-800 dark:text-red-300 font-extrabold">Total</th>

              {/* Saldos sub */}
              <th className="p-1.5 text-center w-12 border-r border-slate-200 dark:border-slate-800 text-blue-700 dark:text-blue-400">Cant.</th>
              <th className="p-1.5 text-center w-14 border-r border-slate-200 dark:border-slate-800 text-blue-700 dark:text-blue-400">V.Unit</th>
              <th className="p-1.5 text-center w-16 border-r border-slate-200 dark:border-slate-800 text-blue-800 dark:text-blue-300 font-extrabold">Total</th>

              {!readOnly && <th className="p-1.5 text-center"></th>}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-mono text-[11px]">
            {rows.map((row) => {
              const isExpanded = !!expandedRows[row.id];
              const isError = !!row.error;

              return (
                <React.Fragment key={row.id}>
                  <tr
                    className={`transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60 ${
                      isError
                        ? 'bg-rose-50/80 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200'
                        : row.tipo === 'VENTA'
                        ? 'bg-amber-50/20 dark:bg-amber-950/10'
                        : 'bg-white dark:bg-slate-900'
                    }`}
                  >
                    {/* Fecha */}
                    <td className="p-2.5 font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {row.fecha}
                    </td>

                    {/* Detalle */}
                    <td className="p-2.5 font-sans font-semibold text-slate-800 dark:text-slate-200">
                      <div className="flex items-center space-x-1.5">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[9px] font-black tracking-wider uppercase ${
                            row.tipo === 'INICIAL'
                              ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                              : row.tipo === 'COMPRA'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          }`}
                        >
                          {row.tipo}
                        </span>
                        <span className="truncate max-w-[160px]" title={row.detalle}>
                          {row.detalle}
                        </span>
                      </div>

                      {isError && (
                        <div className="mt-1 text-[10px] text-rose-600 dark:text-rose-400 font-sans flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 shrink-0" />
                          <span>{row.error}</span>
                        </div>
                      )}
                    </td>

                    {/* ENTRADAS DATA */}
                    <td className="p-2.5 text-right font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50/30 dark:bg-emerald-950/10">
                      {row.entrada ? formatNumber(row.entrada.cantidad) : '-'}
                    </td>
                    <td className="p-2.5 text-right text-slate-600 dark:text-slate-400 bg-emerald-50/30 dark:bg-emerald-950/10">
                      {row.entrada ? formatCurrency(row.entrada.costoUnitario) : '-'}
                    </td>
                    <td className="p-2.5 text-right font-extrabold text-emerald-800 dark:text-emerald-300 bg-emerald-50/30 dark:bg-emerald-950/10 border-r border-slate-200 dark:border-slate-800">
                      {row.entrada ? formatCurrency(row.entrada.total) : '-'}
                    </td>

                    {/* SALIDAS DATA */}
                    <td className="p-2.5 text-right font-bold text-amber-700 dark:text-amber-400 bg-amber-50/30 dark:bg-amber-950/10">
                      {row.salida ? formatNumber(row.salida.cantidad) : '-'}
                    </td>
                    <td className="p-2.5 text-right text-slate-600 dark:text-slate-400 bg-amber-50/30 dark:bg-amber-950/10">
                      {row.salida ? formatCurrency(row.salida.costoUnitarioPromedio) : '-'}
                    </td>
                    <td className="p-2.5 text-right font-extrabold text-amber-800 dark:text-amber-300 bg-amber-50/30 dark:bg-amber-950/10 border-r border-slate-200 dark:border-slate-800">
                      {row.salida ? (
                        <button
                          onClick={() => toggleExpand(row.id)}
                          className="hover:underline flex items-center justify-end gap-1 w-full text-amber-800 dark:text-amber-300"
                          title="Ver capas utilizadas en esta venta"
                        >
                          <span>{formatCurrency(row.salida.total)}</span>
                          {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        </button>
                      ) : (
                        '-'
                      )}
                    </td>

                    {/* SALDO DATA */}
                    <td className="p-2.5 text-right font-bold text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800/40">
                      {formatNumber(row.saldo.cantidadTotal)}
                    </td>
                    <td className="p-2.5 text-right text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40">
                      {formatCurrency(row.saldo.costoUnitarioPonderado)}
                    </td>
                    <td className="p-2.5 text-right font-extrabold text-teal-700 dark:text-teal-400 bg-slate-50 dark:bg-slate-800/40 border-r border-slate-200 dark:border-slate-800">
                      <button
                        onClick={() => toggleExpand(row.id)}
                        className="hover:underline flex items-center justify-end gap-1 w-full text-teal-700 dark:text-teal-300"
                        title="Ver capas disponibles en saldo"
                      >
                        <span>{formatCurrency(row.saldo.totalValor)}</span>
                        {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      </button>
                    </td>

                    {/* Action Button */}
                    {!readOnly && (
                      <td className="p-2.5 text-center font-sans">
                        {onDeleteRow && (
                          <button
                            onClick={() => { soundFx.playClick(); onDeleteRow(row.id); }}
                            className="p-1 text-slate-400 hover:text-rose-600 rounded transition"
                            title="Eliminar esta operación"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    )}
                  </tr>

                  {/* Expanded Layer Breakdown Accordion */}
                  {isExpanded && (
                    <tr className="bg-slate-900 text-white font-sans text-xs">
                      <td colSpan={12} className="p-4 border-b border-slate-800">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between font-bold text-emerald-400 text-xs border-b border-slate-800 pb-1">
                            <span className="flex items-center gap-1.5">
                              <Layers className="w-4 h-4" /> Desglose Detallado de Capas en Fecha {row.fecha}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">ID: {row.id}</span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Left: Salida Desglose */}
                            {row.salida && row.salida.desglose.length > 0 && (
                              <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 space-y-1.5">
                                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                                  Capas Descontadas en la Venta:
                                </span>
                                <ul className="space-y-1 font-mono text-[11px] text-slate-300">
                                  {row.salida.desglose.map((d, i) => (
                                    <li key={i} className="flex justify-between border-b border-slate-800/60 pb-1">
                                      <span>Lote del {d.fechaEntrada}: {d.cantidad} u. × ${d.costoUnitario}</span>
                                      <span className="font-bold text-amber-300">${d.total.toFixed(2)}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Right: Active Remaining Layers */}
                            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 space-y-1.5">
                              <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wider block">
                                Capas Activas Permaneciendo en Bodega:
                              </span>
                              {row.saldo.capasActivas.length === 0 ? (
                                <div className="text-[11px] text-slate-500 italic">Bodega vacía (0 saldo)</div>
                              ) : (
                                <ul className="space-y-1 font-mono text-[11px] text-slate-300">
                                  {row.saldo.capasActivas.map((layer, i) => (
                                    <li key={i} className="flex justify-between border-b border-slate-800/60 pb-1">
                                      <span>Capa {layer.fecha}: {layer.cantidadDisponible} u. × ${layer.costoUnitario}</span>
                                      <span className="font-bold text-teal-300">${layer.total.toFixed(2)}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="text-[11px] text-slate-400 text-right">
        * En el método FIFO / PEPS, el costo unitario de las salidas representa el promedio ponderado exacto consumido de las capas antiguas.
      </p>
    </div>
  );
};
