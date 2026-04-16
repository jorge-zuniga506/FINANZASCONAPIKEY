import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const GraficoFinanzas = ({ data }) => {
  const chartData = [
    { name: "Ingresos", valor: data.ingresos },
    { name: "Costos", valor: data.costos },
    { name: "Gastos", valor: data.gastos }
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="mb-4 font-semibold">📊 Gráfico Financiero</h3>

      <div style={{ width: '100%', height: 400 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="valor" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default GraficoFinanzas;