/* eslint-disable prettier/prettier */
import {
    Controller,
    Get,
    Post,
    Put,
    Patch,
    Delete,
    Param,
    Body
} from "@nestjs/common";
import ProductV2Service from "../productV2.service";
import { Product } from "../schemas/product.schema";
import { CreateProduct } from "../dto/create-product.dto";


@Controller('productsV2')
export class ProductV2Controller {
    constructor(private readonly productV2Service: ProductV2Service) { }

    @Post('create')
    async create(@Body() product: CreateProduct): Promise<Product> {
        return this.productV2Service.create(product);
    }
    @Post('createMany')
    async createMany(@Body() products: CreateProduct[]): Promise<Product[]> {
        return this.productV2Service.createMany(products);
    }


}