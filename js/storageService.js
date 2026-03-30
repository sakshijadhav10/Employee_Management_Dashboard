
const storageService = (function () {

  const STORAGE_KEY = "employees";

  //  Initialize data ONLY first time
  function init() {
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    }
  }

  function load() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  }

  function save(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  // call init once
  init();

  return {

    getAll() {
      return load();
    },

    getById(id) {
      return load().find(emp => emp.id === id);
    },

    add(employee) {
      const data = load();
      data.push(employee);
      save(data);
    },

    update(id, newData) {
      let data = load();

      data = data.map(emp =>
        emp.id === id ? { ...emp, ...newData } : emp
      );

      save(data);
    },

    remove(id) {
      let data = load();

      data = data.filter(emp => emp.id !== id);

      save(data);
    },

    nextId() {
      const data = load();

      return data.length
        ? Math.max(...data.map(e => e.id)) + 1
        : 1;
    }

  };

})();