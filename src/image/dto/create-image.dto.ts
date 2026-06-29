import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUrl } from 'class-validator';

export class CreateImageDto {
  @ApiProperty({
    example: 'Product thumbnail',
    description: 'Display name for the uploaded image.',
  })
  @IsString()
  name!: string;

  @ApiProperty({
    example: 'https://cdn.example.com/images/product-thumbnail.webp',
    description: 'Public URL of the image after frontend uploads it to S3.',
  })
  @IsUrl({ require_tld: false })
  imageUrl!: string;

  @ApiProperty({
    example: 'images/550e8400-e29b-41d4-a716-446655440000.webp',
    description: 'S3 object key returned by the presigned upload API.',
  })
  @IsString()
  imageKey!: string;
}
