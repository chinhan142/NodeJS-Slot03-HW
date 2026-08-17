const Employee = require('../models/Employee');
const AppError = require('../utils/AppError');

const getEmployees = (req, res, next) => {
  try {
    const employees = Employee.getAll();
    res.status(200).json(employees);
  } catch (err) {
    next(err);
  }
};

const getEmployeeById = (req, res, next) => {
  try {
    const employee = Employee.findById(req.params.id);
    if (!employee) {
      return next(new AppError('Không tìm thấy nhân viên', 404));
    }
    res.status(200).json(employee);
  } catch (err) {
    next(err);
  }
};

const createEmployee = (req, res, next) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return next(new AppError('Bắt buộc phải có name và email', 400));
    }

    const existingEmployee = Employee.findByEmail(email);
    if (existingEmployee) {
      return next(new AppError('Email đã tồn tại', 409));
    }

    const newEmployee = Employee.create({ name, email });
    res.status(201).json(newEmployee);
  } catch (err) {
    next(err);
  }
};

const uploadAvatar = (req, res, next) => {
  try {
    const employee = Employee.findById(req.params.id);
    if (!employee) {
      return next(new AppError('Không tìm thấy nhân viên', 404));
    }

    if (!req.file) {
      return next(new AppError('Vui lòng chọn file ảnh để upload', 400));
    }

    const avatarUrl = `/uploads/${req.file.filename}`;
    const updatedEmployee = Employee.updateAvatar(req.params.id, avatarUrl);

    res.status(200).json({
      message: 'Cập nhật ảnh đại diện thành công',
      employee: updatedEmployee
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getEmployees,
  getEmployeeById,
  createEmployee,
  uploadAvatar
};
