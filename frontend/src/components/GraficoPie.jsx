<div className="w-full h-[300px]">
  <ResponsiveContainer width="100%" height="100%">
    <PieChart>
      <Pie data={chartData} dataKey="value" nameKey="name" outerRadius={80} />
      <Tooltip />
    </PieChart>
  </ResponsiveContainer>
</div>