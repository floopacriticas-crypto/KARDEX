import jsPDF from 'jspdf';
import { KardexRow, FifoSummary } from '../types';
import { formatCurrency } from './fifoEngine';

export interface PdfReportData {
  nombreEstudiante: string;
  institucion?: string;
  fechaReporte: string;
  tituloSimulacion: string;
  kardexRows: KardexRow[];
  summary: FifoSummary;
}

export function exportKardexToPdf(data: PdfReportData) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 15;

  // Primary Header Banner
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, pageWidth, 28, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('CONTABILIDAD BÁSICA - KARDEX METODO FIFO (PEPS)', 14, 12);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225); // slate-300
  doc.text('Control e Inventario de Mercancías - Reporte Académico', 14, 18);
  doc.text(`Fecha: ${data.fechaReporte}`, pageWidth - 14, 18, { align: 'right' });

  y = 35;

  // Student Info Box
  doc.setFillColor(248, 250, 252); // slate-50
  doc.setDrawColor(226, 232, 240); // slate-200
  doc.roundedRect(14, y, pageWidth - 28, 20, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(`Estudiante: ${data.nombreEstudiante || 'Estudiante Univalle / Institución'}`, 18, y + 7);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text(`Institución / Curso: ${data.institucion || 'Contabilidad de Costos y Financiera'}`, 18, y + 14);
  doc.text(`Simulación: ${data.tituloSimulacion}`, pageWidth - 18, y + 7, { align: 'right' });

  y += 26;

  // Summary Cards Section
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('RESUMEN DE VALORACIÓN DE INVENTARIO', 14, y);

  y += 5;

  const cardWidth = (pageWidth - 28 - 10) / 3;
  const cardHeight = 16;

  // Card 1: Costo de Ventas
  doc.setFillColor(239, 246, 255); // blue-50
  doc.setDrawColor(191, 219, 254);
  doc.roundedRect(14, y, cardWidth, cardHeight, 2, 2, 'FD');
  doc.setFontSize(8);
  doc.setTextColor(30, 58, 138);
  doc.text('Costo de Ventas (COGS)', 18, y + 5);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text(formatCurrency(data.summary.costoDeVentasTotal), 18, y + 12);

  // Card 2: Inventario Final Valor
  doc.setFillColor(236, 253, 245); // emerald-50
  doc.setDrawColor(167, 243, 208);
  doc.roundedRect(14 + cardWidth + 5, y, cardWidth, cardHeight, 2, 2, 'FD');
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(6, 78, 59);
  doc.text('Inventario Final (Valor)', 18 + cardWidth + 5, y + 5);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text(formatCurrency(data.summary.inventarioFinalValor), 18 + cardWidth + 5, y + 12);

  // Card 3: Unidades Finales
  doc.setFillColor(245, 243, 255); // purple-50
  doc.setDrawColor(221, 214, 254);
  doc.roundedRect(14 + (cardWidth + 5) * 2, y, cardWidth, cardHeight, 2, 2, 'FD');
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(88, 28, 135);
  doc.text('Existencias Finales', 18 + (cardWidth + 5) * 2, y + 5);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text(`${data.summary.inventarioFinalUnidades} Unidades`, 18 + (cardWidth + 5) * 2, y + 12);

  y += 24;

  // Kardex Table Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('TABLA DE MOVIMIENTOS Y SALDOS (KARDEX)', 14, y);

  y += 6;

  // Table Columns Setup
  doc.setFillColor(30, 41, 59); // slate-800
  doc.rect(14, y, pageWidth - 28, 8, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(255, 255, 255);

  doc.text('Fecha', 16, y + 5.5);
  doc.text('Detalle', 32, y + 5.5);
  doc.text('Entradas ($)', 82, y + 5.5);
  doc.text('Salidas ($)', 122, y + 5.5);
  doc.text('Saldo ($)', 162, y + 5.5);

  y += 8;

  // Table Body Rows
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);

  data.kardexRows.forEach((row, index) => {
    if (y > 270) {
      doc.addPage();
      y = 20;

      // Repeat table header on new page
      doc.setFillColor(30, 41, 59);
      doc.rect(14, y, pageWidth - 28, 8, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(255, 255, 255);
      doc.text('Fecha', 16, y + 5.5);
      doc.text('Detalle', 32, y + 5.5);
      doc.text('Entradas ($)', 82, y + 5.5);
      doc.text('Salidas ($)', 122, y + 5.5);
      doc.text('Saldo ($)', 162, y + 5.5);
      y += 8;
      doc.setFont('helvetica', 'normal');
    }

    const isEven = index % 2 === 0;
    if (isEven) {
      doc.setFillColor(248, 250, 252);
      doc.rect(14, y, pageWidth - 28, 9, 'F');
    }

    doc.setDrawColor(226, 232, 240);
    doc.line(14, y + 9, pageWidth - 14, y + 9);

    doc.setTextColor(30, 41, 59);
    doc.text(row.fecha || '-', 16, y + 6);
    
    const truncateDetalle = row.detalle.length > 25 ? row.detalle.substring(0, 25) + '...' : row.detalle;
    doc.text(truncateDetalle, 32, y + 6);

    // Entrada
    if (row.entrada) {
      doc.text(`${row.entrada.cantidad} x $${row.entrada.costoUnitario} = $${row.entrada.total}`, 82, y + 6);
    } else {
      doc.text('-', 82, y + 6);
    }

    // Salida
    if (row.salida) {
      doc.text(`${row.salida.cantidad} unid. = $${row.salida.total.toFixed(2)}`, 122, y + 6);
    } else {
      doc.text('-', 122, y + 6);
    }

    // Saldo
    doc.text(`${row.saldo.cantidadTotal} u. | $${row.saldo.totalValor.toFixed(2)}`, 162, y + 6);

    y += 9;
  });

  // Footer Note
  y += 8;
  if (y > 270) {
    doc.addPage();
    y = 20;
  }

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('* Reporte generado automáticamente con el Algoritmo PEPS (First-In, First-Out).', 14, y);
  doc.text('Validez para efectos académicos e instruccionales.', 14, y + 5);

  // Save File
  const filename = `Kardex_FIFO_${data.nombreEstudiante.replace(/\s+/g, '_') || 'Estudiante'}.pdf`;
  doc.save(filename);
}
