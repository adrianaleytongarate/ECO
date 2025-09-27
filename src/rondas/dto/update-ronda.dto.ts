import { PartialType } from '@nestjs/mapped-types';
import { CreateRondaDto } from './create-ronda.dto';

export class UpdateRondaDto extends PartialType(CreateRondaDto) {}
