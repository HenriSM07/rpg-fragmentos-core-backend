import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CharacterController } from './characters.controller';
import { CharactersService } from './characters.service';
import { InventoryController } from './inventory.controller';
import { InventoryService } from './inventory.service';
import { characterSchema } from './schemas/characters.schema';
import { UserModule } from '../user/user.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Character', schema: characterSchema }]),
    UserModule,
  ],
  controllers: [CharacterController, InventoryController],
  providers: [CharactersService, InventoryService],
})
export class CharacterModule {}
