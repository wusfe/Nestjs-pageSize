import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { CreateLabelDto } from './dto/create-label.dto';
import { UpdateLabelDto } from './dto/update-label.dto';
import { Label } from './entities/label.entity';

import { Repository, } from 'typeorm';

import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class LabelService {
  constructor(@InjectRepository(Label) private readonly labelRepository: Repository<Label>) { }
  create(createLabelDto: CreateLabelDto) {

    return this.labelRepository.save(createLabelDto)
  }

  async findAll() {
    return this.labelRepository.find()
  }

  findOne(id: number) {

    return this.labelRepository.findOne({
      where: { lid: id },

    });
  }

  
  async update(id: number, updateLabelDto: UpdateLabelDto) {

    let has = await this.labelRepository.findOne({
      where: { lid: id },
    });
    if (!has) {
      return new BadRequestException('标签不存在');
    }
    return this.labelRepository.update(id, updateLabelDto);
  }

  async remove(id: number) {

    try {
      const label = await this.labelRepository.findOne({
        where: { lid: id },
        // relations: ['articles'], // 这里加载关联文章
      });

      if (!label) {
        throw new BadRequestException('删除失败，不存在该标签');
      }

      this.labelRepository.remove({
        ...label,
        articles: []
      })
      return 'ok1'
    } catch (error) {
      return new BadRequestException('删除失');
    }
    return 'ok2'

    let y = await this.labelRepository.delete(id);

    console.log(y);

    if (!y.affected) {
      throw new BadRequestException('删除失败，不存在该标签');
    }

    return y

    return `This action removes a #${id} label`;
  }
}
