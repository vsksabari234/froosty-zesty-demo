export const VALID_MENU_ITEM_IDS = [
  'ice-cream-scoops',
  'ice-cream-chocolate-bowl',
  'ice-cream-mango-sundae',
  'falooda-classic',
  'milkshake-signature',
  'mojito-refreshing',
  'fresh-juice-press',
  'golden-fries-plate',
  'chilli-chicken',
  'chicken-nuggets',
  'chicken-lollipop',
] as const;

export type ValidMenuItemId = (typeof VALID_MENU_ITEM_IDS)[number];

/**
 * Shared validation bounds synced verbatim with firebase-blueprint.json and firestore.rules.
 */
export const REVIEW_LIMITS = {
  idPattern: /^[a-zA-Z0-9_\-]+$/,
  idMaxLength: 128,
  menuItemIdMaxLength: 64,
  authorNameMinLength: 1,
  authorNameMaxLength: 60,
  commentMinLength: 1,
  commentMaxLength: 400,
  ratingMin: 1,
  ratingMax: 5,
} as const;

export interface MenuReview {
  id: string;
  menuItemId: string;
  authorUid: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface ReviewDraft {
  menuItemId: string;
  authorName: string;
  rating: number;
  comment: string;
}

export interface ReviewValidationResult {
  ok: boolean;
  sanitized?: {
    menuItemId: string;
    authorName: string;
    rating: number;
    comment: string;
  };
  errors: {
    menuItemId?: string;
    authorName?: string;
    rating?: string;
    comment?: string;
  };
}

export interface RatingDistribution {
  1: number;
  2: number;
  3: number;
  4: number;
  5: number;
}

export interface ReviewStats {
  average: number;
  count: number;
  distribution: RatingDistribution;
}

export function buildReviewDocId(authorUid: string, menuItemId: string): string {
  return `${authorUid}_${menuItemId}`;
}

export function isValidMenuItemId(value: string): value is ValidMenuItemId {
  return (VALID_MENU_ITEM_IDS as readonly string[]).includes(value);
}

export function sanitizeSingleLine(value: string, maxLength: number): string {
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export function sanitizeComment(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function validateReviewInput(draft: ReviewDraft): ReviewValidationResult {
  const errors: ReviewValidationResult['errors'] = {};

  const menuItemId = draft.menuItemId.trim();
  if (
    !menuItemId ||
    menuItemId.length > REVIEW_LIMITS.menuItemIdMaxLength ||
    !REVIEW_LIMITS.idPattern.test(menuItemId) ||
    !isValidMenuItemId(menuItemId)
  ) {
    errors.menuItemId = 'Please choose a valid menu item.';
  }

  const authorName = sanitizeSingleLine(draft.authorName, REVIEW_LIMITS.authorNameMaxLength);
  if (authorName.length < REVIEW_LIMITS.authorNameMinLength) {
    errors.authorName = 'Please enter your name.';
  }

  const rating = draft.rating;
  if (
    !Number.isInteger(rating) ||
    rating < REVIEW_LIMITS.ratingMin ||
    rating > REVIEW_LIMITS.ratingMax
  ) {
    errors.rating = 'Please select a rating between 1 and 5 stars.';
  }

  const comment = sanitizeComment(draft.comment, REVIEW_LIMITS.commentMaxLength);
  if (comment.length < REVIEW_LIMITS.commentMinLength) {
    errors.comment = 'Please write a short review.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    sanitized: { menuItemId, authorName, rating, comment },
    errors: {},
  };
}

export function emptyDistribution(): RatingDistribution {
  return { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
}

export function computeReviewStats(reviews: MenuReview[], menuItemId?: string): ReviewStats {
  const relevant = menuItemId
    ? reviews.filter((review) => review.menuItemId === menuItemId)
    : reviews;

  const distribution = emptyDistribution();
  if (relevant.length === 0) {
    return { average: 0, count: 0, distribution };
  }

  let total = 0;
  for (const review of relevant) {
    const clamped = Math.min(5, Math.max(1, Math.round(review.rating))) as 1 | 2 | 3 | 4 | 5;
    distribution[clamped] += 1;
    total += review.rating;
  }

  const average = Math.round((total / relevant.length) * 10) / 10;
  return { average, count: relevant.length, distribution };
}

export function computeAllItemStats(reviews: MenuReview[]): Record<string, ReviewStats> {
  const grouped: Record<string, MenuReview[]> = {};
  for (const review of reviews) {
    if (!grouped[review.menuItemId]) {
      grouped[review.menuItemId] = [];
    }
    grouped[review.menuItemId].push(review);
  }

  const stats: Record<string, ReviewStats> = {};
  for (const itemId of VALID_MENU_ITEM_IDS) {
    stats[itemId] = computeReviewStats(grouped[itemId] ?? []);
  }
  return stats;
}

export function sortReviewsNewestFirst(reviews: MenuReview[]): MenuReview[] {
  return [...reviews].sort((a, b) => {
    const diff = b.updatedAtMs - a.updatedAtMs;
    if (diff !== 0) return diff;
    return a.id.localeCompare(b.id);
  });
}

export function upsertReviewInList(reviews: MenuReview[], incoming: MenuReview): MenuReview[] {
  const withoutExisting = reviews.filter((r) => r.id !== incoming.id);
  return sortReviewsNewestFirst([incoming, ...withoutExisting]);
}

export function removeReviewFromList(reviews: MenuReview[], reviewId: string): MenuReview[] {
  return reviews.filter((r) => r.id !== reviewId);
}

export function formatReviewDate(timestampMs: number): string {
  if (!timestampMs || Number.isNaN(timestampMs)) return 'Just now';
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(timestampMs));
  } catch {
    return 'Recently';
  }
}
