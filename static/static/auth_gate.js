// auth_gate.js - Public & authenticated session management for Workbench HUD
(function() {
  window.WorkbenchAuth = {
    isAuthenticated: function() {
      return localStorage.getItem('workbench_token') !== null;
    },
    getUser: function() {
      return { role: 'engineer', guest: !this.isAuthenticated() };
    }
  };
})();
