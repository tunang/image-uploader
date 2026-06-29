import { Injectable } from '@nestjs/common';
import { ImageService } from 'src/image/image.service';
import { S3Service } from 'src/s3/s3.service';
import { CreateUploadDto } from './dto/create-upload.dto';

@Injectable()
export class UploadService {
  constructor(
    private readonly s3Service: S3Service,
    private readonly imageService: ImageService,
  ) {}

  async uploadImage(file: Express.Multer.File, uploadDto: CreateUploadDto) {
    const uploadedImage = await this.s3Service.uploadImage(
      file,
      uploadDto.folder || 'images',
    );
    debugger

    try {
      return await this.imageService.create({
        name: uploadDto.name || file.originalname,
        imageUrl: uploadedImage.url,
        imageKey: uploadedImage.key,
      });
    } catch (error) {
      await this.s3Service.deleteFile(uploadedImage.key).catch(() => undefined);

      throw error;
    }
  }
}
