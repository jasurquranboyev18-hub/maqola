import { Injectable, InternalServerErrorException, NotFoundException} from '@nestjs/common';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Article } from './entities/article.entity';
import { In, Repository } from 'typeorm';
import { Tag } from '../tags/entities/tag.entity';
@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(Article) private articleRepository: Repository<Article>,
        @InjectRepository(Tag) private tagRepository: Repository<Tag>

) {}
  async create(createArticleDto: CreateArticleDto, files: Express.Multer.File[]) {

    try {
      const tags = await this.tagRepository.findBy({
        id: In(createArticleDto.tags)
      });

      console.log(tags);
      
      const article = this.articleRepository.create({});
      article.backgroundImage = 'http://localhost:4001/upLoads/' + files[0].filename;
      return  this.articleRepository.save(article);
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
 }

  async findAll() :Promise <Article[]>{
    try {
      return await this.articleRepository.find();
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }  }

   async  findOne(id: number) :Promise<Article> {
    try {
const foundedArticle = await this.articleRepository.findOne({
  where: { id },
});
      if (!foundedArticle) 
        throw new InternalServerErrorException("Article not found");
      
      return foundedArticle;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }  }

  // async update(id: number, updateArticleDto: UpdateArticleDto) :Promise<{message:string}> {
  //   try {
  //    const foundedArticle = await this.articleRepository.findOneBy({ id });
  //     if (!foundedArticle) 
  //       throw new InternalServerErrorException("Article not found");
  //     await this.articleRepository.update(foundedArticle.id, updateArticleDto);
  //     return {message: "updated Article "};
  //   } catch (error) {
  //     throw new InternalServerErrorException(error.message);
  //   }  }
     

  async remove(id: number) :Promise<{message:string}> {
    try {
       const foundedArticle = await this.articleRepository.findOneBy({ id });
      if (!foundedArticle) 
        throw new InternalServerErrorException("Article not found");
      await this.articleRepository.delete(foundedArticle.id);
      return {message: "deleted Article "};
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }
}