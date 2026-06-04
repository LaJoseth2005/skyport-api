import { Module } from '@nestjs/common';
import { EquipajesController } from './equipajes.controller';
import { EquipajesService } from './equipajes.service';

@Module({
  controllers: [EquipajesController],
  providers: [EquipajesService]
})
export class EquipajesModule {}
