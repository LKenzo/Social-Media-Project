import { ForbiddenException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from "bcrypt"

@Injectable()
export class AuthService {
    constructor(private userService: UsersService, private jwtService: JwtService) {}

    async validateUser(username: string, password: string, areaID: number) {
        const user = await this.userService.findUser(username, areaID)

        if(user && (await bcrypt.compare(password, user.Password))) {
            const {Password, ...result} = user
            return result
        }

        return null
    }

    private async getTokens(userId: number, username: string, areaID: number) {
        const payload = {
            sub: userId,
            username: username,
            areaID: areaID
        }

        const [at, rt] = await Promise.all([
            this.jwtService.signAsync(payload, {
                secret: process.env.JWT_SECRET || 'JWT_GACOR',
                expiresIn: '15m'
            }),
            this.jwtService.signAsync(payload, {
                secret: 'RefreshTokenBaruKu',
                expiresIn: '7d'
            })
        ])
        return {
            accessToken: at,
            refreshToken: rt
        }
    }

    async login(user: any) {
        return this.getTokens(user.UserID, user.Username, user.AreaID)
    }

    async refreshTokens(userId: number, rt: string) {
        const user = await this.userService.findOne(userId)
        if (!user) throw new ForbiddenException('Access Denied')

        return this.getTokens(user.UserID, user.Username, user.AreaID || 0)
    }
}
