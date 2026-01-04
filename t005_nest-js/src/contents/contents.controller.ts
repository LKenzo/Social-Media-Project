import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, UploadedFile, Req, UploadedFiles, Query } from '@nestjs/common';
import { ContentsService } from './contents.service';
import { CreateContentDto } from './dto/create-content.dto';
import { AuthGuard } from '@nestjs/passport';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('contents')
export class ContentsController {
  constructor(private readonly contentsService: ContentsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @UseInterceptors(FileFieldsInterceptor([
    {name: 'media', maxCount: 1},
    {name: 'thumbnail', maxCount: 1},
  ],
  {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, files, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        const extension = extname(files.originalname)
        cb(null, `${uniqueSuffix}${extension}`)
      }
    })
  }))
  create(@Body() dto: CreateContentDto, @UploadedFiles() files:
  {
    media?: Express.Multer.File[],
    thumbnail?: Express.Multer.File[]
  },
  @Req() req) {
    console.log(dto);
    const userID = req.user.UserID
    return this.contentsService.create(dto, files, userID)
  }

  // @Get(':AreaID')
  // // @UseGuards(AuthGuard('jwt'))
  // getContent(@Param('AreaID') AreaID:number) {
  //   return this.contentsService.findAllByArea(+AreaID)
  // }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  getContent(@Req() req) {
    return this.contentsService.findAllByArea(req.user.areaID) 
  }

  @Get('otherpost')
  @UseGuards(AuthGuard('jwt'))
  getOtherUserContent(@Query('userID') userID: number) {
    return this.contentsService.findId(userID)
  }

  @Get('posted')
  @UseGuards(AuthGuard('jwt'))
  getUserContent(@Req() req) {
    const userID = req.user.UserID
    return this.contentsService.findId(userID)
  }
}
