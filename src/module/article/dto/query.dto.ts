import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsNumber, IsOptional, IsString } from "class-validator";


export class QueryDto {
    @IsNumber()
    @IsOptional()
    @Type(() => Number)
    @ApiProperty({ default: 10, minimum: 1 })
    page: number;


    @IsNumber()
    @IsOptional()
    @Type(() => Number)
    @ApiProperty({ default: 10, minimum: 1, maximum: 100 })
    limit: number = 10 ;

       @IsNumber()
    @Type(() => Number)
    @ApiProperty({ default: 10, minimum: 1, maximum: 100 })
    search?: number;



}