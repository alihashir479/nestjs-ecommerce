import { ConfigService } from "@nestjs/config";
import { DataSource } from "typeorm";
import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions.js";
import * as dotenv from 'dotenv'

dotenv.config()

const configureOrm = (configService: ConfigService): PostgresConnectionOptions => {
  return {
    type: 'postgres',
    host: configService.get('DB_HOST'),
    port: +configService.get('DB_PORT'),
    database: configService.get('DB_NAME'),
    password: configService.get('DB_PASSWORD'),
    username: configService.get('DB_USERNAME'),
    entities: [__dirname + '/**/*.entity.{ts,js}'],
    synchronize: false,
    migrationsTableName: 'migrations',
    migrations: [__dirname + '/migrations/*{ts,js}']
  }
}

const cliConfig: PostgresConnectionOptions = {
  type: "postgres",
  host: process.env.DB_HOST,
  port: +(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  entities: [__dirname + '/**/*.entity.{ts,js}'],
  synchronize: false,
  migrationsTableName: "migrations",
  migrations: [__dirname + '/migrations/*{ts,js}']
}

export const datasource = new DataSource(cliConfig)

export default configureOrm