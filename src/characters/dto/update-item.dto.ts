import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum, IsNumber, Min, IsObject } from 'class-validator';

export class UpdateItemDto {
  @ApiProperty({
    description: 'Nome do item',
    example: 'Pistola Glock 17',
    type: String,
    required: false,
    minLength: 1,
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    description: 'Descrição detalhada do item',
    example: 'Pistola semiautomática calibre 9mm',
    type: String,
    required: false,
    minLength: 1,
    maxLength: 1000,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'Tipo do item',
    example: 'weapon',
    enum: ['weapon', 'armor', 'consumable', 'tool', 'misc', 'artifact', 'document', 'other'],
    required: false,
  })
  @IsOptional()
  @IsEnum(['weapon', 'armor', 'consumable', 'tool', 'misc', 'artifact', 'document', 'other'], {
    message: 'Tipo deve ser: weapon, armor, consumable, tool, misc, artifact, document ou other',
  })
  type?: string;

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
    example: 2,
    type: Number,
    required: false,
    minimum: 1,
  })
  @IsOptional()
  @IsNumber({}, { message: 'Quantidade deve ser um número' })
  @Min(1, { message: 'Quantidade deve ser no mínimo 1' })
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
    description: 'Propriedades adicionais do item',
    example: { damage: '2d6', range: 30 },
    type: Object,
    required: false,
  })
  @IsOptional()
  @IsObject()
  properties?: Record<string, any>;
}
