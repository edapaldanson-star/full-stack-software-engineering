import {
  IsMongoId,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateCommunityDto {
  @IsString()
  @MinLength(2)
  name!: string;

  @IsString()
  @MinLength(5)
  description!: string;

  @IsString()
  @MinLength(2)
  type!: string;

  @IsMongoId()
  userId!: string;
}