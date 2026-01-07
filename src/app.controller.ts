import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('Sistema')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('helloWorld')
  @ApiOperation({
    summary: 'Endpoint de teste',
    description: 'Endpoint simples para verificar se a API está funcionando corretamente.',
  })
  @ApiResponse({
    status: 200,
    description: 'Mensagem de boas-vindas',
    schema: {
      example: 'Hello World!',
    },
  })
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('system-info')
  @ApiOperation({
    summary: 'Informações do sistema',
    description: 'Retorna informações sobre o status e versão da API.',
  })
  @ApiResponse({
    status: 200,
    description: 'Informações do sistema retornadas com sucesso',
    schema: {
      example: {
        status: 'online',
        version: '1.0.0',
        environment: 'development',
        timestamp: '2024-01-01T00:00:00.000Z',
      },
    },
  })
  getSystemInfo() {
    return this.appService.getSystemInfo();
  }
}