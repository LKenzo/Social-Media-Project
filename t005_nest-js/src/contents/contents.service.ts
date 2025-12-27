import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateContentDto } from './dto/create-content.dto';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateContentDto } from './dto/update-content.dto';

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

  async findOne(id: number) {
    const content = await this.prisma.content.findUnique({
      where: { ContentID: id },
      include: { Creator: true }
    });

    if (!content) throw new NotFoundException('Content tidak ditemukan');
    
    return content;
  }

  async update(id: number, updateContentDto: UpdateContentDto) {
    await this.findOne(id); 

    return this.prisma.content.update({
      where: { ContentID: id },
      data: updateContentDto
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.content.delete({
      where: { ContentID: id }
    });
  }
}