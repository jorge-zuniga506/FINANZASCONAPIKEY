import React, { useState } from "react";
import { descargarExcelAnalisis } from "../services/api";

const AnalisiaIA = ({ analisis, datos, kpis }) => {
  const [descargando, setDescargando] = useState(false);

  const parsearAnalisis = (texto) => {
    if (!texto) return {};
    if (texto.includes("⚠️") || texto.includes("Error")) {
      return { error: texto };
    }

    const lineas = texto.split("\n").filter(l => l.trim());
    const secciones = {};
    let seccionActual = "general";

    lineas.forEach(linea => {
      const l = linea.toLowerCase();
      if (l.includes("resumen")) {
        seccionActual = "resumen";
      } else if (l.includes("fortaleza")) {
        seccionActual = "fortalezas";
      } else if (l.includes("debilidad")) {
        seccionActual = "debilidades";
      } else if (l.includes("recomendación") || l.includes("recomendacion")) {
        seccionActual = "recomendaciones";
      } else {
        if (!secciones[seccionActual]) secciones[seccionActual] = [];
        secciones[seccionActual].push(linea);
      }
    });

    return secciones;
  };

  const handleDescargarExcel = async () => {
    try {
      setDescargando(true);
      await descargarExcelAnalisis(datos, kpis, analisis);
      setDescargando(false);
    } catch (error) {
      console.error("Error al descargar:", error);
      alert("Error al descargar el archivo");
      setDescargando(false);
    }
  };

  const secciones = parsearAnalisis(analisis);

  const SeccionAnalisis = ({ titulo, items, icono, color }) => (
    <div className={`bg-gradient-to-r from-${color}-50 to-${color}-100 p-4 rounded-lg border-l-4 border-${color}-500`}>
      <h4 className={`text-${color}-700 font-bold mb-3 text-lg flex items-center gap-2`}>
        <span className="text-2xl">{icono}</span>
        {titulo}
      </h4>
      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li key={idx} className={`text-${color}-600 text-sm leading-relaxed`}>
            • {item}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg animate-fadeIn">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
          🤖 Análisis de IA
        </h3>
        <p className="text-gray-500 text-sm">Análisis financiero integral generado por Google Gemini</p>
      </div>

      <div className="space-y-4">
        {secciones.error && (
          <div className="bg-red-50 border-2 border-red-200 p-6 rounded-lg text-red-700 flex flex-col items-center text-center gap-3">
            <span className="text-4xl">⚠️</span>
            <p className="font-semibold">{secciones.error}</p>
            <p className="text-sm opacity-80">Por favor, revisa la consola del backend para más detalles.</p>
          </div>
        )}

        {secciones.resumen && (
          <SeccionAnalisis
            titulo="Resumen Ejecutivo"
            items={secciones.resumen}
            icono="📋"
            color="blue"
          />
        )}

        {secciones.fortalezas && (
          <SeccionAnalisis
            titulo="Fortalezas"
            items={secciones.fortalezas}
            icono="✅"
            color="green"
          />
        )}

        {secciones.debilidades && (
          <SeccionAnalisis
            titulo="Debilidades / Riesgos"
            items={secciones.debilidades}
            icono="⚠️"
            color="red"
          />
        )}

        {secciones.recomendaciones && (
          <SeccionAnalisis
            titulo="Recomendaciones"
            items={secciones.recomendaciones}
            icono="💡"
            color="yellow"
          />
        )}
      </div>

      <div className="mt-8 p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg border-2 border-indigo-200">
        <h4 className="text-lg font-bold text-indigo-900 mb-4 flex items-center gap-2">
          📊 Resumen Financiero Completo
        </h4>
        <div className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap font-mono bg-white p-4 rounded border border-indigo-100 max-h-96 overflow-y-auto">
          {analisis}
        </div>
        <div className="mt-4 pt-4 border-t border-indigo-200 text-xs text-indigo-600">
          ✨ Análisis generado con <strong>Google Gemini</strong>
        </div>
      </div>

      <div className="mt-8 flex gap-4 justify-center">
        <button
          onClick={handleDescargarExcel}
          disabled={descargando}
          className={`px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition duration-300 ${
            descargando
              ? "bg-gray-400 text-white cursor-not-allowed"
              : "bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 hover:shadow-lg active:scale-95"
          }`}
        >
          {descargando ? (
            <>
              <span className="animate-spin">⏳</span>
              Descargando...
            </>
          ) : (
            <>
              <span>📥</span>
              Descargar Excel con Gráficos
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default AnalisiaIA;
