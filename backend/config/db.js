// Simulación, no usamos DB real
const getConnection = async () => {
  return true;
};

module.exports = { getConnection };