import { getCollection, type CollectionEntry } from 'astro:content';
import { contacts, schedules } from '../data/site';

export type ServiceEntry = CollectionEntry<'services'>;

export async function getServices(options: { publishedOnly?: boolean } = {}): Promise<ServiceEntry[]> {
  const services = await getCollection('services');
  validateServices(services);
  return services
    .filter((service) => !options.publishedOnly || service.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

export function validateServices(services: ServiceEntry[]): void {
  const contactIds = new Set(contacts.map(({ id }) => id));
  const scheduleIds = new Set(schedules.map(({ id }) => id));
  const routeIds = new Set<string>();

  for (const service of services) {
    if (service.id !== service.data.id) {
      throw new Error(`ID услуги ${service.data.id} не совпадает с именем файла ${service.id}`);
    }
    if (routeIds.has(service.data.id)) throw new Error(`Повторный ID услуги: ${service.data.id}`);
    routeIds.add(service.data.id);

    for (const id of service.data.booking.contactIds) {
      if (!contactIds.has(id)) throw new Error(`Услуга ${service.id} ссылается на неизвестный контакт ${id}`);
    }
    if (service.data.scheduleId && !scheduleIds.has(service.data.scheduleId)) {
      throw new Error(`Услуга ${service.id} ссылается на неизвестное расписание ${service.data.scheduleId}`);
    }
    const priceIds = new Set<string>();
    for (const price of service.data.prices) {
      if (priceIds.has(price.id)) throw new Error(`Повторный тариф ${service.id}/${price.id}`);
      priceIds.add(price.id);
    }
    if (service.data.status === 'published' && service.data.prices.length === 0 && !service.data.pricingNote) {
      throw new Error(`Для опубликованной услуги ${service.id} требуется тариф или pricingNote`);
    }
  }
}
