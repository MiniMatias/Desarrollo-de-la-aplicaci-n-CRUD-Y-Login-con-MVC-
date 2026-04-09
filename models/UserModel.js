class UserModel {
  constructor() {
    this._users = [
      { id: 1, name: 'Ana Gómez',  email: 'ana@udla.com',  role: 'admin'  },
      { id: 2, name: 'Luis Pérez', email: 'luis@udla.com', role: 'editor' },
      { id: 3, name: 'Sofía Ruiz', email: 'sofia@udla.com',role: 'user'   },
    ];
    this._nextId = 4;
  }

  getAll() {
    return [...this._users];
  }

  getById(id) {
    return this._users.find(u => u.id === id) || null;
  }

  count() {
    return this._users.length;
  }

  countByRole(role) {
    return this._users.filter(u => u.role === role).length;
  }

  create(name, email, role) {
    const user = { id: this._nextId++, name, email, role };
    this._users.push(user);
    return user;
  }

  update(id, name, email, role) {
    const user = this.getById(id);
    if (!user) return false;
    user.name  = name;
    user.email = email;
    user.role  = role;
    return true;
  }

  delete(id) {
    const before = this._users.length;
    this._users = this._users.filter(u => u.id !== id);
    return this._users.length < before;
  }
}
