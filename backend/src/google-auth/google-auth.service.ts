import { Injectable } from '@nestjs/common';
import { User } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterGoogleUserDto } from '../types/GoogleAuthTypes';

@Injectable()
export class GoogleAuthService {
  constructor(private readonly prisma: PrismaService) {}

  async getUser(email: string): Promise<User | null> {
    return this.prisma.user.findFirst({
      where: {
        email: email
      }
    })
  }

  async registerGoogleUser(data: RegisterGoogleUserDto): Promise<User> {
    return this.prisma.user.upsert({
      where: { email: data.email },
      update: {},
      create: {
        email: data.email,
        name: data.name,
      },
    });
  }
}
