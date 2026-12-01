import {
  IsDate,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger'

export class CreatePatientDto {
  @ApiProperty({
    description: 'Nombre del paciente',
    example: 'Juan'
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MinLength(2, {
    message: 'El nombre debe tener al menos $constraint1 caracteres',
  })
  @MaxLength(100, {
    message: 'El nombre no puede superar los $constraint1 caracteres',
  })
  patientName: string;

  @ApiProperty({
    description: 'Apellido del paciente',
    example: 'Pérez'
  })
  @IsString()
  @IsNotEmpty({ message: 'El apellido es obligatorio' })
  @MinLength(2, {
    message: 'El apellido debe tener al menos $constraint1 caracteres',
  })
  @MaxLength(100, {
    message: 'El apellido no puede superar los $constraint1 caracteres',
  })
  patientLastName: string;

  @ApiProperty({
    description: 'Documento de identidad del paciente',
    example: '123456789'
  })
  @IsString()
  @IsNotEmpty({ message: 'Este campo es obligatorio' })
  @MaxLength(30, {
    message: 'El documento no puede superar los $constraint1 caracteres',
  })
  personalId: string;

  @ApiProperty({
    description: 'Fecha de nacimiento del paciente',
    example: '1990-01-01'
  })
  @IsString()
  @IsNotEmpty({ message: 'La fecha es obligatoria' })
  @Type(() => Date)
  @IsDate({ message: 'La fecha debe ser una fecha válida' })
  birthDate: Date;

  @ApiProperty({
    description: 'Correo electrónico del paciente',
    example: 'juan.perez@example.com'
  })
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  @MaxLength(120, {
    message: 'El correo no puede superar los $constraint1 caracteres',
  })
  patientEmail: string;

  @ApiProperty({
    description: 'Teléfono del paciente',
    example: '1234567890'
  })
  @IsString()
  @IsOptional()
  @MaxLength(20, {
    message: 'El teléfono no puede superar los $constraint1 caracteres',
  })
  patientPhone: string;

  @ApiProperty({
    description: 'Dirección del paciente',
    example: 'Calle 123, Ciudad'
  })
  @IsString()
  @IsOptional()
  @MaxLength(200, {
    message: 'La dirección no puede superar los $constraint1 caracteres',
  })
  patientAddress: string;
}
