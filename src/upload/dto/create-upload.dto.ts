import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUploadDto {
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'Image file to upload. Supported formats: jpeg, png, webp.',
  })
  file!: Express.Multer.File;

  @ApiPropertyOptional({
    example: 'Product thumbnail',
    description:
      'Display name saved with the image. Defaults to the original file name.',
  })
  name?: string;

  @ApiPropertyOptional({
    type: 'string',
    default: 'images',
    description: 'S3 folder where the image will be uploaded.',
  })
  folder?: string;
}
