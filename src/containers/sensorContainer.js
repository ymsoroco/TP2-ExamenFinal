import SensorController from "../controllers/sensorController.js";
import SensorDao from "../dao/sensorDao.js";
import SensorService from "../services/sensorService.js";

const sensorDao = new SensorDao();
const sensorService = new SensorService(sensorDao);
const sensorController = new SensorController(sensorService);

export default sensorController;
