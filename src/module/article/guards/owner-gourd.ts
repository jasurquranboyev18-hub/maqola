import {
    BadRequestException,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Request } from "express";
import { Article } from "../entities/article.entity";
import type { Repository } from "typeorm";

@Injectable()
export class OwnerGuard implements CanActivate {
  constructor(
    @InjectRepository(Article) private articleRepository: Repository<Article>,
  ) {}

async canActivate(context: ExecutionContext): Promise<boolean> {
  const request = context.switchToHttp().getRequest();

  const articleId = Number(request.params.id);
  if (!articleId) {
    throw new BadRequestException('Invalid article id');
  }

  const article = await this.articleRepository.findOne({
    where: { id: articleId }, 
    relations: ['author'],
  });

  if (!article) {
    throw new NotFoundException('Article not found');
  }

  if (article.author.id !== request.user.id) {
    throw new ForbiddenException('You are not the owner');
  }

  return true;
}

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(" ") ?? [];
    return type === "Bearer" ? token : undefined;
  }
}
