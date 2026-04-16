const KPIs = ({ data }) => {
  return (
    <div>
      <h3>KPIs</h3>

      {Object.keys(data).map((key) => (
        <div key={key}>
          <strong>{key}</strong>:
          {data[key].valor.toFixed(2)} ({data[key].estado})
        </div>
      ))}
    </div>
  );
};

export default KPIs;