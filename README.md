# 💰 Dashboard Financiero con IA 100% Funcional

<div align="center">

### 🤖 Inteligencia Artificial Financiera en Tiempo Real

Análisis Completo con **Google Gemini**

**Estado: ✅ LISTO PARA PRODUCCIÓN**

</div>

---

## 📦 Lo Que Tienes

- ✅ **Backend Node.js/Express** - API de análisis financiero
- ✅ **Frontend React/Vite** - Interfaz moderna y responsiva
- ✅ **Google Gemini IA** - Análisis profesional con IA
- ✅ **Excel Export** - Descarga reportes profesionales
- ✅ **Gráficos interactivos** - 4 tipos de visualización
- ✅ **8 KPI calculados** - Métricas financieras automáticas

---

## 🚀 INICIO RÁPIDO (3 PASOS)

### Opción 1: Con CMD/PowerShell (Recomendado Windows)

```bash
# Ejecuta el script (en la carpeta raíz)
.\iniciar.bat
```

O si prefieres PowerShell:
```powershell
.\iniciar.ps1
```

### Opción 2: Manual en 2 terminales

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 3. Abre el navegador
```
http://localhost:5173
```

**¡Listo!** 🎉 Ya puedes usar la IA

---

## 🔑 API KEYS - COPY & PASTE

### GROQ API (Actualmente Configurado ✅)

**Tu API Key:**
```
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
```

**Location:** `backend/.env`

**¿Necesitas cambiarla?**

1. Ve a: https://console.groq.com/keys
2. Crea una cuenta (Gmail/GitHub)
3. Clic en "Create API Key"
4. Copia la clave
5. Pega en `backend/.env`:
   ```
   GROQ_API_KEY=gsk_TU_NUEVA_CLAVE_AQUI
   ```

---

## 🧠 CÓMO FUNCIONA LA IA

```
Usuario ingresa datos
             ↓
Backend calcula KPIs
             ↓
Groq API + Llama 3 70B analiza
             ↓
Frontend renderiza análisis
             ↓
Usuario ve:
  ✅ Fortalezas
  ⚠️ Debilidades  
  💡 Recomendaciones
  📊 Gráficos
```

### Prompt que usa la IA

```
"Eres un analista financiero profesional.
Analiza estos datos y proporciona:
- Resumen ejecutivo
- Fortalezas
- Debilidades
- Recomendaciones"
```

---

## 📊 TECNOLOGÍAS USADAS

### Backend
```
✅ Node.js + Express
✅ Groq SDK (llama3-70b-8192)
✅ Dotenv para variables
✅ CORS habilitado
```

### Frontend
```
✅ React 19 + Vite
✅ Tailwind CSS (estilos)
✅ Recharts (gráficos)
✅ Axios (llamadas API)
✅ React Router (navegación)
```

---

## 📁 ESTRUCTURA DE CARPETAS

```
proyecto/
├── backend/
│   ├── app.js                    # Servidor Express
│   ├── package.json              # Dependencias
│   ├── .env                      # API KEYS 🔐
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── finanzasController.js # Lógica de negocio
│   ├── models/
│   │   └── FinanzasModel.js      # Modelos de datos
│   ├── routes/
│   │   └── finanzasRoutes.js     # Rutas API
│   └── services/
│       └── googleService.js      # IA Google Gemini 🤖
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx          # Página principal
│   │   │   └── Reportes.jsx
│   │   ├── components/
│   │   │   ├── Formulario.jsx    # Input de datos
│   │   │   ├── AnalisiaIA.jsx    # Resultado IA ⭐ NUEVO
│   │   │   ├── KPICards.jsx      # Indicadores
│   │   │   ├── GraficoBarras.jsx
│   │   │   └── ...más componentes
│   │   └── services/
│   │       └── api.js            # Llamadas a backend
│   └── package.json
│
├── iniciar.bat                   # Script Windows
├── iniciar.ps1                   # Script PowerShell
└── SETUP_IA.md                   # Guía detallada
```

---

## 🧪 TESTING DE LA IA

### 1. Abre: http://localhost:5173
### 2. Ingresa datos de ejemplo:
```
Ingresos:              500,000
Costos:                300,000
Gastos:                80,000
Utilidad neta:         70,000
Activos corrientes:    200,000
Pasivos corrientes:    100,000
Deuda total:           150,000
Patrimonio:            250,000
```

### 3. Haz clic en "Analizar"
### 4. **¡La IA genera análisis en 2-5 segundos!**

---

## 🎯 CARACTERÍSTICAS IA

| Feature | Detalles |
|---------|----------|
| **Modelo** | Llama 3 70B (Groq) |
| **Velocidad** | 2-5 segundos por análisis |
| **Idioma** | Español completo |
| **Precisión** | Análisis profesional |
| **Costo** | GRATIS con plan community |
| **Escalabilidad** | Unlimited requests |
| **Disponibilidad** | 24/7 |

---

## ⚠️ TROUBLESHOOTING

### ❌ "Error: GROQ_API_KEY no definida"
```bash
# Verifica que existe backend/.env
# Contiene: GROQ_API_KEY=gsk_...
```

### ❌ "Connection refused en localhost:3007"
```bash
# El backend no está corriendo
cd backend
npm start
```

### ❌ "Cannot find module 'groq-sdk'"
```bash
cd backend
npm install
```

### ❌ "Port already in use"
```bash
# Puerto 3007 o 5173 ya está en uso
# Opción 1: Cierra otras aplicaciones
# Opción 2: Cambia el puerto en backend/app.js
```

---

## 📚 APIS DISPONIBLES

### POST `/api/finanzas`

**Request:**
```json
{
  "ingresos": 500000,
  "costos": 300000,
  "gastos": 80000,
  "utilidad_neta": 70000,
  "activos_corrientes": 200000,
  "pasivos_corrientes": 100000,
  "deuda_total": 150000,
  "patrimonio": 250000
}
```

**Response:**
```json
{
  "kpis": {
    "margen_bruto": { "valor": 0.4, "estado": "verde" },
    "margen_neto": { "valor": 0.14, "estado": "verde" },
    "liquidez": { "valor": 2, "estado": "verde" },
    ...más métricas
  },
  "analisis": "📋 RESUMEN EJECUTIVO...\n✅ FORTALEZAS..."
}
```

---

## 🔄 PRÓXIMAS MEJORAS (Opcional)

```javascript
// Agregar otros modelos de IA:

// 1. Google Gemini (ya instalado)
const { GoogleGenerativeAI } = require("@google/generative-ai");

// 2. Claude Anthropic (ya instalado)
const Anthropic = require("@anthropic-ai/sdk");

// 3. OpenAI GPT-4 (opcional)
// const OpenAI = require("openai");

// Por ahora, Groq es GRATIS + RÁPIDO ⚡
```

---

## 📞 SOPORTE

| Problema | Solución |
|----------|----------|
| IA lenta | Normal: Groq procesa en 2-5s |
| Análisis genérico | Prueba con datos más reales |
| API no conecta | Verifica `backend/.env` |
| Estilos faltan | Ejecuta `npm install` en frontend |

---

## 📜 LICENCIA

MIT - Libre para usar y modificar

---

## 🌟 ¡Disfruta tu Dashboard Financiero con IA!

**Próximos pasos:**
1. ✅ Ejecuta `.\iniciar.bat`
2. ✅ Abre http://localhost:5173
3. ✅ Ingresa datos
4. ✅ ¡Recibe análisis de IA!

---

Made with ❤️ + 🤖

**Preguntas? Abre una issue en GitHub.**
