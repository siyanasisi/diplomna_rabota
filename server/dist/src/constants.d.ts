export declare const HTTP: {
    readonly OK: 200;
    readonly CREATED: 201;
    readonly BAD_REQUEST: 400;
    readonly UNAUTHORIZED: 401;
    readonly FORBIDDEN: 403;
    readonly CONFLICT: 409;
    readonly INTERNAL_ERROR: 500;
};
export declare const ERRORS: {
    readonly INVALID_EMAIL: "Invalid email format";
    readonly WEAK_PASSWORD: "Password must be at least 6 characters";
    readonly USER_EXISTS: "User already exists";
    readonly INVALID_CREDENTIALS: "Invalid email or password";
    readonly MISSING_FIELDS: "Email and password are required";
    readonly INVALID_TOKEN: "Invalid or expired token";
    readonly MISSING_TOKEN: "Missing or invalid Authorization header";
    readonly MISSING_AUTH: "Missing or invalid Authorization header";
    readonly INTERNAL: "Internal server error";
};
export declare const SUCCESS: {
    readonly USER_CREATED: "User created successfully";
    readonly LOGIN_SUCCESS: "Login successful";
};
export declare const ROUTES: {
    readonly AUTH: "/auth";
    readonly SIGNUP: "/signup";
    readonly LOGIN: "/login";
    readonly ADMIN: "/admin";
    readonly USERS: "/users";
};
export declare const JWT: {
    readonly EXPIRES_IN: "7d";
    readonly ALGORITHM: "HS256";
};
//# sourceMappingURL=constants.d.ts.map