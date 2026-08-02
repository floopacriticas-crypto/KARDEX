export interface TheorySectionData {
  id: string;
  titulo: string;
  subtitulo: string;
  iconoName: string;
  resumen: string;
  puntosClave: string[];
  detalles: string;
  ejemploPRACTICO?: string;
}

export const THEORY_CARDS: TheorySectionData[] = [
  {
    id: 'concepto',
    titulo: '¿Qué son los Métodos de Valoración?',
    subtitulo: 'Asignación de costos al inventario',
    iconoName: 'BookOpen',
    resumen: 'Son técnicas contables normadas para determinar el valor monetario asignado tanto a las mercancías vendidas como a las que permanecen en bodega al cierre del período.',
    puntosClave: [
      'Establecen el orden cronológico de asignación de costos.',
      'Afectan directamente el Estado de Resultados y el Balance General.',
      'Son obligatorios según las NIIF / NIC 2 (Normas Internacionales).',
      'Determinan el margen de utilidad bruta del ejercicio.',
    ],
    detalles: 'Cuando una empresa compra el mismo producto a diferentes precios en distintas fechas, es necesario un criterio contable consistente para saber qué costo asignar a cada unidad vendida.',
  },
  {
    id: 'importancia',
    titulo: 'Importancia Estratégica',
    subtitulo: 'Impacto financiero y fiscal',
    iconoName: 'TrendingUp',
    resumen: 'La valoración correcta de inventarios influye directamente en la utilidad contable, la carga tributaria y la liquidez operativa de la empresa.',
    puntosClave: [
      'Control de Existencias: Evita pérdidas, robos y obsolescencia.',
      'Costo de Ventas (COGS): Refleja el costo real de generar ingresos.',
      'Utilidades Brutas: Determina el beneficio operativo neto.',
      'Toma de Decisiones: Facilita la fijación de precios competitivos.',
    ],
    detalles: 'Una sobrevaloración o subvaloración del inventario final distorsiona el activo corriente del balance y altera el cálculo de los impuestos corporativos.',
  },
  {
    id: 'nic2',
    titulo: 'Marco Normativo (NIC 2 / IAS 2)',
    subtitulo: 'Normas Internacionales de Contabilidad',
    iconoName: 'ShieldCheck',
    resumen: 'La Norma Internacional de Contabilidad 2 regula la medición y presentación de los inventarios en los estados financieros.',
    puntosClave: [
      'Permite el método FIFO (PEPS) y Promedio Ponderado.',
      'Prohíbe expresamente el método LIFO (UEPS).',
      'Exige medir los inventarios al menor entre el costo y el Valor Neto Realizable (VNR).',
      'Requiere revelación en notas sobre los métodos aplicados.',
    ],
    detalles: 'El método LIFO fue prohibido por las NIIF porque permitía la manipulación de utilidades reteniendo costos antiguos desactualizados en el inventario final.',
  },
  {
    id: 'impacto_inflacion',
    titulo: 'Efecto de la Inflación en FIFO',
    subtitulo: 'Comportamiento en mercados inflacionarios',
    iconoName: 'Zap',
    resumen: 'En contextos donde los precios aumentan constantemente, el método FIFO genera un costo de ventas menor y un inventario final más alto.',
    puntosClave: [
      'Inventario Final actualizado a precios recientes de mercado.',
      'Costo de Ventas más bajo al usar costos históricos antiguos.',
      'Utilidad Bruta mayor (que implica mayor impuesto sobre la renta).',
      'Mayor solidez visual en el Balance General.',
    ],
    detalles: 'Aunque muestra un inventario final muy actualizado en el activo corriente, la empresa debe prever la reposición de mercancías a precios actuales más elevados.',
  }
];

export const GLOSSARY_ITEMS = [
  { termino: 'Kardex', definicion: 'Registro auxiliar contable donde se controlan las entradas, salidas y existencias físicas y monetarias de cada artículo en inventario.' },
  { termino: 'PEPS / FIFO', definicion: 'Primeras Entradas, Primeras Salidas (First In, First Out). Asume que los productos más antiguos comprados son los primeros en venderse.' },
  { termino: 'Costo de Ventas', definicion: 'Monto total invertido en adquirir los productos que fueron vendidos durante un periodo determinado.' },
  { termino: 'Inventario Final', definicion: 'Valor total monetario de las mercancías disponibles en almacén al finalizar el período contable.' },
  { termino: 'Capa de Inventario', definicion: 'Lote específico de unidades adquiridas en una misma fecha a un mismo costo unitario.' },
  { termino: 'Costo Unitario', definicion: 'Valor asignado a la compra de una sola unidad de producto, incluyendo fletes y aranceles directos.' },
];
