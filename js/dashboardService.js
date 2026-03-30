const dashboardService = (function(){

return{

//Total Numbers of employees,active,inactive,and departments 
getSummary(){

const employees = employeeService.getAll();

const total = employees.length;
const active = employees.filter(e=>e.status==="Active").length;
const inactive = employees.filter(e=>e.status==="Inactive").length;

const departments = new Set(employees.map(e=>e.department)).size;

return {total,active,inactive,departments};

},

// Department Breakdown Data
getDepartmentBreakdown(){

const employees = employeeService.getAll();

const result = {};

employees.forEach(emp=>{
result[emp.department] = (result[emp.department] || 0) + 1;
});

return result;

},

// Recent 5 Employees Data
getRecentEmployees(n){

const employees = employeeService.getAll();

return [...employees]
.sort((a,b)=>b.id-a.id)
.slice(0,n);

}

};

})();

module.exports=dashboardService;