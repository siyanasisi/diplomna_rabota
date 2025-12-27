// HTTP Status Codes
export const HTTP = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    CONFLICT: 409,
    INTERNAL_ERROR: 500,
};
// Error Messages
export const ERRORS = {
    INVALID_EMAIL: 'Invalid email format',
    WEAK_PASSWORD: 'Password must be at least 6 characters',
    USER_EXISTS: 'User already exists',
    INVALID_CREDENTIALS: 'Invalid email or password',
    MISSING_FIELDS: 'Email and password are required',
    INVALID_TOKEN: 'Invalid or expired token',
    MISSING_TOKEN: 'Missing or invalid Authorization header',
    MISSING_AUTH: 'Missing or invalid Authorization header',
    INTERNAL: 'Internal server error',
};
// Success Messages
export const SUCCESS = {
    USER_CREATED: 'User created successfully',
    LOGIN_SUCCESS: 'Login successful',
};
// Routes
export const ROUTES = {
    AUTH: '/auth',
    SIGNUP: '/signup',
    LOGIN: '/login',
    ADMIN: '/admin',
    USERS: '/users',
};
// JWT
export const JWT = {
    EXPIRES_IN: '7d',
    ALGORITHM: 'HS256',
};
//# sourceMappingURL=constants.js.map