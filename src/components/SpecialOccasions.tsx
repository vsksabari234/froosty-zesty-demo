import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONTACTS, SPECIAL_OCCASIONS } from '../data/frostyData';
import { buildTelUrl, formatIndianPhone } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

interface SpecialOccasionsProps {
  onPlanCelebration: (occasionTitle?: string) => void;
}

export function SpecialOccasions({ onPlanCelebration }: SpecialOccasionsProps) {
  return (
    <section
      id="occasions"
      className="py-20 md:py-28 lg:py-32 bg-[#2A1A14] text-[#FAF5EE]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Visual Poster & Headline */}
          <div className="lg:col-span-5">
            <p className="font-hand text-2xl text-[#F4BE37] mb-1">
              All Function Orders Accepted
            </p>
            <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.06] tracking-[-0.02em] text-[#FAF5EE]">
              Make Every Celebration{' '}
              <span className="italic text-[#F6DCE0]">Sweeter.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#E6D8C7]">
              From intimate family gatherings to college events and grand weddings, Frosty Zesty accepts bulk orders, event counters, and home delivery requests.
            </p>

            <div className="mt-8 rounded-3xl overflow-hidden bg-[#1E120D] aspect-square max-w-md border border-[#FAF5EE]/12">
              <SafeImage
                src="/assets/brand/poster_functions_rain.png"
                alt="Frosty Zesty All Functions Orders Accepted poster for birthdays, weddings, family get-togethers, and special occasions"
                objectPosition="center center"
                fallbackTitle="Celebration Orders"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Occasions List + Prominent CTA + Contact Options */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="divide-y divide-[#FAF5EE]/14 border-y border-[#FAF5EE]/14">
              {SPECIAL_OCCASIONS.map((occasion, idx) => (
                <motion.button
                  key={occasion.id}
                  type="button"
                  onClick={() => onPlanCelebration(occasion.title)}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="w-full py-5 text-left flex items-start justify-between gap-4 group hover:bg-[#FAF5EE]/5 px-2 -mx-2 rounded-xl transition-colors"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="text-xs tabular-nums text-[#F4BE37] font-medium shrink-0">
                      {occasion.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl sm:text-[26px] text-[#FAF5EE] group-hover:text-[#F4BE37] transition-colors">
                        {occasion.title}
                      </h3>
                      <p className="text-xs text-[#F6DCE0]/90 mt-1">
                        {occasion.subtitle}
                      </p>
                      <p className="text-sm text-[#E6D8C7]/85 mt-1.5 leading-[1.6] max-w-xl">
                        {occasion.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 mt-2.5 text-[#F4BE37] shrink-0 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </motion.button>
              ))}
            </div>

            {/* Primary CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onPlanCelebration()}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#F4BE37] text-[#2A1A14] text-sm font-semibold hover:bg-[#FAF5EE] transition-colors min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Plan Your Celebration With Us</span>
              </button>
              <span className="text-xs text-[#E6D8C7]/80">
                Home delivery &amp; function orders available
              </span>
            </div>

            {/* Direct Editable Contact Strip */}
            <div className="mt-8 pt-6 border-t border-[#FAF5EE]/14 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {BUSINESS_CONTACTS.map((person) => (
                <div key={person.phone} className="space-y-1">
                  <p className="text-xs text-[#F6DCE0]">{person.roleLabel}</p>
                  <p className="font-display text-lg text-[#FAF5EE]">{person.name}</p>
                  <a
                    href={buildTelUrl(person.phone)}
                    className="inline-flex items-center gap-1.5 text-sm tabular-nums text-[#F4BE37] hover:text-[#FAF5EE] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{formatIndianPhone(person.phone)}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
