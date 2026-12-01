import { PartialType } from '@nestjs/mapped-types'
import { CreatePatientDto } from './create.patient.dto.js';
import { ApiProperty } from '@nestjs/swagger'


export class UpdatePatientDto extends PartialType(CreatePatientDto) {
    @ApiProperty({ example: 'Ana' })
    patientName: string;

    @ApiProperty({ example: 'Gómez' })
    patientLastName: string;

    @ApiProperty({ example: '123456789' })
    personalId: string;

    @ApiProperty({ example: '1990-01-01' })
    birthDate: Date;

    @ApiProperty({ example: 'ana.gómez@example.com' })
    patientEmail: string;

    @ApiProperty({ example: '1234567890' })
    patientPhone: string;

    @ApiProperty({ example: 'Calle 123, Ciudad' })
    patientAddress: string;
}