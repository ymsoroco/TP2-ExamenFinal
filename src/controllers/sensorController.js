class SensorController {
  constructor(sensorService) {
    this.sensorService = sensorService;
  }

  registrarLectura = (req, res, next) => {
    try {
      const lectura = this.sensorService.registrarLectura(req.body);
      res.status(201).json(lectura);
    } catch (error) {
      next(error);
    }
  };

  listarSensores = (req, res, next) => {
    try {
      const sensores = this.sensorService.listarSensores();
      res.status(200).json(sensores);
    } catch (error) {
      next(error);
    }
  };
}

export default SensorController;
