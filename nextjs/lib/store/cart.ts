import { create } from 'zustand';

export interface CartItem {
  productId: string;
  variantId: string;
  title: string;
  price: number;
  image: string;
  qty: number;
  variant: string;
}

interface CartState {
  items: CartItem[];
  hydrated: boolean;
  hydrate: () => void;
  add: (item: CartItem) => void;
  remove: (productId: string, variantId: string) => void;
  updateQty: (productId: string, variantId: string, qty: number) => void;
  clear: () => void;
}

const STORAGE_KEY = 'qelora-cart-v1';

// Only product data is persisted. Checkout addresses, tokens and card data never
// belong in this store. Prices remain display estimates; checkout prices on the server.
function storedItems(value: unknown): CartItem[] {
  if (!Array.isArray(value) || value.length > 100) return [];
  const seen = new Set<string>();
  return value.flatMap((item) => {
    if (!item || typeof item !== 'object') return [];
    const { productId, variantId, title, price, image, qty, variant } = item;
    if (![productId, variantId, title, image, variant].every(v => typeof v === 'string' && v.length <= 2000)
      || !productId || !variantId || !Number.isFinite(price) || price < 0
      || !Number.isSafeInteger(qty) || qty < 1 || qty > 999) return [];
    const key = JSON.stringify([productId, variantId]);
    if (seen.has(key)) return [];
    seen.add(key);
    return [{ productId, variantId, title, price, image, qty, variant }];
  });
}

export const useCart = create<CartState>((set, get) => ({
  items: [],
  hydrated: false,
  hydrate: () => {
    if (typeof window === 'undefined' || get().hydrated) return;
    let items: CartItem[] = [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const saved = raw ? JSON.parse(raw) : null;
      if (saved?.version === 1) items = storedItems(saved.items);
    } catch { /* Storage may be disabled or contain an obsolete/corrupt cart. */ }
    set({ items, hydrated: true });
  },
  add: (item) => set((s) => {
    const existing = s.items.find((i) => i.productId === item.productId && i.variantId === item.variantId);
    if (existing) {
      return { items: s.items.map((i) => i.productId === item.productId && i.variantId === item.variantId ? { ...i, qty: i.qty + item.qty } : i) };
    }
    return { items: [...s.items, item] };
  }),
  remove: (productId, variantId) => set((s) => ({ items: s.items.filter((i) => !(i.productId === productId && i.variantId === variantId)) })),
  updateQty: (productId, variantId, qty) => set((s) => ({
    items: qty <= 0 ? s.items.filter((i) => !(i.productId === productId && i.variantId === variantId))
      : s.items.map((i) => i.productId === productId && i.variantId === variantId ? { ...i, qty } : i),
  })),
  clear: () => set({ items: [] }),
}));

useCart.subscribe((state, previous) => {
  if (!state.hydrated || state.items === previous.items || typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, items: storedItems(state.items) }));
  } catch { /* Shopping remains available when browser storage is disabled. */ }
});

export function cartCount(items: CartItem[]) { return items.reduce((n, i) => n + i.qty, 0); }
export function cartTotal(items: CartItem[]) { return items.reduce((n, i) => n + i.price * i.qty, 0); }
