export type TransactionType = 'INICIAL' | 'COMPRA' | 'VENTA';

export interface TransactionInput {
  id: string;
  fecha: string; // YYYY-MM-DD or DD/MM/YYYY
  tipo: TransactionType;
  detalle: string;
  cantidad: number;
  costoUnitario?: number; // Optional for VENTA (calculated by FIFO)
  precioVentaUnitario?: number; // Optional for calculating gross profit
}

export interface InventoryLayer {
  id: string;
  fecha: string;
  cantidadOriginal: number;
  cantidadDisponible: number;
  costoUnitario: number;
  total: number;
}

export interface SalidaDesglose {
  capaId: string;
  fechaEntrada: string;
  cantidad: number;
  costoUnitario: number;
  total: number;
}

export interface KardexRow {
  id: string;
  fecha: string;
  detalle: string;
  tipo: TransactionType;
  
  // Entradas (Purchases / Initial)
  entrada?: {
    cantidad: number;
    costoUnitario: number;
    total: number;
  };

  // Salidas (Sales / COGS)
  salida?: {
    cantidad: number;
    costoUnitarioPromedio: number;
    total: number;
    desglose: SalidaDesglose[];
  };

  // Saldos (Remaining Balance)
  saldo: {
    cantidadTotal: number;
    costoUnitarioPonderado: number;
    totalValor: number;
    capasActivas: InventoryLayer[];
  };

  error?: string;
}

export interface FifoSummary {
  totalEntradasUnidades: number;
  totalEntradasValor: number;
  totalSalidasUnidades: number;
  costoDeVentasTotal: number;
  inventarioFinalUnidades: number;
  inventarioFinalValor: number;
  utilidadBruta?: number;
  numeroOperaciones: number;
}

export interface StudentActivityAnswer {
  costoVentaTotal: number;
  inventarioFinalUnidades: number;
  inventarioFinalValor: number;
  costoUnitarioCapaFinal: number;
}

export interface QuizQuestion {
  id: number;
  tipo: 'opcion_multiple' | 'verdadero_falso' | 'completar';
  pregunta: string;
  opciones?: string[];
  respuestaCorrecta: string | number;
  explicacion: string;
  puntos: number;
}

export type ActiveSection = 
  | 'inicio'
  | 'teoria'
  | 'fifo'
  | 'ejemplo'
  | 'kardex'
  | 'simulador'
  | 'ejercicios'
  | 'evaluacion'
  | 'exportar_pdf'
  | 'acerca_de';
