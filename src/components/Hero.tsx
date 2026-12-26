import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, MessageCircle } from 'lucide-react';
import { HERO_SUNDAE_IMAGE, LOCATION_REFERENCE } from '../data/frostyData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onOpenWhatsApp: () => void;
}

export function Hero({ onOpenWhatsApp }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex items-end md:items-center overflow-hidden bg-[#21130E]"
    >
      <motion.div
        style={{ y: mediaY, scale: mediaScale }}
        className="absolute inset-0 will-change-transform"
      >
        <SafeImage
          src={HERO_SUNDAE_IMAGE}
          alt="Rich ice cream sundae coupe with chocolate shavings, velvety scoops, whipped cream, and strawberries"
          objectPosition="60% 42%"
          loading="eager"
          fallbackTitle="Frosty Zesty"
          fallbackBg="#3B241B"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Measured contrast scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1E120D]/86 via-[#1E120D]/52 to-[#1E120D]/16"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1E120D]/78 via-transparent to-[#1E120D]/32"
      />

      {/* Subtle floating dessert ring motif */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0], scale: [1, 1.03, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden lg:block absolute right-[10%] top-[16%] w-48 h-48 rounded-full border border-[#F4BE37]/24"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-14 md:py-24">
        <div className="max-w-xl lg:max-w-2xl text-[#FAF5EE]">
          <motion.p
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-hand text-2xl sm:text-3xl text-[#F4BE37] tracking-wide mb-2"
          >
            SIP • SCOOP • SMILE!
          </motion.p>

          <motion.p
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-[13px] tracking-[0.2em] uppercase text-[#F6DCE0] font-medium mb-4"
          >
            FROSTY ZESTY · {LOCATION_REFERENCE}
          </motion.p>

          <motion.h1
            initial={{ opacity: 1, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.7rem,6vw,5.1rem)] leading-[1.03] tracking-[-0.02em] font-normal text-[#FAF5EE]"
          >
            Every Scoop Brings{' '}
            <span className="italic text-[#F6DCE0]">a Smile.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-lg leading-[1.65] text-[#F2E9DD] max-w-lg"
          >
            From creamy ice creams to refreshing drinks and delicious bites,
            discover your favourite moments at Frosty Zesty.
          </motion.p>

          <motion.div
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <a
              href="#menu"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C72D3D] text-[#FAF5EE] text-sm font-medium hover:bg-[#A0202D] transition-colors whitespace-nowrap shrink-0 min-h-[46px]"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FAF5EE]/14 border border-[#FAF5EE]/45 text-[#FAF5EE] text-sm font-medium hover:bg-[#F4BE37] hover:text-[#2A1A14] hover:border-[#F4BE37] transition-colors whitespace-nowrap shrink-0 min-h-[46px]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order / Enquire on WhatsApp</span>
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.36 }}
            className="mt-9 hidden sm:flex flex-wrap items-center gap-2.5 text-xs text-[#E6D8C7]"
          >
            <span>Ice Cream</span>
            <span aria-hidden="true">·</span>
            <span>Falooda</span>
            <span aria-hidden="true">·</span>
            <span>Milkshake</span>
            <span aria-hidden="true">·</span>
            <span>Mojito</span>
            <span aria-hidden="true">·</span>
            <span>Fresh Juice</span>
            <span aria-hidden="true">·</span>
            <span>Golden Fries</span>
            <span aria-hidden="true">·</span>
            <span>Chicken Specials</span>
          </motion.p>
        </div>
      </div>

      <motion.a
        href="#menu"
        aria-label="Scroll to Signature Menu"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:flex absolute bottom-8 right-12 z-10 items-center gap-2 text-xs text-[#F2E9DD]/85 hover:text-[#FAF5EE] transition-colors"
      >
        <span>Explore the menu</span>
        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
