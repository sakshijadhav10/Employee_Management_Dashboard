const employeeService = require("../js/employeeService");

let mockData;

beforeEach(() => {
  mockData = [
    {
      id: 1,
      firstName: "A",
      lastName: "B",
      email: "a@test.com",
      department: "Engineering",
      status: "Active",
      salary: 50000,
      joinDate: "2022-01-01"
    },
    {
      id: 2,
      firstName: "C",
      lastName: "D",
      email: "c@test.com",
      department: "HR",
      status: "Inactive",
      salary: 40000,
      joinDate: "2021-01-01"
    }
  ];

  global.storageService = {
    getAll: jest.fn(() => mockData),
    getById: jest.fn(id => mockData.find(e => e.id === id)),
    add: jest.fn(emp => mockData.push(emp)),
    update: jest.fn((id, data) => {
      const i = mockData.findIndex(e => e.id === id);
      mockData[i] = { ...mockData[i], ...data };
    }),
    remove: jest.fn(id => {
      mockData = mockData.filter(e => e.id !== id);
    }),
    nextId: jest.fn(() => 3)
  };
});

test("add employee", () => {
  employeeService.add({ firstName: "X" });
  expect(storageService.add).toHaveBeenCalled();
});

test("update employee", () => {
  employeeService.update(1, { firstName: "Updated" });
  expect(mockData[0].firstName).toBe("Updated");
});

test("remove employee", () => {
  employeeService.remove(1);
  expect(mockData.length).toBe(1);
});

test("search employee", () => {
  const result = employeeService.search("a");
  expect(result.length).toBeGreaterThan(0);
});

test("filter by department", () => {
  const result = employeeService.filterByDepartment("Engineering");
  expect(result.length).toBe(1);
});

test("filter by status", () => {
  const result = employeeService.filterByStatus("active");
  expect(result.length).toBe(1);
});

test("sort by salary asc", () => {
  const result = employeeService.sortBy("salary", "asc");
  expect(result[0].salary).toBeLessThan(result[1].salary);
});