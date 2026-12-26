import { ArrowUpRight, Clock, Instagram, MapPin } from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOCATION_REFERENCE,
} from '../data/frostyData';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 lg:py-32 bg-[#FAF5EE] border-t border-[#2A1A14]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12 md:mb-14">
          <p className="font-hand text-2xl text-[#2D7A5B] mb-1">
            Say Hello or Place an Order
          </p>
          <h2 className="font-display text-[clamp(2.1rem,4vw,3.35rem)] leading-[1.08] tracking-[-0.02em] text-[#2A1A14]">
            Contact &amp; <span className="italic text-[#C72D3D]">Location</span>
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#664D43]">
            Call or message directly on WhatsApp for everyday orders, home delivery, or special function bookings.
          </p>
        </div>

        {/* Location, Hours, Instagram & Google Maps Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-3xl bg-[#F2E9DD] border border-[#2A1A14]/10 p-7 sm:p-8 flex flex-col justify-between">
            <dl className="divide-y divide-[#2A1A14]/12">
              <div className="pb-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#C72D3D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-[#664D43] font-medium">
                    Location Reference
                  </dt>
                  <dd className="mt-1 text-sm leading-[1.6] text-[#2A1A14]">
                    {LOCATION_REFERENCE}
                    <span className="block text-xs text-[#664D43] mt-1">
                      [Editable placeholder — add full street address &amp; pincode once confirmed]
                    </span>
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#C72D3D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-[#664D43] font-medium">
                    Opening Hours
                  </dt>
                  <dd className="mt-1 text-sm leading-[1.6] text-[#2A1A14]">
                    [Opening Hours Placeholder — Confirm daily timings]
                  </dd>
                </div>
              </div>

              <div className="pt-5 flex items-start gap-4">
                <Instagram className="w-5 h-5 text-[#C72D3D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-[#664D43] font-medium">
                    Instagram
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2A1A14] hover:text-[#C72D3D] transition-colors"
                    >
                      <span>{INSTAGRAM_HANDLE}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div
            className="lg:col-span-7 min-h-[300px] rounded-3xl bg-[#FAF5EE] border border-[#2A1A14]/14 p-8 flex flex-col justify-between"
            style={{
              backgroundImage:
                'linear-gradient(rgba(42,26,20,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(42,26,20,0.05) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          >
            <div className="flex items-center justify-between gap-4 text-xs text-[#664D43]">
              <span>Google Maps Placeholder</span>
              <span>Editable Pin Slot</span>
            </div>

            <div className="py-10 text-center max-w-md mx-auto">
              <div className="w-12 h-12 rounded-full bg-[#FDF1CC] text-[#8B5A12] flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#2A1A14]">
                Frosty Zesty · {LOCATION_REFERENCE}
              </h3>
              <p className="mt-2.5 text-sm text-[#664D43] leading-[1.6]">
                Embed your verified Google Maps pin here once the exact street address and coordinates are confirmed.
              </p>
            </div>

            <div className="pt-4 border-t border-[#2A1A14]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#664D43]">
              <span>No unverified coordinates hardcoded</span>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2A1A14] font-medium underline underline-offset-4 hover:text-[#C72D3D]"
              >
                View updates on Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
