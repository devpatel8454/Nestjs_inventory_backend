import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class invoice {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    cartid: number;

    @Column('decimal')
    totalamount: number;

    @Column('json')
    items: any;
}
