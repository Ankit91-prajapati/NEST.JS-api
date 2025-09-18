import { IsDate, IsOptional, IsString, MaxLength } from "class-validator";

export class CreateProfileDto{

    @IsString()
    @IsOptional()
    firstname:string;

    @IsString()
    @IsOptional()
    lastname:string ;

    @IsString()
    @IsOptional()
    @MaxLength(5)
    gender:string;

    @IsDate()
    @IsOptional()
    dateOfBirth:Date;
    bio:string;


}