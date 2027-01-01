import {useEffect, useState, type FormEvent} from 'react';
import {Check, Gift, Minus, Plus, Trash2, X} from 'lucide-react';
import {
  CONTACT_INFO,
  SALE_PRODUCTS,
  UI_COPY,
  formatSom,
  type Lang,
} from '../data/kgData';
import {YnnyButton} from './YnnyButton';

export interface YnnyCartItem {
  id: string;
  quantity: number;
}

interface YnnyCartDrawerProps {
  lang: Lang;
  open: boolean;
  items: YnnyCartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function YnnyCartDrawer({
  lang,
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: YnnyCartDrawerProps) {
  const t = UI_COPY[lang].cart;
  const [stage, setStage] = useState<'cart' | 'checkout' | 'done'>('cart');
  const [isGift, setIsGift] = useState(false);
  const [giftTo, setGiftTo] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [payMethod, setPayMethod] = useState<'MBANK' | 'O!Деньги' | 'Карта' | 'Наличные'>('MBANK');
  const [orderRef, setOrderRef] = useState('');
  const [waSummaryUrl, setWaSummaryUrl] = useState('');

  useEffect(() => {
    if (!open) return;
    if (items.length > 0 && stage === 'done') setStage('cart');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, items.length, stage, onClose]);

  if (!open) return null;

  const entries = items
    .map((item) => {
      const product = SALE_PRODUCTS.find((p) => p.id === item.id);
      return product ? {product, quantity: item.quantity} : null;
    })
    .filter(
      (x): x is {product: (typeof SALE_PRODUCTS)[number]; quantity: number} =>
        Boolean(x)
    );

  const subtotal = entries.reduce(
    (sum, e) => sum + e.product.price * e.quantity,
    0
  );

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const ref = `YN-KG-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(ref);
    const lines = entries
      .map(
        (entry) =>
          `• ${lang === 'ru' ? entry.product.titleRu : entry.product.titleKg} × ${entry.quantity} (${formatSom(entry.product.price * entry.quantity)})`
      )
      .join('\n');
    const msg = [
      `Заказ #${ref} — Yukie Natori Bishkek`,
      `Клиент: ${name.trim()} (${phone.trim()})`,
      `Оплата: ${payMethod}`,
      isGift ? `Подарочный сертификат для: ${giftTo || '—'}` : '',
      isGift && giftNote ? `Пожелание: ${giftNote}` : '',
      '',
      lines,
      `Итого: ${formatSom(subtotal)}`,
    ]
      .filter(Boolean)
      .join('\n');
    setWaSummaryUrl(
      `#demo`
    );
    onClear();
    setStage('done');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-[#3C391C] px-6 py-5 text-white">
          <h2 className="text-[20px] font-semibold">{t.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 hover:bg-white hover:text-[#3C391C] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {stage === 'done' ? (
            <div className="py-8 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#3C391C] text-white">
                <Check className="h-6 w-6" />
              </div>
              <p className="text-[13px] font-semibold text-[#3C391C] tabular-nums">
                #{orderRef}
              </p>
              <h3 className="mt-2 text-[24px] font-semibold text-black">
                {t.doneTitle}
              </h3>
              <p className="mt-2 text-[14px] leading-[22px] text-[#505050]">
                {t.doneDesc}
              </p>
              <div className="mt-7 flex flex-col items-center gap-3">
                <a
                  href={waSummaryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-[30px] bg-[#1F6B45] px-6 py-3 text-[15px] font-medium text-white hover:bg-[#175235]"
                >
                  {UI_COPY[lang].form.waReady}
                </a>
                <YnnyButton
                  label={t.continue}
                  variant="secondary"
                  onClick={() => {
                    setStage('cart');
                    onClose();
                  }}
                />
              </div>
            </div>
          ) : entries.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-[16px] text-[#505050]">{t.empty}</p>
              <div className="mt-6 flex justify-center">
                <YnnyButton label={t.continue} onClick={onClose} />
              </div>
            </div>
          ) : stage === 'checkout' ? (
            <form onSubmit={handleCheckout} className="space-y-4">
              <input
                type="text"
                required
                autoComplete="name"
                placeholder={UI_COPY[lang].form.name}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="min-h-[48px] w-full rounded-[6px] border border-[#C9C4A7] px-4 py-3 text-[16px] focus:border-[#3C391C] focus:outline-none"
              />
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                placeholder="+996 (555) ___-___"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="min-h-[48px] w-full rounded-[6px] border border-[#C9C4A7] px-4 py-3 text-[16px] tabular-nums focus:border-[#3C391C] focus:outline-none"
              />

              <div>
                <p className="mb-2 text-[13px] font-semibold text-[#3C391C]">
                  {lang === 'ru' ? 'Способ оплаты' : 'Төлөм ыкмасы'}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(['MBANK', 'O!Деньги', 'Карта', 'Наличные'] as const).map(
                    (method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPayMethod(method)}
                        className={`min-h-[44px] rounded-[6px] border text-[13px] font-medium transition-colors cursor-pointer ${
                          payMethod === method
                            ? 'border-[#3C391C] bg-[#3C391C] text-white'
                            : 'border-[#D4CFAF] text-[#3C391C] hover:bg-[#FFFBDE]'
                        }`}
                      >
                        {method}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="border border-[#E8E3BE] bg-[#FFFBDE]/50 p-4 space-y-3">
                <label className="flex min-h-[36px] items-center gap-2 text-[14px] font-medium text-[#3C391C] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isGift}
                    onChange={(e) => setIsGift(e.target.checked)}
                    className="h-5 w-5 accent-[#3C391C]"
                  />
                  <Gift className="h-4 w-4 shrink-0" />
                  <span>{t.giftToggle}</span>
                </label>
                {isGift && (
                  <div className="space-y-2.5 pt-1">
                    <input
                      type="text"
                      placeholder={t.giftTo}
                      value={giftTo}
                      onChange={(e) => setGiftTo(e.target.value)}
                      className="min-h-[46px] w-full rounded-[6px] border border-[#C9C4A7] bg-white px-3.5 py-2.5 text-[16px] focus:border-[#3C391C] focus:outline-none sm:text-[14px]"
                    />
                    <input
                      type="text"
                      placeholder={t.giftNote}
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      className="min-h-[46px] w-full rounded-[6px] border border-[#C9C4A7] bg-white px-3.5 py-2.5 text-[16px] focus:border-[#3C391C] focus:outline-none sm:text-[14px]"
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-between border-t border-[#E8E3BE] pt-4 text-[16px] font-semibold text-[#3C391C]">
                <span>{t.subtotal}</span>
                <span className="tabular-nums">{formatSom(subtotal)}</span>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStage('cart')}
                  className="min-h-[44px] px-2 text-[14px] text-[#505050] underline cursor-pointer"
                >
                  {t.back}
                </button>
                <YnnyButton label={t.confirm} type="submit" />
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="bg-[#FFFBDE]/70 px-4 py-2.5 text-[12px] text-[#3C391C]">
                {t.freeDelivery}
              </div>
              <div className="divide-y divide-[#E8E3BE]">
                {entries.map(({product, quantity}) => (
                  <div key={product.id} className="flex gap-4 py-4">
                    <img
                      src={product.image}
                      alt={lang === 'ru' ? product.titleRu : product.titleKg}
                      className="h-20 w-20 shrink-0 object-cover bg-[#F4F2E8]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] font-semibold leading-snug text-[#3C391C]">
                        {lang === 'ru' ? product.titleRu : product.titleKg}
                      </p>
                      <p className="mt-1 text-[14px] font-medium text-black tabular-nums">
                        {formatSom(product.price * quantity)}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#D4CFAF]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-9 w-9 items-center justify-center hover:bg-[#FFFBDE] active:bg-[#E8E3BE] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-[14px] font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label="Increase quantity"
                            className="flex h-9 w-9 items-center justify-center hover:bg-[#FFFBDE] active:bg-[#E8E3BE] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          aria-label="Remove item"
                          className="flex h-9 w-9 items-center justify-center text-[#505050] hover:text-black cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {stage === 'cart' && entries.length > 0 && (
          <div className="border-t border-[#E8E3BE] bg-[#FFFBDE]/40 px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-5">
            <div className="mb-1 flex items-center justify-between text-[17px] font-semibold text-[#3C391C]">
              <span>{t.subtotal}</span>
              <span className="tabular-nums">{formatSom(subtotal)}</span>
            </div>
            <p className="mb-4 text-[12px] text-[#505050]">
              {lang === 'ru' ? CONTACT_INFO.paymentsRu : CONTACT_INFO.paymentsKg}
            </p>
            <YnnyButton
              label={t.checkout}
              onClick={() => setStage('checkout')}
              className="w-full"
            />
          </div>
        )}
      </div>
    </div>
  );
}
