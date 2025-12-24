import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('register')
  register(@Query('value') value:string) {
    const a = Number(value)
    if(a==1) {
      return {x: "Hello", y:"Aku", z:"dia"}
    }
    else if(a == 2) {
      return {x: "hello juga"}
    }
  }
}
