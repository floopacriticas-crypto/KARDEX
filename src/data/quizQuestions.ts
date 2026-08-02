import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    tipo: 'opcion_multiple',
    pregunta: '¿Qué significan las siglas PEPS o FIFO en contabilidad?',
    opciones: [
      'Primeras Entradas, Primeras Salidas (First In, First Out)',
      'Productos En Proceso Salientes',
      'Primeras Existencias, Primeros Saldos',
      'Precio Elevado, Precio Sostenido'
    ],
    respuestaCorrecta: 0,
    explicacion: 'PEPS es el acrónimo en español de "Primeras Entradas, Primeras Salidas", equivalente a FIFO (First In, First Out) en inglés.',
    puntos: 10,
  },
  {
    id: 2,
    tipo: 'opcion_multiple',
    pregunta: 'En el método FIFO, ¿con qué costos queda valorado el inventario final al cierre del período?',
    opciones: [
      'Con los costos más antiguos del período',
      'Con los costos más recientes de las últimas compras',
      'Con el costo promedio ponderado de todo el año',
      'Con el precio de venta al público'
    ],
    respuestaCorrecta: 1,
    explicacion: 'Dado que las mercancías más antiguas son las primeras en venderse, el saldo que permanece en bodega se valora a los costos más recientes.',
    puntos: 10,
  },
  {
    id: 3,
    tipo: 'verdadero_falso',
    pregunta: 'Según la Norma Internacional de Contabilidad (NIC 2), el método LIFO (UEPS) está permitido como método de valoración de inventarios.',
    opciones: ['Verdadero', 'Falso'],
    respuestaCorrecta: 1, // Falso
    explicacion: 'La NIC 2 prohíbe explícitamente el uso del método UEPS / LIFO porque puede distorsionar los estados financieros al retener costos desactualizados.',
    puntos: 10,
  },
  {
    id: 4,
    tipo: 'opcion_multiple',
    pregunta: 'Una tienda compra: 10 unidades a $5 el 01/09 y 15 unidades a $6 el 05/09. Si vende 12 unidades el 10/09 usando FIFO, ¿cuál es el Costo de Ventas?',
    opciones: ['$60.00', '$62.00', '$72.00', '$50.00'],
    respuestaCorrecta: 1, // $62.00 (10x$5 + 2x$6)
    explicacion: 'Toma primero las 10 unidades de $5 ($50) y luego 2 unidades del segundo lote de $6 ($12). Total Costo de Ventas = $50 + $12 = $62.',
    puntos: 10,
  },
  {
    id: 5,
    tipo: 'opcion_multiple',
    pregunta: 'En el ejercicio anterior (compró 10 u. a $5 y 15 u. a $6, vendió 12 u.), ¿cuál es el valor del Inventario Final que queda en saldo?',
    opciones: ['$65.00', '$78.00', '$90.00', '$138.00'],
    respuestaCorrecta: 1, // $78.00 (13 unidades a $6)
    explicacion: 'Quedan 13 unidades pertenecientes al lote del 05/09 a $6 cada una. 13 x $6 = $78.00.',
    puntos: 10,
  },
  {
    id: 6,
    tipo: 'verdadero_falso',
    pregunta: 'El método FIFO es ideal para empresas que comercializan productos con fecha de caducidad o perecederos (ej. alimentos o medicinas).',
    opciones: ['Verdadero', 'Falso'],
    respuestaCorrecta: 0, // Verdadero
    explicacion: 'Verdadero. En productos perecederos, la rotación física del producto coincide perfectamente con el flujo contable FIFO para evitar pérdidas por vencimiento.',
    puntos: 10,
  },
  {
    id: 7,
    tipo: 'opcion_multiple',
    pregunta: 'En un escenario de inflación (aumento constante de precios), ¿qué efecto produce el método FIFO en la Utilidad Bruta?',
    opciones: [
      'Genera una utilidad bruta mayor porque el costo de ventas es más bajo',
      'Genera una utilidad bruta menor',
      'No produce ningún efecto en las utilidades',
      'Elimina por completo el pago de impuestos'
    ],
    respuestaCorrecta: 0,
    explicacion: 'Al imputar costos antiguos (más bajos) a las ventas, el Costo de Ventas es menor, lo que incrementa la Utilidad Bruta reflejada.',
    puntos: 10,
  },
  {
    id: 8,
    tipo: 'verdadero_falso',
    pregunta: 'El Kardex es una herramienta contable auxiliar que registra tanto las cantidades físicas como los valores monetarios de las mercancías.',
    opciones: ['Verdadero', 'Falso'],
    respuestaCorrecta: 0, // Verdadero
    explicacion: 'Verdadero. El Kardex mantiene el control simultáneo de existencias físicas y su correspondiente valoración monetaria.',
    puntos: 10,
  },
  {
    id: 9,
    tipo: 'opcion_multiple',
    pregunta: 'Al registrar una VENTA en el Kardex FIFO, ¿de dónde se obtiene el costo unitario de salida de la mercancía?',
    opciones: [
      'Se digita manualmente el precio al que se vendió al cliente',
      'Se toma automáticamente de la capa o lote más antiguo en existencia',
      'Se calcula siempre como el promedio de todas las compras del mes',
      'Se inventa un valor de referencia del mercado'
    ],
    respuestaCorrecta: 1,
    explicacion: 'En el Kardex, el costo de salida no es el precio de venta al público, sino el costo unitario original de compra de la capa más antigua disponible.',
    puntos: 10,
  },
  {
    id: 10,
    tipo: 'opcion_multiple',
    pregunta: '¿En qué estado financiero se presenta el Inventario Final al cierre del período contable?',
    opciones: [
      'En el Estado de Resultados como un Ingreso Operacional',
      'En el Balance General / Estado de Situación Financiera como Activo Corriente',
      'En el Estado de Flujos de Efectivo únicamente',
      'En el Libro Diario como una cuenta de gasto definitivo'
    ],
    respuestaCorrecta: 1,
    explicacion: 'El Inventario Final es un recurso económico propiedad de la empresa disponible para la venta futura, por lo que se presenta como Activo Corriente.',
    puntos: 10,
  },
  {
    id: 11,
    tipo: 'verdadero_falso',
    pregunta: 'En un sistema de inventario permanente con Kardex FIFO, es posible realizar una venta por una cantidad mayor a la suma de todas las unidades en existencia.',
    opciones: ['Verdadero', 'Falso'],
    respuestaCorrecta: 1, // Falso
    explicacion: 'Falso. No se pueden vender existencias negativas o inexistentes. El sistema debe impedir o alertar sobre ventas que superen el saldo físico.',
    puntos: 10,
  },
  {
    id: 12,
    tipo: 'opcion_multiple',
    pregunta: 'Inventario Inicial: 20 unidades a $8. Compra 1: 15 unidades a $9. Si vendes 25 unidades con FIFO, ¿cuántas unidades se toman del lote de $9?',
    opciones: ['20 unidades', '15 unidades', '5 unidades', '0 unidades'],
    respuestaCorrecta: 2, // 5 unidades
    explicacion: 'La venta de 25 unidades agota completamente las 20 unidades del lote inicial ($8) y requiere tomar 5 unidades adicionales del lote de $9.',
    puntos: 10,
  },
  {
    id: 13,
    tipo: 'opcion_multiple',
    pregunta: '¿Cuál es la fórmula para calcular la Utilidad Bruta en ventas?',
    opciones: [
      'Ventas Totales + Costo de Ventas',
      'Ventas Totales - Costo de Ventas',
      'Inventario Final - Inventario Inicial',
      'Costo de Ventas / Total Activos'
    ],
    respuestaCorrecta: 1,
    explicacion: 'Utilidad Bruta = Ingresos por Ventas Totales menos el Costo de Ventas de los productos vendidos.',
    puntos: 10,
  },
  {
    id: 14,
    tipo: 'verdadero_falso',
    pregunta: 'Cada vez que se realiza una COMPRA de mercancías, el saldo en cantidad y el saldo en valor total del Kardex se incrementan.',
    opciones: ['Verdadero', 'Falso'],
    respuestaCorrecta: 0, // Verdadero
    explicacion: 'Verdadero. Las compras son ENTRADAS que suman unidades y valor al saldo existente en el Kardex.',
    puntos: 10,
  },
  {
    id: 15,
    tipo: 'opcion_multiple',
    pregunta: '¿Cuál es el beneficio principal de llevar un control de inventarios mediante Kardex automatizado?',
    opciones: [
      'Evita calcular impuestos en el año',
      'Proporciona información exacta en tiempo real sobre existencias y costos',
      'Permite fijar precios de venta sin importar la competencia',
      'Reemplaza totalmente la revisión física en bodegas'
    ],
    respuestaCorrecta: 1,
    explicacion: 'Un Kardex automatizado permite conocer al instante las existencias físicas y monetarias sin necesidad de realizar un conteo físico permanente.',
    puntos: 10,
  }
];
