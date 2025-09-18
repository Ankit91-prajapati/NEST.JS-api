import { PartialType } from '@nestjs/mapped-types';
import { CreateHastagDto } from './create-hastag.dto';

export class UpdateHastagDto extends PartialType(CreateHastagDto) {}
