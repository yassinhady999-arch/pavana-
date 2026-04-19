import { useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { formatPrice, type MenuItem } from "@/data/menu";
import { toast } from "@/hooks/use-toast";

type Props = {
  item: MenuItem | null;
  open: boolean;
  onClose: () => void;
};

const MAX_NOTES = 200;

export const AddToCartModal = ({ item, open, onClose }: Props) => {
  const { addLine, openCart } = useCart();
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState("");

  if (!open || !item) return null;

  const handleAdd = () => {
    addLine({
      name: item.name,
      price: item.price,
      qty,
      notes: notes.trim() || undefined,
    });
    toast({
      title: "تمت الإضافة للطلب ✅",
      description: `${item.name} × ${qty}`,
    });
    setQty(1);
    setNotes("");
    onClose();
    openCart();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-foreground/60 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="animate-slide-up max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-card p-5 shadow-fire sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-2xl font-extrabold leading-tight">{item.name}</h3>
            {item.description && (
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            )}
            <div className="mt-2 inline-block rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-foreground">
              {formatPrice(item.price)}
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="إغلاق"
            className="shrink-0 rounded-full p-2 text-foreground hover:bg-muted"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-bold">الكمية</label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="إنقاص"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-foreground transition-smooth hover:bg-secondary"
              >
                <Minus className="h-5 w-5" />
              </button>
              <div className="min-w-[3rem] text-center text-2xl font-extrabold">{qty}</div>
              <button
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                aria-label="زيادة"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-fire text-primary-foreground shadow-fire transition-smooth hover:brightness-110"
              >
                <Plus className="h-5 w-5" />
              </button>
              <div className="ms-auto text-lg font-bold text-primary">
                {formatPrice(item.price * qty)}
              </div>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold">ملاحظات / إضافات (اختياري)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value.slice(0, MAX_NOTES))}
              placeholder="مثال: بدون مخلل، صوص إضافي…"
              rows={3}
              className="w-full rounded-2xl border border-input bg-background p-3 text-base outline-none transition-smooth focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            <div className="mt-1 text-end text-xs text-muted-foreground">
              {notes.length}/{MAX_NOTES}
            </div>
          </div>

          <div className="pt-2">
            <Button variant="fire" size="xl" className="w-full" onClick={handleAdd}>
              إضافة وعرض السلة
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
