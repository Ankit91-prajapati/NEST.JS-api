import {  IsArray, IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';
export class CreateTweetDto {
  @IsString()
  text: string;

  @IsString()
  @IsOptional()
  image: string;


  @IsNotEmpty()
  @IsInt()
  userId: number;

    @IsArray()
    hastagId: number[];
}
