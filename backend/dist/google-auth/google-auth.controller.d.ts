import { GoogleAuthService } from './google-auth.service';
export declare class GoogleAuthController {
    private readonly googleAuthService;
    constructor(googleAuthService: GoogleAuthService);
    registerGoogleUser(body: unknown): Promise<{
        email: string;
        name: string;
        id: number;
        createdAt: Date;
        role: import(".prisma/client").$Enums.Role;
    }>;
}
