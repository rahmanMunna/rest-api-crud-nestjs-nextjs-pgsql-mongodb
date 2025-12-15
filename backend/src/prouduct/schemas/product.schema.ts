/* eslint-disable prettier/prettier */

import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type ProductDocument = HydratedDocument<Product>

@Schema()
export class Product {

    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    price: number;

    @Prop({ required: true })
    qty: number;

    // When to use type

    // @Prop({ type: [String] })
    // tags: string[];

    // @Prop({
    //     type: {
    //         city: String,
    //         zip: Number,
    //     },
    // })
    // address: {
    //     city: string;
    //     zip: number;
    // };

    // @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
    // userId: User;



}

export const ProductSchema = SchemaFactory.createForClass(Product);