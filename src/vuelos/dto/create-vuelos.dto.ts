import { IsString, IsInt, IsBoolean, IsOptional, Min } from 'class-validator';
import { FindOperator } from 'typeorm';

export class CreateVuelosDto {
 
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
 
 static planId: string | FindOperator<string> | undefined;
}