  import { Injectable } from '@nestjs/common';
  import { CreateContentDto } from './dto/create-content.dto';
  import { PrismaService } from 'src/prisma.service';

  @Injectable()
  export class ContentsService {
    constructor(private prisma: PrismaService) {}

    async create(createContentDto: CreateContentDto) {
      return this.prisma.content.create({
        data: { 
          Title: createContentDto.Title,
          Description: createContentDto.Description,
          PostType: createContentDto.PostType,
          AreaID: createContentDto.AreaID,
          Creator: {
            connect: {
              UserID: createContentDto.UserID 
            }
          }
        }
      });
    }

    async findAll() {
      return this.prisma.content.findMany({
        include: { Creator: true }
      });
    }
  }
