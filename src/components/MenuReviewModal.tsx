import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LogOut,
  MessageCircle,
  Pencil,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type { MenuEntry } from '../data/frostyData';
import { useFirebaseAuth } from '../contexts/FirebaseContext';
import {
  REVIEW_LIMITS,
  computeReviewStats,
  formatReviewDate,
  validateReviewInput,
  type MenuReview,
  type ReviewDraft,
} from '../utils/reviews';
import { SafeImage } from './SafeImage';

interface MenuReviewModalProps {
  item: MenuEntry | null;
  reviews: MenuReview[];
  loading: boolean;
  loadError: string | null;
  onClose: () => void;
  onSaveReview: (draft: ReviewDraft, isUpdatingExisting: boolean) => Promise<void>;
  onDeleteReview: (reviewId: string) => Promise<void>;
  onEnquireWhatsApp: (item: MenuEntry) => void;
}

function StarDisplay({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const iconClass = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(rating);
        return (
          <Star
            key={star}
            className={`${iconClass} ${
              filled
                ? 'fill-[#F4BE37] text-[#D99E1E]'
                : 'fill-transparent text-[#2A1A14]/25'
            }`}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}

export function MenuReviewModal({
  item,
  reviews,
  loading,
  loadError,
  onClose,
  onSaveReview,
  onDeleteReview,
  onEnquireWhatsApp,
}: MenuReviewModalProps) {
  const { user, authReady, authBusy, authError, clearAuthError, signInWithGoogle, signOutUser } =
    useFirebaseAuth();

  const itemReviews = item
    ? reviews.filter((review) => review.menuItemId === item.id)
    : [];
  const stats = computeReviewStats(itemReviews);
  const myExistingReview =
    user && item
      ? itemReviews.find((review) => review.authorUid === user.uid) ?? null
      : null;

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [authorName, setAuthorName] = useState('');
  const [comment, setComment] = useState('');
  const [formErrors, setFormErrors] = useState<{
    authorName?: string;
    rating?: string;
    comment?: string;
  }>({});
  const [submitBusy, setSubmitBusy] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  useEffect(() => {
    if (!item) return;
    clearAuthError();
    setSubmitError(null);
    setSubmitSuccess(null);
    setFormErrors({});
    setConfirmDeleteId(null);
    if (myExistingReview) {
      setRating(myExistingReview.rating);
      setAuthorName(myExistingReview.authorName);
      setComment(myExistingReview.comment);
    } else {
      setRating(0);
      setAuthorName(user?.displayName?.slice(0, REVIEW_LIMITS.authorNameMaxLength) ?? '');
      setComment('');
    }
  }, [item?.id, myExistingReview?.id, user?.uid, clearAuthError]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!item || !user) return;

    setSubmitError(null);
    setSubmitSuccess(null);

    const validation = validateReviewInput({
      menuItemId: item.id,
      authorName,
      rating,
      comment,
    });

    if (!validation.ok) {
      setFormErrors({
        authorName: validation.errors.authorName,
        rating: validation.errors.rating,
        comment: validation.errors.comment,
      });
      return;
    }

    setFormErrors({});
    setSubmitBusy(true);
    try {
      await onSaveReview(
        {
          menuItemId: item.id,
          authorName,
          rating,
          comment,
        },
        Boolean(myExistingReview),
      );
      setSubmitSuccess(
        myExistingReview
          ? 'Your review has been updated.'
          : 'Thank you for sharing your review!',
      );
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message.includes('Missing or insufficient permissions')
            ? 'Could not save your review right now. Please make sure your Google email is verified and try again.'
            : error.message
          : 'Could not save your review right now.',
      );
    } finally {
      setSubmitBusy(false);
    }
  };

  const handleConfirmDelete = async (reviewId: string) => {
    setDeleteBusy(true);
    setSubmitError(null);
    setSubmitSuccess(null);
    try {
      await onDeleteReview(reviewId);
      setConfirmDeleteId(null);
      setRating(0);
      setComment('');
      setSubmitSuccess('Your review was deleted.');
    } catch {
      setSubmitError('Could not delete your review right now.');
    } finally {
      setDeleteBusy(false);
    }
  };

  const scrollToForm = () => {
    document.querySelector('#fz-review-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <AnimatePresence>
      {item && (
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
            aria-label={`Reviews for ${item.name}`}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#FAF5EE] rounded-3xl p-5 sm:p-8 text-[#2A1A14] max-h-[92vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 sm:pb-5 border-b border-[#2A1A14]/12">
              <div className="flex items-center gap-4 min-w-0">
                <div
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 border border-[#2A1A14]/10"
                  style={{ backgroundColor: item.surfaceTint }}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt ?? item.name}
                    fallbackTitle={item.name}
                    fallbackBg={item.surfaceTint}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-hand text-lg text-[#2D7A5B] leading-none">
                    {item.categoryLabel}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl leading-tight text-[#2A1A14] mt-0.5 truncate">
                    {item.name}
                  </h2>
                  <button
                    type="button"
                    onClick={() => onEnquireWhatsApp(item)}
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#2D7A5B] hover:text-[#1F5941] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={`Close reviews for ${item.name}`}
                className="p-2 rounded-full hover:bg-[#2A1A14]/8 min-w-[40px] min-h-[40px] flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Rating Summary */}
            <div className="mt-4 sm:mt-5 p-3.5 sm:p-5 rounded-2xl bg-[#F2E9DD] border border-[#2A1A14]/10 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-center">
              <div className="sm:col-span-4 text-center sm:text-left sm:border-r sm:border-[#2A1A14]/12 sm:pr-4">
                <p className="font-display text-4xl leading-none text-[#2A1A14] tabular-nums">
                  {stats.count > 0 ? stats.average.toFixed(1) : '—'}
                </p>
                <div className="mt-2 flex justify-center sm:justify-start">
                  <StarDisplay rating={stats.average} size="md" />
                </div>
                <p className="mt-1.5 text-xs text-[#664D43]">
                  {stats.count === 0
                    ? 'No reviews yet'
                    : `${stats.count} ${stats.count === 1 ? 'review' : 'reviews'}`}
                </p>
              </div>

              <div className="sm:col-span-8 space-y-1.5">
                {([5, 4, 3, 2, 1] as const).map((star) => {
                  const count = stats.distribution[star];
                  const pct = stats.count > 0 ? (count / stats.count) * 100 : 0;
                  return (
                    <div key={star} className="flex items-center gap-2.5 text-xs">
                      <span className="w-6 text-right tabular-nums text-[#4A362E]">
                        {star}★
                      </span>
                      <div className="flex-1 h-2 rounded-full bg-[#2A1A14]/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#F4BE37] transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-6 tabular-nums text-[#664D43]">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Write / Edit Review Section */}
            <div
              id="fz-review-form"
              className="mt-4 sm:mt-6 pt-4 sm:pt-5 border-t border-[#2A1A14]/12"
            >
              <div className="flex items-center justify-between gap-3 mb-2.5 sm:mb-3">
                <h3 className="font-display text-xl text-[#2A1A14]">
                  {myExistingReview ? 'Update Your Review' : 'Write a Review'}
                </h3>
                {user && (
                  <button
                    type="button"
                    onClick={() => void signOutUser()}
                    disabled={authBusy}
                    className="inline-flex items-center gap-1 text-xs text-[#664D43] hover:text-[#C72D3D] transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sign out</span>
                  </button>
                )}
              </div>

              {!authReady ? (
                <p className="text-xs text-[#664D43] py-3">Checking sign-in status…</p>
              ) : !user ? (
                <div className="rounded-2xl bg-[#F2E9DD]/75 border border-[#2A1A14]/12 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#2A1A14]">
                      Tried {item.name}? Share your honest rating.
                    </p>
                    <p className="text-xs text-[#664D43] mt-0.5">
                      Sign in with Google to post, edit, or delete your review.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void signInWithGoogle()}
                    disabled={authBusy}
                    className="px-5 py-2.5 rounded-full bg-[#2A1A14] text-[#FAF5EE] hover:bg-[#C72D3D] text-xs font-medium transition-colors whitespace-nowrap min-h-[42px] disabled:opacity-60"
                  >
                    {authBusy ? 'Signing in…' : 'Sign in with Google'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Star Picker */}
                  <div>
                    <p className="text-xs font-medium text-[#2A1A14] mb-1.5">
                      Your rating
                    </p>
                    <div
                      role="radiogroup"
                      aria-label="Star rating"
                      className="inline-flex items-center gap-1"
                    >
                      {[1, 2, 3, 4, 5].map((star) => {
                        const active = star <= (hoverRating || rating);
                        return (
                          <button
                            key={star}
                            type="button"
                            role="radio"
                            aria-checked={rating === star}
                            aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
                            onClick={() => {
                              setRating(star);
                              setFormErrors((prev) => ({ ...prev, rating: undefined }));
                            }}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            className="p-1.5 rounded-full hover:bg-[#F2E9DD] transition-colors"
                          >
                            <Star
                              className={`w-7 h-7 transition-transform ${
                                active
                                  ? 'fill-[#F4BE37] text-[#D99E1E] scale-105'
                                  : 'fill-transparent text-[#2A1A14]/30'
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                      {rating > 0 && (
                        <span className="ml-2 text-xs text-[#664D43]">
                          {rating} / 5
                        </span>
                      )}
                    </div>
                    {formErrors.rating && (
                      <p className="mt-1 text-xs text-[#C72D3D]">{formErrors.rating}</p>
                    )}
                  </div>

                  {/* Reviewer Name */}
                  <div>
                    <label
                      htmlFor="fz-review-name"
                      className="block text-xs font-medium text-[#2A1A14] mb-1.5"
                    >
                      Display name
                    </label>
                    <input
                      id="fz-review-name"
                      type="text"
                      value={authorName}
                      maxLength={REVIEW_LIMITS.authorNameMaxLength}
                      onChange={(e) => {
                        setAuthorName(e.target.value);
                        setFormErrors((prev) => ({ ...prev, authorName: undefined }));
                      }}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E9DD] border border-[#2A1A14]/15 text-sm text-[#2A1A14] placeholder:text-[#664D43]/70 focus:outline-none focus:border-[#C72D3D]"
                    />
                    {formErrors.authorName && (
                      <p className="mt-1 text-xs text-[#C72D3D]">{formErrors.authorName}</p>
                    )}
                  </div>

                  {/* Comment */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="fz-review-comment"
                        className="block text-xs font-medium text-[#2A1A14]"
                      >
                        Your review
                      </label>
                      <span className="text-[11px] tabular-nums text-[#664D43]">
                        {comment.length} / {REVIEW_LIMITS.commentMaxLength}
                      </span>
                    </div>
                    <textarea
                      id="fz-review-comment"
                      rows={3}
                      value={comment}
                      maxLength={REVIEW_LIMITS.commentMaxLength}
                      onChange={(e) => {
                        setComment(e.target.value);
                        setFormErrors((prev) => ({ ...prev, comment: undefined }));
                      }}
                      placeholder={`What did you love about ${item.name}?`}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E9DD] border border-[#2A1A14]/15 text-sm text-[#2A1A14] placeholder:text-[#664D43]/70 focus:outline-none focus:border-[#C72D3D] resize-none"
                    />
                    {formErrors.comment && (
                      <p className="mt-1 text-xs text-[#C72D3D]">{formErrors.comment}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="submit"
                      disabled={submitBusy}
                      className="px-6 py-2.5 rounded-full bg-[#C72D3D] text-[#FAF5EE] hover:bg-[#A0202D] text-sm font-medium transition-colors min-h-[44px] disabled:opacity-60"
                    >
                      {submitBusy
                        ? 'Saving…'
                        : myExistingReview
                        ? 'Update Review'
                        : 'Post Review'}
                    </button>
                  </div>
                </form>
              )}

              {authError && (
                <p role="alert" className="mt-3 text-xs text-[#C72D3D]">
                  {authError}
                </p>
              )}
              {submitError && (
                <p role="alert" className="mt-3 text-xs text-[#C72D3D]">
                  {submitError}
                </p>
              )}
              {submitSuccess && (
                <p role="status" className="mt-3 text-xs text-[#2D7A5B] font-medium">
                  {submitSuccess}
                </p>
              )}
            </div>

            {/* Customer Reviews List */}
            <div className="mt-5 sm:mt-7 pt-4 sm:pt-5 border-t border-[#2A1A14]/12">
              <h3 className="font-display text-xl text-[#2A1A14] mb-3 sm:mb-4">
                Customer Reviews
              </h3>

              {loading ? (
                <div className="space-y-3" aria-label="Loading reviews">
                  {[0, 1].map((idx) => (
                    <div
                      key={idx}
                      className="h-20 rounded-2xl bg-[#F2E9DD]/70 animate-pulse"
                    />
                  ))}
                </div>
              ) : loadError ? (
                <p className="text-sm text-[#C72D3D] py-3">{loadError}</p>
              ) : itemReviews.length === 0 ? (
                <p className="text-sm text-[#664D43] py-4 text-center rounded-2xl bg-[#F2E9DD]/55 border border-dashed border-[#2A1A14]/15">
                  No reviews yet for {item.name}. Be the first to share what you think!
                </p>
              ) : (
                <ul className="space-y-3">
                  {itemReviews.map((review) => {
                    const isMine = user?.uid === review.authorUid;
                    const confirmingDelete = confirmDeleteId === review.id;
                    return (
                      <li
                        key={review.id}
                        className="rounded-2xl bg-[#F2E9DD]/65 border border-[#2A1A14]/10 p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-sm font-medium text-[#2A1A14]">
                                {review.authorName}
                              </span>
                              {isMine && (
                                <span className="text-[11px] font-medium text-[#2D7A5B]">
                                  Your review
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <StarDisplay rating={review.rating} />
                              <span className="text-[11px] text-[#664D43]">
                                {formatReviewDate(review.updatedAtMs)}
                              </span>
                            </div>
                          </div>

                          {isMine && (
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={scrollToForm}
                                aria-label="Edit your review"
                                className="p-1.5 rounded-full hover:bg-[#2A1A14]/8 text-[#4A362E]"
                              >
                                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmDeleteId(confirmingDelete ? null : review.id)
                                }
                                aria-label="Delete your review"
                                className="p-1.5 rounded-full hover:bg-[#C72D3D]/10 text-[#C72D3D]"
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          )}
                        </div>

                        <p className="mt-2.5 text-sm leading-[1.6] text-[#3B261E] whitespace-pre-wrap break-words">
                          {review.comment}
                        </p>

                        {confirmingDelete && (
                          <div className="mt-3 pt-3 border-t border-[#2A1A14]/12 flex items-center justify-between gap-3">
                            <span className="text-xs text-[#664D43]">
                              Delete this review permanently?
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-3 py-1.5 rounded-full text-xs text-[#4A362E] hover:bg-[#2A1A14]/8"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                disabled={deleteBusy}
                                onClick={() => void handleConfirmDelete(review.id)}
                                className="px-3 py-1.5 rounded-full text-xs bg-[#C72D3D] text-[#FAF5EE] hover:bg-[#A0202D] disabled:opacity-60"
                              >
                                {deleteBusy ? 'Deleting…' : 'Delete'}
                              </button>
                            </div>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
