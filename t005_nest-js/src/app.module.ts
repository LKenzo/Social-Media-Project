import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { ContentsModule } from './contents/contents.module';
import { AuthModule } from './auth/auth.module';
import { SearchModule } from './search/search.module';

@Module({
  imports: [UsersModule, ContentsModule, AuthModule, SearchModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
