import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfileModule } from './profile/profile.module';
import { TweetController } from './tweet/tweet.controller';
import { TweetService } from './tweet/tweet.service';
import { TweetModule } from './tweet/tweet.module';
import { UsersModule } from './users/users.module';
import { HastagsModule } from './hastags/hastags.module';


@Module({
  imports: [
    
    TypeOrmModule.forRootAsync({
      imports:[],
      inject:[],
      useFactory: () => ({
        type: 'postgres',
      // entities: [User ,Profile],
        autoLoadEntities:true,
        synchronize: true,
        host: 'localhost',
        port: 5432,
        username: 'postgres',
        password: '91205980',
        database: 'nestjs',
      }),
    }),
    
    ProfileModule,
    
    TweetModule,
    
    UsersModule,
    
    HastagsModule,
   
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
