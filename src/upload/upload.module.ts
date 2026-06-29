import { Module } from '@nestjs/common';
import { ImageModule } from 'src/image/image.module';
import { S3Module } from 'src/s3/s3.module';
import { UploadController } from './upload.controller';
import { UploadService } from './upload.service';

@Module({
  imports: [S3Module, ImageModule],
  controllers: [UploadController],
  providers: [UploadService],
})
export class UploadModule {}
