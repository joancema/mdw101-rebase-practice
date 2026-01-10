// Authentication Service
const User = require('./user');

class AuthService {
    constructor() {
        this.users = [];
    }
    
    register(name, email, password) {
        const user = new User(name, email, password);
        this.users.push(user);
        return user;
    }
}
module.exports = AuthService;
