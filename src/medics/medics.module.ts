import { Module } from '@nestjs/common';
import { MedicsController } from './medics.controller.js';
import { MedicsService } from './medics.service.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule],
  controllers: [MedicsController],
  providers: [MedicsService]
})
export class MedicsModule {}
