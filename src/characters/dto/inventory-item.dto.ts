import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEnum, IsNumber, IsOptional, Min, IsObject } from 'class-validator';

export class InventoryItemDto {
  @ApiProperty({
    description: 'Nome do item',
    example: 'Pistola Glock 17',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Descrição do item',
    example: 'Pistola semiautomática calibre 9mm',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({
    description: 'Tipo do item',
    example: 'weapon',
    enum: ['weapon', 'armor', 'consumable', 'tool', 'misc', 'artifact', 'document', 'other'],
  })
  @IsEnum(['weapon', 'armor', 'consumable', 'tool', 'misc', 'artifact', 'document', 'other'])
  @IsNotEmpty()
  type: string;

  @ApiProperty({
    description: 'Peso do item em quilogramas',
    example: 0.8,
    type: Number,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  weight?: number;

  @ApiProperty({
    description: 'Quantidade do item',
    example: 1,
    type: Number,
    default: 1,
  })
  @IsNumber()
  @Min(1)
  quantity: number;

  @ApiProperty({
    description: 'Valor monetário do item',
    example: 2500,
    type: Number,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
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
