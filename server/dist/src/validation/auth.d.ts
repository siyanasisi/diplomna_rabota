/**
 * Request validation for auth endpoints
 *
 * This module provides validation schemas for signup and login requests.
 * Currently using simple validation; can be replaced with Zod once installed.
 */
export interface SignupRequest {
    email: string;
    password: string;
}
export interface LoginRequest {
    email: string;
    password: string;
}
export interface AuthResponse {
    message?: string;
    token?: string;
    user?: {
        id: string;
        email: string;
        createdAt?: string;
    };
    error?: string;
}
export declare const SignupSchema: {
    parse: (data: any) => SignupRequest;
};
export declare const LoginSchema: {
    parse: (data: any) => LoginRequest;
};
declare const _default: {
    SignupSchema: {
        parse: (data: any) => SignupRequest;
    };
    LoginSchema: {
        parse: (data: any) => LoginRequest;
    };
};
export default _default;
//# sourceMappingURL=auth.d.ts.map