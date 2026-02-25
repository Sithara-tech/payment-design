import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentsModule } from './payments/payments.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '123',
      database: 'payments_db',
      autoLoadEntities: true,
      synchronize: true, // ❗ dev only
    }),
    PaymentsModule,
  ],
})
export class AppModule {}
