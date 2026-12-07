import { Controller, Get, Post } from '@nestjs/common';
import { ProductService } from './product.service.js';

@Controller('product')
export class ProductController {
    constructor(private readonly productService: ProductService) { };

    @Post()
    create() {
        return this.productService.createProduct();
    }


    @Get()
    getAllProducts() {
        return this.productService.getProducts();
    }
}
