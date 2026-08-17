const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');
const { handleSingleUpload } = require('../middlewares/upload');

router.get('/', employeeController.getEmployees);
router.post('/', employeeController.createEmployee);
router.get('/:id', employeeController.getEmployeeById);
router.post('/:id/avatar', handleSingleUpload('avatar'), employeeController.uploadAvatar);

module.exports = router;
