import { PartialType } from '@nestjs/mapped-types';
import { CreateAppointmentDto } from './create.appointment.dto.js';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateAppointmentDto extends PartialType(CreateAppointmentDto) {
  @ApiProperty({
    description: 'Fecha de la cita',
    example: '2023-10-10T10:00:00.000Z',
  })
  appointmentDate: Date;

  @ApiProperty({
    description: 'Observaciones sobre la cita',
    example: 'Paciente con cita de seguimiento',
  })
  observation?: string;

  @ApiProperty({
    description: 'ID del paciente',
    example: 1,
  })
  patientId: number;

  @ApiProperty({
    description: 'ID del médico',
    example: 1,
  })
  medicId: number;
}
