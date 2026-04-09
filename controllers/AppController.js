
class AppController {
  /**
   * @param {UserModel} userModel
   * @param {AuthModel} authModel
   * @param {AppView}   view
   */
  constructor(userModel, authModel, view) {
    this.userModel = userModel;
    this.authModel = authModel;
    this.view      = view;
    this._enterHandler = null; 
  }

 
  render(error = '') {
    if (!this.authModel.isAuthenticated()) {
      this.view.render(this.view.loginPage(error));
      this._bindLogin();
    } else {
      const users    = this.userModel.getAll();
      const admins   = this.userModel.countByRole('admin');
      const session  = this.authModel.currentUser();
      this.view.render(this.view.dashboardPage(users, session, admins));
      this._bindDashboard();
    }
  }

 
  _bindLogin() {
    document.getElementById('btn-login')
      .addEventListener('click', () => this._login());

    this._enterHandler = (e) => { if (e.key === 'Enter') this._login(); };
    document.addEventListener('keydown', this._enterHandler);
  }

  _login() {
    
    document.removeEventListener('keydown', this._enterHandler);

    const username = this.view.getField('f-user');
    const password = this.view.getField('f-pass');

    if (this.authModel.login(username, password)) {
      this.render();                              
    } else {
      this.render('Usuario o contraseña incorrectos.'); 
    }
  }

  _logout() {
    this.authModel.logout();
    this.render();
  }

 
  _bindDashboard() {
    document.getElementById('btn-logout')
      .addEventListener('click', () => this._logout());

    document.getElementById('btn-create')
      .addEventListener('click', () => this._openModal(null));

    document.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.id, 10);
        if (btn.dataset.action === 'edit')   this._openModal(id);
        if (btn.dataset.action === 'delete') this._delete(id);
      });
    });
  }

  _openModal(id) {
    const user    = id !== null ? this.userModel.getById(id) : null;
    const overlay = this.view.modalForm(user);

    document.getElementById('btn-cancel')
      .addEventListener('click', () => overlay.remove());

    document.getElementById('btn-save')
      .addEventListener('click', () => this._save(id, overlay));
  }

  _save(id, overlay) {
    const name  = this.view.getField('f-name');
    const email = this.view.getField('f-email');
    const role  = this.view.getField('f-role');

    if (!name || !email) {
      alert('Nombre y email son obligatorios.');
      return;
    }

    if (id !== null) {
      this.userModel.update(id, name, email, role); // UPDATE
    } else {
      this.userModel.create(name, email, role);     // CREATE
    }

    overlay.remove();
    this.render(); // refrescar la vista
  }

  _delete(id) {
    if (!confirm('¿Seguro que deseas eliminar este usuario?')) return;
    this.userModel.delete(id);
    this.render();
  }
}
