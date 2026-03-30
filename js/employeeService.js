const employeeService = (function(){

return{

//Get All Employees
getAll(){
return storageService.getAll();
},

// Get employees by id
getById(id){
return storageService.getById(id);
},

// Add Employee
add(data){
const id = storageService.nextId();
storageService.add({...data,id});
},

//Update Employee
update(id,data){
storageService.update(id,data);
},

//Delete Employee
remove(id){
storageService.remove(id);
},

// Search Employee by name or email
search(query){

query = query.toLowerCase();

return storageService.getAll().filter(emp =>
(emp.firstName + " " + emp.lastName).toLowerCase().includes(query)
||
emp.email.toLowerCase().includes(query)
);

},

//Filter Employee By Department
filterByDepartment(dept){

if(dept==="All") return storageService.getAll();

return storageService.getAll().filter(emp => emp.department === dept);

},

//Filter Employee By Status(active,inactive)
filterByStatus(status){

    if(status === "all") {
        return storageService.getAll();
    }

    return storageService.getAll().filter(e =>
        e.status.toLowerCase() === status
    );
},


// Filter all data
applyFilters(search,dept,status){

let data = storageService.getAll();

if(search){
data = this.search(search);
}

if(dept && dept!=="All"){
data = data.filter(e => e.department===dept);
}

if(status && status!=="All"){
data = data.filter(e => e.status===status);
}

return data;

},

//Sort Employee Data By their name,salary,joinDate
sortBy(field, direction) {

  const employees = [...storageService.getAll()]; // copy array

  return employees.sort((a, b) => {

    let valA, valB;

    
    if (field === "name") {
      valA = (a.firstName + " " + a.lastName).toLowerCase();
      valB = (b.firstName + " " + b.lastName).toLowerCase();
    }
    else if (field === "salary") {
      valA = Number(a.salary);
      valB = Number(b.salary);
    }
    else if (field === "joinDate") {
      valA = new Date(a.joinDate);
      valB = new Date(b.joinDate);
    }

    if (valA < valB) return direction === "asc" ? -1 : 1;
    if (valA > valB) return direction === "asc" ? 1 : -1;

    return 0;
  });
}

};

})();


module.exports=employeeService;