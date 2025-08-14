import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';

import { InjectRepository } from '@nestjs/typeorm';
import { ArticleXX as Article } from './entities/article.entity';
import { Repository } from 'typeorm';
import { Label } from 'src/label/entities/label.entity';
import { User } from 'src/user/entities/user.entity';
import { UserService } from 'src/user/user.service';

@Injectable()
export class ArticleService {
  constructor(
     @InjectRepository(Label) private readonly labelRepository: Repository<Label>,
    @InjectRepository(Article) private readonly articleRepository: Repository<Article>,
   
    @InjectRepository(User) private readonly userRepository: Repository<User>,

    private  userService: UserService,

  ) { }

  async create(createArticleDto: CreateArticleDto) {

   try {
     let user = await this.userRepository.findOne({
      where: {
        id: createArticleDto.user_id
      }
    }) as any

    let labels = await this.labelRepository.findBy(createArticleDto.tags?.map(item => ({lid: item})));

  
    
    return await this.articleRepository.save({
      title: createArticleDto.title,
      myUser: user,
      labels: labels
    });
   }catch (error) {
     return new BadRequestException('创建失败')
   }
    
  }

  findAll() {
    return this.articleRepository.find({
      relations: ['myUser', 'labels'],
      // order: {
      //   createdAt: 'DESC',
      // },
    })
  }

  findOne(id: number) {
    return  this.articleRepository.findOne({
      where: { id },
      relations: ['myUser', 'labels'],
      // order: {
      //   createdAt: 'DESC',
      // },
    })
  }

  async update(id: number, updateArticleDto: UpdateArticleDto) {

    let has = await  this.articleRepository.findOne({
      where: { id },      
    })
    
    if(!has) {
      return new BadRequestException('文章不存在')
    }
    return this.articleRepository.update(id, updateArticleDto);
  }

  async remove(id: number) {
    let  y = await this.articleRepository.delete(id);

    console.log(y);
    
    if(!y.affected) {
      throw new BadRequestException('删除失败，不存在该文章');
    }

    return y
    
    return `This action removes a #${id} article`;
  }
}
