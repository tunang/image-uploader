import { Controller, Delete, Query } from '@nestjs/common';
import { S3Service } from './s3.service';

@Controller('s3')
export class S3Controller {
  constructor(private readonly s3Service: S3Service) {}

  @Delete()
  deleteFile(@Query('key') key: string) {
    return this.s3Service.deleteFile(key);
  }
}
