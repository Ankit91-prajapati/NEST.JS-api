import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { HastagsService } from './hastags.service';
import { CreateHastagDto } from './dto/create-hastag.dto';
import { UpdateHastagDto } from './dto/update-hastag.dto';

@Controller('hastags')
export class HastagsController {
  constructor(private readonly hastagsService: HastagsService) {}

  @Post()
  create(@Body() createHastagDto: CreateHastagDto) {
    return this.hastagsService.create(createHastagDto);
  }

  @Get()
  findAll() {
    return this.hastagsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.hastagsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateHastagDto: UpdateHastagDto) {
    return this.hastagsService.update(+id, updateHastagDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.hastagsService.remove(+id);
  }
}
