import { motion } from 'framer-motion';
import { ArrowUpRight, Heart, Instagram } from 'lucide-react';
import {
  INSTAGRAM_GALLERY,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  type GalleryItem,
} from '../data/frostyData';
import { SafeImage } from './SafeImage';

interface InstagramGalleryProps {
  likedIds: string[];
  onToggleLike: (postId: string) => void;
  onOpenPost: (post: GalleryItem) => void;
}

export function InstagramGallery({
  likedIds,
  onToggleLike,
  onOpenPost,
}: InstagramGalleryProps) {
  return (
    <section
      id="gallery"
      className="py-20 md:py-28 lg:py-32 bg-[#F2E9DD] border-t border-[#2A1A14]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="font-hand text-2xl text-[#C72D3D] mb-1">
              Straight From Our Feed
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.35rem)] leading-[1.08] tracking-[-0.02em] text-[#2A1A14]">
              Instagram <span className="italic">Gallery</span>
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#664D43]">
              Real posters, café branding, event moments, and sweet highlights from{' '}
              <span className="text-[#2A1A14] font-medium">{INSTAGRAM_HANDLE}</span>.
            </p>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2A1A14] text-[#FAF5EE] text-sm font-medium hover:bg-[#C72D3D] transition-colors whitespace-nowrap shrink-0 self-start sm:self-end min-h-[44px]"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
            <span>Follow {INSTAGRAM_HANDLE}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Balanced Featured Landscape Row (2 wide brand/event posters) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          {INSTAGRAM_GALLERY.slice(0, 2).map((post, idx) => {
            const isLiked = likedIds.includes(post.id);
            return (
              <motion.figure
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`group relative overflow-hidden rounded-2xl border border-[#2A1A14]/12 ${
                  post.bgClass ?? 'bg-[#000000]'
                } ${post.aspectClass}`}
              >
                <button
                  type="button"
                  onClick={() => onOpenPost(post)}
                  aria-label={`Open gallery item: ${post.title}`}
                  className="w-full h-full block relative"
                >
                  <SafeImage
                    src={post.image}
                    alt={post.alt}
                    objectPosition={post.objectPosition ?? 'center center'}
                    fallbackTitle={post.title}
                    className={`w-full h-full ${
                      post.fitMode === 'contain' ? 'object-contain p-2' : 'object-cover'
                    } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                  />

                  <div className="absolute inset-0 bg-[#1E120D]/0 group-hover:bg-[#1E120D]/55 transition-colors duration-300 flex flex-col justify-end p-5 text-left">
                    <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <p className="text-[11px] text-[#F4BE37] font-medium">
                        {post.category}
                      </p>
                      <p className="text-base font-display text-[#FAF5EE] mt-0.5">
                        {post.title}
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleLike(post.id)}
                  aria-label={
                    isLiked ? `Remove like from ${post.title}` : `Like ${post.title}`
                  }
                  aria-pressed={isLiked}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FAF5EE]/92 text-[#2A1A14] hover:bg-[#FAF5EE] flex items-center justify-center transition-transform active:scale-95"
                >
                  <Heart
                    className={`w-4 h-4 transition-colors ${
                      isLiked ? 'fill-[#C72D3D] text-[#C72D3D]' : 'text-[#2A1A14]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </motion.figure>
            );
          })}
        </div>

        {/* Balanced 3x2 Square Gallery Grid (zero orphan cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {INSTAGRAM_GALLERY.slice(2).map((post, idx) => {
            const isLiked = likedIds.includes(post.id);
            return (
              <motion.figure
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.05 }}
                className={`group relative overflow-hidden rounded-2xl border border-[#2A1A14]/12 ${
                  post.bgClass ?? 'bg-[#FAF5EE]'
                } ${post.aspectClass}`}
              >
                <button
                  type="button"
                  onClick={() => onOpenPost(post)}
                  aria-label={`Open gallery item: ${post.title}`}
                  className="w-full h-full block relative"
                >
                  <SafeImage
                    src={post.image}
                    alt={post.alt}
                    objectPosition={post.objectPosition ?? 'center center'}
                    fallbackTitle={post.title}
                    className={`w-full h-full ${
                      post.fitMode === 'contain' ? 'object-contain p-2' : 'object-cover'
                    } transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                  />

                  <div className="absolute inset-0 bg-[#1E120D]/0 group-hover:bg-[#1E120D]/55 transition-colors duration-300 flex flex-col justify-end p-4 text-left">
                    <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <p className="text-[11px] text-[#F4BE37] font-medium">
                        {post.category}
                      </p>
                      <p className="text-sm font-display text-[#FAF5EE] mt-0.5">
                        {post.title}
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleLike(post.id)}
                  aria-label={
                    isLiked ? `Remove like from ${post.title}` : `Like ${post.title}`
                  }
                  aria-pressed={isLiked}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FAF5EE]/92 text-[#2A1A14] hover:bg-[#FAF5EE] flex items-center justify-center transition-transform active:scale-95"
                >
                  <Heart
                    className={`w-4 h-4 transition-colors ${
                      isLiked ? 'fill-[#C72D3D] text-[#C72D3D]' : 'text-[#2A1A14]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
