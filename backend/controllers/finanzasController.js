const { Finanzas } = require("../models/FinanzasModel");
const { generarAnalisisGoogle } = require("../services/googleService");
const { generarExcelAnalisis } = require("../services/excelService");

const calcularKPIs = (f) => {
  const kpis = {
    margen_bruto: (f.ingresos - f.costos) / f.ingresos,
    margen_neto: f.utilidad_neta / f.ingresos,
    liquidez: f.activos_corrientes / f.pasivos_corrientes,
    endeudamiento: f.deuda_total / f.activos_corrientes,
    deuda_patrimonio: f.deuda_total / f.patrimonio,
    ROE: f.utilidad_neta / f.patrimonio,
    EBITDA: f.ingresos - f.costos - f.gastos
  };

  // Convertir a objeto con valor y estado
  const result = {};
  Object.keys(kpis).forEach(key => {
    const valor = kpis[key];
    let estado = valor > 0 ? "verde" : "rojo";
    if (key === "endeudamiento" && valor > 0.5) estado = "rojo";
    if (key === "liquidez" && valor < 1) estado = "amarillo";
    result[key] = { valor, estado };
  });

  return result;
};

const analizarFinanzas = async (req, res) => {
  try {
    console.log("🚀 Entró al controller");

    const data = req.body;

    const finanzas = new Finanzas(
      data.ingresos,
      data.costos,
      data.gastos,
      data.utilidad_neta,
      data.activos_corrientes,
      data.pasivos_corrientes,
      data.deuda_total,
      data.patrimonio
    );

    const kpis = calcularKPIs(finanzas);

    console.log("🧠 Llamando a Google Gemini...");
    const analisis = await generarAnalisisGoogle(data, kpis);

    // Guardar datos temporales en memoria para descarga
    req.session = req.session || {};
    req.session.lastAnalysis = { data, kpis, analisis };

    const respuestaAnalisis = analisis ? analisis : "⚠️ Google Gemini no pudo procesar la solicitud. Por favor, verifica la conexión en la consola del servidor.";
    
    res.json({
      kpis,
      analisis: respuestaAnalisis
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

const descargarExcel = async (req, res) => {
  try {
    console.log("📥 Descargando Excel...");
    
    const { data, kpis, analisis } = req.body;
    
    if (!data || !kpis || !analisis) {
      return res.status(400).json({ error: "Faltan datos para generar Excel" });
    }

    const buffer = await generarExcelAnalisis(data, kpis, analisis);
    
    const fecha = new Date().toISOString().split('T')[0];
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename="Analisis_Financiero_${fecha}.xlsx"`);
    
    res.send(buffer);
    
  } catch (error) {
    console.error("Error en descargarExcel:", error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = { analizarFinanzas, descargarExcel };