let employees = [
  { id: 1, name: "Aung Aung", department: "IT", salary: 1200, active: true },
  { id: 2, name: "Su Su", department: "HR", salary: 900, active: true },
  {
    id: 3,
    name: "Kyaw Kyaw",
    department: "Finance",
    salary: 1500,
    active: false,
  },
  {
    id: 4,
    name: "Mya Mya",
    department: "Marketing",
    salary: 1100,
    active: true,
  },
  { id: 5, name: "Zaw Zaw", department: "IT", salary: 1400, active: true },
  { id: 6, name: "Thida", department: "HR", salary: 950, active: false },
  { id: 7, name: "Min Min", department: "Finance", salary: 1600, active: true },
  {
    id: 8,
    name: "May Thu",
    department: "Marketing",
    salary: 1000,
    active: true,
  },
  { id: 9, name: "Ko Ko", department: "IT", salary: 1350, active: false },
  { id: 10, name: "Hnin Yu", department: "HR", salary: 980, active: true },
  { id: 11, name: "Ye Lin", department: "Finance", salary: 1700, active: true },
  {
    id: 12,
    name: "Cherry",
    department: "Marketing",
    salary: 1050,
    active: false,
  },
];

// Add Employee
function addEmployee(name, department, salary) {
  employees.push({
    id: employees.length + 1,
    name: name,
    department: department,
    salary: salary,
    active: false,
  });
}
addEmployee("Mg Mg", "IT", 1800);
console.log("Add Employee:", employees);

// Search Employee
function searchEmployee(search) {
  return employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase()),
  );
}
console.log("Search Employee:", searchEmployee("kyaw kyaw"));

// Filter by department
function filterByDepart(department) {
  return employees.filter((employee) =>
    employee.department.toLowerCase().includes(department.toLowerCase()),
  );
}
console.log("Filter By Department:", filterByDepart("It"));

// Increase Salary
function increaseSalary(percent) {
  employees.forEach(function (employee) {
    employee.salary += employee.salary * (percent / 100);
  });

  return employees;
}
increaseSalary(10);
console.log("After 10% salary increase:", employees);

// Calculate Total Salary
function calculateTotalSalary() {
  return employees.reduce((total, employee) => total + employee.salary, 0);
}
console.log("Total Salary:", calculateTotalSalary());

// Filter Active Employees
function filterActiveEmployees() {
  return employees.filter((employee) => employee.active === true);
}
console.log("Filter Active Employees:", filterActiveEmployees());
//Find Highest Salary Employee
function highestSalaryEmployee() {
  let highest = employees[0];

  employees.forEach(function (employee) {
    if (employee.salary > highest.salary) {
      highest = employee;
    }
  });

  return highest;
}
console.log("Highest Salary Employee", highestSalaryEmployee());

//Delete employee
function deleteEmployee(id) {
  return employees.filter((employee) => employee.id !== id);
}
console.log("Delete Employee:", deleteEmployee(5));
