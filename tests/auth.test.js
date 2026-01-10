// Authentication Tests
const AuthService = require('../src/auth/authService');

describe('AuthService', () => {
    let auth;
    
    beforeEach(() => {
        auth = new AuthService();
    });
    
    test('should register a new user', () => {
        const user = auth.register('John', 'john@test.com', 'pass123');
        expect(user.email).toBe('john@test.com');
    });
    
    test('should login with valid credentials', () => {
        auth.register('John', 'john@test.com', 'pass123');
        const result = auth.login('john@test.com', 'pass123');
        expect(result.success).toBe(true);
    });
});
