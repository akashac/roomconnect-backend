import { AccommodationType, ListingIntent } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  Min,
  MinLength,
} from 'class-validator';

export class CreateListingDto {
  @IsString() @MinLength(5) title: string;
  @IsString() @MinLength(20) description: string;
  @IsEnum(ListingIntent) intent: ListingIntent;
  @IsEnum(AccommodationType) accommodationType: AccommodationType;
  @IsString() city: string;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() area?: string;
  @IsOptional() @IsString() address?: string;
  @IsOptional() @Type(() => Number) @IsNumber() @Min(0) rent?: number;
  @IsOptional() @Type(() => Number) @IsNumber() @Min(0) budgetMin?: number;
  @IsOptional() @Type(() => Number) @IsNumber() @Min(0) budgetMax?: number;
  @IsOptional() @Type(() => Number) @IsNumber() @Min(0) deposit?: number;
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  additionalCosts?: number;
  @IsDateString() availableFrom: string;
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  minimumDurationMonths?: number;
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  maximumDurationMonths?: number;
  @IsOptional() @Type(() => Number) @IsNumber() @Min(0) numberOfRooms?: number;
  @IsOptional() @Type(() => Number) @IsNumber() @Min(0) roomSize?: number;
  @IsOptional() @IsBoolean() furnished?: boolean;
  @IsOptional() @IsBoolean() registrationAvailable?: boolean;
  @IsOptional() @IsBoolean() utilitiesIncluded?: boolean;
  @IsOptional() @IsBoolean() internet?: boolean;
  @IsOptional() @IsBoolean() washingMachine?: boolean;
  @IsOptional() @IsBoolean() balcony?: boolean;
  @IsOptional() @IsBoolean() petsAllowed?: boolean;
  @IsOptional() @IsBoolean() smokingAllowed?: boolean;
  @IsOptional() @IsBoolean() studentPreferred?: boolean;
  @IsOptional() @IsBoolean() professionalPreferred?: boolean;
  @IsOptional() @IsBoolean() contractAvailable?: boolean;
  @IsOptional() @IsString() genderPreference?: string;
  @IsOptional() @IsString() contactPreference?: string;
  @IsOptional() @IsArray() @IsUrl({}, { each: true }) images?: string[];
}
