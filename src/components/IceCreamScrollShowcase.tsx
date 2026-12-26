import { ArrowRight } from 'lucide-react';
import { ICE_CREAM_SCROLL_ITEMS, type ScrollIceCreamItem } from '../data/frostyData';
import { SafeImage } from './SafeImage';

interface IceCreamScrollShowcaseProps {
  onSelectIceCream: () => void;
}

function MarqueeCard({ item }: { item: ScrollIceCreamItem }) {
  return (
    <article className="w-[74vw] sm:w-[44vw] md:w-[34vw] lg:w-[360px] xl:w-[390px] shrink-0 pr-5 md:pr-6 group">
      <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-[#1E120D] border border-[#FAF5EE]/12 relative">
        <SafeImage
          src={item.image}
          alt={item.imageAlt}
          loading="eager"
          fallbackTitle={item.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <h3 className="font-display text-xl sm:text-2xl text-[#FAF5EE] mt-3.5 leading-snug text-center">
        {item.title}
      </h3>
    </article>
  );
}

/**
 * Edge-to-edge auto-scrolling Ice Cream showcase.
 * Two continuous counter-moving marquee rows eliminate side gaps at every viewport width
 * and display only the photo and item name for a clean gallery look.
 */
export function IceCreamScrollShowcase({ onSelectIceCream }: IceCreamScrollShowcaseProps) {
  const rowOneItems = ICE_CREAM_SCROLL_ITEMS;
  const rowTwoItems = [
    ...ICE_CREAM_SCROLL_ITEMS.slice(3),
    ...ICE_CREAM_SCROLL_ITEMS.slice(0, 3),
  ];

  return (
    <section
      id="ice-cream-story"
      className="py-16 md:py-24 bg-[#2A1A14] text-[#FAF5EE] overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-10 md:mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-hand text-2xl sm:text-3xl text-[#F4BE37] mb-1">
              Our Chilled Collection
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.06] tracking-[-0.02em]">
              Crafted Cold.{' '}
              <span className="italic text-[#F6DCE0]">Layered to Smile.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onSelectIceCream}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F4BE37] text-[#2A1A14] hover:bg-[#FAF5EE] text-sm font-medium transition-colors whitespace-nowrap shrink-0 self-start md:self-end min-h-[44px]"
          >
            <span>Jump to Ice Cream Menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Edge-to-Edge Auto-Scrolling Marquee Rows */}
      <div className="fz-marquee-container space-y-10 md:space-y-12 w-full">
        {/* Row 1 — Drifts smoothly LEFT */}
        <div className="overflow-hidden w-full">
          <div className="flex w-max fz-marquee-left will-change-transform">
            {[0, 1].map((copy) => (
              <div
                key={`row1-${copy}`}
                aria-hidden={copy === 1 ? true : undefined}
                className="flex shrink-0"
              >
                {rowOneItems.map((item) => (
                  <MarqueeCard key={`r1-${copy}-${item.id}`} item={item} />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 — Drifts smoothly RIGHT */}
        <div className="overflow-hidden w-full">
          <div className="flex w-max fz-marquee-right will-change-transform">
            {[0, 1].map((copy) => (
              <div
                key={`row2-${copy}`}
                aria-hidden={copy === 1 ? true : undefined}
                className="flex shrink-0"
              >
                {rowTwoItems.map((item) => (
                  <MarqueeCard key={`r2-${copy}-${item.id}`} item={item} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
