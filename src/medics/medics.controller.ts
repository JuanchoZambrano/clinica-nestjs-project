import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { MedicsService } from './medics.service.js';
import { CreateMedicDto } from './dto/create.medic.dto.js';
import { UpdateMedicDto } from './dto/update.medic.dto.js';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { ApiOperation, ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth('bearer')
@Controller('medics')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'RECEPTIONIST')
@ApiTags('Medics')
export class MedicsController {
  constructor(private readonly medicsService: MedicsService) {}

  @ApiOperation({ summary: 'Lista todos los médicos' })
  @Get()
  findAll() {
    return this.medicsService.findAll();
  }

  @ApiOperation({ summary: 'Obtiene un médico por su ID' })
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.medicsService.findOne(id);
  }

  @ApiOperation({ summary: 'Crea un nuevo médico' })
  @Post()
  create(@Body() dto: CreateMedicDto) {
    return this.medicsService.create(dto);
  }

  @ApiOperation({ summary: 'Actualiza un médico existente' })
  @Put(':id')
  update(@Param('id') id: number, @Body() dto: UpdateMedicDto) {
    return this.medicsService.update(id, dto);
  }

  @ApiOperation({ summary: 'Elimina un médico por su ID' })
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.medicsService.remove(id);
  }
}
