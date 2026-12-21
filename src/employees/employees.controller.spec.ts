import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { EmployeesController } from './employees.controller.js';
import { EmployeesService } from './employees.service.js';

describe('EmployeesController', () => {
  let controller: EmployeesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EmployeesController],
      providers: [
        {
          provide: ConfigService,
          useValue: new ConfigService({
            SUPABASE_URL: 'https://project.example',
          }),
        },
        { provide: EmployeesService, useValue: {} },
      ],
    }).compile();

    controller = module.get<EmployeesController>(EmployeesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
