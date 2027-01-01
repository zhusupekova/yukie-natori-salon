import {useEffect, useMemo, useRef, useState, type FormEvent} from 'react';
import {
  ArrowUp,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  MapPin,
  MessageCircle,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import {
  BLOG_POSTS,
  CONTACT_INFO,
  FAQ_ITEMS,
  FORM_SERVICES,
  SALE_PRODUCTS,
  SERVICE_CARDS,
  UI_COPY,
  YNNY_ASSETS,
  formatSom,
  type BlogPost,
  type Lang,
  type SaleFilterId,
  type ServiceCardItem,
} from './data/kgData';
import {YnnyHeader} from './components/YnnyHeader';
import {YnnyButton} from './components/YnnyButton';
import {
  BlogDetailModal,
  PriceListModal,
  ServiceDetailModal,
  Tour360Modal,
} from './components/YnnyModals';
import {YnnyCartDrawer, type YnnyCartItem} from './components/YnnyCartDrawer';

const CART_STORAGE_KEY = 'ynny_kg_cart_v1';
const REQUESTS_STORAGE_KEY = 'ynny_kg_requests_v1';
const LANG_STORAGE_KEY = 'ynny_kg_lang_v1';

const QUICK_TIMES = ['10:00', '12:00', '14:00', '16:00', '18:00', '19:00'];

function formatDateOffset(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getWeekendDate(): string {
  const d = new Date();
  const dayOfWeek = d.getDay();
  const delta = dayOfWeek === 6 ? 7 : (6 - dayOfWeek + 7) % 7 || 7;
  return formatDateOffset(delta);
}

interface SavedRequest {
  id: string;
  name: string;
  phone: string;
  date1: string;
  time1: string;
  services: string[];
  createdAt: string;
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'kg' ? 'kg' : 'ru';
    } catch {
      return 'ru';
    }
  });
  const t = UI_COPY[lang];

  const [showRibbon, setShowRibbon] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Hero 9-photo Ken Burns slideshow + touch swipe
  const [slideIdx, setSlideIdx] = useState(0);
  const heroTouchX = useRef<number | null>(null);

  // Modals & filters
  const [activeService, setActiveService] = useState<ServiceCardItem | null>(null);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [tourOpen, setTourOpen] = useState(false);
  const [priceListOpen, setPriceListOpen] = useState(false);
  const [saleFilter, setSaleFilter] = useState<SaleFilterId>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Cart state
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<YnnyCartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Appointment Request form & saved history
  const [savedRequests, setSavedRequests] = useState<SavedRequest[]>(() => {
    try {
      const raw = localStorage.getItem(REQUESTS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [showSavedRequests, setShowSavedRequests] = useState(false);
  const [showBackupSlot, setShowBackupSlot] = useState(false);

  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formDate1, setFormDate1] = useState(() => formatDateOffset(1));
  const [formTime1, setFormTime1] = useState('14:00');
  const [formDate2, setFormDate2] = useState('');
  const [formTime2, setFormTime2] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [formMessage, setFormMessage] = useState('');
  const [formConsent, setFormConsent] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [lastWaUrl, setLastWaUrl] = useState('');

  const [policyType, setPolicyType] = useState<'privacy' | 'accessibility' | null>(
    null
  );

  const quickDates = useMemo(
    () => [
      {label: lang === 'ru' ? 'Сегодня' : 'Бүгүн', value: formatDateOffset(0)},
      {label: lang === 'ru' ? 'Завтра' : 'Эртең', value: formatDateOffset(1)},
      {label: lang === 'ru' ? 'Послезавтра' : 'Бүрсүгүнү', value: formatDateOffset(2)},
      {label: lang === 'ru' ? 'В субботу' : 'Ишембиде', value: getWeekendDate()},
    ],
    [lang]
  );

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
    document.documentElement.lang = lang === 'kg' ? 'ky' : 'ru';
  }, [lang]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % YNNY_ASSETS.heroSlides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(savedRequests));
    } catch {
      // ignore
    }
  }, [savedRequests]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const filteredProducts = useMemo(
    () =>
      saleFilter === 'all'
        ? SALE_PRODUCTS
        : SALE_PRODUCTS.filter((p) => p.category === saleFilter),
    [saleFilter]
  );

  const scrollTo = (id: string) => {
    if (id === 'top') {
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    const el = document.getElementById(id);
    el?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  const openServiceById = (id: string) => {
    const found = SERVICE_CARDS.find((s) => s.id === id);
    if (found) setActiveService(found);
  };

  const jumpToRequestForm = (prefillLabel?: string) => {
    if (prefillLabel) {
      setFormMessage((prev) =>
        prev.includes(prefillLabel)
          ? prev
          : prev
            ? `${prev}\n${prefillLabel}`
            : prefillLabel
      );
    }
    setFormSubmitted(false);
    scrollTo('request-appointment');
  };

  const handleAddToCart = (productId: string, label: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === productId);
      if (existing) {
        return prev.map((item) =>
          item.id === productId ? {...item, quantity: item.quantity + 1} : item
        );
      }
      return [...prev, {id: productId, quantity: 1}];
    });
    showToast(
      lang === 'ru'
        ? `Добавлено в корзину: ${label}`
        : `Себетке кошулду: ${label}`
    );
    setCartOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? {...item, quantity: item.quantity + delta} : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleFormService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((item) => item !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleCopyAddress = () => {
    const text = `${CONTACT_INFO.cityRu}, ${CONTACT_INFO.streetRu}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    showToast(t.form.copiedAddress);
  };

  const handleHeroTouchStart = (e: React.TouchEvent) => {
    heroTouchX.current = e.touches[0].clientX;
  };

  const handleHeroTouchEnd = (e: React.TouchEvent) => {
    if (heroTouchX.current === null) return;
    const delta = e.changedTouches[0].clientX - heroTouchX.current;
    if (Math.abs(delta) > 45) {
      setSlideIdx((prev) =>
        delta < 0
          ? (prev + 1) % YNNY_ASSETS.heroSlides.length
          : (prev - 1 + YNNY_ASSETS.heroSlides.length) %
            YNNY_ASSETS.heroSlides.length
      );
    }
    heroTouchX.current = null;
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formPhone.trim()) {
      setFormError(
        lang === 'ru'
          ? 'Пожалуйста, укажите ваше имя и номер телефона / WhatsApp.'
          : 'Сураныч, аты-жөнүңүздү жана телефон / WhatsApp номериңизди жазыңыз.'
      );
      return;
    }
    if (!formConsent) {
      setFormError(
        lang === 'ru'
          ? 'Пожалуйста, отметьте согласие на обработку контактных данных.'
          : 'Сураныч, маалыматты иштетүүгө макулдук белгисин коюңуз.'
      );
      return;
    }

    const reqId = `KG-${Math.floor(1000 + Math.random() * 9000)}`;
    const serviceLabels = selectedServices.map((id) => {
      const found = FORM_SERVICES.find((s) => s.id === id);
      return found ? (lang === 'ru' ? found.ru : found.kg) : id;
    });

    const newRecord: SavedRequest = {
      id: reqId,
      name: formName.trim(),
      phone: formPhone.trim(),
      date1: formDate1,
      time1: formTime1,
      services: serviceLabels,
      createdAt: new Date().toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'ky-KG'),
    };
    setSavedRequests((prev) => [newRecord, ...prev]);

    const waText = [
      `Заявка #${reqId} — Yukie Natori Bishkek`,
      `Имя: ${formName.trim()}`,
      `Телефон: ${formPhone.trim()}`,
      formDate1 ? `Дата: ${formDate1} ${formTime1 || ''}` : '',
      formDate2 ? `Запасная дата: ${formDate2} ${formTime2 || ''}` : '',
      serviceLabels.length ? `Услуги: ${serviceLabels.join(', ')}` : '',
      formMessage ? `Комментарий: ${formMessage.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setLastWaUrl(
      `#demo`
    );
    setFormError(null);
    setFormSubmitted(true);
    showToast(t.form.successTitle);
  };

  return (
    <div id="top" className="min-h-screen bg-white text-black">
      {/* Slim Dismissible Announcement Ribbon (non-sticky so mobile sticky cap stays low) */}
      {showRibbon && (
        <div className="bg-[#E8E3BE] text-[#3C391C]">
          <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-3 px-4 py-1.5 text-[12px] font-medium lg:px-8">
            <button
              type="button"
              onClick={() => scrollTo('products-sale')}
              className="truncate text-left hover:underline cursor-pointer"
            >
              {t.ribbon}
            </button>
            <button
              type="button"
              onClick={() => setShowRibbon(false)}
              aria-label="Close announcement"
              className="shrink-0 p-1 opacity-70 hover:opacity-100 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <YnnyHeader
        lang={lang}
        onChangeLang={setLang}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenService={openServiceById}
        onOpenPriceList={() => setPriceListOpen(true)}
        onScrollTo={scrollTo}
      />

      <main>
        {/* 1. HERO SECTION — Mobile-Optimized Height + Touch Swipe + Quick Access Strip */}
        <section
          onTouchStart={handleHeroTouchStart}
          onTouchEnd={handleHeroTouchEnd}
          className="relative flex min-h-[76svh] w-full flex-col justify-between overflow-hidden bg-black sm:min-h-[82svh] lg:min-h-[calc(100vh-108px)]"
        >
          {YNNY_ASSETS.heroSlides.map((slide, idx) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={lang === 'ru' ? slide.captionRu : slide.captionKg}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1800ms] ease-in-out ${
                idx === slideIdx ? 'opacity-100 hero-ken-burns' : 'opacity-0'
              }`}
            />
          ))}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/35"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 items-center px-5 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
            <div className="flex flex-col items-start gap-6 sm:gap-8">
              <h1 className="max-w-[560px] text-[34px] font-semibold leading-[1.08] text-white sm:text-[52px] lg:text-[62px]">
                {t.hero.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3">
                <YnnyButton
                  label={t.hero.btn}
                  variant="primary"
                  onClick={() => scrollTo('request-appointment')}
                />
                <a
                  href={CONTACT_INFO.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[30px] border border-white/65 bg-black/25 px-5 text-[14px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#3C391C]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <p className="max-w-[560px] text-[15px] font-normal leading-[23px] text-white/95 sm:text-[16px] sm:leading-[25px]">
                {t.hero.desc}
              </p>

              {/* Interactive Slide Controls */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="flex items-center gap-1.5">
                  {YNNY_ASSETS.heroSlides.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={lang === 'ru' ? slide.captionRu : slide.captionKg}
                      className={`h-[4px] transition-all duration-300 cursor-pointer ${
                        idx === slideIdx
                          ? 'w-7 bg-[#E8E3BE]'
                          : 'w-2.5 bg-white/40 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[12px] text-white/80">
                  {lang === 'ru'
                    ? YNNY_ASSETS.heroSlides[slideIdx].captionRu
                    : YNNY_ASSETS.heroSlides[slideIdx].captionKg}
                </span>
              </div>
            </div>
          </div>

          {/* Serene Bottom Quick-Access Strip */}
          <div className="relative z-10 border-t border-white/15 bg-black/50 backdrop-blur-sm">
            <div className="mx-auto grid max-w-[1280px] divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <button
                type="button"
                onClick={() => openServiceById('spa')}
                className="flex min-h-[48px] items-center justify-between px-5 py-3 text-left text-white transition-colors hover:bg-white/10 active:bg-white/15 sm:px-6 lg:px-10 cursor-pointer"
              >
                <span className="text-[14px] font-medium">{t.hero.quick1Label}</span>
                <span className="inline-flex items-center gap-1 text-[14px] text-[#E8E3BE] tabular-nums">
                  {t.hero.quick1Price}
                  <ChevronRight className="h-4 w-4 opacity-75 sm:hidden" />
                </span>
              </button>
              <button
                type="button"
                onClick={() => openServiceById('nail')}
                className="flex min-h-[48px] items-center justify-between px-5 py-3 text-left text-white transition-colors hover:bg-white/10 active:bg-white/15 sm:px-6 lg:px-10 cursor-pointer"
              >
                <span className="text-[14px] font-medium">{t.hero.quick2Label}</span>
                <span className="inline-flex items-center gap-1 text-[14px] text-[#E8E3BE] tabular-nums">
                  {t.hero.quick2Price}
                  <ChevronRight className="h-4 w-4 opacity-75 sm:hidden" />
                </span>
              </button>
              <button
                type="button"
                onClick={() => scrollTo('products-sale')}
                className="flex min-h-[48px] items-center justify-between px-5 py-3 text-left text-white transition-colors hover:bg-white/10 active:bg-white/15 sm:px-6 lg:px-10 cursor-pointer"
              >
                <span className="text-[14px] font-medium">{t.hero.quick3Label}</span>
                <span className="inline-flex items-center gap-1 text-[14px] text-[#E8E3BE] tabular-nums">
                  {t.hero.quick3Price}
                  <ChevronRight className="h-4 w-4 opacity-75 sm:hidden" />
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* 2. SERVICES SECTION — Compact Mobile Cards + Full Price List Modal */}
        <section id="services" className="bg-white py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-10">
            <div className="mb-8 grid gap-5 sm:mb-12 lg:grid-cols-12 lg:items-end lg:gap-6">
              <div className="lg:col-span-6">
                <p className="mb-1.5 text-[14px] text-[#505050] sm:text-[16px]">
                  {t.services.kicker}
                </p>
                <h2 className="text-[28px] font-semibold leading-[33px] text-[#3C391C] sm:text-[36px] sm:leading-[40px] lg:text-[42px] lg:leading-[46px]">
                  {t.services.title}
                </h2>
              </div>
              <div className="flex flex-col items-start gap-4 lg:col-span-6">
                <p className="text-[15px] leading-[23px] text-[#000000] sm:text-[16px] sm:leading-[24px]">
                  {t.services.desc}
                </p>
                <button
                  type="button"
                  onClick={() => setPriceListOpen(true)}
                  className="min-h-[40px] border-b border-[#3C391C] text-[14px] font-semibold text-[#3C391C] transition-opacity hover:opacity-70 cursor-pointer"
                >
                  {t.services.viewAllPrices}
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {SERVICE_CARDS.map((card) => {
                const title = lang === 'ru' ? card.titleRu : card.titleKg;
                const priceTag =
                  lang === 'ru'
                    ? `${t.services.from} ${formatSom(card.startingPrice)}`
                    : `${formatSom(card.startingPrice)} баштап`;
                return (
                  <article
                    key={card.id}
                    onClick={() => setActiveService(card)}
                    className="group relative flex min-h-[240px] flex-col items-start justify-end overflow-hidden bg-black p-5 sm:min-h-[320px] sm:p-7 lg:min-h-[380px] cursor-pointer"
                  >
                    <img
                      src={card.image}
                      alt={title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/32 to-black/15"
                    />
                    <div className="relative z-10 flex w-full items-end justify-between gap-3">
                      <div>
                        <p className="mb-1 text-[13px] text-[#E8E3BE] tabular-nums">
                          {priceTag}
                        </p>
                        <h3 className="text-[22px] font-semibold leading-tight text-white sm:text-[26px]">
                          {title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveService(card);
                        }}
                        className="min-h-[40px] rounded-[30px] border border-white/80 bg-transparent px-4 text-[13px] font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-white hover:text-[#3C391C] active:scale-95 sm:px-5 cursor-pointer"
                      >
                        {t.services.readMore}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. PUBLISHED IN — 9 Real Press Logos */}
        <section className="border-t border-[#E8E3BE]/60 bg-white py-14 sm:py-16 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-5">
                <p className="mb-1.5 text-[14px] text-[#505050] sm:text-[16px]">
                  {t.press.kicker}
                </p>
                <h2 className="text-[28px] font-semibold leading-[33px] text-[#3C391C] sm:text-[34px] lg:text-[42px] lg:leading-[46px]">
                  {t.press.title}
                </h2>
                <div className="mt-6">
                  <YnnyButton
                    label={t.press.btn}
                    onClick={() => scrollTo('request-appointment')}
                  />
                </div>
                <p className="mt-5 text-[15px] leading-[23px] text-[#505050] sm:text-[16px] sm:leading-[24px]">
                  {t.press.desc}
                </p>
              </div>

              <div className="grid grid-cols-3 items-center justify-items-center gap-x-5 gap-y-6 sm:gap-x-8 sm:gap-y-8 lg:col-span-7 lg:pl-8">
                {YNNY_ASSETS.press.map((logo) => (
                  <img
                    key={logo.name}
                    src={logo.src}
                    alt={logo.name}
                    className="max-h-[30px] w-auto object-contain opacity-85 transition-opacity hover:opacity-100 sm:max-h-[42px]"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. 360° TOUR BANNER */}
        <section className="bg-[#E8E3BE] py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-10">
            <div className="relative flex min-h-[290px] flex-col items-center justify-center overflow-hidden bg-[#3C391C] px-5 py-12 text-center sm:min-h-[380px] sm:px-6 sm:py-16">
              <img
                src={YNNY_ASSETS.frontDesk}
                alt="Yukie Natori front desk"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-black/55" />
              <div className="relative z-10 flex max-w-2xl flex-col items-center gap-6 sm:gap-7">
                <h2 className="text-[26px] font-semibold leading-[32px] text-white sm:text-[34px] lg:text-[42px] lg:leading-[48px]">
                  {t.tour.title}
                </h2>
                <YnnyButton
                  label={t.tour.btn}
                  variant="primary"
                  onClick={() => setTourOpen(true)}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. SPECIALS & PRODUCTS ON SALE — Single-line Horizontal Scroll Tabs on Mobile */}
        <section
          id="products-sale"
          className="bg-white py-14 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-10">
            <div className="mb-8 flex flex-col items-center text-center sm:mb-10">
              <h2 className="text-[28px] font-semibold leading-[33px] text-[#3C391C] sm:text-[36px] lg:text-[42px] lg:leading-[46px]">
                {t.sale.title}
              </h2>

              <div className="no-scrollbar mt-6 flex w-full flex-nowrap justify-start gap-2 overflow-x-auto pb-1 sm:justify-center">
                {(
                  [
                    {id: 'all', label: t.sale.filterAll},
                    {id: 'packages', label: t.sale.filterPackages},
                    {id: 'head-spa', label: t.sale.filterHeadSpa},
                    {id: 'hair', label: t.sale.filterHair},
                    {id: 'laser', label: t.sale.filterLaser},
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSaleFilter(tab.id)}
                    className={`min-h-[42px] rounded-[30px] px-5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      saleFilter === tab.id
                        ? 'bg-[#3C391C] text-white'
                        : 'border border-[#D4CFAF] bg-white text-[#3C391C] hover:bg-[#FFFBDE]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-10 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const title = lang === 'ru' ? product.titleRu : product.titleKg;
                const desc =
                  lang === 'ru' ? product.descriptionRu : product.descriptionKg;
                const savings =
                  lang === 'ru' ? product.savingsRu : product.savingsKg;
                return (
                  <article
                    key={product.id}
                    className="flex flex-col border border-[#E8E3BE]/70 bg-white transition-shadow duration-200 hover:shadow-md"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F5EA]">
                      <img
                        src={product.image}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="text-[19px] font-semibold leading-snug text-[#3C391C] sm:text-[21px]">
                        {title}
                      </h3>

                      {desc && (
                        <p className="mt-2.5 text-[14px] leading-[22px] text-[#505050]">
                          {desc}
                        </p>
                      )}

                      <div className="mb-1.5 mt-4 flex flex-wrap items-baseline gap-3">
                        {product.originalPrice && (
                          <span className="text-[15px] text-[#888888] line-through tabular-nums">
                            {formatSom(product.originalPrice)}
                          </span>
                        )}
                        <span className="text-[20px] font-semibold text-[#3C391C] tabular-nums sm:text-[21px]">
                          {product.priceLabel}
                        </span>
                      </div>

                      {savings && (
                        <p className="mb-4 text-[13px] font-medium text-[#6B5D27]">
                          {savings}
                        </p>
                      )}

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                        <YnnyButton
                          label={t.sale.bookBtn}
                          onClick={() => handleAddToCart(product.id, title)}
                        />
                        <button
                          type="button"
                          onClick={() => jumpToRequestForm(title)}
                          className="min-h-[40px] border-b border-[#3C391C]/40 text-[13px] font-medium text-[#3C391C] hover:border-[#3C391C] cursor-pointer"
                        >
                          {t.sale.requestLink}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. FROM FRANCE TO JAPAN... AND NOW TO BISHKEK */}
        <section id="about-section" className="bg-[#3C391C] text-white">
          <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2 lg:items-stretch">
            <div className="aspect-[4/3] overflow-hidden bg-black sm:aspect-auto sm:min-h-[380px]">
              <img
                src={YNNY_ASSETS.faceWoman}
                alt={t.story.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center px-5 py-12 sm:px-6 sm:py-16 lg:px-16 lg:py-24">
              <h2 className="text-[28px] font-semibold leading-[34px] text-white sm:text-[34px] lg:text-[42px] lg:leading-[48px]">
                {t.story.title}
              </h2>
              <p className="mt-5 text-[15px] leading-[24px] text-white/90 sm:mt-6 sm:text-[16px] sm:leading-[26px]">
                {t.story.p1}
              </p>
              <p className="mt-4 text-[15px] leading-[24px] text-white/90 sm:text-[16px] sm:leading-[26px]">
                {t.story.p2}
              </p>
            </div>
          </div>
        </section>

        {/* 7. JOSIANE LAURE METHOD */}
        <section
          id="head-spa-section"
          className="border-t border-white/10 bg-[#3C391C] text-white"
        >
          <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2 lg:items-stretch">
            <div className="order-2 flex flex-col justify-center px-5 py-12 sm:px-6 sm:py-16 lg:order-1 lg:px-16 lg:py-24">
              <h2 className="text-[28px] font-semibold leading-[34px] text-white sm:text-[34px] lg:text-[42px] lg:leading-[48px]">
                {t.josiane.titlePrefix}
                <button
                  type="button"
                  onClick={() => openServiceById('spa')}
                  className="text-left underline decoration-[#E8E3BE]/70 underline-offset-4 hover:text-[#E8E3BE] cursor-pointer"
                >
                  {t.josiane.titleLink}
                </button>
              </h2>
              <p className="mt-5 text-[15px] leading-[24px] text-white/90 sm:mt-6 sm:text-[16px] sm:leading-[26px]">
                {t.josiane.p1}
              </p>
              <p className="mt-4 text-[15px] leading-[24px] text-white/90 sm:text-[16px] sm:leading-[26px]">
                {t.josiane.p2}
              </p>
              <div className="mt-7 sm:mt-8">
                <YnnyButton
                  label={t.josiane.btn}
                  variant="secondary"
                  onClick={() => openServiceById('spa')}
                />
              </div>
            </div>
            <div className="order-1 aspect-[4/3] overflow-hidden bg-black sm:aspect-auto sm:min-h-[380px] lg:order-2">
              <img
                src={YNNY_ASSETS.josianeLaure}
                alt="Josiane Laure Head Spa"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* 8. LATEST NEWS */}
        <section id="latest-news" className="bg-white py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-10">
            <h2 className="mb-8 text-center text-[28px] font-semibold leading-[33px] text-[#3C391C] sm:mb-12 sm:text-[36px] lg:text-[42px] lg:leading-[46px]">
              {t.news.title}
            </h2>

            <div className="grid gap-6 md:grid-cols-3 md:gap-8">
              {BLOG_POSTS.map((post) => {
                const title = lang === 'ru' ? post.titleRu : post.titleKg;
                const excerpt = lang === 'ru' ? post.excerptRu : post.excerptKg;
                return (
                  <article
                    key={post.id}
                    className="flex flex-col border border-[#E8E3BE]/70 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="aspect-[16/10] w-full overflow-hidden bg-[#F4F2E8] cursor-pointer"
                    >
                      <img
                        src={post.image}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </button>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="text-[19px] font-semibold leading-snug text-[#3C391C] sm:text-[20px]">
                        <button
                          type="button"
                          onClick={() => setActivePost(post)}
                          className="text-left hover:underline cursor-pointer"
                        >
                          {title}
                        </button>
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[22px] text-[#505050]">
                        {excerpt}
                      </p>
                      <div className="mt-auto pt-5">
                        <button
                          type="button"
                          onClick={() => setActivePost(post)}
                          className="min-h-[42px] rounded-[30px] border border-[#3C391C] px-5 text-[14px] font-medium text-[#3C391C] transition-colors hover:bg-[#3C391C] hover:text-white active:scale-95 cursor-pointer"
                        >
                          {t.news.readMore}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8.5 FAQ ACCORDION (RU/KG) */}
        <section className="border-t border-[#E8E3BE]/70 bg-[#FFFBDE]/35 py-14 sm:py-20">
          <div className="mx-auto max-w-[900px] px-5 sm:px-6">
            <h2 className="mb-8 text-center text-[28px] font-semibold leading-[33px] text-[#3C391C] sm:text-[34px]">
              {lang === 'ru' ? 'Частые вопросы перед визитом' : 'Келер алдындагы суроолор'}
            </h2>

            <div className="divide-y divide-[#D4CFAF] border-y border-[#D4CFAF]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.qRu}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-semibold text-[#3C391C] sm:text-[16px] cursor-pointer"
                    >
                      <span>{lang === 'ru' ? item.qRu : item.qKg}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#3C391C] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 pr-8 text-[14px] leading-[23px] text-[#505050] sm:text-[15px]">
                        {lang === 'ru' ? item.aRu : item.aKg}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. CTA BAND (#E8E3BE) */}
        <section className="bg-[#E8E3BE] py-14 sm:py-20 lg:py-24">
          <div className="mx-auto flex max-w-[1280px] flex-col items-center px-5 text-center sm:px-6 lg:px-10">
            <p className="text-[15px] text-[#3C391C] sm:text-[16px]">
              {t.cta.kicker}
            </p>
            <h2 className="mt-2 text-[30px] font-semibold leading-[36px] text-[#3C391C] sm:text-[40px] lg:text-[48px] lg:leading-[54px]">
              {t.cta.title}
            </h2>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4">
              <YnnyButton
                label={t.cta.btnBook}
                variant="primary"
                onClick={() => scrollTo('request-appointment')}
              />
              <YnnyButton
                label={t.cta.btnShop}
                variant="white"
                onClick={() => scrollTo('products-sale')}
              />
            </div>
          </div>
        </section>

        {/* 10. FAST ONE-THUMB APPOINTMENT FORM & BISHKEK CONTACT */}
        <section
          id="request-appointment"
          className="bg-white py-14 sm:py-20 lg:py-24"
        >
          <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
            {/* Form first on mobile so guests can book immediately without scrolling past address */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-[28px] font-semibold leading-[33px] text-[#3C391C] lg:hidden">
                    {t.form.title}
                  </h2>
                  <p className="mt-1 text-[13px] text-[#6B5D27]">
                    {lang === 'ru'
                      ? 'Ответ за 15 минут · Оплата после процедуры'
                      : '15 мүнөттө жооп · Төлөм процедурадан кийин'}
                  </p>
                </div>
                {savedRequests.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowSavedRequests((prev) => !prev)}
                    className="min-h-[40px] rounded-[24px] border border-[#C9C4A7] px-4 text-[13px] font-medium text-[#3C391C] hover:bg-[#FFFBDE] cursor-pointer tabular-nums"
                  >
                    {t.form.savedBtn} ({savedRequests.length})
                  </button>
                )}
              </div>

              {showSavedRequests && savedRequests.length > 0 && (
                <div className="mb-6 divide-y divide-[#E8E3BE] border border-[#E8E3BE] bg-[#FFFBDE]/40 px-4 py-2">
                  {savedRequests.map((req) => (
                    <div
                      key={req.id}
                      className="flex items-start justify-between gap-3 py-3 text-[13px]"
                    >
                      <div>
                        <p className="font-semibold text-[#3C391C] tabular-nums">
                          #{req.id} · {req.name} ({req.phone})
                        </p>
                        <p className="text-[#505050]">
                          {req.date1 || '—'} {req.time1 || ''}{' '}
                          {req.services.length > 0
                            ? `· ${req.services.join(', ')}`
                            : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label="Delete request"
                        onClick={() =>
                          setSavedRequests((prev) =>
                            prev.filter((item) => item.id !== req.id)
                          )
                        }
                        className="flex h-9 w-9 shrink-0 items-center justify-center text-[#505050] hover:text-black cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {formSubmitted ? (
                <div className="border border-[#E8E3BE] bg-[#FFFBDE]/60 p-6 sm:p-10">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#3C391C] text-white">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="text-[26px] font-semibold text-[#3C391C]">
                    {t.form.successTitle}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[24px] text-[#333333]">
                    {t.form.successText} <strong>{formPhone}</strong>.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={lastWaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[30px] bg-[#1F6B45] px-6 text-[15px] font-medium text-white hover:bg-[#175235] sm:w-auto"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t.form.waReady}
                    </a>
                    <YnnyButton
                      label={t.form.newRequest}
                      variant="secondary"
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormName('');
                        setFormPhone('');
                        setFormEmail('');
                        setFormDate1(formatDateOffset(1));
                        setFormTime1('14:00');
                        setFormDate2('');
                        setFormTime2('');
                        setSelectedServices([]);
                        setFormMessage('');
                        setFormConsent(true);
                      }}
                    />
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  {/* Tactile Service Selector */}
                  <div>
                    <p className="mb-2 text-[14px] font-medium text-[#3C391C]">
                      {t.form.servicesLabel}
                    </p>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {FORM_SERVICES.map((srv) => {
                        const checked = selectedServices.includes(srv.id);
                        return (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => toggleFormService(srv.id)}
                            className={`min-h-[44px] rounded-[8px] border px-3 text-[14px] font-medium transition-colors active:scale-[0.98] cursor-pointer ${
                              checked
                                ? 'border-[#3C391C] bg-[#3C391C] text-white'
                                : 'border-[#D4CFAF] bg-white text-[#3C391C] hover:bg-[#FFFBDE]'
                            }`}
                          >
                            {lang === 'ru' ? srv.ru : srv.kg}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quick One-Thumb Date Chips */}
                  <div>
                    <p className="mb-2 text-[14px] font-medium text-[#3C391C]">
                      {t.form.date1}
                    </p>
                    <div className="no-scrollbar mb-2.5 flex gap-2 overflow-x-auto pb-0.5">
                      {quickDates.map((qd) => (
                        <button
                          key={qd.value}
                          type="button"
                          onClick={() => setFormDate1(qd.value)}
                          className={`min-h-[40px] rounded-[24px] px-4 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            formDate1 === qd.value
                              ? 'bg-[#3C391C] text-white'
                              : 'border border-[#D4CFAF] bg-white text-[#3C391C] hover:bg-[#FFFBDE]'
                          }`}
                        >
                          {qd.label}
                        </button>
                      ))}
                    </div>
                    <input
                      type="date"
                      value={formDate1}
                      onChange={(e) => setFormDate1(e.target.value)}
                      className="min-h-[48px] w-full rounded-[8px] border border-[#C9C4A7] bg-white px-4 text-[16px] tabular-nums focus:border-[#3C391C] focus:outline-none"
                    />
                  </div>

                  {/* Quick One-Thumb Time Chips */}
                  <div>
                    <p className="mb-2 text-[14px] font-medium text-[#3C391C]">
                      {t.form.time1}
                    </p>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                      {QUICK_TIMES.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setFormTime1(slot)}
                          className={`min-h-[42px] rounded-[8px] border text-[14px] font-medium tabular-nums transition-colors cursor-pointer ${
                            formTime1 === slot
                              ? 'border-[#3C391C] bg-[#3C391C] text-white'
                              : 'border-[#D4CFAF] bg-white text-[#3C391C] hover:bg-[#FFFBDE]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Optional backup date/time toggle */}
                  {!showBackupSlot ? (
                    <button
                      type="button"
                      onClick={() => setShowBackupSlot(true)}
                      className="text-[13px] font-medium text-[#3C391C] underline underline-offset-4 hover:opacity-75 cursor-pointer"
                    >
                      {lang === 'ru'
                        ? '+ Добавить запасную дату и время'
                        : '+ Кошумча күн жана убакыт кошуу'}
                    </button>
                  ) : (
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[13px] font-medium text-[#3C391C]">
                          {t.form.date2}
                        </label>
                        <input
                          type="date"
                          value={formDate2}
                          onChange={(e) => setFormDate2(e.target.value)}
                          className="min-h-[48px] w-full rounded-[8px] border border-[#C9C4A7] px-4 text-[16px] tabular-nums focus:border-[#3C391C] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[13px] font-medium text-[#3C391C]">
                          {t.form.time2}
                        </label>
                        <input
                          type="time"
                          value={formTime2}
                          onChange={(e) => setFormTime2(e.target.value)}
                          className="min-h-[48px] w-full rounded-[8px] border border-[#C9C4A7] px-4 text-[16px] tabular-nums focus:border-[#3C391C] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {/* Name & Phone — 16px to prevent iOS zoom */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[14px] font-medium text-[#3C391C]">
                        {t.form.name}
                      </label>
                      <input
                        type="text"
                        autoComplete="name"
                        placeholder={t.form.namePh}
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="min-h-[48px] w-full rounded-[8px] border border-[#C9C4A7] px-4 text-[16px] focus:border-[#3C391C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[14px] font-medium text-[#3C391C]">
                        {t.form.phone}
                      </label>
                      <input
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder={t.form.phonePh}
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        className="min-h-[48px] w-full rounded-[8px] border border-[#C9C4A7] px-4 text-[16px] tabular-nums focus:border-[#3C391C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[14px] font-medium text-[#3C391C]">
                      {t.form.message}
                    </label>
                    <textarea
                      rows={2}
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      className="w-full rounded-[8px] border border-[#C9C4A7] px-4 py-3 text-[16px] focus:border-[#3C391C] focus:outline-none"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-[13px] leading-[20px] text-[#505050] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formConsent}
                      onChange={(e) => setFormConsent(e.target.checked)}
                      className="mt-0.5 h-5 w-5 shrink-0 accent-[#3C391C]"
                    />
                    <span>{t.form.consent}</span>
                  </label>

                  {formError && (
                    <p className="text-[14px] font-medium text-red-700" role="alert">
                      {formError}
                    </p>
                  )}

                  <div className="pt-1">
                    <YnnyButton
                      label={t.form.submit}
                      type="submit"
                      className="w-full sm:w-auto"
                    />
                  </div>
                </form>
              )}
            </div>

            {/* Bishkek Contact Info & Location Card */}
            <div className="order-2 lg:order-1 lg:col-span-5">
              <h2 className="hidden text-[32px] font-semibold leading-[38px] text-[#3C391C] lg:block lg:text-[42px] lg:leading-[46px]">
                {t.form.title}
              </h2>
              <p className="hidden mt-4 text-[16px] leading-[24px] text-[#505050] lg:block">
                {t.form.desc}
              </p>
              <p className="mt-0 text-[16px] text-black lg:mt-3">
                {t.form.orCall}{' '}
                <a
                  href={`#demo`}
                  className="font-semibold text-[#3C391C] underline underline-offset-4 tabular-nums"
                >
                  {CONTACT_INFO.phone}
                </a>
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={CONTACT_INFO.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-[30px] bg-[#1F6B45] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#175235] sm:flex-initial"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={CONTACT_INFO.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-[30px] border border-[#3C391C] px-5 text-[14px] font-medium text-[#3C391C] transition-colors hover:bg-[#3C391C] hover:text-white sm:flex-initial"
                >
                  <Send className="h-4 w-4" />
                  Telegram
                </a>
              </div>

              <div className="mt-8 border border-[#E8E3BE] bg-[#FFFBDE]/50 p-5 sm:p-6">
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#3C391C]">
                  {t.form.contactLabel}
                </p>
                <div className="mt-3 flex items-start gap-2.5 text-[15px] leading-[24px] text-black">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#3C391C]" />
                  <div>
                    <p className="font-semibold">
                      {lang === 'ru' ? CONTACT_INFO.cityRu : CONTACT_INFO.cityKg}
                    </p>
                    <p>
                      {lang === 'ru' ? CONTACT_INFO.streetRu : CONTACT_INFO.streetKg}
                    </p>
                    <p className="text-[13px] text-[#505050]">
                      {lang === 'ru' ? CONTACT_INFO.countryRu : CONTACT_INFO.countryKg}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-[13px] font-medium text-[#3C391C] underline underline-offset-4 hover:opacity-75 cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {t.form.copyAddress}
                </button>

                <div className="mt-4 space-y-1 border-t border-[#E8E3BE] pt-4 text-[14px] text-[#3C391C]">
                  <p className="tabular-nums">
                    {CONTACT_INFO.phone} · {CONTACT_INFO.phoneAlt}
                  </p>
                  <p>{CONTACT_INFO.email}</p>
                  <p className="pt-1 text-[#505050]">
                    {lang === 'ru'
                      ? `${CONTACT_INFO.hoursWeekdayRu} · ${CONTACT_INFO.hoursSundayRu}`
                      : `${CONTACT_INFO.hoursWeekdayKg} · ${CONTACT_INFO.hoursSundayKg}`}
                  </p>
                  <p className="pt-1 text-[13px] text-[#505050]">
                    {t.form.parkingNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. FOOTER (#3C391C) with bottom clearance for mobile sticky bar */}
      <footer className="bg-[#3C391C] pb-24 text-white md:pb-16">
        <div className="mx-auto max-w-[1280px] px-5 pt-14 sm:px-6 lg:px-10 lg:pt-16">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <img
                src={YNNY_ASSETS.logo}
                alt="Yukie Natori Bishkek"
                className="h-[52px] w-auto object-contain sm:h-[58px]"
              />
              <p className="mt-4 max-w-sm text-[14px] leading-[22px] text-white/80">
                {lang === 'ru' ? CONTACT_INFO.cityRu : CONTACT_INFO.cityKg},{' '}
                {lang === 'ru' ? CONTACT_INFO.streetRu : CONTACT_INFO.streetKg}
                <br />
                {CONTACT_INFO.phone} · {CONTACT_INFO.email}
              </p>
              <p className="mt-3 text-[12px] text-[#E8E3BE]/90">
                {lang === 'ru' ? CONTACT_INFO.paymentsRu : CONTACT_INFO.paymentsKg}
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="mb-4 text-[14px] font-semibold text-[#E8E3BE]">
                {t.footer.follow}
              </p>
              <div className="flex flex-col gap-2.5 text-[15px]">
                <a
                  href={CONTACT_INFO.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/90 hover:text-[#E8E3BE]"
                >
                  WhatsApp
                </a>
                <a
                  href={CONTACT_INFO.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/90 hover:text-[#E8E3BE]"
                >
                  Telegram
                </a>
                <a
                  href={CONTACT_INFO.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/90 hover:text-[#E8E3BE]"
                >
                  Instagram
                </a>
                <a
                  href={CONTACT_INFO.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/90 hover:text-[#E8E3BE]"
                >
                  Facebook
                </a>
              </div>
            </div>

            <div className="md:col-span-4">
              <p className="mb-4 text-[14px] font-semibold text-[#E8E3BE]">
                {t.footer.links}
              </p>
              <div className="grid grid-cols-2 gap-y-2.5 text-[15px]">
                <button
                  type="button"
                  onClick={() => scrollTo('services')}
                  className="text-left text-white/90 hover:text-[#E8E3BE] cursor-pointer"
                >
                  {t.nav.services}
                </button>
                <button
                  type="button"
                  onClick={() => setPriceListOpen(true)}
                  className="text-left text-white/90 hover:text-[#E8E3BE] cursor-pointer"
                >
                  {t.nav.prices}
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('about-section')}
                  className="text-left text-white/90 hover:text-[#E8E3BE] cursor-pointer"
                >
                  {t.nav.about}
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('latest-news')}
                  className="text-left text-white/90 hover:text-[#E8E3BE] cursor-pointer"
                >
                  {t.nav.blog}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 text-[13px] text-white/75 sm:mt-12 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-6">
              <button
                type="button"
                onClick={() => setPolicyType('privacy')}
                className="hover:text-white cursor-pointer"
              >
                {t.footer.privacy}
              </button>
              <button
                type="button"
                onClick={() => setPolicyType('accessibility')}
                className="hover:text-white cursor-pointer"
              >
                {t.footer.accessibility}
              </button>
            </div>
            <p>{t.footer.rights}</p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Action Bar (<= 60px, total sticky < 14% of mobile viewport) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/15 bg-[#3C391C]/98 px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={CONTACT_INFO.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-[30px] bg-[#1F6B45] text-[14px] font-medium text-white active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => scrollTo('request-appointment')}
            className="flex min-h-[44px] items-center justify-center rounded-[30px] bg-[#E8E3BE] text-[14px] font-semibold text-[#3C391C] active:scale-[0.98] cursor-pointer"
          >
            {t.hero.btn}
          </button>
        </div>
      </div>

      {/* Scroll-to-Top Floating Button (positioned above mobile bottom bar) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => scrollTo('top')}
          aria-label="Scroll to top"
          className="fixed bottom-20 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[#3C391C] text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-black active:scale-95 md:bottom-6 md:right-6 cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="toast-in fixed bottom-20 left-1/2 z-50 w-[max-content] max-w-[90vw] rounded-[30px] bg-[#3C391C] px-5 py-3 text-center text-[14px] font-medium text-white shadow-xl md:bottom-6"
        >
          {toast}
        </div>
      )}

      {/* Modals & Drawers */}
      <ServiceDetailModal
        lang={lang}
        service={activeService}
        onClose={() => setActiveService(null)}
        onBook={(title) => jumpToRequestForm(title)}
      />

      <PriceListModal
        lang={lang}
        open={priceListOpen}
        onClose={() => setPriceListOpen(false)}
        onBookItem={(name) => jumpToRequestForm(name)}
      />

      <BlogDetailModal
        lang={lang}
        post={activePost}
        onClose={() => setActivePost(null)}
        onBook={() => scrollTo('request-appointment')}
      />

      <Tour360Modal lang={lang} open={tourOpen} onClose={() => setTourOpen(false)} />

      <YnnyCartDrawer
        lang={lang}
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClear={() => setCart([])}
      />

      {policyType && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4"
          onClick={() => setPolicyType(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-lg rounded-t-[20px] bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-none sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[22px] font-semibold text-[#3C391C] sm:text-[24px]">
              {policyType === 'privacy'
                ? t.footer.privacy
                : t.footer.accessibility}
            </h3>
            <p className="mt-4 text-[15px] leading-[24px] text-[#505050]">
              {policyType === 'privacy'
                ? lang === 'ru'
                  ? 'Yukie Natori Bishkek использует контактные данные исключительно для подтверждения записи и оформления подарочных сертификатов. Мы не передаём данные третьим лицам.'
                  : 'Yukie Natori Bishkek байланыш маалыматтарын жазылууну тастыктоо жана белек сертификаттарын тариздөө үчүн гана колдонот.'
                : lang === 'ru'
                  ? 'Наш салон заботится о комфорте каждого гостя. Если вам нужна помощь с записью или консультация, позвоните или напишите нам в WhatsApp: +000 000 000 000.'
                  : 'Биздин салон ар бир коноктун ыңгайлуулугуна кам көрөт. Жардам керек болсо WhatsApp же телефон аркылуу кайрылыңыз: +000 000 000 000.'}
            </p>
            <div className="mt-6 flex justify-end">
              <YnnyButton
                label={lang === 'ru' ? 'Закрыть' : 'Жабуу'}
                onClick={() => setPolicyType(null)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
