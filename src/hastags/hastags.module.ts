import { Hastag } from './entities/hastag.entity';
import { Module } from '@nestjs/common';
import { HastagsService } from './hastags.service';
import { HastagsController } from './hastags.controller';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports:[TypeOrmModule.forFeature([Hastag])],
  controllers: [HastagsController],
  providers: [HastagsService],
})
export class HastagsModule {}
