import { AccommodationType, UserType } from '@prisma/client';
import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class UpdateProfileDto {
  @IsOptional() @IsString() firstName?: string;
  @IsOptional() @IsString() lastName?: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsString() city?: string;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() about?: string;
  @IsOptional() @IsString() organization?: string;
  @IsOptional() @IsString() jobTitle?: string;
  @IsOptional() @IsString() profileImage?: string;
  @IsOptional() @IsEnum(UserType) userType?: UserType;
  @IsOptional() @IsString() preferredCity?: string;
  @IsOptional() @IsNumber() @Min(0) maximumBudget?: number;
  @IsOptional() @IsDateString() preferredMoveIn?: string;
  @IsOptional() @IsEnum(AccommodationType) preferredType?: AccommodationType;
}
