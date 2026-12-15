import { Body, Controller, Post } from '@nestjs/common';
import { EmployeesService } from './employees.service.js';
import { Employee } from './employees.entity.js';

@Controller('employees')
export class EmployeesController {
    constructor(private readonly employeeService: EmployeesService) {}

    @Post()
    async create(@Body() body: Partial<Employee>): Promise<Employee>{
        return this.employeeService.create(body);
    }
}
