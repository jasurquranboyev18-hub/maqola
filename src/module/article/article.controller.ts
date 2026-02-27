import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, UseGuards, Req, Query, ParseIntPipe } from '@nestjs/common';
import { ArticleService } from './article.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiCreatedResponse, ApiInternalServerErrorResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from "multer";
import path from "path";
import { ArticleSwaggeImagesDto } from './dto/create-swagger-imager.dto';
import { AuthGuard } from 'src/common/guard/auth.guard';
import { RolesGuard } from 'src/common/guard/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorators';
import { UserRole } from 'src/shared/constants/user.role';
import { QueryDto } from './dto/query.dto';
import { OwnerGuard } from './guards/owner-gourd';

@ApiBearerAuth("JWT-auth")
@UseGuards(AuthGuard)

@ApiTags("Article")
@ApiInternalServerErrorResponse({ description: "internal server error" })
@Controller('article')
export class ArticleController {
  constructor(private readonly articleService: ArticleService) { }

  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.USER, UserRole.SUPERADMIN)


  @ApiOperation({ description: "createarticle api (puvlic) " })
  @ApiConsumes("multipart/form-data")
  @ApiBody({ type: ArticleSwaggeImagesDto })
  @ApiCreatedResponse({ description: "created article" })
  @UseInterceptors(
    FileInterceptor("file", {
      storage: diskStorage({
        destination: path.join(process.cwd(), "upLoads"),
        filename: (req, file, cb) => {
           const uniqueName = `${file.fieldname}${Math.random() * 1e9}`;
           const ext =path.extname(file.originalname)
            cb(null,`${uniqueName}${ext}`);
          }
      })
    })
  )
  @Post()
  create(
    @Body() createArticleDto: CreateArticleDto,
    @UploadedFile() file: Express.Multer.File,
    @Req() req
  ) {
    return this.articleService.create(createArticleDto, file, req.user.id);
  }

  @ApiOperation({ description: "get all my articles api (puvlic) " })
  @ApiNotFoundResponse({ description: " article not found" })
  @ApiOkResponse({ description: "get all articles" })

  @Get()
  findAll(@Query() query: QueryDto ) {
    return this.articleService.findAll(query);
  }

  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.USER, UserRole.SUPERADMIN)
  @ApiOperation({ description: "get all  my articles api (lower) " })
  @ApiNotFoundResponse({ description: " article not found" })
  @ApiOkResponse({ description: "get all articles" })

  findAllMyArticles(@Req() req) {
    return this.articleService.findAllMyArticles(req.user.id);
  }


  @ApiOperation({ description: "get one article by id api (puvlic) " })
  @ApiNotFoundResponse({ description: "article not found" })
  @ApiOkResponse({ description: "get one article by id" })

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.articleService.findOne(+id);
  }

  // @UseGuards( RolesGuard)
  // @Roles(UserRole.ADMIN,UserRole.USER,UserRole.SUPERADMIN)
  // @ApiOperation({ description: "update article api (owner) " })
  // @ApiBody({ type: CreateArcticeSwaggerDto })
  // @ApiNotFoundResponse({ description: "article not found" })
  // @ApiOkResponse({ description: "get one article by id" })

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateArticleDto: UpdateArticleDto) {
  //   return this.articleService.update(+id, updateArticleDto);
  // }


  @UseGuards(RolesGuard,OwnerGuard )
  @Roles(UserRole.USER, UserRole.ADMIN, UserRole.SUPERADMIN)
  @ApiOperation({ description: "delete article api (owner) " })
  @ApiOkResponse({ description: "delete article success" })

  @Delete(':id')
  remove(@Param('id',ParseIntPipe) id: string, @Req() req) {
    return this.articleService.remove(+id,req.user.id);
  }
}
