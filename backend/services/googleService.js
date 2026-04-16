const { GoogleGenerativeAI } = require("@google/generative-ai");

/**
 * Genera un análisis financiero detallado utilizando el modelo Gemini disponible.
 */
const generarAnalisisGoogle = async (data, kpis) => {
  console.log("🚀 Iniciando proceso de análisis con Google Gemini (modelo: gemini-flash-latest)...");

  try {
    if (!data || Object.keys(data).length === 0 || !kpis || Object.keys(kpis).length === 0) {
      console.warn("⚠️ Advertencia: Datos o KPIs incompletos.");
      return null;
    }

    if (!process.env.GOOGLE_API_KEY) {
      console.error("❌ Error: GOOGLE_API_KEY no configurada.");
      return null;
    }

    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
    
    // Usamos el modelo que confirmamos que funciona en el diagnóstico
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
    const prompt = generarPrompt(data, kpis);
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const texto = response.text();
    
    if (texto && texto.length > 0) {
      console.log(`✅ ¡ÉXITO! Análisis generado correctamente.`);
      return texto;
    }

    throw new Error("La IA respondió pero el texto está vacío.");

  } catch (error) {
    console.error("❌ Error en el servicio de Google:", error.message);
    return `⚠️ Error técnico de Google Gemini: ${error.message}. Por favor, verifica que tu cuenta de Google AI Studio tenga acceso en tu región.`;
  }
};

const generarPrompt = (data, kpis) => `
Eres un Analista Financiero Senior. Analiza estos datos y KPIs:
DATOS: ${JSON.stringify(data)}
KPIs: ${JSON.stringify(kpis)}

Genera un reporte en Markdown con:
# Resumen Ejecutivo
# Fortalezas
# Debilidades
# Recomendaciones Estratégicas
`;

module.exports = { generarAnalisisGoogle };
