import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString } from "class-validator";

export class verifyAuthDto {
  @ApiProperty({ default:"jasurquranboyev18@gamil.com"})
   @IsString()
  @IsEmail()
  email: string;
  @ApiProperty({ default:"9877484"})

  @IsString()
  otp: string;
}