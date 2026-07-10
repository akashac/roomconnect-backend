import { AccommodationType, ListingIntent } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class ListListingsDto {
  @IsOptional() @IsString() search?: string;
  @IsOptional() @IsString() city?: string;
  @IsOptional() @IsString() area?: string;
  @IsOptional() @IsEnum(ListingIntent) intent?: ListingIntent;
  @IsOptional()
  @IsEnum(AccommodationType)
  accommodationType?: AccommodationType;
  @IsOptional() @Type(() => Number) @IsNumber() @Min(0) minRent?: number;
  @IsOptional() @Type(() => Number) @IsNumber() @Min(0) maxRent?: number;
  @IsOptional() @Type(() => Boolean) @IsBoolean() furnished?: boolean;
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  registrationAvailable?: boolean;
  @IsOptional() @IsDateString() availableBy?: string;
  @IsOptional() @IsIn(['newest', 'price_asc', 'match']) sort?:
    'newest' | 'price_asc' | 'match';
}
