import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
  MaxLength,
  IsInt,
  IsPositive,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMedicDto {
  @ApiProperty({
    description: 'Codigo profesional del medico',
    example: 'MED-001',
  })
  @IsString()
  @IsNotEmpty({ message: 'El codigo de profesional es obligatorio' })
  @MinLength(2, {
    message:
      'El codigo de profesional debe tener al menos $constraint1 caracteres',
  })
  @MaxLength(50, {
    message:
      'El codigo de profesional no puede superar los $constraint1 caracteres',
  })
  professionalCode: string;

  @ApiProperty({
    description: 'Telefono del medico',
    example: '1234567890',
  })
  @IsString()
  @IsOptional()
  @MaxLength(20, {
    message: 'El teléfono no puede superar los $constraint1 caracteres',
  })
  medicPhone: string;

  @ApiProperty({
    description: 'Id del medico',
    example: 1,
  })
  @Type(() => Number)
  @IsInt({ message: 'El id de usuario debe ser un número entero' })
  @IsPositive({ message: 'El id de usuario debe ser un número positivo' })
  userId: number;

  @ApiProperty({
    description: 'Id de la especialidad del medico',
    example: 1,
  })
  @Type(() => Number)
  @IsInt({ message: 'El id de especialidad debe ser un número entero' })
  @IsPositive({ message: 'El id de especialidad debe ser un número positivo' })
  specialtyId: number;
}
