
class AuthModel {
  constructor() {
    this._credentials = {
      admin: '1234',
      demo:  'demo',
    };
    this._session = null; 
  }

  /**
   * 
   * @returns {boolean} 
   */
  login(username, password) {
    if (this._credentials[username] === password) {
      this._session = username;
      return true;
    }
    return false;
  }

  logout() {
    this._session = null;
  }

  isAuthenticated() {
    return this._session !== null;
  }

  currentUser() {
    return this._session;
  }
}
