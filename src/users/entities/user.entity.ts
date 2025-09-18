import { Delete } from '@nestjs/common';
import { Profile } from 'src/profile/entities/profile.entity';
import { Tweet } from 'src/tweet/entities/tweet.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'varchar',
    nullable: false,
    length: 25,
    unique: true,
  })
  username: string;

  @Column({
    type: 'varchar',
    nullable: false,
    length: 100,
    unique: true,
  })
  email: string;

  @Column({
    type: 'varchar',
    nullable: false,
    length: 50,
    unique: true,
  })
  password: string;

  @OneToOne(()=> Profile , (profile)=>profile.user , {cascade:['update','insert'] , eager:true ,onDelete:'CASCADE' })
 @JoinColumn()
 //when we delete the profile also delete
  profile?:Profile

  @OneToMany(()=>Tweet , (tweet)=>tweet.user)
  tweets:Tweet[]

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  upadatedAt: Date;
  
  @DeleteDateColumn()
  DeletedAt: Date;
}
