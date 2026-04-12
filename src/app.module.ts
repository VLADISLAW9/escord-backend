import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule, ProfileModule, UsersModule } from './modules';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'admin',
      password: '1234',
      database: 'escord',
      entities: ['dist/**/*.entity.js'],
      synchronize: true
    }),
    UsersModule,
    AuthModule,
    ProfileModule
  ],
  controllers: [],
  providers: []
})
export class AppModule {}
