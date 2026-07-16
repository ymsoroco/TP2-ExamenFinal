import express from "express";
import swaggerUi from "swagger-ui-express";
import sensorRoutes from "./src/routes/sensorRoutes.js";
import swaggerSpec from "./src/config/swagger.js";

const app = express();
const PORT = 8000;

app.use(express.json());

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(sensorRoutes);

app.use((req, res) => {
  res.status(404).json({
    errorMsg: "Ruta no encontrada",
  });
});

app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      errorMsg: "JSON invalido",
    });
  }

  res.status(error.status || 400).json({
    errorMsg: error.message,
  });
});

app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});
