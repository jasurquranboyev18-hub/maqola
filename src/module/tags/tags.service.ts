import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Tag } from './entities/tag.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TagsService {
  constructor( @InjectRepository(Tag) private readonly tagRepository: Repository<Tag>){}
  async create(createTagDto: CreateTagDto,userId) {
    const foundedTags = await this.tagRepository.findOneBy({name:createTagDto.name});
    
    if (foundedTags)  throw new BadRequestException("Tag name already exists");
    
    const tag = this.tagRepository.create({
      ...createTagDto,
      createdBy:userId
    });
    return this.tagRepository.save(tag);
  }

   async findAll() {
    return this.tagRepository.find();
  }

  findOne(id: number) {
    return `This action returns a #${id} tag`;
  }

  update(id: number, updateTagDto: UpdateTagDto) {
    return `This action updates a #${id} tag`;
  }

  remove(id: number) {
    return `This action removes a #${id} tag`;
  }
}
