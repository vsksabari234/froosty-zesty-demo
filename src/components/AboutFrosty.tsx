import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { BRAND_LOGO, LOCATION_REFERENCE } from '../data/frostyData';

export function AboutFrosty() {
  return (
    <section id="about" className="py-20 md:py-28 lg:py-32 bg-[#FAF5EE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Brand Logo Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl bg-[#000000] p-8 sm:p-10 flex flex-col items-center justify-center text-center border border-[#2A1A14]/12">
              <img
                src={BRAND_LOGO}
                alt="Official circular Frosty Zesty FZ logo"
                className="w-40 h-40 sm:w-48 sm:h-48 rounded-full object-cover"
              />
              <p className="font-hand text-2xl text-[#F4BE37] mt-4">
                SIP • SCOOP • SMILE!
              </p>
            </div>
          </motion.div>

          {/* Honest, Welcoming Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <p className="font-hand text-2xl text-[#2D7A5B] mb-1">
              About Frosty Zesty
            </p>
            <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-[#2A1A14]">
              Good Food. Great Flavours.{' '}
              <span className="italic text-[#C72D3D]">Happy Memories.</span>
            </h2>

            <div className="mt-7 space-y-5 text-base leading-[1.75] text-[#4A362E] max-w-2xl">
              <p>
                Frosty Zesty is a welcoming ice cream and café destination bringing
                together chilled desserts, refreshing drinks, and savoury snack
                plates under one roof. Stop in for creamy ice cream, layered
                falooda, thick milkshakes, cool mojitos, and fresh juice—or pair
                your favourite sip with crispy golden fries and chicken specials.
              </p>
              <p>
                Alongside everyday café visits and home delivery, Frosty Zesty
                welcomes orders for birthdays, weddings, family get-togethers,
                college events, and special functions. Follow along on Instagram
                at <strong className="text-[#2A1A14] font-semibold">@frosty_zesty</strong>{' '}
                for the latest café updates and seasonal offers.
              </p>
            </div>

            <div className="mt-9 pt-7 border-t border-[#2A1A14]/12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-[#4A362E]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C72D3D]" aria-hidden="true" />
                <span>{LOCATION_REFERENCE}</span>
              </span>
              <span className="text-[#664D43]">Ice Cream · Falooda · Café Bites</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
