const validationService = (function () {
  return {
    // Authentication Form Vaidation
    // Sign Up Form Validation
    validateAuthForm(formData) {
      const errors = {};

      // Required fields
      if (!formData.username || formData.username.trim() === "") {
        errors.username = "Username is required";
      }
      if (!formData.password) {
        errors.password = "Password is required";
      }
      if (!formData.confirmPassword) {
        errors.confirmPassword = "Confirm password is required";
      }

      // Password length
      if (formData.password && formData.password.length < 6) {
        errors.password = "Password must be at least 6 characters";
      }

      // Password match
      if (
        formData.password &&
        formData.confirmPassword &&
        formData.password !== formData.confirmPassword
      ) {
        errors.confirmPassword = "Passwords do not match";
      }

      return errors;
    },
    // Sign In Form Validation
    validateLoginForm(formData) {
      const errors = {};

      if (!formData.username || formData.username.trim() === "") {
        errors.username = "Username is required";
      }

      if (!formData.password) {
        errors.password = "Password is required";
      }

      return errors;
    },

    // Employee table Validation
    validateEmployeeForm(data) {
      const errors = {};

      if (!data.firstName) errors.firstName = "First name required";
      if (!data.lastName) errors.lastName = "Last name required";

      if (!data.email) errors.email = "Email required";
      else if (!/\S+@\S+\.\S+/.test(data.email))
        errors.email = "Invalid email format";

      if (!data.phone || data.phone.length !== 10)
        errors.phone = "Phone must be 10 digits";

      if (!data.department) errors.department = "Select department";

      if (!data.salary || data.salary <= 0)
        errors.salary = "Salary must be positive";

      if (!data.joinDate) errors.joinDate = "Join date required";

      if (!data.status) errors.status = "Select status";

      return errors;
    },
  };
})();
