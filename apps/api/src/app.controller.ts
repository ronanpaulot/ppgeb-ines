
import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('status')
  getStatus() {
    return {
      sistema: 'PPGEB',
      status: 'operacional',
      mensagem: 'API acadêmica funcionando!',
    };
  }
}
