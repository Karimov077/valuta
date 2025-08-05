import { Module } from '@nestjs/common';
import { TelegrafModule } from 'nestjs-telegraf';
import { session } from 'telegraf';
import { CurrencyModule } from '../currency/currency.module';
import { BotService } from './bot.service';

@Module({
  imports: [
    TelegrafModule.forRootAsync({
      useFactory: () => ({
        token: '8124366596:AAG_m0wiFmpaM8V6SpqEps2TPhWKD35B4tE',
        middlewares: [session()],
      }),
    }),
    CurrencyModule,
  ],
  providers: [BotService],
})
export class BotModule {}