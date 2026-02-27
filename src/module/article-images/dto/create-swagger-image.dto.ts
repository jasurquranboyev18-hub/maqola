import {  IsInt } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateArticleImageDto{
 @IsInt()
  @ApiProperty({default:1})
articleId: number;
}