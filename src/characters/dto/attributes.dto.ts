import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min, Max, IsNotEmpty } from 'class-validator';

export class AttributesDto {
  @ApiProperty({
    description: 'Força - Capacidade física e poder de combate corpo a corpo. Representa a força bruta do personagem.',
    example: 3,
    type: Number,
    minimum: 0,
    maximum: 5,
  })
  @IsInt({ message: 'Força deve ser um número inteiro' })
  @Min(0, { message: 'Força não pode ser menor que 0' })
  @Max(5, { message: 'Força não pode ser maior que 5' })
  @IsNotEmpty({ message: 'Força é obrigatória' })
  strength: number;

  @ApiProperty({
    description: 'Vigor - Resistência física e capacidade de suportar dano. Determina a saúde e resistência do personagem.',
    example: 2,
    type: Number,
    minimum: 0,
    maximum: 5,
  })
  @IsInt({ message: 'Vigor deve ser um número inteiro' })
  @Min(0, { message: 'Vigor não pode ser menor que 0' })
  @Max(5, { message: 'Vigor não pode ser maior que 5' })
  @IsNotEmpty({ message: 'Vigor é obrigatório' })
  vigor: number;

  @ApiProperty({
    description: 'Agilidade - Velocidade, destreza e reflexos. Afeta a capacidade de movimento e esquiva.',
    example: 4,
    type: Number,
    minimum: 0,
    maximum: 5,
  })
  @IsInt({ message: 'Agilidade deve ser um número inteiro' })
  @Min(0, { message: 'Agilidade não pode ser menor que 0' })
  @Max(5, { message: 'Agilidade não pode ser maior que 5' })
  @IsNotEmpty({ message: 'Agilidade é obrigatória' })
  agility: number;

  @ApiProperty({
    description: 'Presença - Carisma, liderança e capacidade de influenciar outros. Importante para interações sociais.',
    example: 3,
    type: Number,
    minimum: 0,
    maximum: 5,
  })
  @IsInt({ message: 'Presença deve ser um número inteiro' })
  @Min(0, { message: 'Presença não pode ser menor que 0' })
  @Max(5, { message: 'Presença não pode ser maior que 5' })
  @IsNotEmpty({ message: 'Presença é obrigatória' })
  presence: number;

  @ApiProperty({
    description: 'Intelecto - Inteligência, conhecimento e capacidade de raciocínio. Essencial para investigações e ocultismo.',
    example: 4,
    type: Number,
    minimum: 0,
    maximum: 5,
  })
  @IsInt({ message: 'Intelecto deve ser um número inteiro' })
  @Min(0, { message: 'Intelecto não pode ser menor que 0' })
  @Max(5, { message: 'Intelecto não pode ser maior que 5' })
  @IsNotEmpty({ message: 'Intelecto é obrigatório' })
  intellect: number;
}
