<div className="w-full h-[300px]">
  <ResponsiveContainer width="100%" height="100%">
    <LineChart data={chartData}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Line dataKey="valor" />
    </LineChart>
  </ResponsiveContainer>
</div>