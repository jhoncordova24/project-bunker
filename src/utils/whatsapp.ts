import { SITE } from '@/config/site';
import type { Product } from '@/types/catalog';
import { formatPrice, formatVolume } from './format';

// Todos los mensajes avisan que el cliente llega desde la web.
const GREETING = 'Hola, vengo de la web';

export function buildWhatsAppLink(message = `${GREETING} y quiero hacer un pedido`): string {
  const base = `https://wa.me/${SITE.contact.whatsapp}`;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildProductOrderLink(product: Product): string {
  return buildWhatsAppLink(
    `${GREETING} y voy a pedir: ${product.name} (${formatVolume(product.volumeMl)}) – ${formatPrice(product.price)}`,
  );
}

export function buildCartOrderLink(
  items: { name: string; volume: string; price: number; qty: number }[],
): string {
  const lines = items.map(
    (i) => `• ${i.qty} x ${i.name} (${i.volume}) – ${formatPrice(i.price * i.qty)}`,
  );
  const total = items.reduce((n, i) => n + Math.round(i.price * 100) * i.qty, 0) / 100;
  return buildWhatsAppLink(
    [`${GREETING} y voy a pedir:`, ...lines, `Total: ${formatPrice(total)}`].join('\n'),
  );
}
