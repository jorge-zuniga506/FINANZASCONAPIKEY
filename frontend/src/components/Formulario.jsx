import { useState } from "react";

const Formulario = ({ onSubmit }) => {
  const [form, setForm] = useState({
    ingresos: 500000,
    costos: 300000,
    gastos: 80000,
    utilidad_neta: 70000,
    activos_corrientes: 200000,
    pasivos_corrientes: 100000,
    deuda_total: 150000,
    patrimonio: 250000
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: Number(e.target.value) });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md animate-fadeIn">
      <h3 className="text-lg font-semibold mb-4">Ingresar Datos</h3>

      <div className="grid grid-cols-2 gap-4">
        {Object.keys(form).map((key) => (
          <div key={key}>
            <label className="text-sm text-gray-600 capitalize">
              {key.replace("_", " ")}
            </label>

            <input
              type="number"
              name={key}
              value={form[key]}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>
        ))}
      </div>

      <button
        onClick={() => onSubmit(form)}
        className="
          mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg
          transition duration-300
          hover:bg-blue-700 hover:scale-105
          active:scale-95
        "
      >
        Analizar
      </button>
    </div>
  );
};

export default Formulario;