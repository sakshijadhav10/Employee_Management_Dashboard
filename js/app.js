$(document).ready(function () {

  init();

  function init() {
    bindAuthEvents();
    if(authService.isLoggedIn()){
      $("#loginView").addClass("d-none");
      $("#signupView").addClass("d-none");
      $("#dashboardView").removeClass("d-none");
        $("body").removeClass("login-bg");
          $("body").addClass("app-bg");
          setLoggedUser();
      loadDashboard();
    }
  }

  function bindAuthEvents() {

    // SIGNUP
    $("#signupForm").submit(function (e) {

      e.preventDefault();

      const formData = {
        username: $("#signupUsername").val(),
  password: $("#signupPassword").val(),
  confirmPassword: $("#confirmPassword").val()
      };

      const errors = validationService.validateAuthForm(formData);

      if (Object.keys(errors).length > 0) {
        uiService.showInlineErrors(errors);
        return;
      }

      const result = authService.signup(formData.username, formData.password);

      if (!result.success) {
        uiService.showToast(result.message, "danger");
        return;
      }

      uiService.showToast("Signup successful", "success");

      $("#signupView").addClass("d-none");
      $("#loginView").removeClass("d-none");

    });


    // LOGIN
    $("#loginForm").submit(function (e) {

  e.preventDefault();

  const formData = {
    username: $("#loginUsername").val(),
    password: $("#loginPassword").val()
  };

  const errors = validationService.validateLoginForm(formData);

  if (Object.keys(errors).length > 0) {
    uiService.showInlineErrors(errors);
    return;
  }

  const result = authService.login(formData.username, formData.password);

  if (!result.success) {
    uiService.showToast(result.message, "danger");
    return;
  }

  $("#loginView").addClass("d-none");

  $("#dashboardView").removeClass("d-none");
  $("#mainNavbar").removeClass("d-none");
  $("body").removeClass("login-bg");
    $("body").addClass("app-bg");
  uiService.showToast("Signin successful", "success");
setLoggedUser();
  loadDashboard();

});
//Logout
$("#logoutBtn").click(function () {

    authService.logout();
  $("#loggedInUser").text("");
    $("#dashboardView").addClass("d-none");
    $("#loginView").removeClass("d-none");
   $("body").removeClass("app-bg");
  $("body").addClass("login-bg");
    uiService.showToast("Logged out successfully", "success");

});

    // PAGE TOGGLE
    $("#showSignup").click(function (e) {
      e.preventDefault();
      $("#loginView").addClass("d-none");
      $("#signupView").removeClass("d-none");
    });

    $("#showLogin").click(function (e) {
      e.preventDefault();
      $("#signupView").addClass("d-none");
      $("#loginView").removeClass("d-none");
    });

  }
function setLoggedUser(){
  const user=authService.getCurrentUser();

  if(user && user.username){
    $("#loggedInUser").text(user.username);
  }
}

  function loadDashboard() {

    const summary = dashboardService.getSummary();
    uiService.renderDashboardCards(summary);

    const employees = employeeService.getAll();
    uiService.renderEmployeeTable(employees);
    const dept = dashboardService.getDepartmentBreakdown();
uiService.renderDepartmentBreakdown(dept);

const recent = dashboardService.getRecentEmployees(5);
uiService.renderRecentEmployees(recent);
  }


  /* -----------------------------
     LOAD EMPLOYEES
  ------------------------------*/

  function loadEmployees() {

    const employees = employeeService.getAll();
    uiService.renderEmployeeTable(employees);

  }


  /* -----------------------------
     ADD EMPLOYEE BUTTON
  ------------------------------*/

$(document).on("click", "#addEmployeeBtnDashboard, #addEmployeeBtnTable,#addEmployeeBtnNavbar", function () {
  uiService.showModal("add");
});

  /* -----------------------------
     SAVE EMPLOYEE
  ------------------------------*/

  $("#employeeForm").submit(function (e) {

    e.preventDefault();

    const formData = {
      firstName: $("#firstName").val().trim(),
      lastName: $("#lastName").val().trim(),
      email: $("#email").val().trim(),
      phone: $("#phone").val().trim(),
      department: $("#department").val(),
      designation: $("#designation").val().trim(),
      salary: $("#salary").val(),
      joinDate: $("#joinDate").val(),
      status: $("#status").val()
    };

    const errors = validationService.validateEmployeeForm(formData);

    if (Object.keys(errors).length > 0) {
      uiService.showInlineErrors(errors);
      return;
    }

    const id = $("#employeeId").val();

    if (id) {
      employeeService.update(Number(id), formData);
      uiService.showToast("Employee updated", "success");
    } else {
      employeeService.add(formData);
      uiService.showToast("Employee added", "success");
    }

    $("#employeeModal").modal("hide");

    loadEmployees();
    
    loadDashboard();

  });


  /* -----------------------------
     VIEW EMPLOYEE
  ------------------------------*/

  $(document).on("click", ".view-btn", function () {

    const id = Number($(this).data("id"));

    const employee = employeeService.getById(id);

    uiService.showModal("view", employee);

  });


  /* -----------------------------
     EDIT EMPLOYEE
  ------------------------------*/

  $(document).on("click", ".edit-btn", function () {

    const id = Number($(this).data("id"));

    const employee = employeeService.getById(id);

    uiService.showModal("edit", employee);

  });


  /* -----------------------------
     DELETE EMPLOYEE
  ------------------------------*/

  let deleteId = null;

// Open Delete Modal
$(document).on("click", ".delete-btn", function () {

  deleteId = Number($(this).data("id"));

  const emp = employeeService.getById(deleteId);

  if (!emp) return; // safety check

  $("#deleteEmployeeName").text(emp.firstName + " " + emp.lastName);

  $("#deleteModal").modal("show");
});


// Confirm Delete
$("#confirmDeleteBtn").click(function () {

  if (!deleteId) return;

  employeeService.remove(deleteId);

  // Reset ID
  deleteId = null;

  $("#deleteModal").modal("hide");

  uiService.showToast("Employee deleted", "danger");

  loadEmployees();
  loadDashboard();

});


  /* -----------------------------
     SEARCH EMPLOYEE
  ------------------------------*/

  $("#searchInput").on("keyup", function () {

    const query = $(this).val().toLowerCase();

    const results = employeeService.search(query);

    uiService.renderEmployeeTable(results);

  });


  /* -----------------------------
     FILTER BY DEPARTMENT
  ------------------------------*/

  $("#departmentFilter").change(function () {

    const dept = $(this).val();

    const results = employeeService.filterByDepartment(dept);

    uiService.renderEmployeeTable(results);

  });


  /* -----------------------------
     FILTER BY STATUS
  ------------------------------*/
$("#statusFilter button").click(function () {

    // remove active from all
    $("#statusFilter button").removeClass("active");

    // add active to clicked button
    $(this).addClass("active");

    // get selected status
    const status = $(this).data("status");

    // call filter
    const results = employeeService.filterByStatus(status);

    // render table
    uiService.renderEmployeeTable(results);

});

//Sort Employee
$(document).on("click", ".sort-icon", function () {
// let sortDirection = {}; 
  const field = $(this).data("field");

  // toggle direction
  if (!window.sortDirection) window.sortDirection = {};

  window.sortDirection[field] =
    window.sortDirection[field] === "asc" ? "desc" : "asc";

  const direction = window.sortDirection[field];

  // RESET all icons first
  $(".sort-icon")
    .removeClass("bi-arrow-up bi-arrow-down")
    .addClass("bi-arrows-vertical");

    // CHANGE CURRENT ICON
  if (direction === "asc") {
    $(this)
      .removeClass("bi-arrows-vertical bi-arrow-down")
      .addClass("bi-arrow-up");
  } else {
    $(this)
      .removeClass("bi-arrows-vertical bi-arrow-up")
      .addClass("bi-arrow-down");
  }

  const sorted = employeeService.sortBy(field, direction);

  uiService.renderEmployeeTable(sorted);

});

});