import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VuelosService } from './vuelos.service';
import { VuelosController } from './vuelos.controller';
import { Vuelos } from './vuelo.entity';
import { Aerolineas } from '../aerolineas/aerolinea.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Vuelos, Aerolineas])],
  controllers: [VuelosController],
  providers: [VuelosService],
})
export class VuelosModule {}

