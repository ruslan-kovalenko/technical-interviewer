import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello() {
    return { message: 'Backend is running' };
  }

  @Get('health')
  getHealth() {
    return { status: 'ok' };
  }
}
