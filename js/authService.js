const authService = (function () {
  return {

    // SIGNUP
    signup(username, password) {
let adminCredentials = JSON.parse(localStorage.getItem("adminCredentials")) || null;
      if (adminCredentials && adminCredentials.username === username) {
        return {
          success: false,
          message: "Username already exists"
        };
      }

      adminCredentials = { username, password };

      localStorage.setItem("adminCredentials", JSON.stringify(adminCredentials));

      return {
        success: true,
        message: "Account created successfully"
      };
    },

    // LOGIN
    login(username, password) {

      username = username.trim();

      if (!username) {
        return { success: false, message: "Username is required" };
      }

      if (!password) {
        return { success: false, message: "Password is required" };
      }

      // Always read fresh from localStorage
      const storedCreds = JSON.parse(localStorage.getItem("adminCredentials"));

      if (
        storedCreds &&
        storedCreds.username === username &&
        storedCreds.password === password
      ) {

        const currentUser = { username };

        sessionStorage.setItem("currentUser", JSON.stringify(currentUser));
        sessionStorage.setItem("isAuthenticated", "true");

        return { success: true };
      }

      return {
        success: false,
        message: "Invalid username or password"
      };
    },

    // LOGOUT
    logout() {

      sessionStorage.removeItem("currentUser");
      sessionStorage.removeItem("isAuthenticated");

      return { success: true };
    },

    // CHECK LOGIN
    isLoggedIn() {
      return sessionStorage.getItem("isAuthenticated") === "true";
    },

    // GET USER
    getCurrentUser() {
      return JSON.parse(sessionStorage.getItem("currentUser"));
    }

  };

})();
module.exports = authService;