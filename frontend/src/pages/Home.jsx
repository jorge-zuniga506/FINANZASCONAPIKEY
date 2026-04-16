import { useState } from "react";
import Formulario from "../components/Formulario";
import GraficoFinanzas from "../components/GraficoFinanzas";
import KPICards from "../components/KPICards";
import AnalisiaIA from "../components/AnalisiaIA";
import { analizarFinanzas } from "../services/api";

const Home = () => {
  const [kpis, setKpis] = useState(null);
  const [analisis, setAnalisis] = useState("");
  const [datos, setDatos] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data) => {
    setLoading(true);

    const res = await analizarFinanzas(data);

    setKpis(res.kpis);
    setAnalisis(res.analisis);
    setDatos(data);

    setLoading(false);
  };

  return (
    <div className="space-y-6">
      
      <h1 className="text-3xl font-bold text-gray-800">
        Dashboard Financiero
      </h1>

      <Formulario onSubmit={handleSubmit} />

      {loading && (
        <div className="text-center text-blue-600 animate-pulse">
          Analizando datos...
        </div>
      )}

      {datos && <GraficoFinanzas data={datos} />}

      {kpis && <KPICards data={kpis} />}

      {analisis && <AnalisiaIA analisis={analisis} datos={datos} kpis={kpis} />}

    </div>
  );
};

export default Home;