import { motion } from 'framer-motion';
import { EXPERIENCE_MOMENTS } from '../data/frostyData';
import { SafeImage } from './SafeImage';

export function ExperienceSection() {
  const [iceCream, friends, mojitos, snacks] = EXPERIENCE_MOMENTS;

  return (
    <section
      id="experience"
      className="py-20 md:py-28 lg:py-32 bg-[#F2E9DD] border-y border-[#2A1A14]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12 md:mb-16">
          <p className="font-hand text-2xl text-[#2D7A5B] mb-1">
            The Frosty Zesty Experience
          </p>
          <h2 className="font-display text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.08] tracking-[-0.02em] text-[#2A1A14]">
            More Than a Treat.{' '}
            <span className="italic text-[#C72D3D]">It’s a Happy Moment.</span>
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-[1.65] text-[#664D43]">
            Whether it is an afternoon scoop, a chilled mojito break with friends,
            or a table full of fries and chicken bites with family—there is always
            a reason to linger.
          </p>
        </div>

        {/* Asymmetric Editorial Grid — Every moment paired with a matching real photograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Large Left Feature */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-3xl overflow-hidden bg-[#2A1A14] text-[#FAF5EE] relative min-h-[380px] sm:min-h-[460px] flex flex-col justify-end"
          >
            <div className="absolute inset-0">
              <SafeImage
                src={iceCream.image}
                alt={iceCream.imageAlt ?? iceCream.title}
                objectPosition="58% 42%"
                fallbackTitle={iceCream.title}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1E120D]/86 via-[#1E120D]/28 to-transparent"
              />
            </div>

            <div className="relative z-10 p-7 sm:p-10 max-w-lg">
              <p className="text-xs uppercase tracking-[0.16em] text-[#F4BE37] font-medium">
                {iceCream.subtitle}
              </p>
              <h3 className="font-display text-3xl sm:text-4xl mt-2 text-[#FAF5EE]">
                {iceCream.title}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-[1.65] text-[#F2E9DD]">
                {iceCream.description}
              </p>
            </div>
          </motion.article>

          {/* Right Vertical Portrait — Real Milkshakes */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-5 rounded-3xl overflow-hidden bg-[#FAF5EE] border border-[#2A1A14]/8 flex flex-col"
          >
            <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 min-h-[260px] overflow-hidden">
              <SafeImage
                src={friends.image}
                alt={friends.imageAlt ?? friends.title}
                objectPosition="center center"
                fallbackTitle={friends.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-7">
              <p className="text-xs text-[#C72D3D] font-medium">{friends.subtitle}</p>
              <h3 className="font-display text-2xl text-[#2A1A14] mt-1.5">
                {friends.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.65] text-[#664D43]">
                {friends.description}
              </p>
            </div>
          </motion.article>

          {/* Bottom Left — Real Chilled Mint Lime Mojito */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 rounded-3xl overflow-hidden bg-[#E0F1E9] border border-[#2D7A5B]/15 grid grid-cols-1 sm:grid-cols-12"
          >
            <div className="sm:col-span-5 min-h-[220px] overflow-hidden">
              <SafeImage
                src={mojitos.image}
                alt={mojitos.imageAlt ?? mojitos.title}
                objectPosition="center center"
                fallbackTitle={mojitos.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:col-span-7 p-7 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.14em] font-medium text-[#1E5B43]">
                {mojitos.subtitle}
              </p>
              <h3 className="font-display text-2xl mt-1.5 text-[#163D2E] leading-tight">
                {mojitos.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.6] text-[#1E4C39]">
                {mojitos.description}
              </p>
            </div>
          </motion.article>

          {/* Bottom Right — Real Crispy Golden Fries */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 rounded-3xl overflow-hidden bg-[#FAF5EE] border border-[#2A1A14]/8 grid grid-cols-1 sm:grid-cols-12"
          >
            <div className="sm:col-span-6 min-h-[220px] overflow-hidden">
              <SafeImage
                src={snacks.image}
                alt={snacks.imageAlt ?? snacks.title}
                objectPosition="center center"
                fallbackTitle={snacks.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:col-span-6 p-7 sm:p-8 flex flex-col justify-center">
              <p className="text-xs text-[#8B5A12] font-medium">{snacks.subtitle}</p>
              <h3 className="font-display text-2xl sm:text-[26px] text-[#2A1A14] mt-2 leading-tight">
                {snacks.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.65] text-[#4A362E]">
                {snacks.description}
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
