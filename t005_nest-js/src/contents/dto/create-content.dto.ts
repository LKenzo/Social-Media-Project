import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNumber, IsString } from "class-validator";

export class CreateContentDto {
  @ApiProperty()
  @IsString()
  Title: string;

  @ApiProperty()
  @IsString()
  Description: string;

  @ApiProperty()

  UserID: number;

  @ApiProperty()
  PostType: string;

  @ApiProperty()
  @IsNumber()
  AreaID: number;

  @ApiProperty()
  @IsBoolean()
  Private: boolean;
}