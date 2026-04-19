import { useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X, Plus as PlusIcon } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import {
  ADDRESS_AR,
  buildWhatsAppLink,
  formatPrice,
  PHONE_PRIMARY,
} from "@/data/menu";
import { toast } from "@/hooks/use-toast";

const MAX_NAME = 60;
const MAX_ADDRESS = 200;
const MAX_NOTES = 250;

export const CartDrawer = () => {
  const { lines, updateQty, remove, total, count, isCartOpen, closeCart, clear } = useCart();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [orderNotes, setOrderNotes] = useState("");

  if (!isCartOpen) return null;

  const handleSend = () => {
    const trimmedName = name.trim();
    const trimmedAddress = address.trim();

    if (lines.length === 0) {
      toast({ title: "السلة فارغة", description: "أضف أصناف قبل إرسال الطلب." });
      return;
    }
    if (!trimmedName) {
      toast({ title: "الاسم مطلوب", description: "من فضلك اكتب اسمك." });
      return;
    }
    if (!trimmedAddress) {
      toast({ title: "العنوان مطلوب", description: "من فضلك اكتب عنوان التوصيل." });
      return;
    }

    const itemsTxt = lines
      .map((l, i) => {
        const sub = `${i + 1}. ${l.name} × ${l.qty} = ${formatPrice(l.price * l.qty)}`;
        return l.notes ? `${sub}\n   • ملاحظات: ${l.notes}` : sub;
      })
      .join("\n");

    const message =
      `🍗 *طلب جديد من بافانا*\n\n` +
      `👤 الاسم: ${trimmedName}\n` +
      `📍 العنوان: ${trimmedAddress}\n\n` +
      `🧾 *الطلب:*\n${itemsTxt}\n\n` +
      `💰 *الإجمالي: ${formatPrice(total)}*\n` +
      (orderNotes.trim() ? `\n📝 ملاحظات عامة: ${orderNotes.trim()}\n` : "") +
      `\nشكرًا 🙏`;

    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-[55] flex justify-start bg-foreground/60 backdrop-blur-sm"
      onClick={closeCart}
    >
      <div
        className="animate-slide-up flex h-full w-full max-w-md flex-col bg-background shadow-fire"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-card p-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-fire text-primary-foreground shadow-fire">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <div className="text-lg font-extrabold leading-tight">سلة الطلب</div>
              <div className="text-xs text-muted-foreground">{count} عنصر</div>
            </div>
          </div>
          <button
            onClick={closeCart}
            aria-label="إغلاق"
            className="rounded-full p-2 text-foreground hover:bg-muted"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-3 text-6xl">🛒</div>
              <p className="text-muted-foreground">السلة فاضية. اختار من المنيو وابدأ طلبك!</p>
            </div>
          ) : (
            lines.map((l) => (
              <div key={l.id} className="rounded-2xl border border-border bg-card p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="font-bold leading-tight">{l.name}</div>
                    <div className="text-sm text-muted-foreground">{formatPrice(l.price)}</div>
                    {l.notes && (
                      <div className="mt-1 rounded-lg bg-muted px-2 py-1 text-xs text-muted-foreground">
                        📝 {l.notes}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => remove(l.id)}
                    aria-label="حذف"
                    className="shrink-0 rounded-full p-2 text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(l.id, l.qty - 1)}
                      aria-label="إنقاص"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-muted hover:bg-secondary"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <div className="w-6 text-center font-extrabold">{l.qty}</div>
                    <button
                      onClick={() => updateQty(l.id, l.qty + 1)}
                      aria-label="زيادة"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-fire text-primary-foreground"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="font-extrabold text-primary">
                    {formatPrice(l.price * l.qty)}
                  </div>
                </div>
              </div>
            ))
          )}

          {lines.length > 0 && (
            <button
              onClick={() => {
                closeCart();
                setTimeout(() => {
                  const el = document.getElementById("menu");
                  el?.scrollIntoView({ behavior: "smooth" });
                }, 200);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary/40 bg-primary/5 p-4 text-base font-bold text-primary transition-smooth hover:border-primary hover:bg-primary/10"
            >
              <PlusIcon className="h-5 w-5" />
              إضافة وجبة أخرى للطلب
            </button>
          )}

          {lines.length > 0 && (
            <div className="space-y-3 pt-2">
              <div>
                <label className="mb-1 block text-sm font-bold">الاسم *</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, MAX_NAME))}
                  placeholder="اسمك بالكامل"
                  className="w-full rounded-2xl border border-input bg-background p-3 text-base outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold">العنوان *</label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value.slice(0, MAX_ADDRESS))}
                  placeholder="المنطقة، الشارع، رقم البيت / الدور"
                  rows={2}
                  className="w-full rounded-2xl border border-input bg-background p-3 text-base outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold">ملاحظات على الطلب (اختياري)</label>
                <textarea
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value.slice(0, MAX_NOTES))}
                  placeholder="مثال: التوصيل بعد الساعة 8، المبنى بدون مصعد…"
                  rows={2}
                  className="w-full rounded-2xl border border-input bg-background p-3 text-base outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-sm text-muted-foreground">الإجمالي</div>
            <div className="text-2xl font-extrabold text-primary">{formatPrice(total)}</div>
          </div>
          <Button
            variant="whatsapp"
            size="xl"
            className="w-full"
            onClick={handleSend}
            disabled={lines.length === 0}
          >
            <WhatsAppIcon className="ms-1 h-5 w-5" />
            إرسال الطلب عبر واتساب
          </Button>
          {lines.length > 0 && (
            <button
              onClick={clear}
              className="mt-2 w-full text-center text-xs text-muted-foreground underline-offset-2 hover:underline"
            >
              تفريغ السلة
            </button>
          )}
          <div className="mt-3 text-center text-[11px] text-muted-foreground">
            للاستفسار: <a href={`tel:${PHONE_PRIMARY}`} className="font-bold text-foreground">{PHONE_PRIMARY}</a> · {ADDRESS_AR}
          </div>
        </div>
      </div>
    </div>
  );
};
