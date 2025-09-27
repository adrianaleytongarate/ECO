import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RondasService } from './rondas.service';
import { CreateRondaDto } from './dto/create-ronda.dto';
import { UpdateRondaDto } from './dto/update-ronda.dto';

@Controller('rondas')
export class RondasController {
  constructor(private readonly rondasService: RondasService) {}

  @Post()
  create(@Body() createRondaDto: CreateRondaDto) {
    return this.rondasService.create(createRondaDto);
  }

  @Get()
  findAll() {
    return this.rondasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rondasService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRondaDto: UpdateRondaDto) {
    return this.rondasService.update(+id, updateRondaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rondasService.remove(+id);
  }
}
