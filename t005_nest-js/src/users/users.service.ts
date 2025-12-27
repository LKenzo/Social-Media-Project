import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import  * as bcrypt from "bcrypt"

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async createUser(dto: CreateUserDto) {
    const existingUser = await this.prisma.user.findFirst({
      where: {
        Username: dto.Username,
        AreaID: dto.AreaID
      }
    })

    if (existingUser) {
      throw new BadRequestException('Username exist')
    }

    const hashedPass = await bcrypt.hash(dto.Password, 10)

    return this.prisma.user.create({
      data: {
        ...dto,
        Password: hashedPass
      }
    })
  }

  async findAll() {
    return this.prisma.user.findMany();
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { UserID: id }
    });

    if (!user) throw new NotFoundException('User not found!');
    
    return user;
  }

  async update(id: number, dto: UpdateUserDto) {
    const oldUser = await this.findOne(id);

    if (dto.Password) {
      dto.Password = await bcrypt.hash(dto.Password, 10);
    }

    if (dto.Username || dto.AreaID) {
      const targetUsername = dto.Username || oldUser.Username; 
      const targetArea = dto.AreaID || oldUser.AreaID; 
      
      const checkDuel = await this.prisma.user.findFirst({
          where: {
             Username: targetUsername,
             AreaID: targetArea,
             NOT: { UserID: id }
          }
       });

       if (checkDuel) throw new BadRequestException('Username taken');
    }

    return this.prisma.user.update({
      where: { UserID: id },
      data: dto
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.user.delete({
      where: { UserID: id }
    });
  }
}
