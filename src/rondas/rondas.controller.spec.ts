import { Test, TestingModule } from '@nestjs/testing';
import { RondasController } from './rondas.controller';
import { RondasService } from './rondas.service';

describe('RondasController', () => {
  let controller: RondasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RondasController],
      providers: [RondasService],
    }).compile();

    controller = module.get<RondasController>(RondasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
