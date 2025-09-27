import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from './config/config.module';
import { ParticipantesModule } from './participantes/participantes.module';
import { EquiposModule } from './equipos/equipos.module';
import { RondasModule } from './rondas/rondas.module';
import { ResultadosModule } from './resultados/resultados.module';
import { CompetenciaModule } from './competencia/competencia.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { PublicController } from './public/public.controller';

@Module({
  imports: [AuthModule, ConfigModule, ParticipantesModule, EquiposModule, RondasModule, ResultadosModule, CompetenciaModule, UsuariosModule],
  controllers: [AppController, PublicController],
  providers: [AppService],
})
export class AppModule {}
