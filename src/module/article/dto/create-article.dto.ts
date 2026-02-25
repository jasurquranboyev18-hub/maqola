import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsInt, IsString, Length } from "class-validator"
import { validateHeaderValue } from "http";
import { Transform } from "class-transformer";
export class CreateArticleDto {
  @IsString()
  @Length(2, 500)
  @ApiProperty({ default: "CSS" })

  heading: string;
  @IsString()
  @Length(20, 20000)
  @ApiProperty({ default: "CSS  is a populer style sheets in the world" })

  body: string;

  @Transform(({ value }) => typeof value === "string"
    ? value.split(",").map((v) => Number(v))
    : validateHeaderValue)
  @IsString()
  @Length(20, 20000)
  @ApiProperty({ default: "CSS  is a populer style sheets in the world" })

  @IsArray()
  @IsInt({ each: true })
  @ApiProperty({ default:[1,2,3]})
  tags: number[];


}
