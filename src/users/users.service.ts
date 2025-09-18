import {  Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Repository } from 'typeorm';
import { Profile } from 'src/profile/entities/profile.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';


@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,

    @InjectRepository(Profile)
    private profileRepository: Repository<Profile>,
  ) {}

  public async createUser(createUserDto: CreateUserDto) {
    let profile = this.profileRepository.create(createUserDto.profile);
    // await this.profileRepository.save(profile);

    let user = this.userRepository.create(createUserDto);

    user.profile = profile;

    await this.userRepository.save(user);
  }

  async findAll() {
    return await this.userRepository.find();
  }

  async findOne(id: number) {
    return await this.userRepository.findOneBy({ id});
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    // Fetch the user, including the related profile
    let user = await this.userRepository.findOne({ where: { id }, relations: ['profile'] });
  
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
  
    // Update user properties
    Object.assign(user, updateUserDto);
  
    // Automatically updates related entities due to cascading
    return await this.userRepository.save(user);
  }
  

  async  delete(id: number) {
    // Find the user by ID
    // const user = await this.userRepository.findOneBy({ id });
  
    // if (!user) {
    //   throw new NotFoundException(`User with ID ${id} not found`);
    // }
  
    // Delete the user
    await this.userRepository.delete(id);
  
    // Delete the associated profile if it exists
    // if (user.profile?.id) {
    //   await this.profileRepository.delete(user.profile.id);
    // }
    return {deleted:true}  }
}
