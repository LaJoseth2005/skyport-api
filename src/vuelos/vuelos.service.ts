import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Aerolineas } from '../aerolineas/aerolinea.entity';
import { UpdateVuelosDto } from './dto/update-vuelos.dto';
import { CreateVuelosDto } from './dto/create-vuelos.dto';
import { Vuelos } from './vuelo.entity';

@Injectable()
export class VuelosService {
  constructor(
    @InjectRepository(Vuelos)
    private readonly vuelosRepository: Repository<Vuelos>,

    @InjectRepository(Aerolineas)
    private readonly aerolineasRepository: Repository<Aerolineas>,
  ) {}

  async create(createVuelosDto: CreateVuelosDto) {
    const aerolinea = await this.aerolineasRepository.findOne({ where: { id: CreateVuelosDto!.planId! } });
    if (!aerolinea) throw new NotFoundException('Aerolínea no encontrada');

    const vuelo = this.vuelosRepository.create({
      destino:      createVuelosDto.destino,
      duracion_minuto: createVuelosDto.duracion_minuto ?? 0,
      precio:      createVuelosDto.precio ?? 0,
      activo:      createVuelosDto.activo ?? true,
      aerolineas: aerolinea,
    });
    return this.vuelosRepository.save(vuelo);
  }

  findAll() {
    return this.vuelosRepository.find();
  }

  async findOne(id: string) {
    const vuelo = await this.vuelosRepository.findOne({ where: { id } });
    if (!vuelo) throw new NotFoundException('Vuelo no encontrado');
    return vuelo;
  }

  async update(id: string, updateVuelosDto: UpdateVuelosDto) {
    const vuelo = await this.findOne(id);

    if (updateVuelosDto.planId) {
      const aerolinea = await this.aerolineasRepository.findOne({ where: { id: updateVuelosDto.planId } });
      if (!aerolinea) throw new NotFoundException('Aerolínea no encontrada');
      vuelo.aerolineas = aerolinea;
    }

    Object.assign(vuelo, updateVuelosDto);
    return this.vuelosRepository.save(vuelo );
  }

  async remove(id: string) {
    const vuelo = await this.findOne(id);
    return this.vuelosRepository.remove(vuelo);
  }
}