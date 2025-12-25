import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
  @ApiProperty()
  Username: string;

  @ApiProperty()
  Password: string;

  @ApiProperty()
  AreaID?: number;

}