import { TransactionInput } from '../types';

export interface PresetScenario {
  id: string;
  nombre: string;
  descripcion: string;
  icono: string;
  transacciones: TransactionInput[];
}

export const PRESET_SCENARIOS: PresetScenario[] = [
  {
    id: 'ejemplo-basico',
    nombre: 'Ejemplo Introductorio (Papelería)',
    descripcion: 'Ejemplo con 2 compras y 1 venta. Ideal para entender la rotación inicial.',
    icono: 'FileText',
    transacciones: [
      { id: 'p1-1', fecha: '2025-09-01', tipo: 'COMPRA', detalle: 'Compra Lote #1 Cuadernos', cantidad: 10, costoUnitario: 5 },
      { id: 'p1-2', fecha: '2025-09-05', tipo: 'COMPRA', detalle: 'Compra Lote #2 Cuadernos', cantidad: 15, costoUnitario: 6 },
      { id: 'p1-3', fecha: '2025-09-10', tipo: 'VENTA', detalle: 'Venta a Colegio San José', cantidad: 12 },
    ]
  },
  {
    id: 'memorias-usb',
    nombre: 'Ejercicio Resuelto (Memorias USB)',
    descripcion: '20 u @ $8, 15 u @ $9, 10 u @ $10 y venta de 25 u.',
    icono: 'HardDrive',
    transacciones: [
      { id: 'p2-1', fecha: '2025-10-01', tipo: 'INICIAL', detalle: 'Inventario Inicial USB 32GB', cantidad: 20, costoUnitario: 8 },
      { id: 'p2-2', fecha: '2025-10-04', tipo: 'COMPRA', detalle: 'Compra de Lote Imp. Kingston', cantidad: 15, costoUnitario: 9 },
      { id: 'p2-3', fecha: '2025-10-08', tipo: 'COMPRA', detalle: 'Compra Adicional de Reposición', cantidad: 10, costoUnitario: 10 },
      { id: 'p2-4', fecha: '2025-10-15', tipo: 'VENTA', detalle: 'Venta Factura #1042', cantidad: 25 },
    ]
  },
  {
    id: 'comercial-avanzado',
    nombre: 'Comercial Completo (Lotes Múltiples)',
    descripcion: 'Escenario dinámico con compras intercaladas y múltiples ventas.',
    icono: 'ShoppingBag',
    transacciones: [
      { id: 'p3-1', fecha: '2025-11-01', tipo: 'INICIAL', detalle: 'Inventario Inicial de Calzado', cantidad: 50, costoUnitario: 12 },
      { id: 'p3-2', fecha: '2025-11-05', tipo: 'COMPRA', detalle: 'Lote Comprado a Calzatodo', cantidad: 30, costoUnitario: 14 },
      { id: 'p3-3', fecha: '2025-11-10', tipo: 'VENTA', detalle: 'Venta Mayorista Cliente A', cantidad: 40 },
      { id: 'p3-4', fecha: '2025-11-18', tipo: 'COMPRA', detalle: 'Compra de Emergencia Importada', cantidad: 25, costoUnitario: 16 },
      { id: 'p3-5', fecha: '2025-11-25', tipo: 'VENTA', detalle: 'Venta Cliente B (Descuento)', cantidad: 35 },
    ]
  }
];
