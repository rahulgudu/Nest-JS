import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schema/user.schema.js';
import { Model } from 'mongoose';

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private userModel: Model<User>) {};

    async createUser(): Promise<User>{
        const user = await this.userModel.create({
            name: 'John Doe',
            address: {
                street: '123 Main St',
                city: 'Anytown'
            }
        });
        return user;
    }

    async findAll() {
        const user = await this.userModel.find();
        return user;
    }

}
