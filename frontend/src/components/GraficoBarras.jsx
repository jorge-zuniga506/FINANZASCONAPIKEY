<div className="w-full h-[300px]">
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={chartData}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="valor" />
    </BarChart>
  </ResponsiveContainer>
</div>