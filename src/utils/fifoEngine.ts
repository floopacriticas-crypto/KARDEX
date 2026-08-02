import { TransactionInput, KardexRow, InventoryLayer, SalidaDesglose, FifoSummary } from '../types';

export function processFifoTransactions(transactions: TransactionInput[]): {
  kardexRows: KardexRow[];
  summary: FifoSummary;
  error?: string;
} {
  // Inventory queue holding active layers
  let activeLayers: InventoryLayer[] = [];
  const kardexRows: KardexRow[] = [];

  let totalEntradasUnidades = 0;
  let totalEntradasValor = 0;
  let totalSalidasUnidades = 0;
  let costoDeVentasTotal = 0;
  let generalError: string | undefined = undefined;

  // Sort transactions by date if valid format, otherwise process in array order
  const sortedTransactions = [...transactions];

  for (const tx of sortedTransactions) {
    const cantidad = Number(tx.cantidad) || 0;
    const costoUnitarioInput = Number(tx.costoUnitario) || 0;

    if (cantidad <= 0) {
      continue;
    }

    if (tx.tipo === 'INICIAL' || tx.tipo === 'COMPRA') {
      const totalEntrada = cantidad * costoUnitarioInput;
      
      // Create new inventory layer
      const newLayer: InventoryLayer = {
        id: tx.id || `layer-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        fecha: tx.fecha,
        cantidadOriginal: cantidad,
        cantidadDisponible: cantidad,
        costoUnitario: costoUnitarioInput,
        total: totalEntrada,
      };

      activeLayers.push(newLayer);

      totalEntradasUnidades += cantidad;
      totalEntradasValor += totalEntrada;

      // Calculate total current balance
      const currentBalanceQty = activeLayers.reduce((acc, l) => acc + l.cantidadDisponible, 0);
      const currentBalanceTotal = activeLayers.reduce((acc, l) => acc + l.cantidadDisponible * l.costoUnitario, 0);

      kardexRows.push({
        id: tx.id,
        fecha: tx.fecha,
        detalle: tx.detalle || (tx.tipo === 'INICIAL' ? 'Inventario Inicial' : 'Compra de Mercancía'),
        tipo: tx.tipo,
        entrada: {
          cantidad: cantidad,
          costoUnitario: costoUnitarioInput,
          total: totalEntrada,
        },
        saldo: {
          cantidadTotal: currentBalanceQty,
          costoUnitarioPonderado: currentBalanceQty > 0 ? currentBalanceTotal / currentBalanceQty : 0,
          totalValor: currentBalanceTotal,
          capasActivas: activeLayers.map(l => ({ ...l, total: l.cantidadDisponible * l.costoUnitario })),
        },
      });

    } else if (tx.tipo === 'VENTA') {
      // Calculate total current stock available
      const currentStock = activeLayers.reduce((acc, l) => acc + l.cantidadDisponible, 0);

      if (cantidad > currentStock) {
        const errorMsg = `Error en venta del ${tx.fecha}: Intentas vender ${cantidad} unidades, pero solo hay ${currentStock} unidades disponibles en inventario.`;
        generalError = generalError ? `${generalError} | ${errorMsg}` : errorMsg;

        kardexRows.push({
          id: tx.id,
          fecha: tx.fecha,
          detalle: `${tx.detalle || 'Venta de Mercancía'} (FALLIDO - STOCK INSUFICIENTE)`,
          tipo: tx.tipo,
          error: errorMsg,
          saldo: {
            cantidadTotal: currentStock,
            costoUnitarioPonderado: currentStock > 0 ? activeLayers.reduce((acc, l) => acc + l.cantidadDisponible * l.costoUnitario, 0) / currentStock : 0,
            totalValor: activeLayers.reduce((acc, l) => acc + l.cantidadDisponible * l.costoUnitario, 0),
            capasActivas: activeLayers.map(l => ({ ...l, total: l.cantidadDisponible * l.costoUnitario })),
          },
        });

        continue;
      }

      // Execute FIFO popping
      let unitsNeeded = cantidad;
      let totalCogsForThisSale = 0;
      const desglose: SalidaDesglose[] = [];

      // Loop over active layers starting from oldest (index 0)
      for (const layer of activeLayers) {
        if (unitsNeeded <= 0) break;
        if (layer.cantidadDisponible <= 0) continue;

        const unitsToTake = Math.min(unitsNeeded, layer.cantidadDisponible);
        const costForChunk = unitsToTake * layer.costoUnitario;

        layer.cantidadDisponible -= unitsToTake;
        layer.total = layer.cantidadDisponible * layer.costoUnitario;
        unitsNeeded -= unitsToTake;
        totalCogsForThisSale += costForChunk;

        desglose.push({
          capaId: layer.id,
          fechaEntrada: layer.fecha,
          cantidad: unitsToTake,
          costoUnitario: layer.costoUnitario,
          total: costForChunk,
        });
      }

      // Filter out depleted layers for future sales, but keep them accessible in breakdown history
      activeLayers = activeLayers.filter(l => l.cantidadDisponible > 0);

      totalSalidasUnidades += cantidad;
      costoDeVentasTotal += totalCogsForThisSale;

      const currentBalanceQty = activeLayers.reduce((acc, l) => acc + l.cantidadDisponible, 0);
      const currentBalanceTotal = activeLayers.reduce((acc, l) => acc + l.cantidadDisponible * l.costoUnitario, 0);

      kardexRows.push({
        id: tx.id,
        fecha: tx.fecha,
        detalle: tx.detalle || 'Venta de Mercancía',
        tipo: tx.tipo,
        salida: {
          cantidad: cantidad,
          costoUnitarioPromedio: totalCogsForThisSale / cantidad,
          total: totalCogsForThisSale,
          desglose,
        },
        saldo: {
          cantidadTotal: currentBalanceQty,
          costoUnitarioPonderado: currentBalanceQty > 0 ? currentBalanceTotal / currentBalanceQty : 0,
          totalValor: currentBalanceTotal,
          capasActivas: activeLayers.map(l => ({ ...l, total: l.cantidadDisponible * l.costoUnitario })),
        },
      });
    }
  }

  const inventarioFinalUnidades = activeLayers.reduce((acc, l) => acc + l.cantidadDisponible, 0);
  const inventarioFinalValor = activeLayers.reduce((acc, l) => acc + l.cantidadDisponible * l.costoUnitario, 0);

  const summary: FifoSummary = {
    totalEntradasUnidades,
    totalEntradasValor,
    totalSalidasUnidades,
    costoDeVentasTotal,
    inventarioFinalUnidades,
    inventarioFinalValor,
    numeroOperaciones: kardexRows.length,
  };

  return {
    kardexRows,
    summary,
    error: generalError,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount).replace('USD', '$');
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}
