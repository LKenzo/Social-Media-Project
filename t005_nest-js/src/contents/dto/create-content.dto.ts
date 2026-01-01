import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsBoolean, IsDateString, IsNumber, IsOptional, IsString } from "class-validator";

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
  @Transform(({ value }) => value === 'true')
  Private: boolean;

  @ApiProperty()
  @IsDateString()
  PublishedAt: string
}