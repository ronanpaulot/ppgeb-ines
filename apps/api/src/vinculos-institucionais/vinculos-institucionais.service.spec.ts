import { Test, TestingModule } from '@nestjs/testing';
import { VinculosInstitucionaisService } from './vinculos-institucionais.service';

describe('VinculosInstitucionaisService', () => {
  let service: VinculosInstitucionaisService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VinculosInstitucionaisService],
    }).compile();

    service = module.get<VinculosInstitucionaisService>(VinculosInstitucionaisService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
