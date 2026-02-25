import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class Payment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  cardNumber: string;

  @Column()
  cardName: string;

  @Column()
  expiryMonth: string;

  @Column()
  expiryYear: string;

  @Column()
  cvv: string;

  @CreateDateColumn()
  createdAt: Date;
}
