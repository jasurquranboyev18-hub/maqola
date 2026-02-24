import { Global, Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AuthEntity } from './entities/auth.entity';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
@Global()
@Module({
  imports:[TypeOrmModule.forFeature([AuthEntity]),
  JwtModule.register({
    global:true,
    secret:String(process.env.SWCRIT),
    signOptions:{expiresIn:"60d"}
  })

],

  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
