import { IsNotEmpty, IsString } from "class-validator";

export class CreateHastagDto {
    @IsString()
    @IsNotEmpty()
    name: string;
    
   
}
