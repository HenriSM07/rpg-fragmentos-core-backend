import {
  Controller,
  Post,
  Body,
  Get,
  Patch,
  Param,
  Delete,
  BadRequestException,
  NotFoundException,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RegisterDto } from './dto/register.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@ApiTags('Usuarios')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('register')
  @ApiOperation({
    summary: 'Registra um novo usuário no sistema',
    description: `
      Cria uma nova conta de usuário no sistema. Após o registro, você pode usar as credenciais para fazer login.
      
      **Requisitos:**
      - Nome deve ter entre 3 e 100 caracteres
      - Email deve ser válido e único no sistema
      - Senha deve ter no mínimo 6 caracteres
      
      **Nota:** Este endpoint não requer autenticação.
    `,
  })
  @ApiResponse({
    status: 201,
    description: 'Usuário criado com sucesso',
    schema: {
      example: {
        id: '652f8e1b3f4d1c2a8c9e1b3f',
        name: 'Arthur Cervero',
        email: 'arthur.cervero@ordemparanormal.com',
        characters: [],
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Erro ao criar usuário. Pode ser email duplicado ou dados inválidos.',
    schema: {
      example: {
        statusCode: 400,
        message: 'Erro ao criar usuário',
        error: 'Bad Request',
      },
    },
  })
  @ApiBody({
    type: RegisterDto,
    examples: {
      investigador: {
        summary: 'Exemplo - Investigador',
        description: 'Registro de um novo investigador',
        value: {
          name: 'Arthur Cervero',
          email: 'arthur.cervero@ordemparanormal.com',
          password: 'senhaSegura123!',
        },
      },
      jogador: {
        summary: 'Exemplo - Jogador',
        description: 'Registro de um novo jogador',
        value: {
          name: 'Lizzie Webber',
          email: 'lizzie.webber@ordemparanormal.com',
          password: 'minhaSenha456!',
        },
      },
    },
  })
  async register(@Body() body: RegisterDto) {
    try {
      const user = await this.userService.create(body.name, body.email, body.password);
      return user;
    } catch (error) {
      if (error.message === 'Email já está em uso') {
        throw new BadRequestException('Email já está em uso');
      }
      throw new BadRequestException('Erro ao criar usuário: ' + error.message);
    }
  }

  @Post(':userId/characters/:characterId')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Associa um personagem a um usuário',
    description: 'Vincula um personagem existente à lista de personagens de um usuário específico.',
  })
  @ApiParam({
    name: 'userId',
    description: 'ID do usuário que receberá o personagem',
    example: '652f8e1b3f4d1c2a8c9e1b3f',
  })
  @ApiParam({
    name: 'characterId',
    description: 'ID do personagem a ser associado',
    example: '652f8e1b3f4d1c2a8c9e1b40',
  })
  @ApiResponse({
    status: 200,
    description: 'Personagem associado com sucesso ao usuário',
    schema: {
      example: {
        id: '652f8e1b3f4d1c2a8c9e1b3f',
        name: 'Arthur Cervero',
        email: 'arthur.cervero@ordemparanormal.com',
        characters: ['652f8e1b3f4d1c2a8c9e1b40'],
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Usuário ou personagem não encontrado',
    schema: {
      example: {
        statusCode: 404,
        message: 'Usuário não encontrado',
        error: 'Not Found',
      },
    },
  })
  async addCharacterToUser(
    @Param('userId') userId: string,
    @Param('characterId') characterId: string,
  ) {
    return this.userService.addCharacter(userId, characterId);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Lista todos os usuários cadastrados',
    description: 'Retorna uma lista completa de todos os usuários do sistema. Requer autenticação JWT.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de usuários retornada com sucesso',
    schema: {
      example: [
        {
          id: '652f8e1b3f4d1c2a8c9e1b3f',
          name: 'Arthur Cervero',
          email: 'arthur.cervero@ordemparanormal.com',
          characters: ['652f8e1b3f4d1c2a8c9e1b40'],
        },
        {
          id: '652f8e1b3f4d1c2a8c9e1b41',
          name: 'Lizzie Webber',
          email: 'lizzie.webber@ordemparanormal.com',
          characters: [],
        },
      ],
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Não autenticado. Token JWT inválido ou ausente.',
  })
  async findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Busca um usuário específico por ID',
    description: 'Retorna os dados completos de um usuário, incluindo seus personagens associados.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do usuário (MongoDB ObjectId)',
    example: '652f8e1b3f4d1c2a8c9e1b3f',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuário encontrado com sucesso',
    schema: {
      example: {
        id: '652f8e1b3f4d1c2a8c9e1b3f',
        name: 'Arthur Cervero',
        email: 'arthur.cervero@ordemparanormal.com',
        characters: [
          {
            id: '652f8e1b3f4d1c2a8c9e1b40',
            name: 'Arthur Cervero',
            age: 28,
          },
        ],
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Usuário não encontrado',
    schema: {
      example: {
        statusCode: 404,
        message: 'Usuário não encontrado',
        error: 'Not Found',
      },
    },
  })
  async findOne(@Param('id') id: string) {
    const user = await this.userService.findById(id);
    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }
    return user;
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Atualiza dados de um usuário existente',
    description: `
      Atualiza parcialmente os dados de um usuário. Você pode atualizar nome, email e/ou senha.
      Apenas os campos enviados serão atualizados (campos opcionais).
      
      **Nota:** Ao atualizar a senha, certifique-se de usar uma senha forte.
    `,
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do usuário a ser atualizado',
    example: '652f8e1b3f4d1c2a8c9e1b3f',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuário atualizado com sucesso',
    schema: {
      example: {
        id: '652f8e1b3f4d1c2a8c9e1b3f',
        name: 'Arthur Cervero Atualizado',
        email: 'arthur.cervero.novo@ordemparanormal.com',
        characters: [],
        updatedAt: '2024-01-02T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Usuário não encontrado',
  })
  @ApiBody({
    type: UpdateUserDto,
    examples: {
      atualizarNome: {
        summary: 'Atualizar apenas o nome',
        value: {
          name: 'Arthur Cervero Atualizado',
        },
      },
      atualizarEmail: {
        summary: 'Atualizar apenas o email',
        value: {
          email: 'arthur.cervero.novo@ordemparanormal.com',
        },
      },
      atualizarTudo: {
        summary: 'Atualizar nome, email e senha',
        value: {
          name: 'Arthur Cervero',
          email: 'arthur.cervero@ordemparanormal.com',
          password: 'novaSenhaSegura123!',
        },
      },
    },
  })
  async update(@Param('id') id: string, @Body() body: UpdateUserDto) {
    return this.userService.update(id, body);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Remove um usuário do sistema',
    description: `
      ATENCAO: Esta acao e permanente e nao pode ser desfeita!
      
      Remove completamente um usuário do sistema. Todos os dados associados ao usuário serão perdidos.
      Considere cuidadosamente antes de executar esta ação.
    `,
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do usuário a ser removido',
    example: '652f8e1b3f4d1c2a8c9e1b3f',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuário removido com sucesso',
    schema: {
      example: {
        message: 'Usuário removido com sucesso',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Usuário não encontrado',
    schema: {
      example: {
        statusCode: 404,
        message: 'Usuário não encontrado',
        error: 'Not Found',
      },
    },
  })
  async remove(@Param('id') id: string) {
    return this.userService.delete(id);
  }
}