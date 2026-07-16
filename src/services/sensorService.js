import SensorModel from "../models/Sensor.js";

class SensorService {
  constructor(sensorDao) {
    this.sensorDao = sensorDao;
  }

  registrarLectura(datos) {
    const lectura = SensorModel.crearLectura(datos);
    const alerta = SensorModel.calcularAlerta(lectura);
    const lecturaConAlerta = { ...lectura, alerta };

    this.sensorDao.guardarSensor(lectura);

    if (alerta !== null) {
      this.sensorDao.guardarAlerta(lecturaConAlerta);
    }

    return lecturaConAlerta;
  }

  listarSensores() {
    return this.sensorDao.listarSensores();
  }
}

export default SensorService;
