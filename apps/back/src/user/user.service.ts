import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {

  constructor(@InjectRepository(User) private readonly userRepository: Repository<User>) {}
  create(createUserDto: CreateUserDto) {
  
     return this.userRepository.save(createUserDto)
  }

  async findAll() {
      return this.userRepository.find()
    
  }

  findOne(id: number) {
   return this.userRepository.findOne({
    where: { id },
   })
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    let has = this.userRepository.findOne({
      where: { id },    
    })    
    if (!has) {
      return new BadRequestException('用户不存在');
    } 
    return this.userRepository.update(id, updateUserDto);
  }

  async remove(id: number) {
    let user = await this.userRepository.findOne({
      where: { id },
      relations: ['myarticles'],
    }) as any
  

    if(!user) {
      return new BadRequestException('用户不存在')
    }
    await this.userRepository.save({
      ...user,
      myarticles: []
    })

    
    
    return await this.userRepository.remove({
      ...user,
      myarticles: []
    });
    
  }
}
