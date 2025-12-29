import { Body, Controller, Post, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { loginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Post('login')
    async login(@Body() loginDto: loginDto) {
        const user = await this.authService.validateUser(
            loginDto.Username,
            loginDto.Password,
            loginDto.AreaID
        )

        if(!user) {
            throw new UnauthorizedException("User not found!")
        }
        return this.authService.login(user)
    }
}

