import { existsSync, readFileSync } from 'fs';
import { join } from 'path';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { NextFunction, Request, Response } from 'express';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.enableCors();
  app.setGlobalPrefix('api');

  const frontendDist = join(__dirname, '..', '..', 'frontend', 'dist');

  if (existsSync(frontendDist)) {
    const indexPath = join(frontendDist, 'index.html');
    const indexTemplate = readFileSync(indexPath, 'utf8');
    const runtimeConfigScript = `<script>window.__RUNTIME_CONFIG__=${JSON.stringify({
      googleClientId:
        process.env.GOOGLE_CLIENT_ID?.trim() ||
        process.env.VITE_GOOGLE_CLIENT_ID?.trim() ||
        '',
    })};</script>`;
    const indexHtml = indexTemplate.replace(
      '<!--APP_RUNTIME_CONFIG-->',
      runtimeConfigScript,
    );

    app.useStaticAssets(frontendDist, { index: false });
    app.use((req: Request, res: Response, next: NextFunction) => {
      if (req.method !== 'GET' || req.path.startsWith('/api')) {
        return next();
      }
      if (req.path.includes('.')) {
        return next();
      }
      res.type('html').send(indexHtml);
    });
  }

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port, '0.0.0.0');
}

bootstrap();