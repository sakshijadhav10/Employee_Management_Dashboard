//tests/authService.test.js
let store = {};

global.localStorage = {
  getItem: jest.fn((key) => store[key] || null),
  setItem: jest.fn((key, value) => {
    store[key] = value;
  }),
  clear: jest.fn(() => {
    store = {};
  })
};

global.sessionStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn()
};

const authService = require("../js/authService");

beforeEach(() => {
  store = {};
  jest.clearAllMocks();
});

test("signup success", () => {
  const res = authService.signup("admin", "admin123");
  expect(res.success).toBe(true);
});

test("signup duplicate username", () => {
  authService.signup("admin", "admin123");
  const res = authService.signup("admin", "admin123");
  expect(res.success).toBe(false);
});

test("login success", () => {
  authService.signup("admin", "admin123");
  const res = authService.login("admin", "admin123");
  expect(res.success).toBe(true);
});

test("login failure", () => {
  const res = authService.login("wrong", "wrong");
  expect(res.success).toBe(false);
});

test("logout clears session", () => {
  authService.logout();
  expect(sessionStorage.removeItem).toHaveBeenCalled();
});