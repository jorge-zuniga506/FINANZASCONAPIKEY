const express = require("express");
const router = express.Router();

const { analizarFinanzas, descargarExcel } = require("../controllers/finanzasController");

router.post("/finanzas", analizarFinanzas);
router.post("/descargar-excel", descargarExcel);

module.exports = router;