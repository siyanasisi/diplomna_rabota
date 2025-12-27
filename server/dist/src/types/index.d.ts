export interface User {
    id: number | string;
    email: string;
    password: string;
    createdAt: string;
}
export interface JwtPayload {
    userId: number | string;
    email: string;
    iat?: number;
    exp?: number;
}
export interface AuthenticatedRequest {
    user?: JwtPayload;
}
//# sourceMappingURL=index.d.ts.map