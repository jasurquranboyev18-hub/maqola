import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class CreateTagDto {
        @IsString()

    @ApiProperty({default:"Html"})
    name:string;
}
