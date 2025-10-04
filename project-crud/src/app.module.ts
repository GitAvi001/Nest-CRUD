import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';
import { CitiesModule } from './cities/cities.module';


@Module({
  imports: [
    ConfigModule.forRoot(), //configure the app for diffeernt environments
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService)=>({
        type: 'postgres',
        host: configService.get<string>('POSTGRES_HOST'),
        port: configService.get<number>('POSTGRES_PORT'),
        username: configService.get<string>('POSTGRES_USER'),
        password: configService.get<string>('POSTGRES_PASSWORD'),
        database: configService.get<string>('POSTGRES_DB'),
        entities: [join(process.cwd(), 'dist/**/*.entity.js')],
        synchronize: true, //should be false in production (it creates tables automatically based on entities)
      })
    }), CitiesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
