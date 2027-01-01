import {useEffect, useMemo, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, Search, X} from 'lucide-react';
import {
  SERVICE_CARDS,
  UI_COPY,
  YNNY_ASSETS,
  type BlogPost,
  type Lang,
  type ServiceCardItem,
} from '../data/kgData';
import {YnnyButton} from './YnnyButton';

interface ServiceModalProps {
  lang: Lang;
  service: ServiceCardItem | null;
  onClose: () => void;
  onBook: (serviceTitle: string) => void;
}

export function ServiceDetailModal({
  lang,
  service,
  onClose,
  onBook,
}: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [service, onClose]);

  if (!service) return null;
  const title = lang === 'ru' ? service.titleRu : service.titleKg;
  const summary = lang === 'ru' ? service.summaryRu : service.summaryKg;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="flex max-h-[92svh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[20px] bg-white shadow-2xl sm:rounded-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-48 w-full shrink-0 overflow-hidden bg-[#3C391C] sm:h-56">
          <img
            src={service.image}
            alt={title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-2.5 h-1 w-10 -translate-x-1/2 rounded-full bg-white/60 sm:hidden"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#3C391C] shadow cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
          <h3 className="absolute bottom-4 left-5 right-5 text-[28px] font-semibold leading-none text-white sm:bottom-5 sm:left-6 sm:text-[36px]">
            {title}
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8">
          <p className="text-[14px] leading-[1.6] text-[#505050] sm:text-[15px]">
            {summary}
          </p>

          <div className="mt-5 divide-y divide-[#E8E3BE] border-y border-[#E8E3BE]">
            {service.menu.map((item) => {
              const itemName = lang === 'ru' ? item.nameRu : item.nameKg;
              return (
                <button
                  key={item.nameRu}
                  type="button"
                  onClick={() => {
                    onClose();
                    onBook(itemName);
                  }}
                  className="flex w-full flex-col justify-between gap-1.5 py-4 text-left transition-colors hover:bg-[#FFFBDE]/50 active:bg-[#FFFBDE] sm:flex-row sm:items-center sm:gap-4 cursor-pointer"
                >
                  <div>
                    <p className="text-[15px] font-semibold text-[#3C391C]">
                      {itemName}
                    </p>
                    <p className="text-[13px] text-[#505050]">
                      {lang === 'ru' ? item.detailRu : item.detailKg}
                    </p>
                  </div>
                  <span className="text-[15px] font-semibold text-[#3C391C] tabular-nums shrink-0">
                    {item.priceRu}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <YnnyButton
              label={UI_COPY[lang].hero.btn}
              onClick={() => {
                onClose();
                onBook(title);
              }}
              className="w-full sm:w-auto"
            />
            <button
              type="button"
              onClick={onClose}
              className="mx-auto min-h-[40px] text-[14px] text-[#505050] underline underline-offset-4 hover:text-black cursor-pointer sm:mx-0"
            >
              {lang === 'ru' ? 'Закрыть' : 'Жабуу'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface PriceListModalProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
  onBookItem: (itemLabel: string) => void;
}

export function PriceListModal({
  lang,
  open,
  onClose,
  onBookItem,
}: PriceListModalProps) {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<string>('all');
  const t = UI_COPY[lang].priceModal;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICE_CARDS.filter((s) => cat === 'all' || s.id === cat).flatMap(
      (s) =>
        s.menu
          .filter((item) => {
            if (!q) return true;
            return (
              item.nameRu.toLowerCase().includes(q) ||
              item.nameKg.toLowerCase().includes(q) ||
              item.detailRu.toLowerCase().includes(q) ||
              item.detailKg.toLowerCase().includes(q) ||
              s.titleRu.toLowerCase().includes(q)
            );
          })
          .map((item) => ({
            ...item,
            catId: s.id,
            catTitle: lang === 'ru' ? s.titleRu : s.titleKg,
          }))
    );
  }, [query, cat, lang]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[20px] bg-white shadow-2xl sm:max-h-[88vh] sm:rounded-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-[#3C391C] px-5 py-4 text-white sm:px-6 sm:py-5">
          <h3 className="text-[20px] font-semibold sm:text-[22px]">{t.title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close price list"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 hover:bg-white hover:text-[#3C391C] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3 border-b border-[#E8E3BE] bg-[#FFFBDE]/40 px-5 py-3.5 sm:px-6 sm:py-4">
          <div className="flex min-h-[46px] items-center gap-2.5 rounded-[8px] border border-[#C9C4A7] bg-white px-3.5">
            <Search className="h-4 w-4 text-[#505050] shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPh}
              className="w-full bg-transparent text-[16px] text-black placeholder:text-[#787467] focus:outline-none sm:text-[14px]"
            />
          </div>

          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setCat('all')}
              className={`min-h-[38px] rounded-[24px] px-4 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                cat === 'all'
                  ? 'bg-[#3C391C] text-white'
                  : 'border border-[#D4CFAF] bg-white text-[#3C391C] hover:bg-[#E8E3BE]'
              }`}
            >
              {t.all}
            </button>
            {SERVICE_CARDS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCat(s.id)}
                className={`min-h-[38px] rounded-[24px] px-4 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  cat === s.id
                    ? 'bg-[#3C391C] text-white'
                    : 'border border-[#D4CFAF] bg-white text-[#3C391C] hover:bg-[#E8E3BE]'
                }`}
              >
                {lang === 'ru' ? s.titleRu : s.titleKg}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-2 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6">
          {rows.length === 0 ? (
            <p className="py-12 text-center text-[15px] text-[#505050]">
              {t.empty}
            </p>
          ) : (
            <div className="divide-y divide-[#E8E3BE]">
              {rows.map((row) => {
                const name = lang === 'ru' ? row.nameRu : row.nameKg;
                const detail = lang === 'ru' ? row.detailRu : row.detailKg;
                return (
                  <div
                    key={`${row.catId}-${row.nameRu}`}
                    className="flex flex-col justify-between gap-2.5 py-4 sm:flex-row sm:items-center sm:gap-6"
                  >
                    <div>
                      <p className="text-[12px] text-[#7A6F3A]">{row.catTitle}</p>
                      <p className="text-[15px] font-semibold text-[#3C391C]">
                        {name}
                      </p>
                      <p className="text-[13px] text-[#505050]">{detail}</p>
                    </div>
                    <div className="flex items-center justify-between gap-4 shrink-0 sm:justify-end">
                      <span className="text-[15px] font-semibold text-[#3C391C] tabular-nums whitespace-nowrap">
                        {row.priceRu}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onBookItem(name);
                        }}
                        className="min-h-[38px] rounded-[24px] border border-[#3C391C] px-4 text-[13px] font-medium text-[#3C391C] whitespace-nowrap transition-colors hover:bg-[#3C391C] hover:text-white active:scale-95 cursor-pointer"
                      >
                        {t.book}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface BlogModalProps {
  lang: Lang;
  post: BlogPost | null;
  onClose: () => void;
  onBook: () => void;
}

export function BlogDetailModal({lang, post, onClose, onBook}: BlogModalProps) {
  useEffect(() => {
    if (!post) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [post, onClose]);

  if (!post) return null;
  const title = lang === 'ru' ? post.titleRu : post.titleKg;
  const body = lang === 'ru' ? post.bodyRu : post.bodyKg;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="flex max-h-[92svh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[20px] bg-white shadow-2xl sm:rounded-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 w-full shrink-0 bg-[#3C391C] sm:h-64">
          <img
            src={post.image}
            alt={title}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-2.5 h-1 w-10 -translate-x-1/2 rounded-full bg-white/60 sm:hidden"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="absolute right-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#3C391C] shadow cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8">
          <h3 className="text-[22px] font-semibold leading-tight text-[#3C391C] sm:text-[26px]">
            {title}
          </h3>
          <div className="mt-4 space-y-4 text-[15px] leading-[1.7] text-[#333333]">
            {body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E3BE] pt-5">
            <YnnyButton
              label={UI_COPY[lang].hero.btn}
              onClick={() => {
                onClose();
                onBook();
              }}
              className="w-full sm:w-auto"
            />
            <button
              type="button"
              onClick={onClose}
              className="mx-auto min-h-[40px] text-[14px] text-[#505050] underline underline-offset-4 hover:text-black cursor-pointer sm:mx-0"
            >
              {lang === 'ru' ? 'Закрыть' : 'Жабуу'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface TourModalProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
}

export function Tour360Modal({lang, open, onClose}: TourModalProps) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const slides = useMemo(
    () => [
      {
        src: YNNY_ASSETS.frontDesk,
        labelRu: '1-й этаж — Ресепшн и зона приветствия',
        labelKg: '1-кабат — Ресепшн жана тосуп алуу аймагы',
      },
      ...YNNY_ASSETS.heroSlides.map((s) => ({
        src: s.src,
        labelRu: s.captionRu,
        labelKg: s.captionKg,
      })),
    ],
    []
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % slides.length);
      if (e.key === 'ArrowLeft')
        setIndex((i) => (i - 1 + slides.length) % slides.length);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose, slides.length]);

  if (!open) return null;
  const slide = slides[index];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      if (delta < 0) {
        setIndex((i) => (i + 1) % slides.length);
      } else {
        setIndex((i) => (i - 1 + slides.length) % slides.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-0 backdrop-blur-sm sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-4xl bg-[#3C391C] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-3.5 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <p className="text-[12px] text-[#E8E3BE] tabular-nums">
              {index + 1} / {slides.length} ·{' '}
              {lang === 'ru' ? 'Свайпните фото' : 'Сүрөттү жылдырыңыз'}
            </p>
            <h3 className="truncate text-[16px] font-semibold sm:text-[18px]">
              {lang === 'ru' ? slide.labelRu : slide.labelKg}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close virtual tour"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white hover:text-[#3C391C] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className="relative aspect-[4/3] w-full overflow-hidden bg-black sm:aspect-[16/9]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <img
            src={slide.src}
            alt={lang === 'ru' ? slide.labelRu : slide.labelKg}
            className="h-full w-full object-cover select-none"
            draggable={false}
          />
          <button
            type="button"
            onClick={() =>
              setIndex((i) => (i - 1 + slides.length) % slides.length)
            }
            aria-label="Previous room"
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#3C391C] active:scale-95 hover:bg-white cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % slides.length)}
            aria-label="Next room"
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#3C391C] active:scale-95 hover:bg-white cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Clickable thumbnail filmstrip */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto bg-[#2E2C15] px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          {slides.map((s, idx) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setIndex(idx)}
              className={`h-12 w-18 shrink-0 overflow-hidden border-2 transition-opacity cursor-pointer ${
                idx === index
                  ? 'border-[#E8E3BE] opacity-100'
                  : 'border-transparent opacity-55 hover:opacity-90'
              }`}
              aria-label={lang === 'ru' ? s.labelRu : s.labelKg}
            >
              <img src={s.src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
