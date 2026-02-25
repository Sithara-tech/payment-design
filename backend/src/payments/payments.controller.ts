import { Controller, Post, Body, Get } from '@nestjs/common';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post()
  async create(@Body() body: any) {
    await this.paymentsService.createPayment(body);
    return { message: 'Payment saved successfully 💾' };
  }

  @Get()
  async findAll() {
    return this.paymentsService.getAllPayments();
  }
}
