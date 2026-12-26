import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Heart,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  BUSINESS_CONTACTS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  type GalleryItem,
} from '../data/frostyData';
import {
  buildEnquiryMessage,
  buildTelUrl,
  buildWhatsAppUrl,
  formatIndianPhone,
} from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

export interface EnquiryContext {
  topic: 'general' | 'menu' | 'event';
  itemName?: string;
  occasionType?: string;
}

interface WhatsAppModalProps {
  context: EnquiryContext | null;
  onClose: () => void;
}

const OCCASION_CHOICES = [
  'Birthday Celebrations',
  'Weddings',
  'Family Get-togethers',
  'College Events',
  'Special Functions',
];

export function WhatsAppEnquiryModal({ context, onClose }: WhatsAppModalProps) {
  const [topic, setTopic] = useState<'general' | 'menu' | 'event'>('general');
  const [occasionType, setOccasionType] = useState(OCCASION_CHOICES[0]);
  const [guestCount, setGuestCount] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [note, setNote] = useState('');
  const [selectedContactIdx, setSelectedContactIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!context) return;
    setTopic(context.topic);
    if (context.occasionType) setOccasionType(context.occasionType);
    setCopied(false);
  }, [context]);

  useEffect(() => {
    if (!context) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [context, onClose]);

  const activeContact = BUSINESS_CONTACTS[selectedContactIdx];
  const message = buildEnquiryMessage({
    topic,
    itemName: context?.itemName,
    occasionType: topic === 'event' ? occasionType : undefined,
    guestCount: topic === 'event' ? guestCount : undefined,
    eventDate: topic === 'event' ? eventDate : undefined,
    note,
  });

  const waUrl = buildWhatsAppUrl(activeContact.phone, message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      // Clipboard may be restricted in sandbox
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {context && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#1E120D]/72 flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Order or Enquire on WhatsApp"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#FAF5EE] rounded-3xl p-6 sm:p-8 text-[#2A1A14] max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#2A1A14]/12">
              <div>
                <p className="font-hand text-xl text-[#2D7A5B]">
                  Order / Enquire
                </p>
                <h2 className="font-display text-2xl sm:text-3xl leading-tight text-[#2A1A14]">
                  {topic === 'event'
                    ? 'Plan Your Celebration'
                    : topic === 'menu' && context.itemName
                    ? `Enquire: ${context.itemName}`
                    : 'Message Frosty Zesty'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close WhatsApp enquiry dialog"
                className="p-2 rounded-full hover:bg-[#2A1A14]/8 min-w-[40px] min-h-[40px] flex items-center justify-center"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Topic Switcher */}
            <div className="mt-5 flex items-center gap-1.5 p-1 bg-[#F2E9DD] rounded-full">
              {(
                [
                  { id: 'general', label: 'General / Delivery' },
                  { id: 'menu', label: 'Menu Item' },
                  { id: 'event', label: 'Event Order' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTopic(tab.id)}
                  className={`flex-1 py-2 px-3 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    topic === tab.id
                      ? 'bg-[#2A1A14] text-[#FAF5EE]'
                      : 'text-[#664D43] hover:text-[#2A1A14]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Optional Event Fields */}
            {topic === 'event' && (
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="fz-occasion"
                    className="block text-xs font-medium text-[#2A1A14] mb-1.5"
                  >
                    Occasion type
                  </label>
                  <select
                    id="fz-occasion"
                    value={occasionType}
                    onChange={(e) => setOccasionType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E9DD] border border-[#2A1A14]/15 text-sm text-[#2A1A14] focus:outline-none focus:border-[#C72D3D]"
                  >
                    {OCCASION_CHOICES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="fz-guests"
                    className="block text-xs font-medium text-[#2A1A14] mb-1.5"
                  >
                    Approx. guests
                  </label>
                  <input
                    id="fz-guests"
                    type="text"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    placeholder="E.g. 50 guests"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E9DD] border border-[#2A1A14]/15 text-sm text-[#2A1A14] placeholder:text-[#664D43]/70 focus:outline-none focus:border-[#C72D3D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="fz-date"
                    className="block text-xs font-medium text-[#2A1A14] mb-1.5"
                  >
                    Preferred date
                  </label>
                  <input
                    id="fz-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E9DD] border border-[#2A1A14]/15 text-sm text-[#2A1A14] focus:outline-none focus:border-[#C72D3D]"
                  />
                </div>
              </div>
            )}

            <div className="mt-4">
              <label
                htmlFor="fz-note"
                className="block text-xs font-medium text-[#2A1A14] mb-1.5"
              >
                Optional message note
              </label>
              <input
                id="fz-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="E.g. Ice cream, falooda & golden fries for evening"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E9DD] border border-[#2A1A14]/15 text-sm text-[#2A1A14] placeholder:text-[#664D43]/70 focus:outline-none focus:border-[#C72D3D]"
              />
            </div>

            {/* Choose Verified Contact */}
            <div className="mt-5">
              <p className="text-xs font-medium text-[#2A1A14] mb-2">
                Select contact person
              </p>
              <div className="grid grid-cols-3 gap-2">
                {BUSINESS_CONTACTS.map((person, idx) => {
                  const selected = idx === selectedContactIdx;
                  return (
                    <button
                      key={person.phone}
                      type="button"
                      onClick={() => setSelectedContactIdx(idx)}
                      className={`p-2.5 rounded-xl border text-left transition-colors ${
                        selected
                          ? 'bg-[#2A1A14] text-[#FAF5EE] border-[#2A1A14]'
                          : 'bg-[#FAF5EE] text-[#2A1A14] border-[#2A1A14]/18 hover:border-[#2A1A14]/45'
                      }`}
                    >
                      <span className="block text-xs font-semibold truncate">
                        {person.name}
                      </span>
                      <span className="block text-[11px] tabular-nums opacity-80 truncate mt-0.5">
                        {person.phone}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Message Preview */}
            <div className="mt-5 p-4 rounded-2xl bg-[#F2E9DD] border border-[#2A1A14]/10">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#664D43] mb-1.5">
                WhatsApp Message Preview
              </p>
              <pre className="whitespace-pre-wrap font-sans text-xs leading-[1.6] text-[#2A1A14]">
                {message}
              </pre>
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#2D7A5B] text-[#FAF5EE] text-sm font-medium hover:bg-[#235F47] transition-colors whitespace-nowrap min-h-[46px]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send to {activeContact.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={buildTelUrl(activeContact.phone)}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-[#2A1A14]/22 text-[#2A1A14] text-sm font-medium hover:bg-[#F2E9DD] transition-colors whitespace-nowrap min-h-[46px]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">{formatIndianPhone(activeContact.phone)}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy enquiry message"
                className="px-4 py-3 rounded-full border border-[#2A1A14]/22 text-[#2A1A14] text-xs font-medium hover:bg-[#F2E9DD] transition-colors inline-flex items-center gap-1.5 min-h-[46px]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#2D7A5B]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Instagram Gallery Lightbox ───────────────────────────────────────────── */

interface GalleryLightboxProps {
  posts: GalleryItem[];
  activePost: GalleryItem | null;
  likedIds: string[];
  onClose: () => void;
  onSelectPost: (post: GalleryItem) => void;
  onToggleLike: (postId: string) => void;
}

export function FrostyGalleryLightbox({
  posts,
  activePost,
  likedIds,
  onClose,
  onSelectPost,
  onToggleLike,
}: GalleryLightboxProps) {
  const currentIdx = activePost
    ? posts.findIndex((p) => p.id === activePost.id)
    : -1;

  const goPrev = () => {
    if (currentIdx === -1) return;
    onSelectPost(posts[(currentIdx - 1 + posts.length) % posts.length]);
  };

  const goNext = () => {
    if (currentIdx === -1) return;
    onSelectPost(posts[(currentIdx + 1) % posts.length]);
  };

  useEffect(() => {
    if (!activePost) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const isLiked = activePost ? likedIds.includes(activePost.id) : false;

  return (
    <AnimatePresence>
      {activePost && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#1E120D]/88 flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery item: ${activePost.title}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#FAF5EE] rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
          >
            <div className="md:col-span-7 bg-[#09090B] flex items-center justify-center min-h-[280px] max-h-[75vh]">
              <SafeImage
                src={activePost.image}
                alt={activePost.alt}
                fallbackTitle={activePost.title}
                className="w-full h-full max-h-[75vh] object-contain"
              />
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#2A1A14]/12">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#2A1A14] hover:text-[#C72D3D] inline-flex items-center gap-1"
                  >
                    <span>{INSTAGRAM_HANDLE}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close gallery lightbox"
                    className="p-2 rounded-full hover:bg-[#2A1A14]/8 min-w-[40px] min-h-[40px] flex items-center justify-center"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <p className="text-xs uppercase tracking-[0.14em] text-[#C72D3D] font-medium mt-6">
                  {activePost.category}
                </p>
                <h3 className="font-display text-2xl text-[#2A1A14] mt-1">
                  {activePost.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#4A362E]">
                  {activePost.caption}
                </p>
              </div>

              <div className="pt-6 mt-8 border-t border-[#2A1A14]/12 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onToggleLike(activePost.id)}
                  aria-pressed={isLiked}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#2A1A14] hover:text-[#C72D3D] min-h-[40px]"
                >
                  <Heart
                    className={`w-4 h-4 ${isLiked ? 'fill-[#C72D3D] text-[#C72D3D]' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isLiked ? 'Liked' : 'Like post'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous gallery item"
                    className="w-10 h-10 rounded-full border border-[#2A1A14]/20 flex items-center justify-center hover:bg-[#F2E9DD]"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next gallery item"
                    className="w-10 h-10 rounded-full border border-[#2A1A14]/20 flex items-center justify-center hover:bg-[#F2E9DD]"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
