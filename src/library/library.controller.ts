import { Controller, Get, Post } from '@nestjs/common';
import { LibraryService } from './library.service.js';

@Controller('library')
export class LibraryController {
    constructor(private readonly libraryService: LibraryService){}

    @Post()
    create() {
        return this.libraryService.createLibrary();
    }

    @Get()
    get() {
        return this.libraryService.getLibraries();
    }
}
