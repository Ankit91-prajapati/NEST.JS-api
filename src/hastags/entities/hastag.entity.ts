import { Tweet } from 'src/tweet/entities/tweet.entity';
import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Hastag {
  @PrimaryGeneratedColumn()
  id: number;
  @Column({ type: 'varchar' ,nullable:false})
  name: string;

  @ManyToMany(() => Tweet, (tweet) => tweet.hastags)
  tweets: Tweet[];
}
