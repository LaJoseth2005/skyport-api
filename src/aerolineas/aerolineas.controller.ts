import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { AerolineasService } from './aerolineas.service';
import { CreateAerolineasDto } from './dto/create-aerolineas.dto';
import { UpdateAerolineasDto } from './dto/update-aerolineas.dto';

@Controller('aerolineas')
export class AerolineasController {
  constructor(private readonly aerolineasService: AerolineasService) {}

  @Post()
  create(@Body() createAerolineasDto: CreateAerolineasDto) {
    return this.aerolineasService.create(createAerolineasDto);
  }

  @Get()
  findAll() {
    return this.aerolineasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.aerolineasService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateAerolineasDto: UpdateAerolineasDto) {
    return this.aerolineasService.update(id, updateAerolineasDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.aerolineasService.remove(id);
  }
}