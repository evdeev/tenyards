const rubles = new Intl.NumberFormat('ru-RU');

const unitLabels = {
  session: 'за занятие',
  hour: 'за час',
  shots: 'за серию',
  games: 'за игру',
  visit: 'за посещение',
  unknown: 'единица требует уточнения',
} as const;

export function formatPrice(price: {
  amountRub?: number | undefined;
  kind: 'fixed' | 'from' | 'on-request' | 'unknown';
  unit: keyof typeof unitLabels;
  quantity: number;
}): string {
  if (price.kind === 'on-request') return 'Стоимость по запросу';
  if (price.kind === 'unknown' || price.amountRub === undefined) return 'Стоимость уточняйте';

  const prefix = price.kind === 'from' ? 'от ' : '';
  const quantity = price.quantity > 1 ? ` · ${price.quantity}` : '';
  return `${prefix}${rubles.format(price.amountRub)} ₽ ${unitLabels[price.unit]}${quantity}`;
}
