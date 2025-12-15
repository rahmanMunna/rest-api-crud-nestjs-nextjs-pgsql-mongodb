/* eslint-disable prettier/prettier */

import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Product } from "./schemas/product.schema";
import { Model } from "mongoose";
import { CreateProduct } from "./dto/create-product.dto";

@Injectable()
export default class ProductV2Service {
    constructor(@InjectModel(Product.name) private productModel: Model<Product>) { }

    async create(product: CreateProduct): Promise<Product> {
        const createdProduct = new this.productModel(product);
        return await createdProduct.save();


    }

    // insert multiple document
    async createMany(products: CreateProduct[]): Promise<Product[]> {
        return this.productModel.insertMany(products);
    }
}