/* eslint-disable prettier/prettier */

import { Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ProductEntity } from "./entities/product.entity";
import { Repository } from "typeorm";
import { CreateProduct } from "./dto/create-product.dto";
import { UpdateProduct } from "./dto/update-product.dto";


@Injectable()
export class ProductService {
    constructor(@InjectRepository(ProductEntity) private readonly repo: Repository<ProductEntity>) { }

    async get(): Promise<ProductEntity[]> {
        return await this.repo.find();
    }

    async getById(id: number): Promise<ProductEntity> {
        try {
            const product = await this.repo.findOne({ where: { id } });

            if (!product) {
                throw new NotFoundException(`Product with id ${id} does not exist`);
            }

            return product;
        } catch (error) {
            // If it's already a NestJS exception, rethrow it
            if (error instanceof NotFoundException) {
                throw error;
            }
            throw new InternalServerErrorException('Unexpected error while fetching product');
        }
    }


    async add(product: CreateProduct): Promise<ProductEntity> {
        const p = this.repo.create(product);
        return await this.repo.save(p);
    }

    async update(product: UpdateProduct): Promise<ProductEntity> {
        await this.repo.save(product);
        return await this.getById(product.id);
    }

    async updatePrice(id: number, price: number): Promise<ProductEntity> {
        const existingProduct = await this.getById(id);
        existingProduct.price = price;
        return await this.repo.save(existingProduct);
    }

    async delete(id: number): Promise<boolean> {
        const p = await this.getById(id);

        if (!p) {
            return false;
        }

        const result = await this.repo.delete(id);
        if (!result.affected) {
            return false;
        }
        return result.affected > 0;
    }

}