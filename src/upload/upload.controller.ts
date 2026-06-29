import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  Body,
  Query,
  Get,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { S3Service } from 'src/s3/s3.service';
import { CreateUploadDto } from './dto/create-upload.dto';
import { CreatePresignedUploadUrlDto } from 'src/s3/dto/create-presigned-upload-url.dto';
import { UploadService } from './upload.service';

@Controller('upload')
export class UploadController {
  constructor(
    private readonly s3Service: S3Service,
    private readonly uploadService: UploadService,
  ) {}

  @Post('image')
  @ApiOperation({ summary: 'Upload an image to S3' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreateUploadDto })
  @UseInterceptors(FileInterceptor('file'))
  async uploadImage(
    @UploadedFile() file: Express.Multer.File,
    @Body() uploadDto: CreateUploadDto,
  ) {
    return this.uploadService.uploadImage(file, uploadDto);
  }

  @Post('presigned-url')
  async createPresignedUploadUrl(@Body() dto: CreatePresignedUploadUrlDto) {
    return this.s3Service.createPresignedUploadUrl(dto);
  }

  @Get('presigned-download-url')
  async createPresignedDownloadUrl(@Query('key') key: string) {
    return this.s3Service.createPresignedDownloadUrl(key);
  }
}
