import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateContentDto } from './dto/create-content.dto';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateContentDto } from './dto/update-content.dto';

@Injectable()
export class ContentsService {
  constructor(private prisma: PrismaService) {}
  
  async create(dto: CreateContentDto, files: {media?: Express.Multer.File[], thumbnail?: Express.Multer.File[]}, userID: number) {
    const allFiles : any[] = []
    
    if(files.media) {
      allFiles.push({
        FilePath: files.media[0].filename,
        FileType: files.media[0].mimetype,
        ContentAreaID: Number(dto.AreaID)
      }) 
    }

    if(files.thumbnail) {
      allFiles.push({
        FilePath: files.thumbnail[0].filename,
        FileType: 'thumbnail',
        ContentAreaID: Number(dto.AreaID)
      })
    }
    return this.prisma.content.create({
      data: {
        Title: dto.Title,
        Description: dto.Description,
        PostType: dto.PostType,
        Private: dto.Private,
        PublishedAt: dto.PublishedAt,
        AreaID: Number(dto.AreaID),
        Creator: {
          connect: {UserID: userID}
        },

        Files: {
          create: allFiles
        }
      },
      include: {
        Files: true
      }
    })
  }

  async findAllByArea(areaID: number) { //Belum tambahain private feature
    return await this.prisma.content.findMany({
      where: {
        AreaID: areaID
      },
      orderBy: {
        PublishedAt: 'desc'
      },
      include: {
        Files: true,
        Creator: {
          select: {
            Username: true,
            ProfilePicture: true
          }
        }
      }
    })
  }

  async findId(userID: number) {
    return await this.prisma.content.findMany({
      where: {
        Creator: {
          UserID: userID
        }
      },
      include: {
        Files: true,
        Creator: {
          select: {
            Username: true,
            ProfilePicture: true
          }
        }
      }
    })
  }

}