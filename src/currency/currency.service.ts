import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class CurrencyService {
  constructor(private readonly httpService: HttpService) {}

  async convertToUZS(code: string, amount: number): Promise<string> {
    const response: any = await firstValueFrom(
      this.httpService.get(`https://api.exchangerate-api.com/v4/latest/${code}`),
    );
    const data = response.data;

    const rate = data.rates.UZS;
    const converted = rate * amount;

    return `${code} => UZS: 1 ${code} = ${rate.toFixed(2)} so'm\n` +
           `${amount} ${code} = ${converted.toFixed(2)} so'm`;
  }
}
