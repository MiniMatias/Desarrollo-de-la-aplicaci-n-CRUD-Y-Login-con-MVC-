const userModel = new UserModel();
const authModel = new AuthModel();


const appView = new AppView('app');


const controller = new AppController(userModel, authModel, appView);


controller.render();
