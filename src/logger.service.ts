import { ConsoleLogger, Injectable, Logger } from '@nestjs/common';

@Injectable()
export class LoggerService extends ConsoleLogger {
  private readonly nestLogo = `
  ███╗   ██╗███████╗███████╗████████╗
  ████╗  ██║██╔════╝██╔════╝╚══██╔══╝
  ██╔██╗ ██║█████╗  ███████╗   ██║   
  ██║╚██╗██║██╔══╝  ╚════██║   ██║   
  ██║ ╚████║███████╗███████║   ██║   
  ╚═╝  ╚═══╝╚══════╝╚══════╝   ╚═╝   
  `;

  logApplicationStart(port: number | string) {
    console.log(this.nestLogo);
    const baseUrl = process.env.BASE_URL || `http://localhost:${port}`;
    this.log(`Aplicacao iniciada na porta: ${port}`);
    this.log(`Swagger UI: ${baseUrl}/api/docs`);
    this.log(`Ambiente: ${process.env.NODE_ENV || 'development'}`);
    this.log(`Iniciado em: ${new Date().toISOString()}`);
  }

  logDatabaseStatus(status: string) {
    this.log(`Status do banco de dados: ${status}`);
  }

  logError(error: Error) {
    this.error(`Erro: ${error.message}`, error.stack);
  }
}