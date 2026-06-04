import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Vuelos } from '../vuelos/vuelo.entity';

@Entity('Aerolineas')
export class Aerolineas {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column({ unique: true })
  nombre?: string;

  @Column('decimal', { precision: 8, scale: 2 })
  precio?: number;

  @Column({ default: true })
  activo?: boolean;

  @OneToMany(() => Vuelos, (vuelos) => vuelos.aerolineas)
  vuelos?: Vuelos[];
}