const TIPOS_VALIDOS = ["TEMPERATURA", "HUMEDAD", "CO2"];

const regex = {
  id: /^[A-Za-z0-9]{8}$/,
  numero: /^-?\d+(\.\d+)?$/,
};

class SensorModel {
  static crearLectura(datos) {
    this.validarLectura(datos);

    return {
      id: datos.id,
      tipo: datos.tipo,
      valor: Number(datos.valor),
      timestamp: datos.timestamp,
    };
  }

  static validarLectura(datos) {
    if (!datos || typeof datos !== "object") {
      this.lanzarError("El cuerpo de la solicitud es obligatorio");
    }

    if (!regex.id.test(String(datos.id ?? ""))) {
      this.lanzarError("id debe tener exactamente 8 caracteres alfanumericos");
    }

    if (!TIPOS_VALIDOS.includes(datos.tipo)) {
      this.lanzarError("tipo debe ser TEMPERATURA, HUMEDAD o CO2");
    }

    if (!regex.numero.test(String(datos.valor ?? ""))) {
      this.lanzarError("valor debe ser un numero valido");
    }

    if (typeof datos.timestamp !== "string") {
      this.lanzarError("timestamp debe ser string");
    }
  }

  static calcularAlerta(lectura) {
    if (lectura.tipo === "TEMPERATURA" && lectura.valor > 35) {
      return "TEMPERATURA alta";
    }

    if (lectura.tipo === "HUMEDAD" && lectura.valor < 20) {
      return "HUMEDAD baja";
    }

    if (lectura.tipo === "CO2" && lectura.valor > 1000) {
      return "CO2 alto";
    }

    return null;
  }

  static lanzarError(message) {
    const error = new Error(message);
    error.status = 400;
    throw error;
  }
}

export default SensorModel;
