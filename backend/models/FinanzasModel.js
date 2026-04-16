class Finanzas {
  constructor(
    ingresos,
    costos,
    gastos,
    utilidad_neta,
    activos_corrientes,
    pasivos_corrientes,
    deuda_total,
    patrimonio
  ) {
    this.ingresos = ingresos;
    this.costos = costos;
    this.gastos = gastos;
    this.utilidad_neta = utilidad_neta;
    this.activos_corrientes = activos_corrientes;
    this.pasivos_corrientes = pasivos_corrientes;
    this.deuda_total = deuda_total;
    this.patrimonio = patrimonio;
  }
}

module.exports = { Finanzas };