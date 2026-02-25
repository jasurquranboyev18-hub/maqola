import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder}from '@nestjs/swagger';
import * as express from "express"
import { AllExceptionFilter } from './common/filter/all-exceportion.filter';
import { ALL } from 'dns';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

app.useGlobalPipes(new ValidationPipe({
    transform:true,
    forbidNonWhitelisted:true,
    whitelist:true
  }))


app.useGlobalFilters(new AllExceptionFilter())

  //swager

  const config = new DocumentBuilder()
    .setTitle('Artic project')
    .setDescription('user,auth va projuct API dacumation')
    .setVersion('1.0')
    .addBearerAuth({
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      name: 'JWT',
      in: 'header',
      description: 'enter jwt token',
    },
    'Jwt-auth',
    )
    .build()
  

 const document = SwaggerModule.createDocument(app, config)

  SwaggerModule.setup("api", app, document,{
    swaggerOptions:{
      // persistAuthorization:true
    }
  })
 app.use("/uploads",express.static("uploads"))
 
const PORT = process.env.PORT ?? 3000

  await app.listen(PORT,() => {
    console.log(`server is running at: http://localhost:4001`)
    console.log("Documentation link: http://localhost:4001/api");
  });
}
bootstrap();
