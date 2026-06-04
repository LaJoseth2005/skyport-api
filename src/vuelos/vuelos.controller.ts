import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { VuelosService } from './vuelos.service';
import { CreateVuelosDto } from './dto/create-vuelos.dto';
import { UpdateVuelosDto } from './dto/update-vuelos.dto';

@Controller('vuelos')
export class VuelosController {
  constructor(private readonly vuelosService: VuelosService) {}

  @Post()
  create(@Body() createVuelosDto: CreateVuelosDto) {
    return this.vuelosService.create(createVuelosDto);
  }

  @Get()
  findAll() {
    return this.vuelosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.vuelosService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateVuelosDto: UpdateVuelosDto) {
    return this.vuelosService.update(id, updateVuelosDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.vuelosService.remove(id);
  }
}