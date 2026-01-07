import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { LoggerService } from './logger.service';
import { ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { 
    logger: new LoggerService() 
  });

  const logger = app.get(LoggerService);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  app.useGlobalFilters(new HttpExceptionFilter());

  const port = process.env.PORT || 3000;
  const baseUrl = process.env.BASE_URL || `http://localhost:${port}`;

  const config = new DocumentBuilder()
    .setTitle('RPG Fragmentos - API Core')
    .setDescription(
      `# RPG Fragmentos - Sistema de Gerenciamento de Personagens

## Sobre o Sistema

API backend para gerenciamento de personagens de RPG no estilo **Ordem Paranormal**. Este sistema permite que jogadores e mestres criem, gerenciem e desenvolvam personagens com atributos, habilidades e características únicas.

## Características do Sistema

### Atributos Base
Os personagens possuem 5 atributos fundamentais:
- **Força (Strength)**: Capacidade física e poder de combate corpo a corpo
- **Vigor**: Resistência física e capacidade de suportar dano
- **Agilidade**: Velocidade, destreza e reflexos
- **Presença**: Carisma, liderança e capacidade de influenciar outros
- **Intelecto**: Inteligência, conhecimento e capacidade de raciocínio

### Habilidades
O sistema inclui uma ampla gama de habilidades que podem ser desenvolvidas:
- **Físicas**: Acrobacias, Atletismo, Furtividade, Reflexos, Iniciativa
- **Combatentes**: Combate, Táticas, Fortitude
- **Sociais**: Diplomacia, Enganação, Intimidação, Atuação
- **Intelectuais**: Investigação, Ciências, Ocultismo, Tecnologia, Medicina
- **Especializadas**: Pilotagem, Navegação, Profissão, Religião, Sobrevivência

## Autenticação

A API utiliza autenticação JWT (JSON Web Tokens). Após realizar login, você receberá um token de acesso que deve ser incluído no header \`Authorization: Bearer <token>\` em todas as requisições protegidas.

## Estrutura da API

- **Auth**: Autenticação e login de usuários
- **Users**: Gerenciamento de contas de usuários
- **Characters**: Criação e gerenciamento de personagens

## Notas Importantes

- Todos os valores de atributos e habilidades são numéricos
- Habilidades são opcionais e podem começar em 0
- Cada personagem está vinculado a um usuário específico
- A maioria dos endpoints requer autenticação JWT
`,
    )
    .setVersion('1.0.0')
    .setContact('RPG Fragmentos', '', '')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Insira seu token JWT obtido através do endpoint de login. Formato: Bearer <seu-token>',
        name: 'Authorization',
      },
      'access-token',
    )
    .addServer(baseUrl, 'Servidor de Desenvolvimento')
    .addServer('https://api.rpgfragmentos.com', 'Servidor de Produção')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  app.enableCors({
    origin: "*",
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  await app.listen(port);

  logger.logApplicationStart(port);
}

bootstrap();