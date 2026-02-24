import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsEmail, Length, IsNumber } from "class-validator";

export class CreateAuthDto {
  @ApiProperty({  default:"ali"})
  @IsString({ message: "string bolishi kerak" })
  @Length(3, 50)
  username: string;



  @ApiProperty({ default:"jasurquranboye18@gmail.com"})
  @IsString()
  @IsEmail()
  email: string;


    @ApiProperty({ default:"12312323"})

  @IsString()
  password: string;
}

export class loginAuthDto {
    @ApiProperty({ default:"12312323"})

  @IsString()
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}
