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
import { ProductService } from "../product.service";
import { ProductEntity } from "../entities/product.entity";
import { CreateProduct } from "../dto/create-product.dto";
import { UpdateProduct } from "../dto/update-product.dto";

@Controller('products')
export class ProductController {
    constructor(private readonly productService: ProductService) { }

    // GET /products
    @Get()
    async getAll(): Promise<ProductEntity[]> {
        return await this.productService.get();
    }

    // GET /products/:id
    @Get(':id')
    async getById(@Param('id') id: number): Promise<ProductEntity> {
        return await this.productService.getById(id);
    }

    // POST /products
    @Post("add")
    async add(@Body() product: CreateProduct): Promise<ProductEntity> {
        return await this.productService.add(product);
    }

    // PUT /products/:id
    @Put('update')
    async update(@Body() product: UpdateProduct): Promise<ProductEntity> {
        return await this.productService.update(product);
    }

    // PATCH /products/:id/price
    @Patch(':id/price')
    async updatePrice(@Param('id') id: number, @Body('price') price: number): Promise<ProductEntity> {
        return await this.productService.updatePrice(id, price);
    }

    // DELETE /products/:id
    @Delete(':id')
    async delete(@Param('id') id: number): Promise<boolean> {
        return await this.productService.delete(id);
    }
}