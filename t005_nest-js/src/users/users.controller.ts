import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, UseInterceptors, UploadedFile, Query, ParseIntPipe, BadRequestException } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { AuthGuard } from '@nestjs/passport';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.createUser(createUserDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('profile')
  getProfile(@Request() req:any) {
    return this.usersService.findOne(req.user.UserID)
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }
  
  @Get('search')
  async findUserByArea(
    @Query('username') username: string,
    @Query('areaId', ParseIntPipe) areaId: number
  ) {
    if(!username || !areaId) {
      throw new BadRequestException("Username and AreaID Error")
    }
    return this.usersService.findUser(username, areaId)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  @UseInterceptors(FileInterceptor('ProfilePicture', {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, callback) => {
        callback(null, `${Date.now()}${extname(file.originalname)}`);
      }
    })
  }))
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto, @UploadedFile() file: Express.Multer.File) {
    if (file) updateUserDto.ProfilePicture = file.filename
    if (updateUserDto.AreaID) updateUserDto.AreaID = +updateUserDto.AreaID
    return this.usersService.update(+id, updateUserDto);
  }
  
  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }

}
