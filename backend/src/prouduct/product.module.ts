/* eslint-disable prettier/prettier */

import { Module } from "@nestjs/common";
import { ProductService } from "./product.service";
import { ProductController } from "./controllers/product.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ProductEntity } from "./entities/product.entity";
import { MongooseModule } from "@nestjs/mongoose";
import { Product, ProductSchema } from "./schemas/product.schema";
import ProductV2Service from "./productV2.service";
import { ProductV2Controller } from "./controllers/productV2.controller";

@Module({
    imports: [TypeOrmModule.forFeature([ProductEntity]), MongooseModule.forFeature([{ name: Product.name, schema: ProductSchema }])],
    providers: [ProductService, ProductV2Service],
    controllers: [ProductController, ProductV2Controller]
})
export class ProductModule { }