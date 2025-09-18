import { Optional } from "@nestjs/common";
import { IsArray, IsEmail, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from "class-validator"
import { CreateProfileDto } from "src/profile/dto/create-profile.dto"


export  class CreateUserDto {
    @IsString()
    
    @IsNotEmpty({message:"it should not empty"})
    @MaxLength(100)
    username:string;

    @IsString()
    @IsNotEmpty()
    @IsEmail()
    @MaxLength(100)
    email:string ;
     
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    password:string ;

   @IsOptional()
    profile:CreateProfileDto
   
   
}
