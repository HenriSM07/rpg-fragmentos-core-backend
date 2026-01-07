import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CharacterDocument } from './schemas/characters.schema';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@Injectable()
export class InventoryService {
  constructor(
    @InjectModel('Character') private readonly characterModel: Model<CharacterDocument>,
  ) {}

  async addItem(characterId: string, createItemDto: CreateItemDto) {
    const character = await this.characterModel.findById(characterId).exec();
    if (!character) {
      throw new NotFoundException('Personagem não encontrado');
    }

    if (!character.inventory) {
      character.inventory = [];
    }

    const newItem = {
      name: createItemDto.name,
      description: createItemDto.description,
      type: createItemDto.type,
      weight: createItemDto.weight || 0,
      quantity: createItemDto.quantity || 1,
      value: createItemDto.value || 0,
      properties: createItemDto.properties || {},
    };

    character.inventory.push(newItem);
    await character.save();

    return character;
  }

  async getInventory(characterId: string) {
    const character = await this.characterModel.findById(characterId).exec();
    if (!character) {
      throw new NotFoundException('Personagem não encontrado');
    }

    return character.inventory || [];
  }

  async updateItem(characterId: string, itemIndex: number, updateItemDto: UpdateItemDto) {
    const character = await this.characterModel.findById(characterId).exec();
    if (!character) {
      throw new NotFoundException('Personagem não encontrado');
    }

    if (!character.inventory || character.inventory.length === 0) {
      throw new BadRequestException('Inventário vazio');
    }

    if (itemIndex < 0 || itemIndex >= character.inventory.length) {
      throw new BadRequestException('Índice do item inválido');
    }

    const item = character.inventory[itemIndex];
    
    if (updateItemDto.name !== undefined) item.name = updateItemDto.name;
    if (updateItemDto.description !== undefined) item.description = updateItemDto.description;
    if (updateItemDto.type !== undefined) item.type = updateItemDto.type;
    if (updateItemDto.weight !== undefined) item.weight = updateItemDto.weight;
    if (updateItemDto.quantity !== undefined) item.quantity = updateItemDto.quantity;
    if (updateItemDto.value !== undefined) item.value = updateItemDto.value;
    if (updateItemDto.properties !== undefined) item.properties = updateItemDto.properties;

    await character.save();

    return character;
  }

  async removeItem(characterId: string, itemIndex: number) {
    const character = await this.characterModel.findById(characterId).exec();
    if (!character) {
      throw new NotFoundException('Personagem não encontrado');
    }

    if (!character.inventory || character.inventory.length === 0) {
      throw new BadRequestException('Inventário vazio');
    }

    if (itemIndex < 0 || itemIndex >= character.inventory.length) {
      throw new BadRequestException('Índice do item inválido');
    }

    character.inventory.splice(itemIndex, 1);
    await character.save();

    return { message: 'Item removido com sucesso', inventory: character.inventory };
  }

  async clearInventory(characterId: string) {
    const character = await this.characterModel.findById(characterId).exec();
    if (!character) {
      throw new NotFoundException('Personagem não encontrado');
    }

    character.inventory = [];
    await character.save();

    return { message: 'Inventário limpo com sucesso' };
  }
}
