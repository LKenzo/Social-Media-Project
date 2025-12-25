import { ApiProperty } from "@nestjs/swagger";

export class CreateContentDto {
  @ApiProperty()
  Title?: string;

  @ApiProperty()
  Description?: string;

  @ApiProperty()
  UserID: number;

  @ApiProperty()
  PostType: string;

  @ApiProperty()
  AreaID: number;
}