import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsInt, IsOptional, MaxLength, isString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty()
  @IsNotEmpty()
  Username: string;

  @ApiProperty()
  @IsNotEmpty()
  Password: string;

  @ApiProperty()
  @IsNotEmpty()
  AreaID: number;

  @ApiProperty()
  Description?: string;

  @ApiProperty()
  ProfilePicture?: string;

}