import { BadRequestException, Body, Controller, Post } from '@nestjs/common';
import { User } from '@prisma/client';
import { GoogleAuthService } from './google-auth.service';
import { registerGoogleUserSchema } from '../types/GoogleAuthTypes';

@Controller('google-auth')
export class GoogleAuthController {
  constructor(private readonly googleAuthService: GoogleAuthService) {}

  @Post()
  registerGoogleUser(@Body() body: unknown): Promise<User> {
    const parsed = registerGoogleUserSchema.safeParse(body);

    if (!parsed.success) {
      throw new BadRequestException(parsed.error.flatten().fieldErrors);
    }

    return this.googleAuthService.registerGoogleUser(parsed.data);
  }
}
