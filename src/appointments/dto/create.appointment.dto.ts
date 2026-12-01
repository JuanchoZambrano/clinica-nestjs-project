import {
  IsDate,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsPositive,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAppointmentDto {
  @ApiProperty({
    description: 'Fecha de la cita',
    example: '2023-10-10T10:00:00.000Z',
  })
  @IsString()
  @IsDate({ message: 'La fecha debe ser una fecha válida' })
  @IsNotEmpty({ message: 'La fecha de la cita es obligatoria' })
  @Type(() => Date)
  appointmentDate: Date;

  @ApiProperty({
    description: 'Observaciones sobre la cita',
    example: 'Paciente con cita de seguimiento',
  })
  @IsOptional()
  @IsString({ message: 'Las observaciones deben ser una cadena de texto' })
  @MaxLength(255, {
    message: 'Las observaciones no pueden exceder 255 caracteres',
  })
  observation?: string;

  @ApiProperty({
    description: 'ID del paciente',
    example: 1,
  })
  @Type(() => Number)
  @IsInt({ message: 'El id del paciente debe ser un número entero' })
  @IsPositive({ message: 'El id del paciente debe ser un número positivo' })
  patientId: number;

  @ApiProperty({
    description: 'ID del médico',
    example: 1,
  })
  @Type(() => Number)
  @IsInt({ message: 'El id del médico debe ser un número entero' })
  @IsPositive({ message: 'El id del médico debe ser un número positivo' })
  medicId: number;
}
