import {useState} from 'react';
import {ChevronDown, Menu, MessageCircle, Phone, ShoppingCart, X} from 'lucide-react';
import {CONTACT_INFO, UI_COPY, YNNY_ASSETS, type Lang} from '../data/kgData';

interface YnnyHeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenService: (serviceId: string) => void;
  onOpenPriceList: () => void;
  onScrollTo: (sectionId: string) => void;
}

export function YnnyHeader({
  lang,
  onChangeLang,
  cartCount,
  onOpenCart,
  onOpenService,
  onOpenPriceList,
  onScrollTo,
}: YnnyHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'spa' | 'more' | null>(null);
  const t = UI_COPY[lang];

  const spaDropdown = [
    {label: lang === 'ru' ? 'Лазер Alma' : 'Alma лазери', target: 'alma-lasers'},
    {label: lang === 'ru' ? 'Массаж' : 'Массаж', target: 'massage'},
    {label: lang === 'ru' ? 'Уход за лицом' : 'Бетке кам көрүү', target: 'facial'},
    {label: lang === 'ru' ? 'Ногтевой сервис' : 'Тырмак кызматы', target: 'nail'},
    {label: lang === 'ru' ? 'Волосы и стрижки' : 'Чач кызматтары', target: 'hair'},
    {label: 'Lumière Glow', target: 'hair'},
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#3C391C]/98 backdrop-blur-md text-white">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-2.5 lg:gap-5 lg:px-8 lg:py-3">
        {/* Zone 1: Original YNNY Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onScrollTo('top');
          }}
          className="flex shrink-0 items-center"
        >
          <img
            src={YNNY_ASSETS.logo}
            alt="Yukie Natori Bishkek"
            className="h-[36px] w-auto object-contain sm:h-[42px] lg:h-[50px]"
          />
        </a>

        {/* Zone 2: Concise single-line desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 text-[15px] font-normal text-white"
        >
          <button
            type="button"
            onClick={() => onScrollTo('top')}
            className="whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 cursor-pointer"
          >
            {t.nav.home}
          </button>

          <button
            type="button"
            onClick={() => onScrollTo('head-spa-section')}
            className="whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 cursor-pointer"
          >
            {t.nav.headSpa}
          </button>

          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('spa')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => onScrollTo('services')}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 cursor-pointer"
            >
              {t.nav.services}
              <ChevronDown className="h-3.5 w-3.5 opacity-80" />
            </button>
            {openMenu === 'spa' && (
              <div className="absolute left-0 top-full pt-2">
                <div className="min-w-[205px] border border-white/15 bg-[#3C391C] py-2 shadow-xl">
                  {spaDropdown.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenService(item.target);
                      }}
                      className="block w-full px-4 py-2 text-left text-[14px] text-white/90 transition-colors hover:bg-white/10 hover:text-[#E8E3BE] cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onScrollTo('products-sale')}
            className="whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 cursor-pointer"
          >
            {t.nav.specials}
          </button>

          <button
            type="button"
            onClick={onOpenPriceList}
            className="whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 cursor-pointer"
          >
            {t.nav.prices}
          </button>

          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('more')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'more' ? null : 'more'))}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 cursor-pointer"
            >
              {t.nav.more}
              <ChevronDown className="h-3.5 w-3.5 opacity-80" />
            </button>
            {openMenu === 'more' && (
              <div className="absolute left-0 top-full pt-2">
                <div className="min-w-[160px] border border-white/15 bg-[#3C391C] py-2 shadow-xl">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onScrollTo('about-section');
                    }}
                    className="block w-full px-4 py-2 text-left text-[14px] text-white/90 hover:bg-white/10 hover:text-[#E8E3BE] cursor-pointer"
                  >
                    {t.nav.about}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onScrollTo('latest-news');
                    }}
                    className="block w-full px-4 py-2 text-left text-[14px] text-white/90 hover:bg-white/10 hover:text-[#E8E3BE] cursor-pointer"
                  >
                    {t.nav.blog}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onScrollTo('request-appointment');
                    }}
                    className="block w-full px-4 py-2 text-left text-[14px] text-white/90 hover:bg-white/10 hover:text-[#E8E3BE] cursor-pointer"
                  >
                    {t.nav.contact}
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: RU/KG switcher + Cart + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="inline-flex min-h-[38px] items-center rounded-[30px] border border-white/25 p-0.5 text-[12px] font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onChangeLang('ru')}
              className={`min-h-[32px] rounded-[24px] px-2.5 transition-colors cursor-pointer ${
                lang === 'ru'
                  ? 'bg-[#E8E3BE] text-[#3C391C]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              RU
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('kg')}
              className={`min-h-[32px] rounded-[24px] px-2.5 transition-colors cursor-pointer ${
                lang === 'kg'
                  ? 'bg-[#E8E3BE] text-[#3C391C]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              KG
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`${t.cart.title}: ${cartCount}`}
            className="relative inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 active:scale-95 cursor-pointer"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#E8E3BE] px-1 text-[11px] font-semibold text-[#3C391C] tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-[40px] w-[40px] items-center justify-center rounded-full border border-white/20 text-white active:scale-95 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer with quick Call & WhatsApp actions */}
      {mobileOpen && (
        <div className="max-h-[calc(100svh-58px)] overflow-y-auto border-t border-white/15 bg-[#3C391C] px-5 pb-6 pt-2 lg:hidden">
          <div className="flex flex-col divide-y divide-white/10 text-[16px]">
            {[
              {label: t.nav.home, action: () => onScrollTo('top')},
              {label: t.nav.headSpa, action: () => onScrollTo('head-spa-section')},
              {label: t.nav.services, action: () => onScrollTo('services')},
              {label: t.nav.specials, action: () => onScrollTo('products-sale')},
              {label: t.nav.prices, action: onOpenPriceList},
              {label: t.nav.about, action: () => onScrollTo('about-section')},
              {label: t.nav.blog, action: () => onScrollTo('latest-news')},
              {label: t.nav.contact, action: () => onScrollTo('request-appointment')},
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  item.action();
                }}
                className="flex min-h-[48px] items-center justify-between text-left text-white/95 active:text-[#E8E3BE] cursor-pointer"
              >
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-5">
            <a
              href={`#demo`}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-[30px] border border-white/30 px-4 text-[14px] font-medium text-white active:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              <span>{lang === 'ru' ? 'Позвонить' : 'Чалуу'}</span>
            </a>
            <a
              href={CONTACT_INFO.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-[30px] bg-[#1F6B45] px-4 text-[14px] font-medium text-white active:bg-[#175235]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
