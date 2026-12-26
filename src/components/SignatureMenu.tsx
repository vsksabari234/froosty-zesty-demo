import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Star } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  SPECIAL_OFFER_BANNER,
  type MenuCategoryId,
  type MenuEntry,
} from '../data/frostyData';
import type { ReviewStats } from '../utils/reviews';
import { filterMenuEntries } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

interface SignatureMenuProps {
  selectedCategoryOverride?: MenuCategoryId | null;
  onClearCategoryOverride?: () => void;
  onEnquireItem: (item: MenuEntry) => void;
  onEnquireOffer: () => void;
  reviewStatsByItem: Record<string, ReviewStats>;
  onOpenReviews: (item: MenuEntry) => void;
}

export function SignatureMenu({
  selectedCategoryOverride,
  onClearCategoryOverride,
  onEnquireItem,
  onEnquireOffer,
  reviewStatsByItem,
  onOpenReviews,
}: SignatureMenuProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');

  useEffect(() => {
    if (selectedCategoryOverride) {
      setActiveCategory(selectedCategoryOverride);
      onClearCategoryOverride?.();
    }
  }, [selectedCategoryOverride, onClearCategoryOverride]);

  const visibleItems = filterMenuEntries(MENU_ITEMS, activeCategory);

  return (
    <section id="menu" className="py-20 md:py-28 lg:py-32 bg-[#FAF5EE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading (div:nth-of-type(1)) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2A1A14]/12">
          <div className="max-w-xl">
            <p className="font-hand text-2xl text-[#2D7A5B] mb-1">
              Sip, Scoop &amp; Snack
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.08] tracking-[-0.02em] text-[#2A1A14]">
              Signature <span className="italic text-[#C72D3D]">Menu</span>
            </h2>
          </div>
          <p className="text-xs text-[#664D43] self-start lg:self-end">
            Tap any item to enquire on WhatsApp
          </p>
        </div>

        {/* Selected Category Filter Strip — Circular Thumbnails (div:nth-of-type(2)) */}
        <div
          role="tablist"
          aria-label="Filter menu categories"
          className="mt-7 flex items-start justify-start lg:justify-between gap-5 overflow-x-auto py-3 px-3 -mx-3"
        >
          {MENU_CATEGORIES.map((category) => {
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category.id)}
                className="group shrink-0 flex flex-col items-center text-center gap-2.5 focus-visible:outline-none"
              >
                <div
                  className={`w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden transition-all duration-300 ${
                    active
                      ? 'ring-[3px] ring-[#C72D3D] ring-offset-4 ring-offset-[#FAF5EE] scale-[1.04]'
                      : 'ring-1 ring-[#2A1A14]/12 group-hover:ring-[#2A1A14]/45 group-hover:scale-[1.03]'
                  }`}
                >
                  <SafeImage
                    src={category.thumbnail}
                    alt={category.label}
                    loading="eager"
                    fallbackTitle={category.label}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                  />
                </div>
                <span
                  className={`text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'text-[#C72D3D]'
                      : 'text-[#4A362E] group-hover:text-[#2A1A14]'
                  }`}
                >
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Special Offers Banner */}
        <motion.aside
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          aria-label="Special offers"
          className="mt-10 rounded-3xl overflow-hidden bg-gradient-to-r from-[#2A1A14] via-[#3A2118] to-[#52241F] text-[#FAF5EE] border border-[#2A1A14]/15 grid grid-cols-1 md:grid-cols-12 items-center"
        >
          <div className="md:col-span-3 aspect-[16/10] md:aspect-auto md:h-full overflow-hidden bg-[#180F0C]">
            <SafeImage
              src={SPECIAL_OFFER_BANNER.image}
              alt={SPECIAL_OFFER_BANNER.imageAlt}
              fallbackTitle="Special Offers"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-6 p-6 sm:p-8">
            <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#F4BE37] font-medium">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{SPECIAL_OFFER_BANNER.eyebrow}</span>
            </p>
            <h3 className="font-display text-2xl sm:text-3xl mt-1.5 text-[#FAF5EE] leading-tight">
              {SPECIAL_OFFER_BANNER.headline}
            </h3>
            <p className="mt-2 text-sm leading-[1.6] text-[#E6D8C7]">
              {SPECIAL_OFFER_BANNER.description}
            </p>
            <p className="mt-2 text-xs text-[#F4BE37]/90">
              {SPECIAL_OFFER_BANNER.note}
            </p>
          </div>

          <div className="md:col-span-3 px-6 pb-6 md:p-8 flex md:justify-end">
            <button
              type="button"
              onClick={onEnquireOffer}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F4BE37] text-[#2A1A14] hover:bg-[#FAF5EE] text-sm font-medium transition-colors whitespace-nowrap min-h-[44px]"
            >
              <span>Ask Today’s Offer</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.aside>

        {/* Clean Menu Grid — Photo + Item Name + Compact Review Trigger */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
          {visibleItems.map((item, idx) => {
            const stats = reviewStatsByItem[item.id];
            const hasReviews = stats && stats.count > 0;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col items-center text-center"
              >
                <button
                  type="button"
                  onClick={() => onEnquireItem(item)}
                  aria-label={`Enquire about ${item.name}`}
                  className="w-full text-center block"
                >
                  <div
                    className="aspect-[4/3] w-full rounded-3xl overflow-hidden border border-[#2A1A14]/10 relative"
                    style={{ backgroundColor: item.surfaceTint }}
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt ?? item.name}
                      objectPosition={item.objectPosition ?? 'center center'}
                      fallbackTitle={item.name}
                      fallbackBg={item.surfaceTint}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-display text-2xl text-[#2A1A14] mt-4 leading-snug group-hover:text-[#C72D3D] transition-colors">
                    {item.name}
                  </h3>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenReviews(item)}
                  aria-label={
                    hasReviews
                      ? `View reviews for ${item.name}, rated ${stats.average.toFixed(1)} out of 5 from ${stats.count} ${stats.count === 1 ? 'review' : 'reviews'}`
                      : `Write the first review for ${item.name}`
                  }
                  className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs text-[#664D43] hover:text-[#2A1A14] hover:bg-[#F2E9DD] transition-colors min-h-[32px]"
                >
                  <Star
                    className={`w-3.5 h-3.5 ${
                      hasReviews
                        ? 'fill-[#F4BE37] text-[#D99E1E]'
                        : 'fill-transparent text-[#664D43]/65'
                    }`}
                    aria-hidden="true"
                  />
                  {hasReviews ? (
                    <span className="tabular-nums">
                      <span className="font-medium text-[#2A1A14]">
                        {stats.average.toFixed(1)}
                      </span>{' '}
                      · {stats.count} {stats.count === 1 ? 'review' : 'reviews'}
                    </span>
                  ) : (
                    <span>Add review</span>
                  )}
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
