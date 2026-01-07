import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsInt, Min, Max, IsObject, ValidateNested, IsArray, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { AttributesDto } from './attributes.dto';
import { SkillsDto } from './skills.dto';
import { InventoryItemDto } from './inventory-item.dto';

export class CreateCharacterDto {
  @ApiProperty({
    description: 'Nome completo do personagem',
    example: 'Arthur Cervero',
    type: String,
    minLength: 2,
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  name: string;

  @ApiProperty({
    description: 'Idade do personagem',
    example: 28,
    type: Number,
    minimum: 1,
    maximum: 150,
  })
  @IsInt({ message: 'Idade deve ser um número inteiro' })
  @Min(1, { message: 'Idade deve ser no mínimo 1' })
  @Max(150, { message: 'Idade deve ser no máximo 150' })
  @IsNotEmpty({ message: 'Idade é obrigatória' })
  age: number;

  @ApiProperty({
    description: 'Descrição física e história do personagem',
    example: 'Investigador da Ordem Paranormal, especialista em casos envolvendo entidades do Outro Lado. Conhecido por sua determinação e conhecimento em ocultismo.',
    type: String,
    minLength: 10,
    maxLength: 2000,
  })
  @IsString()
  @IsNotEmpty({ message: 'Descrição é obrigatória' })
  description: string;

  @ApiProperty({
    description: 'Atributos base do personagem (valores de 0 a 5)',
    type: AttributesDto,
  })
  @IsObject()
  @ValidateNested()
  @Type(() => AttributesDto)
  @IsNotEmpty({ message: 'Atributos são obrigatórios' })
  attributes: AttributesDto;

  @ApiProperty({
    description: 'Habilidades do personagem (valores de 0 a 5, todas opcionais)',
    type: SkillsDto,
    required: false,
  })
  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => SkillsDto)
  skills?: SkillsDto;

  @ApiProperty({
    description: 'Inventário inicial do personagem (opcional)',
    type: [InventoryItemDto],
    required: false,
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InventoryItemDto)
  inventory?: InventoryItemDto[];
}
