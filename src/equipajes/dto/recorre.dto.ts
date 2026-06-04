import { IsArray, IsInt, IsNumber, IsString, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class EqipajeRecorreDto {
  @IsString()
  nombre?: string;

  @IsNumber()
  cuota?: number;

  @IsInt()
  @Min(0)
  dias_atraso?: number;
}

export class RecorreDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EqipajeRecorreDto)
  socios?: EqipajeRecorreDto[];
}