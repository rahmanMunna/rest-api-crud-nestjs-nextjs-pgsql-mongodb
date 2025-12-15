/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductModule } from './prouduct/product.module';
import { MongooseModule } from '@nestjs/mongoose';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // connect mongodb
    MongooseModule.forRoot('mongodb://localhost:27017/crudV1-nestjs'),
    // connect pgSQL cloud
    TypeOrmModule.forRoot(
      {
        type: 'postgres',
        url: process.env.CONNECTION_STRING,
        autoLoadEntities: true,
        synchronize: true
      }
    ),
    ProductModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
