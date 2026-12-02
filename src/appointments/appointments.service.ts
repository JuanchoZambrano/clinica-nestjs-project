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

    const medic = await this.prisma.medic.findUnique({
      where: { id: data.medicId },
    });
    if (!medic) throw new NotFoundException('El médico no existe');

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

  async findAll() {
    return this.prisma.appointment.findMany();
  }

  async findOne(id: number) {
    return this.prisma.appointment.findUnique({
      where: { id },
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

  async update(
    id: number,
    data: { appointmentDate?: Date; observation?: string },
  ) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
    });
    if (!appointment) throw new NotFoundException('La cita no existe');

    return this.prisma.appointment.update({
      where: { id },
      data: {
        appointmentDate: data.appointmentDate
          ? new Date(data.appointmentDate)
          : undefined,
        observation: data.observation,
      },
    });
  }

  async remove(id: number) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
    });
    if (!appointment) throw new NotFoundException('La cita no existe');

    return this.prisma.appointment.delete({ where: { id } });
  }
}
