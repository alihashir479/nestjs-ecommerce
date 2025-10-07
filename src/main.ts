import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { datasource } from './ormconfig';
import { getAllRoutes } from './utils/app.utils';
import { Endpoint } from './endpoint/entities/endpoint.entity';
import { ResponseInterceptor } from './cores/interceptors/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api/v1', {
    exclude: [
      'health'
    ]
  })
  app.useGlobalPipes(new ValidationPipe())
  app.useGlobalInterceptors(new ResponseInterceptor())
  await app.listen(process.env.PORT ?? 3000);

  if (!datasource.isInitialized) {
    await datasource.initialize()
  }

  const queryRunner = datasource.createQueryRunner()
  await queryRunner.connect()
  queryRunner.query('TRUNCATE TABLE endpoints RESTART IDENTITY cascade')

  const server = app.getHttpServer()
  const router = server._events.request.router;
  const routes = getAllRoutes(router)
 
  await queryRunner.startTransaction();

    try {
      queryRunner.manager.
      createQueryBuilder().
      insert().
      into(Endpoint).
      values(routes.map((route) => ({
        method: route.method,
        url: route.path
      })))
      .execute()
      await queryRunner.commitTransaction();
    } catch (err) {
        await queryRunner.rollbackTransaction();
        throw err
    } finally {
        await queryRunner.release();
    }
}
bootstrap();
