import { Controller, Post, UseGuards, Request, Body, UnauthorizedException} from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';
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

  @UseGuards(AuthGuard('jwt-refresh')) 
  @Post('refresh')
  refresh(@Request() req) {
    const user = req.user;
    return this.authService.refreshTokens(user.sub, user.refreshToken);
  }
}