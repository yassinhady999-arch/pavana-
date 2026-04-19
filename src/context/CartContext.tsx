import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type CartLine = {
  id: string; // unique line id
  name: string;
  price: number;
  qty: number;
  notes?: string;
};

type CartCtx = {
  lines: CartLine[];
  addLine: (line: Omit<CartLine, "id">) => void;
  updateQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  total: number;
  count: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

const Ctx = createContext<CartCtx | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isCartOpen, setOpen] = useState(false);

  const addLine = useCallback((line: Omit<CartLine, "id">) => {
    setLines((prev) => [
      ...prev,
      { ...line, id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}` },
    ]);
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    setLines((prev) => prev.map((l) => (l.id === id ? { ...l, qty: Math.max(1, qty) } : l)));
  }, []);

  const remove = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const { total, count } = useMemo(() => {
    let t = 0;
    let c = 0;
    for (const l of lines) {
      t += l.price * l.qty;
      c += l.qty;
    }
    return { total: t, count: c };
  }, [lines]);

  const value: CartCtx = {
    lines,
    addLine,
    updateQty,
    remove,
    clear,
    total,
    count,
    isCartOpen,
    openCart: () => setOpen(true),
    closeCart: () => setOpen(false),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useCart = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useCart must be used within CartProvider");
  return v;
};
