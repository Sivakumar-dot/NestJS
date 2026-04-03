import { Type } from 'class-transformer';
import { IsEmail, IsInt, IsNotEmpty, IsNumberString, IsOptional, IsString } from 'class-validator';

export class UpdateUserDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  firstName?: string;

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  lastName?: string;

  @IsEmail()
  @IsNotEmpty()
  @IsOptional()
  email?: string;

  @Type(() => String)
  @IsNumberString()
  @IsNotEmpty()
  @IsOptional()
  mobile?: string;

  @Type(() => Number)
  @IsInt()
  @IsNotEmpty()
  @IsOptional()
  roleId?: number;
}
