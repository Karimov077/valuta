import { InjectBot, Start, Update, Ctx, On } from 'nestjs-telegraf';
import { Context, Markup } from 'telegraf';
import { CurrencyService } from '../currency/currency.service';

interface MySession {
  currency?: string;
}

@Update()
export class BotService {
  constructor(
    @InjectBot() private bot,
    private readonly currencyService: CurrencyService,
  ) {}

  @Start()
  async start(@Ctx() ctx: Context & { session: MySession }) {
    await ctx.reply(
      'Xush kelibsiz @karimv_u ning valyuta botiga!',
      Markup.keyboard([
        ['💵 Dollar', '₽ Rubl'],
        ['₸ Tenge', '€ Yevro'],
      ])
        .resize()
        .oneTime(),
    );
  }

  @On('text')
  async handleText(@Ctx() ctx: Context & { session: MySession }) {
    const text = (ctx.message as any)?.text;

    const currencyMap = {
      '💵 Dollar': 'USD',
      '₽ Rubl': 'RUB',
      '₸ Tenge': 'KZT',
      '€ Yevro': 'EUR',
    };

    if (currencyMap[text]) {
      ctx.session.currency = currencyMap[text];
      return ctx.reply(
        `Endi ${currencyMap[text]} miqdorini kiriting:`,
        Markup.removeKeyboard()
      );
    }

    const sum = parseFloat(text);
    if (!isNaN(sum) && ctx.session?.currency) {
      const result = await this.currencyService.convertToUZS(
        ctx.session.currency,
        sum,
      );
      return ctx.reply(
        `${result}`,
        Markup.keyboard([
          ['💵 Dollar', '💵 Rubl'],
          ['💵 Tenge', '💵 Yevro'],
        ]).resize()
      );
    }

    return ctx.reply('Iltimos, menyudan tanlang yoki to‘g‘ri raqam kiriting.');
  }
}

