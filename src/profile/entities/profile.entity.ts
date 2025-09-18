import { User } from "src/users/entities/user.entity";
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Profile{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        type:"varchar",
        nullable:true,
        length:50
    })
    firstname:string;

    @Column({
        type:"varchar",
        nullable:true,
        length:50
    })
    lastname:string;


    @Column({
        type:"varchar",
        nullable:true,
        length:5
    })
    gender:string;


  @Column({
    type:"timestamp",
    nullable:true
  })
    dateOfBirth:Date

    @Column({
        type:"varchar",
        length:500,
        nullable:true
    })
    bio:string

    @OneToOne(()=>User , (user)=>user.profile )
    
    user:User

}