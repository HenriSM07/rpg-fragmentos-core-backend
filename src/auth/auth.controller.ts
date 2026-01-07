import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@ApiTags('Autenticacao')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  @ApiOperation({
    summary: 'Realiza login do usuário',
    description: `
      Autentica um usuário no sistema e retorna um token JWT de acesso.
      
      **Como usar o token:**
      - Copie o \`access_token\` retornado
      - Em requisições subsequentes, adicione no header: \`Authorization: Bearer <seu-token>\`
      - O token expira após um período determinado (verificar configuração JWT)
      
      **Nota:** Este endpoint não requer autenticação.
    `,
  })
  @ApiResponse({
    status: 200,
    description: 'Login realizado com sucesso. Token JWT retornado.',
    schema: {
      example: {
        access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2NTJmOGUxYjNmNGQxYzJhOGM5ZTFiM2YiLCJlbWFpbCI6ImFydGh1ci5jZXJ2ZXJvQG9yZGVtcGFyYW5vcm1hbC5jb20iLCJpYXQiOjE3MDAwMDAwMDAsImV4cCI6MTcwMDAwMzYwMH0.example',
        user: {
          id: '652f8e1b3f4d1c2a8c9e1b3f',
          email: 'arthur.cervero@ordemparanormal.com',
          name: 'Arthur Cervero',
        },
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Credenciais inválidas. Email ou senha incorretos.',
    schema: {
      example: {
        statusCode: 401,
        message: 'Credenciais inválidas',
        error: 'Unauthorized',
      },
    },
  })
  @ApiBody({
    type: LoginDto,
    examples: {
      investigador: {
        summary: 'Exemplo - Investigador',
        description: 'Login de um investigador da Ordem Paranormal',
        value: {
          email: 'arthur.cervero@ordemparanormal.com',
          password: 'senhaSegura123!',
        },
      },
      mestre: {
        summary: 'Exemplo - Mestre',
        description: 'Login de um mestre de jogo',
        value: {
          email: 'master@ordemparanormal.com',
          password: 'm@ster123',
        },
      },
    },
  })
  async login(@Body() body: LoginDto) {
    const user = await this.authService.validateUser(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    return this.authService.login(user);
  }
}