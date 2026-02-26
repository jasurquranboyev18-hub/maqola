import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from "@nestjs/common";
import { CreateArticleDto } from "./dto/create-article.dto";
import { UpdateArticleDto } from "./dto/update-article.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { Article } from "./entities/article.entity";
import { In, Repository } from "typeorm";
import { Tag } from "../tags/entities/tag.entity";
import { QueryDto } from "./dto/query.dto";
@Injectable()
export class ArticleService {
  queryBulder: any;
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

  constructor(
    @InjectRepository(Article) private articleRepository: Repository<Article>,
    @InjectRepository(Tag) private tagRepository: Repository<Tag>,
  ) {}
  async create(
    createArticleDto: CreateArticleDto,
    files: Express.Multer.File,
    userId: any,
  ): Promise<Article> {
    try {
      const tags = await this.tagRepository.findBy({
        id: In(createArticleDto.tags),
      });

      const article = this.articleRepository.create({
        ...createArticleDto,
        tags,
        author: userId,
      });
      article.backgroundImage =
        "http://localhost:4001/upLoads/" + files[0].filename;
      return this.articleRepository.save(article);
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async findAll(query: QueryDto) {
    try {
      const { page = 1, limit = 10, search } = query;
      const queryBuilder = await this.articleRepository.createQueryBuilder("article")
        .leftJoinAndSelect("article.tags", "tags")
        .leftJoinAndSelect("article.author", "author")
        .where("article.IsAktive = :IsAktive", { IsAktive: true })
        .andWhere("article.deletedAt IS NULL");

        if(search)
        queryBuilder.andWhere("(article.heading ILIKE :search  OR article.body ILIKE :search OR tags:name ILIKE :search )",{
       search :`%${search}%`
        })

        const total = await this.queryBulder.getCount()
        const result =  await queryBuilder.orderBy("article.createdAt","DESC")
        .skip((page-1) * limit)
        .take(limit)
        .getMany()

        return {
          next:total > (page * limit)? {page:page+1,limit } : undefined,
          prev:page >1 ? {page:page-1,limit }:undefined,
          totalPage:Math.ceil(total / limit),
          result,

        }
      
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async findAllMyArticles(userId): Promise<Article[]> {
    try {
      const articles = await this.articleRepository.find({
        where: { author: userId },
        relations: ["tags", "author"],
      });
      return articles;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async findOne(id: number): Promise<Article> {
    try {
      const foundedArticle = await this.articleRepository.findOne({
        where: { id },
      });
      if (!foundedArticle)
        throw new InternalServerErrorException("Article not found");

      return foundedArticle;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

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

  async remove(id: number, userId): Promise<{ message: string }> {
    try {
      const foundedArticle = await this.articleRepository.findOneBy({
        id,
        author: userId,
      });
      if (!foundedArticle)
        throw new InternalServerErrorException("Article not found");
      await this.articleRepository.softDelete(foundedArticle.id);
      return { message: "deleted Article " };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }
}
