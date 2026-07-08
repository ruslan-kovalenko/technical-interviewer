import { User } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterGoogleUserDto } from '../types/GoogleAuthTypes';
export declare class GoogleAuthService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    registerGoogleUser(data: RegisterGoogleUserDto): Promise<User>;
}
