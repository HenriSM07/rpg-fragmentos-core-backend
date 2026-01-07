import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Patch,
  Delete,
  BadRequestException,
  NotFoundException,
  UseGuards,
} from '@nestjs/common';
import { CharactersService } from './characters.service';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { CreateCharacterDto } from './dto/create-character.dto';
import { UpdateCharacterDto } from './dto/update-character.dto';

@ApiTags('Personagens')
@Controller('characters')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth('access-token')
export class CharacterController {
  constructor(private readonly characterService: CharactersService) {}

  @Post(':userId')
  @ApiOperation({
    summary: 'Cria um novo personagem para um usuário',
    description: `
      Cria um novo personagem de RPG no estilo Ordem Paranormal.
      
      **Sistema de Atributos:**
      - Todos os atributos (Força, Vigor, Agilidade, Presença, Intelecto) devem ter valores entre 0 e 5
      - Os atributos são obrigatórios e definem as capacidades base do personagem
      
      **Sistema de Habilidades:**
      - Todas as habilidades são opcionais e podem ter valores entre 0 e 5
      - Habilidades começam em 0 se não especificadas
      - Escolha as habilidades que fazem sentido para o conceito do personagem
      
      **Dicas:**
      - Um investigador pode ter alta Investigação e Ocultismo
      - Um combatente pode focar em Combate, Táticas e Reflexos
      - Um especialista pode ter habilidades específicas como Medicina, Tecnologia ou Ciências
    `,
  })
  @ApiParam({
    name: 'userId',
    description: 'ID do usuário que será dono do personagem',
    example: '652f8e1b3f4d1c2a8c9e1b3f',
  })
  @ApiResponse({
    status: 201,
    description: 'Personagem criado com sucesso',
    schema: {
      example: {
        id: '652f8e1b3f4d1c2a8c9e1b40',
        userId: '652f8e1b3f4d1c2a8c9e1b3f',
        name: 'Arthur Cervero',
        age: 28,
        description: 'Investigador da Ordem Paranormal, especialista em casos envolvendo entidades do Outro Lado.',
        attributes: {
          strength: 2,
          vigor: 3,
          agility: 3,
          presence: 4,
          intellect: 5,
        },
        skills: {
          investigation: 5,
          occultism: 5,
          perception: 4,
          willpower: 4,
          combat: 2,
        },
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Erro ao criar personagem. Verifique se os dados estão corretos.',
    schema: {
      example: {
        statusCode: 400,
        message: 'Erro ao criar personagem',
        error: 'Bad Request',
      },
    },
  })
  @ApiBody({
    type: CreateCharacterDto,
    examples: {
      investigador: {
        summary: 'Exemplo - Investigador',
        description: 'Personagem focado em investigação e ocultismo',
        value: {
          name: 'Arthur Cervero',
          age: 28,
          description: 'Investigador da Ordem Paranormal, especialista em casos envolvendo entidades do Outro Lado.',
          attributes: {
            strength: 2,
            vigor: 3,
            agility: 3,
            presence: 4,
            intellect: 5,
          },
          skills: {
            investigation: 5,
            occultism: 5,
            perception: 4,
            willpower: 4,
            combat: 2,
            diplomacy: 3,
          },
        },
      },
      combatente: {
        summary: 'Exemplo - Combatente',
        description: 'Personagem focado em combate e táticas',
        value: {
          name: 'Dante',
          age: 35,
          description: 'Ex-militar que se juntou à Ordem após encontrar o paranormal em missões.',
          attributes: {
            strength: 4,
            vigor: 5,
            agility: 4,
            presence: 2,
            intellect: 3,
          },
          skills: {
            combat: 5,
            tactics: 4,
            reflexes: 5,
            fortitude: 4,
            athletics: 3,
            intimidation: 3,
          },
        },
      },
    },
  })
  async create(@Param('userId') userId: string, @Body() body: CreateCharacterDto) {
    const character = await this.characterService.create(userId, body);
    if (!character) {
      throw new BadRequestException('Erro ao criar personagem');
    }
    return character;
  }

  @Get('user/:userId')
  @ApiOperation({
    summary: 'Lista todos os personagens de um usuário específico',
    description: 'Retorna todos os personagens criados por um usuário específico.',
  })
  @ApiParam({
    name: 'userId',
    description: 'ID do usuário',
    example: '652f8e1b3f4d1c2a8c9e1b3f',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de personagens retornada com sucesso',
    schema: {
      example: [
        {
          id: '652f8e1b3f4d1c2a8c9e1b40',
          userId: '652f8e1b3f4d1c2a8c9e1b3f',
          name: 'Arthur Cervero',
          age: 28,
          attributes: {
            strength: 2,
            vigor: 3,
            agility: 3,
            presence: 4,
            intellect: 5,
          },
        },
      ],
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Usuário não encontrado',
  })
  async findAllByUser(@Param('userId') userId: string) {
    return this.characterService.findAllByUser(userId);
  }

  @Get()
  @ApiOperation({
    summary: 'Lista todos os personagens do sistema',
    description: 'Retorna uma lista completa de todos os personagens cadastrados no sistema, independente do usuário.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de personagens retornada com sucesso',
    schema: {
      example: [
        {
          id: '652f8e1b3f4d1c2a8c9e1b40',
          userId: '652f8e1b3f4d1c2a8c9e1b3f',
          name: 'Arthur Cervero',
          age: 28,
          description: 'Investigador da Ordem Paranormal',
          attributes: {
            strength: 2,
            vigor: 3,
            agility: 3,
            presence: 4,
            intellect: 5,
          },
        },
        {
          id: '652f8e1b3f4d1c2a8c9e1b41',
          userId: '652f8e1b3f4d1c2a8c9e1b42',
          name: 'Dante',
          age: 35,
          description: 'Ex-militar da Ordem',
          attributes: {
            strength: 4,
            vigor: 5,
            agility: 4,
            presence: 2,
            intellect: 3,
          },
        },
      ],
    },
  })
  async findAll() {
    return this.characterService.findAll();
  }

  @Get('id/:id')
  @ApiOperation({
    summary: 'Busca um personagem específico por ID',
    description: 'Retorna os dados completos de um personagem, incluindo todos os atributos e habilidades.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do personagem (MongoDB ObjectId)',
    example: '652f8e1b3f4d1c2a8c9e1b40',
  })
  @ApiResponse({
    status: 200,
    description: 'Personagem encontrado com sucesso',
    schema: {
      example: {
        id: '652f8e1b3f4d1c2a8c9e1b40',
        userId: '652f8e1b3f4d1c2a8c9e1b3f',
        name: 'Arthur Cervero',
        age: 28,
        description: 'Investigador da Ordem Paranormal, especialista em casos envolvendo entidades do Outro Lado.',
        attributes: {
          strength: 2,
          vigor: 3,
          agility: 3,
          presence: 4,
          intellect: 5,
        },
        skills: {
          investigation: 5,
          occultism: 5,
          perception: 4,
          willpower: 4,
          combat: 2,
          diplomacy: 3,
        },
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Personagem não encontrado',
    schema: {
      example: {
        statusCode: 404,
        message: 'Personagem não encontrado',
        error: 'Not Found',
      },
    },
  })
  async findOne(@Param('id') id: string) {
    const character = await this.characterService.findById(id);
    if (!character) {
      throw new NotFoundException('Personagem não encontrado');
    }
    return character;
  }

  @Patch('id/:id')
  @ApiOperation({
    summary: 'Atualiza um personagem existente',
    description: `
      Atualiza parcialmente os dados de um personagem. Você pode atualizar qualquer campo:
      - Nome, idade, descrição
      - Atributos (Força, Vigor, Agilidade, Presença, Intelecto)
      - Habilidades (qualquer uma das habilidades disponíveis)
      
      Apenas os campos enviados serão atualizados (todos os campos são opcionais).
      
      **Nota:** Use este endpoint para evoluir o personagem ao longo das sessões de jogo.
    `,
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do personagem a ser atualizado',
    example: '652f8e1b3f4d1c2a8c9e1b40',
  })
  @ApiResponse({
    status: 200,
    description: 'Personagem atualizado com sucesso',
    schema: {
      example: {
        id: '652f8e1b3f4d1c2a8c9e1b40',
        userId: '652f8e1b3f4d1c2a8c9e1b3f',
        name: 'Arthur Cervero',
        age: 29,
        description: 'Investigador da Ordem Paranormal, agora com mais experiência.',
        attributes: {
          strength: 2,
          vigor: 3,
          agility: 3,
          presence: 4,
          intellect: 5,
        },
        skills: {
          investigation: 5,
          occultism: 5,
          perception: 5,
          willpower: 5,
          combat: 3,
        },
        updatedAt: '2024-01-02T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Personagem não encontrado',
  })
  @ApiBody({
    type: UpdateCharacterDto,
    examples: {
      evoluirHabilidade: {
        summary: 'Evoluir uma habilidade',
        description: 'Aumentar o nível de uma habilidade após uma sessão',
        value: {
          skills: {
            combat: 3,
            perception: 5,
          },
        },
      },
      atualizarAtributos: {
        summary: 'Atualizar atributos',
        description: 'Ajustar atributos do personagem',
        value: {
          attributes: {
            strength: 3,
            vigor: 4,
            agility: 3,
            presence: 4,
            intellect: 5,
          },
        },
      },
      atualizarInfo: {
        summary: 'Atualizar informações básicas',
        description: 'Atualizar nome, idade ou descrição',
        value: {
          name: 'Arthur Cervero',
          age: 29,
          description: 'Investigador experiente da Ordem Paranormal',
        },
      },
    },
  })
  async update(@Param('id') id: string, @Body() body: UpdateCharacterDto) {
    const updatedCharacter = await this.characterService.update(id, body);
    if (!updatedCharacter) {
      throw new NotFoundException('Personagem não encontrado');
    }
    return updatedCharacter;
  }

  @Delete('id/:id')
  @ApiOperation({
    summary: 'Remove um personagem do sistema',
    description: `
      ATENCAO: Esta acao e permanente e nao pode ser desfeita!
      
      Remove completamente um personagem do sistema. Todos os dados do personagem serão perdidos.
      Considere cuidadosamente antes de executar esta ação.
    `,
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do personagem a ser removido',
    example: '652f8e1b3f4d1c2a8c9e1b40',
  })
  @ApiResponse({
    status: 200,
    description: 'Personagem removido com sucesso',
    schema: {
      example: {
        message: 'Personagem deletado com sucesso',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Personagem não encontrado',
    schema: {
      example: {
        statusCode: 404,
        message: 'Personagem não encontrado',
        error: 'Not Found',
      },
    },
  })
  async remove(@Param('id') id: string) {
    const deleted = await this.characterService.delete(id);
    if (!deleted) {
      throw new NotFoundException('Personagem não encontrado');
    }
    return { message: 'Personagem deletado com sucesso' };
  }
}