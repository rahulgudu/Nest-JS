import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Product } from './schemas/product.schema.js';
import { Model } from 'mongoose';

@Injectable()
export class ProductService {
    constructor(@InjectModel(Product.name) private readonly productModel: Model<Product>) {};


    async createProduct(): Promise<Product> {
        const product = await new this.productModel({
            title: "Macbook M5 Air",
            tags: [
                {name: "electronics"},
                {name: "laptop"},
                {name: "gadget"}
            ]
        });

        return product.save();
    }

    async getProducts(): Promise<Product[]> {
        return this.productModel.find().exec();
    }
}
