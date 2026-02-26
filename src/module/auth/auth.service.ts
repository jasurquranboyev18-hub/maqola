import {
  BadRequestException,
  Inject,
  InternalServerErrorException,
  UnauthorizedException,
} from "@nestjs/common";
import { CreateAuthDto, loginAuthDto } from "./dto/create-auth.dto";
import { UpdateAuthDto } from "./dto/update-auth.dto";
import { AuthEntity } from "./entities/auth.entity";
import * as bcrypt from "bcrypt";
import * as nodemailer from "nodemailer";
import { JwtService } from "@nestjs/jwt";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
// import { verifyAuthDto } from "./dto/verify.dto";
import { register } from "module";
import { Injectable } from "@nestjs/common";
import { Transporter } from "nodemailer";
import { Code } from "typeorm/browser";
import { verifyAuthDto } from "./dto/verify.dro";
import { Roles } from "src/common/decorators/roles.decorators";
@Injectable()
export class AuthService {
  private transporter: Transporter;
  jwtService: any;
  constructor(
    @InjectRepository(AuthEntity)
    private authRepository: Repository<AuthEntity>,
  ) {
    this.transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "jasurquranboyev7@gmail.com",
        pass: process.env.APP_KEY,
      },
    });
  }

  //================================================================

  async register(createAuthDto: CreateAuthDto): Promise<{ message: string }> {
    try {
      const { username, email, password } = createAuthDto;
      const foundedUser = await this.authRepository.findOne({
        where: { email },
      });

      if (foundedUser) throw new BadRequestException("Email already  exsits");
      const hashedPassword = await bcrypt.hash(password, 10);

      const code = Array.from({ length: 6 }, () =>
        Math.floor(Math.random() * 10),
      ).join("");
      await this.transporter.sendMail({
        from: "jasurquranboyev7@gmail.com",
        to: email,
        subject: "Otp",
        text: "simple",
        html: `<b>${code}</b>`,
      });
      const time = Date.now() + 120000;
      const user = this.authRepository.create({
        username,
        email,
        password: hashedPassword,
        otp: code,
        otpTime: time,
      });

      await this.authRepository.save(user);

      return { message: "Registred" };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  //================================================================

  async verify(
    verifyAuthDto: verifyAuthDto ): Promise<{ access_token: string }> {
    try {
      const { email, otp } = verifyAuthDto
      const foundedUser = await this.authRepository.findOne({
        where: { email },
      });

      if (!foundedUser) throw new BadRequestException("User not ");
      const otpValidation = /^\d{6}$/.test(otp);
      if (!otpValidation) throw new BadRequestException("Wrong otp format");

      const time = Date.now();
      if (time > foundedUser.otpTime)
        throw new BadRequestException("otp expired");
      if (otp !== foundedUser.otp) throw new BadRequestException("Wrong  otp ");

      await this.authRepository.update(foundedUser.id, { otp: "", otpTime: 0 });

      const payLoad = {
        id: foundedUser.id,
        email: foundedUser.email,
        Roles: foundedUser.role,
      };
      const access_token = await this.jwtService.signAsync(payLoad);

      return {
        access_token,
      };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  //====================================================================
  async login(loginAuthDto: loginAuthDto): Promise<{ message: string }> {
    const { email, password } = loginAuthDto;
    const foundedUser = await this.authRepository.findOne({
      where: { email },
    });
    if (!foundedUser) throw new UnauthorizedException("User not found");

    const comp = await bcrypt.compare(password, foundedUser.password);

    if (comp) {
      const code = Array.from({ length: 6 }, () =>
        Math.floor(Math.random() * 10),
      ).join("");
      await this.transporter.sendMail({
        from: "jasurquranboyev7@gmail.com",
        to: email,
        subject: "Otp",
        text: "simple",
        html: `<b>${code}</b>`,
      });

      const time = Date.now() + 120000;

      await this.authRepository.update(foundedUser.id, {
        otp: code,
        otpTime: time,
      });

      return { message: "Otp sent./ please chesk your email" };
    } else {
      return { message: "Wrong   password" };
    }
  }

  //   async findAll(): Promise<Auth[]> {
  //     return await this.authModel.findAll();
  //   }

  //   findOne(id: number) {
  //     return `This action returns a #${id} auth`;
  //   }

  //   update(id: number, updateAuthDto: UpdateAuthDto) {
  //     return `This action updates a #${id} auth`;
  //   }

  async remove(id: number): Promise<boolean> {
    await this.authRepository.delete(id);
    return true;
  }
}
