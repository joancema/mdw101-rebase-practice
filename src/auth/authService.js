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

    login(email, password) {
        const user = this.users.find(u => u.email === email);
        if (user && user.password === password) {
            return { success: true, user };
        }
        return { success: false, error: 'Invalid credentials' };
    }
