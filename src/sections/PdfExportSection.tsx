import React, { useState } from 'react';
import { TransactionInput } from '../types';
import { processFifoTransactions, formatCurrency } from '../utils/fifoEngine';
import { exportKardexToPdf } from '../utils/pdfExporter';
import { KardexTable } from '../components/KardexTable';
import { FileDown, Printer, User, Building, Calendar, CheckCircle2, FileText, Sparkles } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface PdfExportSectionProps {
  transactions: TransactionInput[];
}

export const PdfExportSection: React.FC<PdfExportSectionProps> = ({ transactions }) => {
  const [nombreEstudiante, setNombreEstudiante] = useState('Juan Pérez');
  const [institucion, setInstitucion] = useState('Universidad / Instituto de Contabilidad');
  const [tituloSimulacion, setTituloSimulacion] = useState('Simulación de Control de Inventario PEPS');

  const { kardexRows, summary } = processFifoTransactions(transactions);
  const fechaHoy = new Date().toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleDownloadPdf = () => {
    soundFx.playSuccess();
    exportKardexToPdf({
      nombreEstudiante,
      institucion,
      fechaReporte: fechaHoy,
      tituloSimulacion,
      kardexRows,
      summary,
    });
  };

  const handlePrint = () => {
    soundFx.playClick();
    window.print();
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            GENERACIÓN DE DOCUMENTOS PDF
          </span>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">
            Exportar Reporte Académico en PDF
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
            Personaliza la información del estudiante y descarga el informe oficial con la tabla Kardex completa y métricas de inventario.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5 transition"
          >
            <Printer className="w-4 h-4" /> Imprimir
          </button>

          <button
            onClick={handleDownloadPdf}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-emerald-600/25 transition flex items-center gap-2 cursor-pointer"
          >
            <FileDown className="w-4 h-4" /> Descargar Reporte PDF
          </button>
        </div>
      </div>

      {/* Student Details Editable Form */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
        <h3 className="font-extrabold text-slate-900 dark:text-white text-base flex items-center gap-2">
          <User className="w-5 h-5 text-emerald-600" /> Configuración del Estudiante e Institución
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
              Nombre del Estudiante
            </label>
            <input
              type="text"
              value={nombreEstudiante}
              onChange={(e) => setNombreEstudiante(e.target.value)}
              placeholder="ej. Carlos Mendoza"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
              Institución Educativa / Asignatura
            </label>
            <input
              type="text"
              value={institucion}
              onChange={(e) => setInstitucion(e.target.value)}
              placeholder="ej. Universidad Nacional / Contabilidad II"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
              Título del Trabajo / Práctica
            </label>
            <input
              type="text"
              value={tituloSimulacion}
              onChange={(e) => setTituloSimulacion(e.target.value)}
              placeholder="ej. Taller de Kardex FIFO Octubre"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* PDF Document Live Sheet Preview Box */}
      <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-2xl border border-slate-800 space-y-6">
        <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
              VISTA PREVIA DE HOJA DE INFORME ACADÉMICO
            </div>
            <div className="text-xl font-black text-white">{tituloSimulacion}</div>
          </div>
          <span className="text-xs font-mono text-slate-400">Fecha: {fechaHoy}</span>
        </div>

        {/* Student Data Badge */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div>
            <span className="text-slate-400 font-bold block">Estudiante:</span>
            <span className="text-white font-extrabold text-sm">{nombreEstudiante || 'Sin nombre'}</span>
          </div>
          <div>
            <span className="text-slate-400 font-bold block">Institución:</span>
            <span className="text-slate-200 font-semibold">{institucion || 'Sin institución'}</span>
          </div>
        </div>

        {/* Metrics Summary Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono">
          <div className="p-4 rounded-xl bg-blue-950/60 border border-blue-800 text-blue-200 space-y-0.5">
            <span className="text-[10px] font-bold uppercase block text-blue-300">Costo de Ventas Total</span>
            <div className="text-2xl font-black">{formatCurrency(summary.costoDeVentasTotal)}</div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-200 space-y-0.5">
            <span className="text-[10px] font-bold uppercase block text-emerald-300">Inventario Final (Valor)</span>
            <div className="text-2xl font-black">{formatCurrency(summary.inventarioFinalValor)}</div>
          </div>

          <div className="p-4 rounded-xl bg-purple-950/60 border border-purple-800 text-purple-200 space-y-0.5">
            <span className="text-[10px] font-bold uppercase block text-purple-300">Existencias Finales</span>
            <div className="text-2xl font-black">{summary.inventarioFinalUnidades} Unids</div>
          </div>
        </div>

        {/* Kardex Table Live Preview */}
        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-300">Tabla de Operaciones Registradas</div>
          <KardexTable rows={kardexRows} readOnly={true} />
        </div>
      </div>
    </div>
  );
};
