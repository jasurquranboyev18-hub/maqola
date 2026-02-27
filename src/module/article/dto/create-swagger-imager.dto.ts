import { ApiProperty } from "@nestjs/swagger";
import { CreateArticleDto } from "./create-article.dto";

export class ArticleSwaggeImagesDto extends CreateArticleDto{
     @ApiProperty({ type:"string",format:"binary"})
    declare file: any;
}