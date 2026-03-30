
const dashboardService = require("../js/dashboardService");

beforeEach(() => {
  global.employeeService = {
    getAll: jest.fn(() => [
      { id: 1, department: "HR", status: "Active" },
      { id: 2, department: "HR", status: "Inactive" },
      { id: 3, department: "Engineering", status: "Active" }
    ])
  };
});

test("getSummary", () => {
  const result = dashboardService.getSummary();

  expect(result.total).toBe(3);
  expect(result.active).toBe(2);
  expect(result.inactive).toBe(1);
  expect(result.departments).toBe(2);
});

test("department breakdown", () => {
  const result = dashboardService.getDepartmentBreakdown();

  expect(result.HR).toBe(2);
  expect(result.Engineering).toBe(1);

});

test("recent employees", () => {
  const result = dashboardService.getRecentEmployees(2);

  expect(result.length).toBe(2);
  expect(result[0].id).toBeGreaterThan(result[1].id);
});