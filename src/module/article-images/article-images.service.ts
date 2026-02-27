import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from "@nestjs/common";
import { CreateArticleImageDto } from "./dto/create-article-image.dto";
import { UpdateArticleImageDto } from "./dto/update-article-image.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { Article } from "../article/entities/article.entity";
import { ArticleImage } from "./entities/article-image.entity";
import * as sequelizeTypescript from "sequelize-typescript";
import type { Repository } from "typeorm";
import { trace } from "console";

@Injectable()
export class ArticleImagesService {
  private readonly maxx_image: number = 10;
  constructor(
    @InjectRepository(ArticleImage)
    private aticleImageRepository: Repository<ArticleImage>,
    @InjectRepository(Article) private aticleRepository: Repository<Article>,
  ) {}
  async create(
    createAticleImageDto: CreateArticleImageDto,
    files: Express.Multer.File[],
  ) {
   try {
     const foundedArticle = await this.aticleRepository.find({
      where: { id: createAticleImageDto.articleId },
    });
    

    if (!foundedArticle) throw new NotFoundException("Article not found");

    let foundedImages = await this.aticleImageRepository.find({
      where: { id: createAticleImageDto.articleId },
    });

    if (foundedImages.length + files.length > this.maxx_image)
      throw new BadRequestException("limit has been exeded");
    let sortOrder: number = foundedImages.length + 1;
    let result: ArticleImage[] = [];

    for (const file of files) {
      const createdImage = this.aticleImageRepository.create({
        url: `http://localhost:4001/upLoads/${file.filename}`,
        sortOrder,
        article: { id: createAticleImageDto.articleId },
      });

      sortOrder++;
      result.push(await this.aticleImageRepository.save(createdImage));
    }

    return result;
   } catch (error) {
    throw new InternalServerErrorException(error.message)
   }
  }

  findAll() {
    return `This action returns all articleImages`;
  }

  findOne(id: number) {
    return `This action returns a #${id} articleImage`;
  }

  update(id: number, updateArticleImageDto: UpdateArticleImageDto) {
    return `This action updates a #${id} articleImage`;
  }

  remove(id: number) {
    return `This action removes a #${id} articleImage`;
  }
}
