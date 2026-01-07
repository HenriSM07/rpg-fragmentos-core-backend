import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min, Max, IsOptional } from 'class-validator';

export class SkillsDto {
  @ApiProperty({
    description: 'Acrobacias - Capacidade de realizar movimentos acrobáticos e manter equilíbrio',
    example: 2,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt({ message: 'Acrobacias deve ser um número inteiro' })
  @Min(0)
  @Max(5)
  acrobatics?: number;

  @ApiProperty({
    description: 'Adestramento - Capacidade de treinar e lidar com animais',
    example: 1,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  animalHandling?: number;

  @ApiProperty({
    description: 'Artes - Conhecimento e prática de artes visuais, música, literatura, etc.',
    example: 3,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  arts?: number;

  @ApiProperty({
    description: 'Atletismo - Capacidade física para atividades atléticas e esportivas',
    example: 2,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  athletics?: number;

  @ApiProperty({
    description: 'Atualidades - Conhecimento sobre eventos atuais, notícias e cultura popular',
    example: 1,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  currentEvents?: number;

  @ApiProperty({
    description: 'Ciências - Conhecimento científico em diversas áreas (física, química, biologia, etc.)',
    example: 4,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  sciences?: number;

  @ApiProperty({
    description: 'Crime - Conhecimento sobre atividades criminosas, métodos e organizações',
    example: 2,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  crime?: number;

  @ApiProperty({
    description: 'Diplomacia - Capacidade de negociar, persuadir e resolver conflitos pacificamente',
    example: 3,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  diplomacy?: number;

  @ApiProperty({
    description: 'Enganação - Capacidade de mentir, disfarçar e enganar outros',
    example: 2,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  deception?: number;

  @ApiProperty({
    description: 'Fortitude - Resistência mental e física a condições extremas e tortura',
    example: 3,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  fortitude?: number;

  @ApiProperty({
    description: 'Furtividade - Capacidade de se mover silenciosamente e passar despercebido',
    example: 4,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  stealth?: number;

  @ApiProperty({
    description: 'Iniciativa - Capacidade de agir rapidamente em situações de combate ou perigo',
    example: 3,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  initiative?: number;

  @ApiProperty({
    description: 'Intimidação - Capacidade de ameaçar e causar medo em outros',
    example: 2,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  intimidation?: number;

  @ApiProperty({
    description: 'Intuição - Capacidade de ler pessoas e perceber intenções ocultas',
    example: 3,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  insight?: number;

  @ApiProperty({
    description: 'Investigação - Capacidade de coletar pistas, analisar evidências e resolver mistérios',
    example: 5,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  investigation?: number;

  @ApiProperty({
    description: 'Luta - Habilidade em combate corpo a corpo e técnicas de luta',
    example: 3,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  combat?: number;

  @ApiProperty({
    description: 'Medicina - Conhecimento médico e capacidade de tratar ferimentos e doenças',
    example: 2,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  medicine?: number;

  @ApiProperty({
    description: 'Ocultismo - Conhecimento sobre o paranormal, rituais, entidades e o Outro Lado',
    example: 5,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  occultism?: number;

  @ApiProperty({
    description: 'Percepção - Capacidade de notar detalhes e perceber o ambiente ao redor',
    example: 4,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  perception?: number;

  @ApiProperty({
    description: 'Pilotagem - Habilidade para pilotar veículos terrestres e aéreos',
    example: 1,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  piloting?: number;

  @ApiProperty({
    description: 'Navegação - Habilidade para navegar em embarcações e entender navegação marítima',
    example: 2,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  sailing?: number;

  @ApiProperty({
    description: 'Profissão - Conhecimento específico de uma profissão ou área de trabalho',
    example: 2,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  profession?: number;

  @ApiProperty({
    description: 'Reflexos - Velocidade de reação e capacidade de se esquivar de ataques',
    example: 4,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  reflexes?: number;

  @ApiProperty({
    description: 'Religião - Conhecimento sobre religiões, mitologias e sistemas de crenças',
    example: 3,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  religion?: number;

  @ApiProperty({
    description: 'Sobrevivência - Capacidade de sobreviver na natureza e em situações extremas',
    example: 2,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  survival?: number;

  @ApiProperty({
    description: 'Táticas - Conhecimento estratégico e capacidade de planejar ações em grupo',
    example: 3,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  tactics?: number;

  @ApiProperty({
    description: 'Tecnologia - Conhecimento sobre computadores, eletrônicos e sistemas tecnológicos',
    example: 2,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  technology?: number;

  @ApiProperty({
    description: 'Vontade - Força mental para resistir a efeitos paranormais e manter sanidade',
    example: 4,
    type: Number,
    required: false,
    minimum: 0,
    maximum: 5,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  willpower?: number;
}
