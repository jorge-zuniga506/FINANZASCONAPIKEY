const ExcelJS = require("exceljs");
const path = require("path");

const generarExcelAnalisis = async (data, kpis, analisis) => {
  try {
    const workbook = new ExcelJS.Workbook();
    
    // Hoja 1: Datos de entrada
    const datosSheet = workbook.addWorksheet("Datos Financieros");
    datosSheet.columns = [
      { header: "Concepto", key: "concepto", width: 25 },
      { header: "Valor ($)", key: "valor", width: 15 }
    ];
    
    Object.keys(data).forEach(key => {
      datosSheet.addRow({
        concepto: key.replace(/_/g, " ").toUpperCase(),
        valor: data[key]
      });
    });
    
    // Estilos para datos
    datosSheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
    datosSheet.getRow(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF4472C4" } };
    datosSheet.columns.forEach(col => {
      col.alignment = { horizontal: "center", vertical: "center" };
    });
    
    // Hoja 2: KPIs
    const kpisSheet = workbook.addWorksheet("KPIs");
    kpisSheet.columns = [
      { header: "Indicador", key: "indicador", width: 20 },
      { header: "Valor", key: "valor", width: 15 },
      { header: "Estado", key: "estado", width: 15 }
    ];
    
    Object.keys(kpis).forEach(key => {
      kpisSheet.addRow({
        indicador: key.replace(/_/g, " ").toUpperCase(),
        valor: kpis[key].valor.toFixed(4),
        estado: kpis[key].estado
      });
    });
    
    // Estilos para KPIs
    kpisSheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
    kpisSheet.getRow(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF70AD47" } };
    
    // Hoja 3: Análisis IA
    const analisisSheet = workbook.addWorksheet("Análisis IA");
    analisisSheet.columns = [
      { header: "Análisis Financiero Generado por IA", key: "analisis", width: 100 }
    ];
    
    // Dividir análisis por líneas y agregar
    const lineas = analisis.split("\n");
    lineas.forEach(linea => {
      if (linea.trim()) {
        const row = analisisSheet.addRow({ analisis: linea });
        row.alignment = { horizontal: "left", vertical: "top", wrapText: true };
      }
    });
    
    // Estilos para análisis
    analisisSheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
    analisisSheet.getRow(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFC55A11" } };
    
    // Hoja 4: Resumen
    const resumenSheet = workbook.addWorksheet("Resumen Ejecutivo");
    resumenSheet.columns = [
      { header: "Información", key: "info", width: 80 }
    ];
    
    resumenSheet.addRow({ info: "RESUMEN EJECUTIVO DEL ANÁLISIS FINANCIERO" });
    resumenSheet.getRow(1).font = { bold: true, size: 14 };
    
    resumenSheet.addRow({ info: "" });
    resumenSheet.addRow({ info: `Ingresos: $${data.ingresos?.toLocaleString('es-CO')}` });
    resumenSheet.addRow({ info: `Costos: $${data.costos?.toLocaleString('es-CO')}` });
    resumenSheet.addRow({ info: `Utilidad Neta: $${data.utilidad_neta?.toLocaleString('es-CO')}` });
    resumenSheet.addRow({ info: `Margen Neto: ${((kpis.margen_neto.valor * 100).toFixed(2))}%` });
    resumenSheet.addRow({ info: `ROE: ${((kpis.ROE.valor * 100).toFixed(2))}%` });
    resumenSheet.addRow({ info: `Liquidez: ${(kpis.liquidez.valor.toFixed(2))}x` });
    resumenSheet.addRow({ info: "" });
    resumenSheet.addRow({ info: "Fecha de Generación: " + new Date().toLocaleString('es-CO') });
    resumenSheet.addRow({ info: "Modelo IA: Google Gemini" });
    
    // Crear buffer
    const buffer = await workbook.xlsx.writeBuffer();
    return buffer;
    
  } catch (error) {
    console.error("Error generando Excel:", error);
    throw error;
  }
};

module.exports = { generarExcelAnalisis };
