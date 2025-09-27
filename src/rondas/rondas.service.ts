import { Injectable } from '@nestjs/common';
import { CreateRondaDto } from './dto/create-ronda.dto';
import { UpdateRondaDto } from './dto/update-ronda.dto';

@Injectable()
export class RondasService {
  create(createRondaDto: CreateRondaDto) {
    return 'This action adds a new ronda';
  }

  findAll() {
    return `This action returns all rondas`;
  }

  findOne(id: number) {
    return `This action returns a #${id} ronda`;
  }

  update(id: number, updateRondaDto: UpdateRondaDto) {
    return `This action updates a #${id} ronda`;
  }

  remove(id: number) {
    return `This action removes a #${id} ronda`;
  }
}
