import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Aerolineas } from '../aerolineas/aerolinea.entity';

@Entity('Vuelos')
export class Vuelos {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @ManyToOne(() => Aerolineas, (aerolineas) => aerolineas.vuelos, { eager: true, onDelete: 'RESTRICT' })
  aerolineas?: Aerolineas;

  @Column()
  destino?: string;

  @Column({ default: 0 })
  duracion_minuto?: number;

  @Column({ default: 0 })
  precio?: number;

  @Column({ default: true })
  activo?: boolean;

  @CreateDateColumn()
  creado_en?: Date;
}