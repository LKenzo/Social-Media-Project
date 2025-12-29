import { Injectable } from '@nestjs/common';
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
    async login(user: any) {
        const data = {
            sub: user.UserID,
            username: user.Username,
            areaID: user.AreaID
        }

        return {
            accessToken: await this.jwtService.signAsync(data),
            userData: user
        }
    }


}
