import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Aerolineas } from '../aerolineas/aerolinea.entity';

@Entity('Vuelos')
export class Vuelos {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @ManyToOne(() => Aerolineas, (aerolineas) => aerolineas.vuelos, { eager: true, onDelete: 'RESTRICT' })
  aerolineas?: Aerolineas;

  @Column()
  nombre?: string;

  @Column({ unique: true })
  cedula?: string;

  @Column({ default: 0 })
  dias_atraso?: number;

  @Column({ default: true })
  activo?: boolean;

  @CreateDateColumn()
  creado_en?: Date;
}