/**
 * Carrito del navegador. Solo guarda `slug → cantidad`: nombre y precio se
 * toman siempre del catálogo, así nunca queda un precio antiguo guardado.
 */
const STORAGE_KEY = 'bunker:cart';
export const CART_EVENT = 'cart:change';
export const MAX_QTY = 99;

export type Cart = Record<string, number>;

// Respaldo en memoria por si el navegador bloquea localStorage.
let memory: Cart = {};

export function readCart(): Cart {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    if (!data || typeof data !== 'object') return {};
    return Object.fromEntries(
      Object.entries(data).filter(([, qty]) => Number.isInteger(qty) && (qty as number) > 0),
    ) as Cart;
  } catch {
    return memory;
  }
}

export function setQty(slug: string, qty: number): void {
  const cart = readCart();
  if (qty > 0) cart[slug] = Math.min(qty, MAX_QTY);
  else delete cart[slug];
  save(cart);
}

export function addToCart(slug: string): void {
  setQty(slug, (readCart()[slug] ?? 0) + 1);
}

export function clearCart(): void {
  save({});
}

function save(cart: Cart): void {
  memory = cart;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    /* almacenamiento bloqueado: el carrito dura esta visita */
  }
  document.dispatchEvent(new Event(CART_EVENT));
}
