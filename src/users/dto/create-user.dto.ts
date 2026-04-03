import { Type } from 'class-transformer';
import { IsEmail, IsInt, IsNotEmpty, IsNumberString, IsString } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @Type(() => String)
  @IsNumberString()
  @IsNotEmpty()
  mobile: string;

  @Type(() => Number)
  @IsInt()
  @IsNotEmpty()
  roleId: number;
}
