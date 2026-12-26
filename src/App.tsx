import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { MenuCategoryId, MenuEntry } from './data/frostyData';
import {
  computeAllItemStats,
  removeReviewFromList,
  upsertReviewInList,
  type MenuReview,
  type ReviewDraft,
} from './utils/reviews';
import {
  deleteMenuReview,
  fetchAllMenuReviews,
  saveMenuReview,
} from './services/reviewsService';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IceCreamScrollShowcase } from './components/IceCreamScrollShowcase';
import { SignatureMenu } from './components/SignatureMenu';
import { ExperienceSection } from './components/ExperienceSection';
import { SpecialOccasions } from './components/SpecialOccasions';
import { AboutFrosty } from './components/AboutFrosty';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  WhatsAppEnquiryModal,
  type EnquiryContext,
} from './components/FrostyModals';
import { MenuReviewModal } from './components/MenuReviewModal';

export default function App() {
  const [enquiryContext, setEnquiryContext] = useState<EnquiryContext | null>(null);
  const [menuCategoryOverride, setMenuCategoryOverride] = useState<MenuCategoryId | null>(null);
  const [activeReviewItem, setActiveReviewItem] = useState<MenuEntry | null>(null);
  const [reviews, setReviews] = useState<MenuReview[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsError, setReviewsError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function loadReviews() {
      setReviewsLoading(true);
      setReviewsError(null);
      try {
        const fetched = await fetchAllMenuReviews();
        if (active) setReviews(fetched);
      } catch {
        if (active) {
          setReviewsError('Unable to load reviews right now. Please try again later.');
        }
      } finally {
        if (active) setReviewsLoading(false);
      }
    }
    void loadReviews();
    return () => {
      active = false;
    };
  }, []);

  const reviewStatsByItem = useMemo(() => computeAllItemStats(reviews), [reviews]);

  const handleEnquireItem = (item: MenuEntry) => {
    setEnquiryContext({ topic: 'menu', itemName: item.name });
  };

  const handleEnquireOffer = () => {
    setEnquiryContext({
      topic: 'menu',
      itemName: "Today's Special Offers & Combos",
    });
  };

  const handleJumpToIceCream = () => {
    setMenuCategoryOverride('ice-cream');
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePlanCelebration = (occasionTitle?: string) => {
    setEnquiryContext({
      topic: 'event',
      occasionType: occasionTitle,
    });
  };

  const handleSaveReview = async (draft: ReviewDraft, isUpdatingExisting: boolean) => {
    const saved = await saveMenuReview(draft, isUpdatingExisting);
    setReviews((prev) => upsertReviewInList(prev, saved));
  };

  const handleDeleteReview = async (reviewId: string) => {
    await deleteMenuReview(reviewId);
    setReviews((prev) => removeReviewFromList(prev, reviewId));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF5EE] text-[#2A1A14]">
        <Header
          onOpenWhatsApp={() => setEnquiryContext({ topic: 'general' })}
        />

        <main>
          <Hero
            onOpenWhatsApp={() => setEnquiryContext({ topic: 'general' })}
          />
          <IceCreamScrollShowcase onSelectIceCream={handleJumpToIceCream} />
          <SignatureMenu
            selectedCategoryOverride={menuCategoryOverride}
            onClearCategoryOverride={() => setMenuCategoryOverride(null)}
            onEnquireItem={handleEnquireItem}
            onEnquireOffer={handleEnquireOffer}
            reviewStatsByItem={reviewStatsByItem}
            onOpenReviews={(item) => setActiveReviewItem(item)}
          />
          <ExperienceSection />
          <SpecialOccasions onPlanCelebration={handlePlanCelebration} />
          <AboutFrosty />
          <ContactSection />
        </main>

        <Footer
          onOpenWhatsApp={() => setEnquiryContext({ topic: 'general' })}
        />

        <WhatsAppEnquiryModal
          context={enquiryContext}
          onClose={() => setEnquiryContext(null)}
        />

        <MenuReviewModal
          item={activeReviewItem}
          reviews={reviews}
          loading={reviewsLoading}
          loadError={reviewsError}
          onClose={() => setActiveReviewItem(null)}
          onSaveReview={handleSaveReview}
          onDeleteReview={handleDeleteReview}
          onEnquireWhatsApp={(item) => {
            setActiveReviewItem(null);
            handleEnquireItem(item);
          }}
        />
      </div>
    </MotionConfig>
  );
}
