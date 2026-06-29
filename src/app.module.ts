import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UploadModule } from './upload/upload.module';
import { ImageModule } from './image/image.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), UploadModule, ImageModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
