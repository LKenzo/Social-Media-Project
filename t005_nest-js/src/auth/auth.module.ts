import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from 'src/users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy';
import { RtStrategy } from './rt.strategy';

@Module({
  imports: [UsersModule,
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET ?? 'JWT_GACOR',
      signOptions: {expiresIn: '5h'}
    })
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, RtStrategy]
})
export class AuthModule {}
