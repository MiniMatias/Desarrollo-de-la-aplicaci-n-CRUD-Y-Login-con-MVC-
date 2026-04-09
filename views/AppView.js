class AppView {
  /**
   * @param {string} rootId 
   */
  constructor(rootId) {
    this.root = document.getElementById(rootId);
  }

  render(html) {
    this.root.innerHTML = html;
  }

  getField(id) {
    return (document.getElementById(id)?.value ?? '').trim();
  }


  loginPage(error = '') {
    return `
      <div class="login-wrap">
        <div class="login-card">
          <h1 class="login-title">Iniciar sesión</h1>
          <p class="login-sub">Acceso requerido para ver el panel CRUD</p>

          ${error ? `<div class="error-msg">${error}</div>` : ''}

          <div class="field">
            <label for="f-user">Usuario</label>
            <input id="f-user" type="text" placeholder="Usuario" autocomplete="username" />
          </div>
          <div class="field">
            <label for="f-pass">Contraseña</label>
            <input id="f-pass" type="password" placeholder="Contraseña" autocomplete="current-password" />
          </div>

          <button class="btn-primary" id="btn-login">Iniciar sesión</button>
          <p class="hint">Prueba: admin / 1234 &nbsp;·&nbsp; demo / demo</p>
        </div>
      </div>`;
  }

  dashboardPage(users, session, totalAdmins) {
    const rows = users.length
      ? users.map(u => this._userRow(u)).join('')
      : `<tr><td colspan="5"><div class="empty">Sin usuarios registrados</div></td></tr>`;

    return `
      <!-- Barra superior -->
      <div class="topbar">
        <div class="topbar-brand">
          Panel de administración
        </div>
        <div class="topbar-user">
          <span>Hola, <strong>${session}</strong></span>
          <button class="btn-logout" id="btn-logout">Cerrar sesión</button>
        </div>
      </div>

        <!-- Métricas -->
        <div class="stats">
          <div class="stat-card">
            <div class="stat-label">Total usuarios</div>
            <div class="stat-val">${users.length}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Admins</div>
            <div class="stat-val">${totalAdmins}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Sesión activa</div>
            <div class="stat-val stat-session">${session}</div>
          </div>
        </div>

        <!-- Tabla CRUD -->
        <div>
          <div class="section-head">
            <h2 class="section-title">Usuarios</h2>
            <button class="btn-add" id="btn-create">+ Nuevo usuario</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Rol</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </div>

      </div>`;
  }

  _userRow(u) {
    return `
      <tr>
        <td class="td-muted">${u.id}</td>
        <td><span class="user-name">${u.name}</span></td>
        <td class="td-muted">${u.email}</td>
        <td><span class="role-badge role-${u.role}">${u.role}</span></td>
        <td>
          <button class="btn-edit" data-action="edit"   data-id="${u.id}">Editar</button>
          <button class="btn-del"  data-action="delete" data-id="${u.id}">Eliminar</button>
        </td>
      </tr>`;
  }

  /**
   * @param {object|null} user -
   * @returns {HTMLElement} 
   */
  modalForm(user = null) {
    const isEdit = user !== null;

    const overlay = document.createElement('div');
    overlay.className = 'modal-bg';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');

    overlay.innerHTML = `
      <div class="modal">
        <h2 class="modal-title">${isEdit ? 'Editar usuario' : 'Nuevo usuario'}</h2>

        <div class="field">
          <label for="f-name">Nombre</label>
          <input id="f-name" type="text"
            value="${isEdit ? user.name  : ''}"
            placeholder="Nombre completo" />
        </div>
        <div class="field">
          <label for="f-email">Email</label>
          <input id="f-email" type="email"
            value="${isEdit ? user.email : ''}"
            placeholder="correo@ejemplo.com" />
        </div>
        <div class="field">
          <label for="f-role">Rol</label>
          <select id="f-role">
            <option ${isEdit && user.role === 'admin'  ? 'selected' : ''}>admin</option>
            <option ${isEdit && user.role === 'editor' ? 'selected' : ''}>editor</option>
            <option ${!isEdit || user.role === 'user'  ? 'selected' : ''}>user</option>
          </select>
        </div>

        <div class="modal-actions">
          <button class="btn-cancel" id="btn-cancel">Cancelar</button>
          <button class="btn-save"   id="btn-save">
            ${isEdit ? 'Guardar cambios' : 'Crear usuario'}
          </button>
        </div>
      </div>`;

    this.root.appendChild(overlay);
    return overlay;
  }
}
