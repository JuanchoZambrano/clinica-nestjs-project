import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { PatientsService } from '../patients/patients.service.js';

@Injectable()
export class AppointmentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly patientsService: PatientsService,
  ) {}

  async create(data: {
    patientId: number;
    medicId: number;
    appointmentDate: Date | string;
    observation?: string;
  }) {
    const patient = await this.patientsService.findOne(data.patientId);
    if (!patient) throw new NotFoundException('El paciente no existe');

    return this.prisma.appointment.create({
      data: {
        patientId: data.patientId,
        medicId: data.medicId,
        appointmentDate: new Date(data.appointmentDate),
        observation: data.observation,
      },
      include: {
        patient: {
          select: {
            patientName: true,
            patientLastName: true,
          },
        },
      },
    });
  }

  findAll() {
    return this.prisma.appointment.findMany();
  }
}
