import { Injectable } from '@nestjs/common';
import { CreateHastagDto } from './dto/create-hastag.dto';
import { UpdateHastagDto } from './dto/update-hastag.dto';

@Injectable()
export class HastagsService {
  create(createHastagDto: CreateHastagDto) {
    return 'This action adds a new hastag';
  }

  findAll() {
    return `This action returns all hastags`;
  }

  findOne(id: number) {
    return `This action returns a #${id} hastag`;
  }

  update(id: number, updateHastagDto: UpdateHastagDto) {
    return `This action updates a #${id} hastag`;
  }

  remove(id: number) {
    return `This action removes a #${id} hastag`;
  }
}
