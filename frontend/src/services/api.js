import axios from "axios";

export const analizarFinanzas = async (data) => {
  const res = await axios.post("http://localhost:3007/api/finanzas", data);
  return res.data;
};

export const descargarExcelAnalisis = async (data, kpis, analisis) => {
  try {
    const res = await axios.post(
      "http://localhost:3007/api/descargar-excel",
      { data, kpis, analisis },
      { responseType: "blob" }
    );

    // Crear URL y descargar
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Analisis_Financiero_${new Date().toISOString().split('T')[0]}.xlsx`);
    document.body.appendChild(link);
    link.click();
    link.parentChild.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Error descargando Excel:", error);
    throw error;
  }
};