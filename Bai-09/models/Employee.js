let employees = [
  { id: 1, name: 'Nguyễn Văn Nam', email: 'nam.nguyen@company.com', avatarUrl: null },
  { id: 2, name: 'Trần Thị Lan', email: 'lan.tran@company.com', avatarUrl: null }
];

const getAll = () => {
  return employees;
};

const findById = (id) => {
  const numericId = Number(id);
  return employees.find(e => e.id === numericId);
};

const findByEmail = (email) => {
  return employees.find(e => e.email === email);
};

const create = (data) => {
  const newId = employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1;
  const newEmployee = {
    id: newId,
    name: data.name,
    email: data.email,
    avatarUrl: data.avatarUrl || null
  };
  employees.push(newEmployee);
  return newEmployee;
};

const updateAvatar = (id, avatarUrl) => {
  const employee = findById(id);
  if (employee) {
    employee.avatarUrl = avatarUrl;
    return employee;
  }
  return null;
};

module.exports = {
  getAll,
  findById,
  findByEmail,
  create,
  updateAvatar
};
