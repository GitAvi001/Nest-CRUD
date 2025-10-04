import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {City} from './entities/city.entity';

@Injectable()
export class CitiesService {
  constructor(
    @InjectRepository(City)
    private readonly citiesRepository:
    Repository<City>){

    }

  //creates a new city in the database
  async create(createCityDto: CreateCityDto) {
    const city  = this.citiesRepository.create(createCityDto);
    return await this.citiesRepository.save(city);
  }

  //retrieves all cities from the database
  async findAll() {
    return await this.citiesRepository.find();
  }

  async findOne(id: number) {
    return await this.citiesRepository.findOne({
      where: { id },
    });
  }

  //updating a existing city 
  async update(id: number, updateCityDto: 
  UpdateCityDto) {
    
    //extracts the city record that want to updated
    const city =  await this.findOne(id);

    if(!city){
      throw new  NotFoundException();
    }

    Object.assign(city, updateCityDto);

    //saving the updated city record
    return await this.citiesRepository.save(city);
  }

  async remove(id: number) {
    const city = await this.findOne(id);
    if(!city){
      throw new  NotFoundException();
    }
    return await this.citiesRepository.remove(city);
  }
}
