import { IsString, IsUUID, IsInt, IsBoolean, IsOptional, Min } from 'class-validator';
import { FindOperator } from 'typeorm';

export class CreateVuelosDto {
 
  @IsString()
  nombre?: string;

  @IsString()
  cedula?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  dias_atraso?: number;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
 
 static planId: string | FindOperator<string> | undefined;
}