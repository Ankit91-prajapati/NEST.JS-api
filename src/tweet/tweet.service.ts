import { InjectRepository } from '@nestjs/typeorm';
import { CreateTweetDto } from './dto/create-tweet.dto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { Tweet } from './entities/tweet.entity';
import { Repository } from 'typeorm';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class TweetService {
  constructor(
    @InjectRepository(Tweet)
    private readonly tweetRepo: Repository<Tweet>,
    private readonly userService: UsersService,
  ) {}

  async createtweet(createTweetDto: CreateTweetDto): Promise<Tweet> {
    // Find the user and validate
    const user = await this.userService.findOne(createTweetDto.userId);
  
    if (!user) {
      throw new NotFoundException(`User with ID ${createTweetDto.userId} not found`);
    }
  
    // Create the tweet with the user relation and save it
    const tweet = this.tweetRepo.create({ ...createTweetDto, user });
    return await this.tweetRepo.save(tweet);
  }
  
}
