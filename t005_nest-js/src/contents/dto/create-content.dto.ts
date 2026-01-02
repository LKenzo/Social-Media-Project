import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsBoolean, IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateContentDto {
  @ApiProperty()
  @IsString()
  Title: string;

  @ApiProperty()
  @IsString()
  Description: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  PostType: string;

  @ApiProperty()
  @IsNumber()
  @Transform(({ value }) => Number(value))
  AreaID: number;

  @ApiProperty()
  @IsBoolean()
  @Transform(({ value }) => value === 'true')
  Private: boolean;

  @ApiProperty()
  @IsDateString()
  PublishedAt: string
}