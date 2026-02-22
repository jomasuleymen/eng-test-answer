import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	app.enableCors();
	app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

	const swaggerConfig = new DocumentBuilder().addBearerAuth().build();

	const document = SwaggerModule.createDocument(app, swaggerConfig);
	SwaggerModule.setup('api', app, document);

	const configService = app.get(ConfigService);

	const port = configService.getOrThrow<number>('PORT');
	await app.listen(port);
}

bootstrap();
