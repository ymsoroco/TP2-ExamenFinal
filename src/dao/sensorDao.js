class SensorDao {
  constructor() {
    this.sensores = [];
    this.alertas = [];
  }

  guardarSensor(lectura) {
    const indice = this.sensores.findIndex((sensor) => sensor.id === lectura.id);

    if (indice === -1) {
      this.sensores.push(lectura);
      return;
    }

    this.sensores[indice] = lectura;
  }

  listarSensores() {
    return this.sensores;
  }

  guardarAlerta(alerta) {
    this.alertas.push(alerta);
  }
}

export default SensorDao;
