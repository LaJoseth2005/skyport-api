import { IsString, IsUUID, IsInt, IsBoolean, IsOptional, Min } from 'class-validator';

export class UpdateVuelosDto {
  @IsOptional()
  @IsUUID()
  planId?: string;

  @IsOptional()
  @IsString()
  destino?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  precio?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  duracion_minuto?: number;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}