import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const defaultOrigins = [
    'http://localhost',
    'http://localhost:3000',
    'http://localhost:5173',
    'http://127.0.0.1',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:5173',
  ];

  const allowedOrigins = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(',')
        .map((origin) => origin.trim())
        .filter(Boolean)
    : defaultOrigins;

  app.enableCors({
    origin: allowedOrigins,
    methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['Location'],
    credentials: true,
    maxAge: 86400,
  });
  app.setGlobalPrefix('api/v1');

  // Cấu hình Swagger
  const config = new DocumentBuilder()
    .setTitle('TH Cam Gears WMS API')
    .setDescription('Tài liệu API quản lý kho hàng')
    .setVersion('1.0')
    .addTag('Categories') // Có thể thêm tag để phân nhóm API
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  // Đường dẫn để truy cập Swagger UI sẽ là /api
  SwaggerModule.setup('api/v1', app, document);

  // Thêm dòng này để tất cả các route đều tự động có /api ở đầu

  const port = process.env.PORT ?? 3001;
  await app.listen(port);

  console.log(`🚀 App running: http://localhost:${port}`);
  console.log(`📚 Swagger docs: http://localhost:${port}/api/v1`);
}
bootstrap();
