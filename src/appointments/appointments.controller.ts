import { Body, Controller, Post, Get, Delete, Put, Param } from '@nestjs/common';
import { AppointmentsService } from './appointments.service.js';
import { ApiOperation, ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { CreateAppointmentDto } from './dto/create.appointment.dto.js';
import { UpdateAppointmentDto } from './dto/update.appointment.dto.js';

@ApiBearerAuth('bearer')
@Controller('appointments')
@ApiTags('Appointments')
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @ApiOperation({ summary: 'Crea una nueva cita' })
  @Post()
  create(@Body() dto: CreateAppointmentDto) {
    return this.appointmentsService.create(dto);
  }

  @ApiOperation({ summary: 'Lista todas las citas' })
  @Get()
  findAll() {
    return this.appointmentsService.findAll();
  }

  @ApiOperation({ summary: 'Obtiene una cita por su ID' })
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.appointmentsService.findOne(id);
  }

  @ApiOperation({ summary: 'Actualiza una cita por su ID' })
  @Put(':id')
  update(@Param('id') id: number, @Body() dto: UpdateAppointmentDto) {
    return this.appointmentsService.update(id, dto);
  }

  @ApiOperation({ summary: 'Elimina una cita por su ID' })
  @Delete(':id/delete')
  remove(@Param('id') id: number) {
    return this.appointmentsService.remove(id);
  }
}
