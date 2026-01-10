// User model
class User {
    constructor(name, email, password) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.createdAt = new Date();
    }
    
    validateEmail() {
        return this.email.includes('@');
    }
}
module.exports = User;
