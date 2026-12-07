import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Employee } from './schemas/employee.schema.js';
import { Model } from 'mongoose';
import { Profile } from './schemas/profile.schema.js';

@Injectable()
export class EmployeeService {
    constructor(
        @InjectModel(Employee.name) private employeeModel: Model<Employee>,
        @InjectModel(Profile.name) private profileModel: Model<Profile>
    ) { }

    async createEmployee(): Promise<Employee> {
        const profile = await new this.profileModel({
            age: 20,
            qualification: "Bachelor"
        }).save();


        const employee = await new this.employeeModel({
            name: "Sushant",
            profile: profile._id
        }).save();


        return employee;
    }

    async findAll(): Promise<Employee[]> {
        return this.employeeModel.find().populate("profile").exec();
    }
}
