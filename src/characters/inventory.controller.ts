import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { InventoryService } from './inventory.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@ApiTags('Inventario')
@Controller('characters')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth('access-token')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Post(':characterId/inventory')
  @ApiOperation({
    summary: 'Adiciona um item ao inventário do personagem',
    description: 'Adiciona um novo item ao inventário de um personagem. O item será adicionado ao final da lista.',
  })
  @ApiParam({
    name: 'characterId',
    description: 'ID do personagem',
    example: '652f8e1b3f4d1c2a8c9e1b40',
  })
  @ApiResponse({
    status: 200,
    description: 'Item adicionado com sucesso',
    schema: {
      example: {
        _id: '652f8e1b3f4d1c2a8c9e1b40',
        name: 'Arthur Cervero',
        inventory: [
          {
            name: 'Pistola Glock 17',
            description: 'Pistola semiautomática calibre 9mm',
            type: 'weapon',
            weight: 0.8,
            quantity: 1,
            value: 2500,
            properties: { damage: '2d6', range: 30, ammo: 17 },
          },
        ],
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Personagem não encontrado',
  })
  @ApiBody({
    type: CreateItemDto,
    examples: {
      arma: {
        summary: 'Exemplo - Arma',
        value: {
          name: 'Pistola Glock 17',
          description: 'Pistola semiautomática calibre 9mm, padrão da polícia',
          type: 'weapon',
          weight: 0.8,
          quantity: 1,
          value: 2500,
          properties: {
            damage: '2d6',
            range: 30,
            ammo: 17,
          },
        },
      },
      consumivel: {
        summary: 'Exemplo - Consumível',
        value: {
          name: 'Kit Médico',
          description: 'Kit básico de primeiros socorros',
          type: 'consumable',
          weight: 1.5,
          quantity: 1,
          value: 150,
          properties: {
            healing: '1d4+2',
            uses: 5,
          },
        },
      },
      artefato: {
        summary: 'Exemplo - Artefato Paranormal',
        value: {
          name: 'Amuleto de Proteção',
          description: 'Amuleto antigo que oferece proteção contra entidades',
          type: 'artifact',
          weight: 0.1,
          quantity: 1,
          value: 5000,
          properties: {
            protection: '+2 contra ataques paranormais',
            sanity: '+1',
          },
        },
      },
    },
  })
  async addItem(@Param('characterId') characterId: string, @Body() createItemDto: CreateItemDto) {
    return this.inventoryService.addItem(characterId, createItemDto);
  }

  @Get(':characterId/inventory')
  @ApiOperation({
    summary: 'Lista todos os itens do inventário do personagem',
    description: 'Retorna uma lista completa de todos os itens no inventário do personagem.',
  })
  @ApiParam({
    name: 'characterId',
    description: 'ID do personagem',
    example: '652f8e1b3f4d1c2a8c9e1b40',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de itens retornada com sucesso',
    schema: {
      example: [
        {
          name: 'Pistola Glock 17',
          description: 'Pistola semiautomática calibre 9mm',
          type: 'weapon',
          weight: 0.8,
          quantity: 1,
          value: 2500,
          properties: { damage: '2d6', range: 30 },
        },
        {
          name: 'Kit Médico',
          description: 'Kit básico de primeiros socorros',
          type: 'consumable',
          weight: 1.5,
          quantity: 1,
          value: 150,
        },
      ],
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Personagem não encontrado',
  })
  async getInventory(@Param('characterId') characterId: string) {
    return this.inventoryService.getInventory(characterId);
  }

  @Patch(':characterId/inventory/:itemIndex')
  @ApiOperation({
    summary: 'Atualiza um item específico do inventário',
    description: 'Atualiza as propriedades de um item no inventário usando seu índice na lista.',
  })
  @ApiParam({
    name: 'characterId',
    description: 'ID do personagem',
    example: '652f8e1b3f4d1c2a8c9e1b40',
  })
  @ApiParam({
    name: 'itemIndex',
    description: 'Índice do item no inventário (começa em 0)',
    example: 0,
  })
  @ApiResponse({
    status: 200,
    description: 'Item atualizado com sucesso',
  })
  @ApiResponse({
    status: 404,
    description: 'Personagem não encontrado',
  })
  @ApiResponse({
    status: 400,
    description: 'Índice do item inválido ou inventário vazio',
  })
  @ApiBody({
    type: UpdateItemDto,
    examples: {
      atualizarQuantidade: {
        summary: 'Atualizar quantidade',
        value: {
          quantity: 3,
        },
      },
      atualizarPropriedades: {
        summary: 'Atualizar propriedades',
        value: {
          properties: {
            damage: '2d8',
            ammo: 15,
          },
        },
      },
    },
  })
  async updateItem(
    @Param('characterId') characterId: string,
    @Param('itemIndex') itemIndex: string,
    @Body() updateItemDto: UpdateItemDto,
  ) {
    const index = parseInt(itemIndex, 10);
    if (isNaN(index)) {
      throw new BadRequestException('Índice do item deve ser um número');
    }
    return this.inventoryService.updateItem(characterId, index, updateItemDto);
  }

  @Delete(':characterId/inventory/:itemIndex')
  @ApiOperation({
    summary: 'Remove um item do inventário',
    description: 'Remove um item específico do inventário usando seu índice na lista.',
  })
  @ApiParam({
    name: 'characterId',
    description: 'ID do personagem',
    example: '652f8e1b3f4d1c2a8c9e1b40',
  })
  @ApiParam({
    name: 'itemIndex',
    description: 'Índice do item no inventário (começa em 0)',
    example: 0,
  })
  @ApiResponse({
    status: 200,
    description: 'Item removido com sucesso',
    schema: {
      example: {
        message: 'Item removido com sucesso',
        inventory: [],
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Personagem não encontrado',
  })
  @ApiResponse({
    status: 400,
    description: 'Índice do item inválido ou inventário vazio',
  })
  async removeItem(@Param('characterId') characterId: string, @Param('itemIndex') itemIndex: string) {
    const index = parseInt(itemIndex, 10);
    if (isNaN(index)) {
      throw new BadRequestException('Índice do item deve ser um número');
    }
    return this.inventoryService.removeItem(characterId, index);
  }

  @Delete(':characterId/inventory')
  @ApiOperation({
    summary: 'Limpa todo o inventário do personagem',
    description: 'Remove todos os itens do inventário do personagem. Esta ação é permanente.',
  })
  @ApiParam({
    name: 'characterId',
    description: 'ID do personagem',
    example: '652f8e1b3f4d1c2a8c9e1b40',
  })
  @ApiResponse({
    status: 200,
    description: 'Inventário limpo com sucesso',
    schema: {
      example: {
        message: 'Inventário limpo com sucesso',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Personagem não encontrado',
  })
  async clearInventory(@Param('characterId') characterId: string) {
    return this.inventoryService.clearInventory(characterId);
  }
}
