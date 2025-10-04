import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

//Mapping to  the cities table in the database with the respective columns
@Entity({name: 'cities'})
export class City {
    @PrimaryGeneratedColumn() //id acts as the primarty key
   id: number;

    @Column({unique: true}) //name should be unique
    name: string;

    @Column({type: 'text', nullable: true})
    description: string;

    @Column({type: 'boolean', default: true})
    active: boolean;


}
