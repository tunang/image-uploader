import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional, IsString } from 'class-validator';

export class CreatePresignedUploadUrlDto {
  @ApiProperty({
    example: 'product-image.webp',
    description:
      'Original file name. The extension is used for the S3 object key.',
  })
  @IsString()
  fileName!: string;

  @ApiProperty({
    enum: ['image/jpeg', 'image/png', 'image/webp'],
    example: 'image/webp',
    description: 'Image MIME type. Only jpeg, png, and webp are allowed.',
  })
  @IsString()
  @IsIn(['image/jpeg', 'image/png', 'image/webp'])
  contentType!: string;

  @ApiPropertyOptional({
    example: 'images',
    default: 'images',
    description: 'S3 folder prefix where the image will be uploaded.',
  })
  @IsOptional()
  @IsString()
  folder?: string;
}
