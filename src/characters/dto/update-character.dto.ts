import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt, Min, Max, IsObject, ValidateNested, IsArray } from 'class-validator';
import { Type } from 'class-transformer';
import { AttributesDto } from './attributes.dto';
import { SkillsDto } from './skills.dto';
import { InventoryItemDto } from './inventory-item.dto';

export class UpdateCharacterDto {
  @ApiProperty({
    description: 'Nome completo do personagem',
    example: 'Arthur Cervero',
    type: String,
    required: false,
    minLength: 2,
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    description: 'Idade do personagem',
    example: 29,
    type: Number,
    required: false,
    minimum: 1,
    maximum: 150,
  })
  @IsOptional()
  @IsInt({ message: 'Idade deve ser um número inteiro' })
  @Min(1, { message: 'Idade deve ser no mínimo 1' })
  @Max(150, { message: 'Idade deve ser no máximo 150' })
  age?: number;

  @ApiProperty({
    description: 'Descrição física e história do personagem',
    example: 'Investigador da Ordem Paranormal, especialista em casos envolvendo entidades do Outro Lado.',
    type: String,
    required: false,
    minLength: 10,
    maxLength: 2000,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'Atributos base do personagem (valores de 0 a 5)',
    type: AttributesDto,
    required: false,
  })
  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => AttributesDto)
  attributes?: AttributesDto;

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
    description: 'Inventário do personagem',
    type: [InventoryItemDto],
    required: false,
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InventoryItemDto)
  inventory?: InventoryItemDto[];
}
