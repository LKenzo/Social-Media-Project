import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class loginDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    Username: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    Password: string

    @ApiProperty()
    @IsNumber()
    @IsNotEmpty()
    AreaID: number
}