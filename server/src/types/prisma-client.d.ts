declare module '@prisma/client' {
  export class PrismaClient {
    constructor(...args: any[]);
    $disconnect(): Promise<void>;
    // Add other members here if needed for typing
  }
}
