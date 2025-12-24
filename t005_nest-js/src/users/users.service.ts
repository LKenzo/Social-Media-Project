import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}
  
  async createUser(createUserDTO: CreateUserDto) {
    return this.prisma.user.create({
      data: createUserDTO
    })
  }
  async findAll() {
    return this.prisma.user.findMany();
  }
  async findOne(id:number) {
    return this.prisma.user.findUnique({
      where: { UserID: id }
    })
  }
  async update(id:number, UpdateUserDto:UpdateUserDto) {
    return this.prisma.user.update({
      where: {UserID: id},
      data: UpdateUserDto
    })
  }
  async remove(id:number) {
    return this.prisma.user.delete({
      where: { UserID : id }
    })
  }
}
