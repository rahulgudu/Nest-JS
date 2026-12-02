import { Body, Controller, Post } from '@nestjs/common';
import { Student } from './student.schema.js';
import { StudentService } from './student.service.js';

@Controller('student')
export class StudentController {
    constructor(private readonly studentService: StudentService) {}

    @Post()
    createStudent(@Body() data: Partial<Student>) {
        return this.studentService.createStudent(data);
    }
}
