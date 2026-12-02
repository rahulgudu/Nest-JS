import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { Student } from './student.schema.js';
import { StudentService } from './student.service.js';

@Controller('student')
export class StudentController {
    constructor(private readonly studentService: StudentService) {}

    @Post()
    createStudent(@Body() data: Partial<Student>) {
        return this.studentService.createStudent(data);
    }

    @Get()
    getAllStudents() {
        return this.studentService.getAllStudents();
    }

    @Get(':id')
    getStudentById(@Param('id') id: string) {
        return this.studentService.getStudentById(id);
    }
}
