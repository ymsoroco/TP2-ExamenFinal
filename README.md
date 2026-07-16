# TP2 - Sistema de monitoreo de sensores IoT

Backend REST con Node.js y Express. La persistencia se realiza unicamente con arrays en memoria encapsulados en DAO.

## Ejecutar

```bash
npm install
npm run dev
```

Servidor: `http://localhost:8000`

## Endpoints

La documentacion Swagger esta disponible en `GET /docs`.

### POST /lecturas

Registra una lectura. Si el sensor ya existe, actualiza su ultima lectura.

Request:

```json
{
  "id": "SEN4A9X1",
  "tipo": "TEMPERATURA",
  "valor": 32.5,
  "timestamp": "2025-12-01T18:30:00Z"
}
```

Respuesta `201 Created`:

```json
{
  "id": "SEN4A9X1",
  "tipo": "TEMPERATURA",
  "valor": 32.5,
  "timestamp": "2025-12-01T18:30:00Z",
  "alerta": null
}
```

Si corresponde una alerta, el campo `alerta` devuelve el mensaje:

```json
{
  "id": "SEN4A9X1",
  "tipo": "TEMPERATURA",
  "valor": 40,
  "timestamp": "2025-12-01T18:30:00Z",
  "alerta": "TEMPERATURA alta"
}
```

### GET /sensores

Lista todos los sensores con su ultima lectura.

Respuesta `200 OK`:

```json
[
  {
    "id": "SEN4A9X1",
    "tipo": "TEMPERATURA",
    "valor": 32.5,
    "timestamp": "2025-12-01T18:30:00Z"
  }
]
```

## Alertas

Las alertas se calculan al registrar lecturas:

- `TEMPERATURA`: alerta si `valor > 35`
- `HUMEDAD`: alerta si `valor < 20`
- `CO2`: alerta si `valor > 1000`

Si la alerta es distinta de `null`, se almacena internamente en memoria. No se implementa `GET /alertas`.

## Validaciones

- `id`: exactamente 8 caracteres alfanumericos.
- `tipo`: unicamente `TEMPERATURA`, `HUMEDAD` o `CO2`.
- `valor`: numero valido.
- `timestamp`: string.

## Errores

```json
{
  "errorMsg": "Descripcion del error"
}
```
