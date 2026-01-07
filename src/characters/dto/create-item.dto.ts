import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEnum, IsNumber, IsOptional, Min, IsObject } from 'class-validator';

export class CreateItemDto {
  @ApiProperty({
    description: 'Nome do item',
    example: 'Pistola Glock 17',
    type: String,
    minLength: 1,
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  name: string;

  @ApiProperty({
    description: 'Descrição detalhada do item',
    example: 'Pistola semiautomática calibre 9mm, padrão da polícia. Possui 17 cartuchos no carregador.',
    type: String,
    minLength: 1,
    maxLength: 1000,
  })
  @IsString()
  @IsNotEmpty({ message: 'Descrição é obrigatória' })
  description: string;

  @ApiProperty({
    description: 'Tipo do item',
    example: 'weapon',
    enum: ['weapon', 'armor', 'consumable', 'tool', 'misc', 'artifact', 'document', 'other'],
  })
  @IsEnum(['weapon', 'armor', 'consumable', 'tool', 'misc', 'artifact', 'document', 'other'], {
    message: 'Tipo deve ser: weapon, armor, consumable, tool, misc, artifact, document ou other',
  })
  @IsNotEmpty({ message: 'Tipo é obrigatório' })
  type: string;

  @ApiProperty({
    description: 'Peso do item em quilogramas',
    example: 0.8,
    type: Number,
    required: false,
    minimum: 0,
  })
  @IsOptional()
  @IsNumber({}, { message: 'Peso deve ser um número' })
  @Min(0, { message: 'Peso não pode ser negativo' })
  weight?: number;

  @ApiProperty({
    description: 'Quantidade do item',
    example: 1,
    type: Number,
    default: 1,
    minimum: 1,
  })
  @IsNumber({}, { message: 'Quantidade deve ser um número' })
  @Min(1, { message: 'Quantidade deve ser no mínimo 1' })
  @IsOptional()
  quantity?: number;

  @ApiProperty({
    description: 'Valor monetário do item',
    example: 2500,
    type: Number,
    required: false,
    minimum: 0,
  })
  @IsOptional()
  @IsNumber({}, { message: 'Valor deve ser um número' })
  @Min(0, { message: 'Valor não pode ser negativo' })
  value?: number;

  @ApiProperty({
    description: 'Propriedades adicionais do item (ex: dano, defesa, efeitos especiais)',
    example: { damage: '2d6', range: 30, ammo: 17 },
    type: Object,
    required: false,
  })
  @IsOptional()
  @IsObject()
  properties?: Record<string, any>;
}
