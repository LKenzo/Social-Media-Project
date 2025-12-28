import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsInt, IsOptional, MaxLength, isString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  Username: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  Password: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsInt()
  AreaID: number;

  @ApiProperty()
  @IsOptional()
  Description?: string;

  @ApiProperty()
  @IsOptional()
  ProfilePicture?: string;

}