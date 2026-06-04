import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Aerolineas } from './aerolinea.entity';
import { CreateAerolineasDto } from './dto/create-aerolineas.dto';
import { UpdateAerolineasDto } from './dto/update-aerolineas.dto';

@Injectable()
export class AerolineasService {
  constructor(
    @InjectRepository(Aerolineas)
    private readonly AerolineasRepository: Repository<Aerolineas>,
  ) {}

  create(createAerolineasDto: CreateAerolineasDto) {
    const Aerolineas = this.AerolineasRepository.create(createAerolineasDto);
    return this.AerolineasRepository.save(Aerolineas);
  }

  findAll() {
    return this.AerolineasRepository.find({ relations: { vuelos: true } });
  }

  async findOne(id: string) {
    const Aerolineas = await this.AerolineasRepository.findOne({ where: { id }, relations: { vuelos: true } });
    if (!Aerolineas) throw new NotFoundException('Aerolineas no encontrado');
    return Aerolineas;
  }

  async update(id: string, updateAerolineasDto: UpdateAerolineasDto) {
    const Aerolineas = await this.findOne(id);
    Object.assign(Aerolineas, updateAerolineasDto);
    return this.AerolineasRepository.save(Aerolineas);
  }

  async remove(id: string) {
    const Aerolineas = await this.AerolineasRepository.findOne({ where: { id }, relations: { vuelos: true } });
    if (!Aerolineas) throw new NotFoundException('Aerolineas no encontrado');
    if (Aerolineas.vuelos && Aerolineas.vuelos.length > 0)
      throw new BadRequestException('No se puede eliminar un Aerolineas con vuelos activos');
    return this.AerolineasRepository.remove(Aerolineas);
  }
}