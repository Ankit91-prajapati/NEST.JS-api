import { Controller, Delete, Param, ParseIntPipe } from '@nestjs/common';
import { ProfileService } from './profile.service';

@Controller('profile')
export class ProfileController {
    constructor(private readonly profileService:ProfileService){}
    @Delete(':id')
    delete(@Param('id' ,ParseIntPipe) id:number){
        return this.profileService.delete(id)
    }
}
