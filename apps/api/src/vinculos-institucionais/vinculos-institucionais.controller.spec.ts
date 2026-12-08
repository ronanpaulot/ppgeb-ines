import { Test, TestingModule } from '@nestjs/testing';
import { VinculosInstitucionaisController } from './vinculos-institucionais.controller';

describe('VinculosInstitucionaisController', () => {
  let controller: VinculosInstitucionaisController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VinculosInstitucionaisController],
    }).compile();

    controller = module.get<VinculosInstitucionaisController>(VinculosInstitucionaisController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
