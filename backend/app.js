require("dotenv").config({ path: __dirname + "/.env" });

const express = require("express");
const cors = require("cors");

const finanzasRoutes = require("./routes/finanzasRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", finanzasRoutes);

const PORT = process.env.PORT || 3007;

app.listen(PORT, () => {
  console.log(`\n🚀 Servidor Express iniciado...`);
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
  console.log(`🔑 Google Gemini: ${process.env.GOOGLE_API_KEY ? "✅ Configurada" : "❌ NO CONFIGURADA"}\n`);
});