const swaggerSpec = {
  openapi: "3.0.0",
  info: {
    title: "TP2 - Sistema de monitoreo de sensores IoT",
    version: "1.0.0",
  },
  servers: [
    {
      url: "http://localhost:8000",
    },
  ],
  paths: {
    "/lecturas": {
      post: {
        summary: "Registrar lectura",
        description: "Registra una lectura y actualiza la ultima lectura del sensor.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/LecturaRequest",
              },
              example: {
                id: "SEN4A9X1",
                tipo: "TEMPERATURA",
                valor: 32.5,
                timestamp: "2025-12-01T18:30:00Z",
              },
            },
          },
        },
        responses: {
          201: {
            description: "Lectura registrada",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/LecturaResponse",
                },
              },
            },
          },
          400: {
            description: "Error de validacion",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
    },
    "/sensores": {
      get: {
        summary: "Listar sensores",
        description: "Lista todos los sensores con su ultima lectura registrada.",
        responses: {
          200: {
            description: "Listado de sensores",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/Sensor",
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      LecturaRequest: {
        type: "object",
        required: ["id", "tipo", "valor", "timestamp"],
        properties: {
          id: {
            type: "string",
            pattern: "^[A-Za-z0-9]{8}$",
            example: "SEN4A9X1",
          },
          tipo: {
            type: "string",
            enum: ["TEMPERATURA", "HUMEDAD", "CO2"],
            example: "TEMPERATURA",
          },
          valor: {
            type: "number",
            example: 32.5,
          },
          timestamp: {
            type: "string",
            example: "2025-12-01T18:30:00Z",
          },
        },
      },
      LecturaResponse: {
        allOf: [
          {
            $ref: "#/components/schemas/Sensor",
          },
          {
            type: "object",
            properties: {
              alerta: {
                type: "string",
                nullable: true,
                example: "TEMPERATURA alta",
              },
            },
          },
        ],
      },
      Sensor: {
        type: "object",
        properties: {
          id: {
            type: "string",
            example: "SEN4A9X1",
          },
          tipo: {
            type: "string",
            example: "TEMPERATURA",
          },
          valor: {
            type: "number",
            example: 32.5,
          },
          timestamp: {
            type: "string",
            example: "2025-12-01T18:30:00Z",
          },
        },
      },
      ErrorResponse: {
        type: "object",
        properties: {
          errorMsg: {
            type: "string",
            example: "id debe tener exactamente 8 caracteres alfanumericos",
          },
        },
      },
    },
  },
};

export default swaggerSpec;
