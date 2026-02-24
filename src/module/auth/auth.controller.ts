import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto, loginAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { ApiBody } from '@nestjs/swagger';
import { verifyAuthDto } from './dto/verify.dro';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
   
@ApiBody({type: CreateAuthDto})
   
  @HttpCode(200)
  @Post("register")
  create(@Body() createAuthDto: CreateAuthDto) {
    return this.authService.register(createAuthDto);
  }

  @ApiBody({type: verifyAuthDto})

  @HttpCode(200)  
@Post("verify")
  verify(@Body() verifyAuthDto: any) {
    return this.authService.verify(verifyAuthDto);
  }


  @HttpCode(200)  
@Post("login")
  login(@Body() loginAuthDto: loginAuthDto, ) {
    return this.authService.login(loginAuthDto);
  }

//   @Get()
//   findAll() {
//     return this.authService.findAll();
//   }

//   @Get(':id')
//   findOne(@Param('id') id: string) {
//     return this.authService.findOne(+id);
//   }

//   @Patch(':id')
//   update(@Param('id') id: string, @Body() updateAuthDto: UpdateAuthDto) {
//     return this.authService.update(+id, updateAuthDto);
//   }

//   @Delete(':id')
//   remove(@Param('id') id: string) {
//     return this.authService.remove(+id);
//   }
}
