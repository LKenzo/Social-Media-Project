import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import  * as bcrypt from "bcrypt"
import { Prisma } from 'src/generated/prisma/client';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async createUser(dto: Prisma.UserCreateInput) {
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

async findUser(username: string, areaId: number) {
  return this.prisma.user.findFirst({
    where: {
      Username: username,
      AreaID: areaId, 
    },
  });
}
  
  // async login(dto: {Username: string; Password: string; AreaID: number }) {
  //   const user = await this.prisma.user.findFirst({
  //     where: {
  //       Username: dto.Username,
  //       AreaID: dto.AreaID
  //     }

  //   })
  //   if (!user) {
  //     throw new UnauthorizedException("User not found!")
  //   }

  //   const checkPassword = await bcrypt.compare(dto.Password, user.Password)
  //   if(!checkPassword) {
  //     throw new UnauthorizedException("Wrong Password!")
  //   }

  //   return user;
  // }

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
      
      const checkDuplicate = await this.prisma.user.findFirst({
          where: {
             Username: targetUsername,
             AreaID: targetArea,
             NOT: { UserID: id }
          }
       });

       if (checkDuplicate) throw new BadRequestException('Username taken');
    }

    return this.prisma.user.update({
      where: { UserID: id },
      data: dto
    });
  }

  async remove(id: number) {
    const user = await this.prisma.user.findUnique({
      where: {UserID: id}

    })
    if (!user) {
      throw new NotFoundException('User not Found')
    }

    return this.prisma.user.delete({
      where: { UserID: id}
    })
  }

}
