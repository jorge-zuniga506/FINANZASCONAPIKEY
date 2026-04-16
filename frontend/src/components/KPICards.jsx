const KPICards = ({ data }) => {
  if (!data) return null;

  const getColor = (estado) => {
    if (estado === "verde") return "bg-green-100 text-green-700";
    if (estado === "amarillo") return "bg-yellow-100 text-yellow-700";
    return "bg-red-100 text-red-700";
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {Object.keys(data).map((key, i) => (
        <div
          key={key}
          className="
            bg-white p-5 rounded-xl shadow
            transform transition duration-300
            hover:scale-105 hover:shadow-xl
            animate-fadeIn
          "
          style={{ animationDelay: `${i * 0.1}s` }}
        >
          <h4 className="text-gray-500 text-sm uppercase">{key}</h4>

          <div className="flex justify-between items-center mt-3">
            <span className="text-2xl font-bold text-gray-800">
              {data[key].valor.toFixed(2)}
            </span>

            <span className={`px-3 py-1 rounded-full text-sm ${getColor(data[key].estado)}`}>
              {data[key].estado}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KPICards;