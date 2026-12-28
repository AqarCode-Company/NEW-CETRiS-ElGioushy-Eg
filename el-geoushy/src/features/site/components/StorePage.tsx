"use client";

import Image from "next/image";
import { useEffect, useState, ViewTransition, type CSSProperties } from "react";
import {
  ArrowUpLeft,
  Bath,
  BrushCleaning,
  Car,
  Check,
  ChevronLeft,
  Clock3,
  CookingPot,
  Droplets,
  Grid2x2,
  MessageCircle,
  Sofa,
  Sparkles,
  SprayCan,
} from "lucide-react";
import { useDemo } from "./DemoProvider";
import { StoreLink } from "./StoreLink";
import { MapSection } from "./MapSection";
import { translate, translateHome, translatePages } from "@/features/i18n";
import { getWhatsAppChatUrl } from "@/lib/whatsapp";
import { galleryImages, heroImage, offerImage } from "@/features/product/data/social-media";
import type { Locale, Localized, Variant } from "@/types/site";

type PageKind = "home" | "product" | "uses" | "how-to-use" | "offers" | "faq" | "contact";
const text = (value: Localized, locale: Locale) => value[locale];
/** Position in a group, read by motion.css to stagger its items. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

const USE_ICONS = [CookingPot, Bath, Grid2x2, Car, BrushCleaning, Sofa];

/** The seed stores the capacity once, in English. */
const capacityLabel = (capacity: string, locale: Locale) =>
  locale === "ar" ? capacity.replace(/lit(er|re)s?/i, "لتر") : capacity;

function BottleImage({ src, alt, sizes, priority }: { src: string; alt: string; sizes: string; priority?: boolean }) {
  // Paths typed in the demo admin can be anything; only our own WebP files go through the optimizer.
  if (/^\/assets\/[^?]+\.webp$/.test(src))
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-contain" />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className="absolute inset-0 w-full h-full object-contain" />;
}

function ProductVisual({
  variant,
  locale,
  capacity,
  packageType,
  swapped,
}: {
  variant?: Variant;
  locale: Locale;
  capacity: string;
  packageType: string;
  /** True once the visitor changes the color here, so the bottle does not animate on arrival. */
  swapped: boolean;
}) {
  const color = variant?.color ?? "var(--primary)";
  return (
    <div
      className="product-stage relative w-full h-[380px] sm:h-[480px] rounded-3xl p-6"
      style={{ backgroundColor: `color-mix(in srgb, ${color} 16%, var(--surface-soft))` }}
    >
      <ViewTransition key={variant?.id} name={`bottle-${variant?.id}`} share="bottle" default="none">
        <div className={`relative w-full h-full ${swapped ? "bottle-swap" : ""}`}>
          <BottleImage
            src={variant?.imagePath || "/assets/products/cetris-orange.webp"}
            alt={variant?.altText[locale] || "NEW CETRiS"}
            sizes="240px"
            priority
          />
        </div>
      </ViewTransition>
      <span className="absolute top-4 end-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface border border-border text-sm font-bold text-ink">
        <Droplets size={16} className="text-primary" aria-hidden="true" /> {capacityLabel(capacity, locale)}
      </span>
      <span className="absolute bottom-4 start-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface border border-border text-sm font-bold text-ink">
        <SprayCan size={16} className="text-primary" aria-hidden="true" /> {packageType}
      </span>
    </div>
  );
}

function useVisibleVariants() {
  const { data } = useDemo();
  return data.variants.filter((v) => v.visible).sort((a, b) => a.order - b.order);
}

/** Home page: each color opens the product page with that bottle selected. */
function VariantCards({ locale }: { locale: Locale }) {
  const { selectVariant } = useDemo();
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
      {useVisibleVariants().map((v, i) => (
        <StoreLink
          key={v.id}
          href={`/product#${v.id}`}
          onClick={() => selectVariant(v.id)}
          className="group rounded-2xl p-4 sm:p-5 text-center text-ink"
          style={{ background: `color-mix(in srgb, ${v.color} 16%, var(--surface-soft))` }}
        >
          <span className="relative block h-44 sm:h-64 transition-transform duration-300 group-hover:-translate-y-1.5">
            <ViewTransition name={`bottle-${v.id}`} share="bottle" default="none">
              <span className="bottle-rise absolute inset-0" style={order(i)}>
                <BottleImage
                  src={v.imagePath || "/assets/products/product-placeholder.webp"}
                  alt=""
                  sizes="140px"
                />
              </span>
            </ViewTransition>
          </span>
          <span className="block mt-4 text-base font-bold">{v.colorLabel[locale] || v.name}</span>
        </StoreLink>
      ))}
    </div>
  );
}

function VariantPicker({
  selectedId,
  onSelect,
  locale,
}: {
  selectedId?: string;
  onSelect: (id: string) => void;
  locale: Locale;
}) {
  return (
    <div className="variant-row flex items-center gap-3 flex-wrap">
      {useVisibleVariants().map((v) => {
        const isSelected = selectedId === v.id;
        return (
          <button
            type="button"
            key={v.id}
            aria-pressed={isSelected}
            onClick={() => onSelect(v.id)}
            className={`variant-chip inline-flex items-center gap-2.5 min-h-11 px-4 rounded-2xl border text-sm font-semibold cursor-pointer transition-colors duration-200 ${
              isSelected
                ? "border-primary bg-primary/10 text-primary ring-2 ring-primary/20"
                : "border-border bg-surface text-ink hover:border-primary"
            }`}
          >
            <span
              className="w-4 h-4 rounded-full border border-black/20 block"
              style={{ background: v.color }}
            />
            <span>{v.colorLabel[locale] || v.name}</span>
          </button>
        );
      })}
    </div>
  );
}

function UsesGrid({ locale }: { locale: Locale }) {
  const { data } = useDemo();
  return (
    <ul className="uses-grid grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
      {data.product.uses.map((use, i) => {
        const Icon = USE_ICONS[i] ?? Sparkles;
        return (
          <li
            className="use-item tile-settle flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl border border-border bg-surface"
            style={order(i % 2)}
            key={i}
          >
            <span className="grid place-items-center size-11 shrink-0 rounded-2xl bg-surface-tint text-accent-ink">
              <Icon size={22} aria-hidden="true" />
            </span>
            <h3 className="text-base sm:text-lg font-bold text-ink">{text(use, locale)}</h3>
          </li>
        );
      })}
    </ul>
  );
}

function HowSteps({ locale }: { locale: Locale }) {
  const { data } = useDemo();
  const icons = [<Droplets key="drop" size={20} />, <Clock3 key="clock" size={20} />, <Check key="check" size={20} />];

  return (
    <div className="steps steps-grid grid grid-cols-1 md:grid-cols-3 gap-6">
      {data.content.howTo.map((step, i) => (
        <article
          className="step-card relative overflow-clip p-6 sm:p-7 rounded-2xl border border-border bg-surface shadow-xs flex flex-col justify-between min-h-[180px]"
          key={i}
        >
          <span className="step-progress" style={order(i)} aria-hidden="true" />
          <div className="flex items-center justify-between">
            <div className="step-icon w-11 h-11 rounded-2xl bg-surface-tint text-primary flex items-center justify-center shadow-xs">
              {icons[i]}
            </div>
            <span className="step-label text-sm font-bold text-muted">0{i + 1}</span>
          </div>
          <h3 className="text-base font-bold text-ink leading-relaxed mt-5">{text(step, locale)}</h3>
        </article>
      ))}
    </div>
  );
}

function OfferBlock({ locale, onOffersPage = false }: { locale: Locale; onOffersPage?: boolean }) {
  const { data } = useDemo();
  const price = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG").format(data.offer.price);
  const quantity = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG").format(data.offer.quantity);
  const currency = data.offer.currency;

  return data.offer.active ? (
    <section className="offer-band relative overflow-hidden rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div className="space-y-2 z-10 max-w-xl">
        <span className="eyebrow text-accent text-sm font-bold block">
          {translate(locale).offer}
        </span>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
          {locale === "ar"
            ? `${data.offer.quantity === 2 ? "عبوتان" : `${quantity} عبوات`} بـ${price} ${currency === "EGP" ? "جنيه" : currency}`
            : `${data.offer.quantity} bottles for ${currency} ${data.offer.price}`}
        </h2>
        <p className="text-sm text-slate-200 leading-relaxed max-w-lg">
          {translateHome(locale).offerDemoDescription}
        </p>
      </div>

      {onOffersPage ? (
        <a
          className="button button-light z-10 inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-[#123b5d] font-bold text-sm hover:bg-slate-100 transition-colors duration-200"
          href={getWhatsAppChatUrl(
            data.settings.whatsappNumber,
            locale === "ar" ? "مرحباً، أود الاستفسار عن عرض نيو سيترس" : "Hello, I would like to ask about the NEW CETRiS offer",
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={16} />
          {translate(locale).contactCta}
        </a>
      ) : (
        <StoreLink className="button button-light z-10 inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-[#123b5d] font-bold text-sm hover:bg-slate-100 transition-colors duration-200" href="/offers">
          {translate(locale).seeOffer}
          <ArrowUpLeft size={16} className="ltr:-scale-x-100" />
        </StoreLink>
      )}

      {/* Decorative background light rings */}
      <span className="offer-orbit absolute -top-24 -right-12 w-80 h-80 rounded-full border border-white/10 pointer-events-none" />
      <span className="offer-orbit absolute -bottom-24 -left-12 w-64 h-64 rounded-full border border-white/10 pointer-events-none" />
    </section>
  ) : null;
}

function SocialGallery({ locale }: { locale: Locale }) {
  const { data } = useDemo();
  const h = translateHome(locale);

  return (
    <section className="section wrap">
      <div className="section-heading flex items-end justify-between gap-4 mb-8">
        <div>
          <span className="eyebrow text-sm font-bold text-primary block">
            {h.galleryEyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1"><span className="wipe wipe-scroll">{h.galleryTitle}</span></h2>
        </div>
        {data.settings.facebook && (
          <a
            href={data.settings.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline shrink-0"
          >
            {h.galleryLink}
            <ChevronLeft size={16} className="ltr:-scale-x-100" />
          </a>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-6">
        {galleryImages.map((image) => (
          <div key={image.src} className="overflow-clip rounded-2xl">
            <Image
              src={image.src}
              width={image.width}
              height={image.height}
              alt={text(image.alt, locale)}
              sizes="(min-width: 640px) 38vw, 116vw"
              className="photo-drift w-full aspect-[4/5] object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function FaqPreview({ locale }: { locale: Locale }) {
  const { data } = useDemo();
  const c = translate(locale);
  const h = translateHome(locale);

  return (
    <section className="section faq-preview max-w-4xl mx-auto w-full">
      <div className="section-heading flex items-end justify-between gap-4 mb-8">
        <div>
          <span className="eyebrow text-sm font-bold text-primary block">{c.faq}</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1"><span className="wipe wipe-scroll">{h.faqHeadline}</span></h2>
        </div>
        <StoreLink
          className="text-link inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline shrink-0"
          href="/faq"
        >
          {c.allFaq}
          <ChevronLeft size={16} className="ltr:-scale-x-100" />
        </StoreLink>
      </div>
      <div className="faq-list space-y-3">
        {data.faqs.slice(0, 3).map((item, i) => (
          <details
            key={i}
            className="faq-item group rounded-2xl border border-border bg-surface p-5 transition-all duration-200 open:shadow-xs hover:border-primary/40"
          >
            <summary className="cursor-pointer list-none flex items-center justify-between font-bold text-sm sm:text-base text-ink select-none">
              <span>{text(item.question, locale)}</span>
              <span className="text-primary text-xl font-light transition-transform duration-300 group-open:rotate-45 ms-3">
                +
              </span>
            </summary>
            <p className="text-sm text-muted leading-relaxed mt-2.5">
              {text(item.answer, locale)}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Each route mounts its own StorePage, which is what lets the old page leave and the new one enter. */
export function StorePage({ kind }: { kind: PageKind }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div className="isolate bg-surface">
        <PageContent kind={kind} />
      </div>
    </ViewTransition>
  );
}

function PageContent({ kind }: { kind: PageKind }) {
  const { data, locale, variantId, selectVariant } = useDemo();
  const c = translate(locale);
  const h = translateHome(locale);
  const p = translatePages(locale);
  const isAr = locale === "ar";

  const variants = useVisibleVariants();
  const [swapped, setSwapped] = useState(false);
  const activeVariant = variants.find((v) => v.id === variantId) ?? variants[0];
  useEffect(() => {
    // Set by the color cards on the home page, for example /product#variant-03.
    if (kind === "product" && window.location.hash) selectVariant(window.location.hash.slice(1));
  }, [kind, selectVariant]);

  const pickVariant = (id: string) => {
    setSwapped(true);
    selectVariant(id);
  };

  if (kind === "home")
    return (
      <>
        <section className="hero over-photo">
          <div className="hero-media">
            <Image src={heroImage.src} alt="" fill sizes="64px" loading="eager" className="hero-backdrop" />
            <div className="hero-photo">
              <Image
                src={heroImage.src}
                alt={text(heroImage.alt, locale)}
                fill
                sizes="(min-width: 1024px) 80vh, (orientation: landscape) 80vh, 60vh"
                priority
                className="object-cover"
              />
              <span className="hero-fog" aria-hidden="true" />
            </div>
            <div className="hero-scrim" />
          </div>
          <div className="hero-copy wrap space-y-4 sm:space-y-5">
            <p className="text-sm sm:text-base font-bold text-accent">{h.heroEyebrow}</p>
            <h1 className="hero-title font-extrabold tracking-tight">
              <span className="wipe wipe-load">
                {text(data.content.heroTitle, locale)}
                <span className="block text-primary text-[0.88em]">{data.product.name}</span>
              </span>
            </h1>
            <p className="rise text-base sm:text-lg text-muted leading-relaxed">
              {text(data.content.heroSubtitle, locale)}
            </p>
            <div className="hero-actions rise flex items-center gap-2 sm:gap-3 flex-wrap pt-2" style={order(1)}>
              <StoreLink
                href="/product"
                className="button button-primary inline-flex items-center gap-2 px-4 sm:px-6 py-3.5 rounded-2xl text-sm font-bold shadow-sm transition-colors duration-200"
              >
                {c.explore}
                <ArrowUpLeft size={17} className="ltr:-scale-x-100" />
              </StoreLink>
              <a
                href={getWhatsAppChatUrl(
                  data.settings.whatsappNumber || "+201016264326",
                  isAr ? "مرحباً، أود الاستفسار عن منتج نيو سيترس" : "Hello, I would like to inquire about NEW CETRiS",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-outline inline-flex items-center gap-2 px-4 sm:px-6 py-3.5 rounded-2xl text-sm font-bold transition-colors duration-200"
              >
                <MessageCircle size={17} className="text-whatsapp-ink" />
                {c.contactCta}
              </a>
            </div>
          </div>
        </section>

        <div className="home-sheet space-y-14 sm:space-y-20">
          {/* Quick Facts Strip */}
          <section className="quick-facts wrap py-4 sm:py-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-6">
              {data.content.benefits.map((benefit, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3.5 p-4 sm:p-5 rounded-2xl bg-surface-soft"
                >
                  <span className="text-accent-ink"><Check size={20} className="check-draw" aria-hidden="true" /></span>
                  <b className="text-sm font-bold text-ink">{text(benefit, locale)}</b>
                </div>
              ))}
            </div>
          </section>

          {/* Variants Section */}
          <section className="section wrap variants-section">
            <div className="section-heading flex items-end justify-between gap-4 mb-8">
              <div>
                <span className="eyebrow text-sm font-bold text-primary block">
                  {h.variantsEyebrow}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1"><span className="wipe wipe-scroll">{h.variantsTitle}</span></h2>
                <p className="text-sm text-muted mt-1">{c.provisional}</p>
              </div>
              <StoreLink
                href="/product"
                className="text-link inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline shrink-0"
              >
                {c.productDetails}
                <ChevronLeft size={16} className="ltr:-scale-x-100" />
              </StoreLink>
            </div>
            <VariantCards locale={locale} />
          </section>

          {/* Uses Section */}
          <section className="section uses-section py-16 sm:py-20 bg-surface-soft/40">
            <div className="wrap">
              <div className="section-heading flex items-end justify-between gap-4 mb-8">
                <div>
                  <span className="eyebrow text-sm font-bold text-primary block">
                    {h.usesEyebrow}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1"><span className="wipe wipe-scroll">{c.uses}</span></h2>
                </div>
                <StoreLink
                  href="/uses"
                  className="text-link inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline shrink-0"
                >
                  {h.exploreUses}
                  <ChevronLeft size={16} className="ltr:-scale-x-100" />
                </StoreLink>
              </div>
              <UsesGrid locale={locale} />
            </div>
          </section>

          {/* How to Use Section */}
          <section className="section wrap how-section">
            <div className="section-heading mb-8">
              <span className="eyebrow text-sm font-bold text-primary block">
                {c.nav[3]}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1"><span className="wipe wipe-scroll">{c.howTitle}</span></h2>
            </div>
            <HowSteps locale={locale} />
            <div className="safety-note text-sm text-muted mt-6 p-4 rounded-2xl bg-surface-tint/60 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
              <span>{c.safety}</span>
            </div>
          </section>

          {/* Images from the brand's Facebook page */}
          <SocialGallery locale={locale} />

          {/* Special Offer Band */}
          <section className="wrap">
            <OfferBlock locale={locale} />
          </section>

          {/* FAQ Preview */}
          <section className="wrap">
            <FaqPreview locale={locale} />
          </section>

          {/* Location Teaser with generous bottom spacing before footer */}
          <section className="wrap location-teaser pb-16 sm:pb-24">
            <MapSection compact />
          </section>
        </div>
      </>
    );

  if (kind === "contact")
    return (
      <PageIntro title={c.contact} eyebrow={p.contactEyebrow} intro={p.contactIntro}>
        <div className="wrap pb-16 sm:pb-24 space-y-8">
          <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xs">
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-2xl bg-whatsapp-ink/10 text-whatsapp-ink flex items-center justify-center font-bold text-2xl shrink-0">
                <MessageCircle size={24} />
              </span>
              <div>
                <span className="text-sm font-bold text-accent-ink block">
                  {isAr ? "محادثة واتساب المباشرة" : "Direct WhatsApp Chat"}
                </span>
                <h3 className="text-xl font-bold text-ink mt-0.5 text-start">
                  <span dir="ltr">{data.settings.whatsappNumber}</span>
                </h3>
                <p className="text-sm text-muted mt-1">
                  {isAr
                    ? "تواصل معنا مباشرة عبر واتساب لطلب المنتج أو الاستفسار عن الأسعار والمبيعات."
                    : "Chat directly with our team on WhatsApp for orders, pricing, and inquiries."}
                </p>
              </div>
            </div>
            <a
              href={getWhatsAppChatUrl(
                data.settings.whatsappNumber || "+201016264326",
                isAr ? "مرحباً، أود الاستفسار عن منتج نيو سيترس" : "Hello, I would like to inquire about NEW CETRiS",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl button-whatsapp text-sm font-bold transition-colors duration-200 whitespace-nowrap"
            >
              <MessageCircle size={18} />
              <span>{isAr ? "تحدث معنا على واتساب" : "Chat on WhatsApp"}</span>
            </a>
          </div>
          <MapSection />
        </div>
      </PageIntro>
    );

  if (kind === "faq")
    return (
      <PageIntro title={c.faq} eyebrow={p.faqEyebrow} intro={p.faqIntro}>
        <div className="wrap max-w-4xl mx-auto space-y-4 pb-16 sm:pb-24">
          {data.faqs.map((item, i) => (
            <details
              key={i}
              className="faq-item group rounded-2xl border border-border bg-surface p-5 sm:p-6 transition-all duration-200 open:shadow-xs hover:border-primary/40"
              open={i === 0}
            >
              <summary className="cursor-pointer list-none flex items-center justify-between font-bold text-sm sm:text-base text-ink select-none">
                <span>{text(item.question, locale)}</span>
                <span className="text-primary text-xl font-light transition-transform duration-300 group-open:rotate-45 ms-3">
                  +
                </span>
              </summary>
              <p className="text-sm text-muted leading-relaxed mt-2.5">
                {text(item.answer, locale)}
              </p>
            </details>
          ))}
        </div>
      </PageIntro>
    );

  if (kind === "uses")
    return (
      <PageIntro title={c.uses} eyebrow={p.usesEyebrow} intro={data.product.description[locale]}>
        <div className="wrap space-y-8 pb-16 sm:pb-24">
          <UsesGrid locale={locale} />
          <div className="safety-note text-sm text-muted p-4 rounded-2xl bg-surface-tint/60 flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
            <span>{c.safety}</span>
          </div>
        </div>
      </PageIntro>
    );

  if (kind === "how-to-use")
    return (
      <PageIntro title={c.howTitle} eyebrow={p.directionsEyebrow} intro={p.directionsIntro}>
        <div className="wrap space-y-8 pb-16 sm:pb-24">
          <HowSteps locale={locale} />
          <div className="safety-note text-sm text-muted p-4 rounded-2xl bg-surface-tint/60 flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
            <span>{c.safety}</span>
          </div>
        </div>
      </PageIntro>
    );

  if (kind === "offers")
    return (
      <PageIntro title={c.offer} eyebrow={p.offerEyebrow} intro={p.offerIntro}>
        <div className="wrap space-y-8 pb-16 sm:pb-24">
          <OfferBlock locale={locale} onOffersPage />
          {data.offer.active && data.offer.quantity === 2 && data.offer.price === 100 && (
            <Image
              src={offerImage.src}
              width={offerImage.width}
              height={offerImage.height}
              alt={text(offerImage.alt, locale)}
              sizes="(min-width: 640px) 560px, 100vw"
              className="w-full max-w-[560px] mx-auto rounded-2xl"
            />
          )}
          <div className="safety-note text-sm text-muted p-4 rounded-2xl bg-surface-tint/60 flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
            <span>{p.offerNote}</span>
          </div>
        </div>
      </PageIntro>
    );

  return (
    <PageIntro
      title={p.productTitle}
      eyebrow={p.productEyebrow}
      intro={data.product.description[locale]}
    >
      <div className="wrap pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="relative lg:col-span-6 flex justify-center">
            {/* Scroll targets for the /product#variant-… links */}
            {variants.map((v) => (
              <span key={v.id} id={v.id} className="absolute top-0 scroll-mt-28" />
            ))}
            <ProductVisual
              variant={activeVariant}
              locale={locale}
              capacity={data.product.capacity}
              packageType={data.product.packageType[locale]}
              swapped={swapped}
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <div className="detail-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-surface-soft border border-border text-sm font-bold text-muted">
              <span className="w-2 h-2 rounded-full bg-accent inline-block" />
              {data.product.packageType[locale]} · {capacityLabel(data.product.capacity, locale)}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
              {isAr ? data.product.arabicName : data.product.name}
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {data.product.description[locale]}
            </p>
            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-bold text-ink">{p.availableVariants}</h3>
              <VariantPicker selectedId={activeVariant?.id} onSelect={pickVariant} locale={locale} />
              <p className="provisional-note text-sm text-muted">{c.provisional}</p>
            </div>
            <div className="pt-3 flex items-center gap-3 flex-wrap">
              <a
                className="button button-whatsapp inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold transition-colors duration-200"
                href={getWhatsAppChatUrl(
                  data.settings.whatsappNumber || "+201016264326",
                  isAr ? `مرحباً، أود طلب عبوة ${data.product.arabicName}` : `Hello, I would like to order ${data.product.name}`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={17} />
                {isAr ? "طلب عبر واتساب" : "Order via WhatsApp"}
                <ArrowUpLeft size={17} className="ltr:-scale-x-100" />
              </a>
              <StoreLink
                className="button button-outline inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold transition-colors duration-200"
                href="/contact"
              >
                {c.contactCta}
              </StoreLink>
            </div>
          </div>
        </div>
      </div>
    </PageIntro>
  );
}

function PageIntro({
  title,
  eyebrow,
  intro,
  children,
}: {
  title: string;
  eyebrow: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="page-hero wrap py-14 sm:py-20 relative overflow-hidden">
        <div className="max-w-3xl space-y-4">
          <span className="eyebrow text-sm font-bold text-primary block">{eyebrow}</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight"><span className="wipe wipe-load">{title}</span></h1>
          <p className="rise text-sm sm:text-base text-muted leading-relaxed">{intro}</p>
        </div>
        <span
          className="page-hero-mark absolute top-10 end-10 text-[200px] font-serif font-black text-surface-soft select-none -z-10 pointer-events-none opacity-50"
          aria-hidden="true"
        >
          C
        </span>
      </section>
      <div className="rise" style={order(1)}>{children}</div>
    </>
  );
}
