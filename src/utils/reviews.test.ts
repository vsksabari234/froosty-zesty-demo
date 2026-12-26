import test from 'node:test';
import assert from 'node:assert/strict';
import {
  REVIEW_LIMITS,
  VALID_MENU_ITEM_IDS,
  buildReviewDocId,
  computeAllItemStats,
  computeReviewStats,
  removeReviewFromList,
  sortReviewsNewestFirst,
  upsertReviewInList,
  validateReviewInput,
  type MenuReview,
} from './reviews';

const SAMPLE_REVIEWS: MenuReview[] = [
  {
    id: 'u1_falooda-classic',
    menuItemId: 'falooda-classic',
    authorUid: 'u1',
    authorName: 'Anitha',
    rating: 5,
    comment: 'Super refreshing rose falooda with generous scoops.',
    createdAtMs: 1000,
    updatedAtMs: 1000,
  },
  {
    id: 'u2_falooda-classic',
    menuItemId: 'falooda-classic',
    authorUid: 'u2',
    authorName: 'Surya',
    rating: 4,
    comment: 'Loved the basil seeds and chilled vanilla ice cream.',
    createdAtMs: 2000,
    updatedAtMs: 3000,
  },
  {
    id: 'u3_chilli-chicken',
    menuItemId: 'chilli-chicken',
    authorUid: 'u3',
    authorName: 'Deepak',
    rating: 5,
    comment: 'Spicy, glossy, and hot off the pan!',
    createdAtMs: 2500,
    updatedAtMs: 2500,
  },
];

test('validates menu review inputs strictly against blueprint bounds', () => {
  const valid = validateReviewInput({
    menuItemId: 'falooda-classic',
    authorName: '  Priya   R  ',
    rating: 5,
    comment: ' Loved the chilled layers! ',
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.sanitized?.authorName, 'Priya R');
  assert.equal(valid.sanitized?.comment, 'Loved the chilled layers!');

  const badItem = validateReviewInput({
    menuItemId: 'unknown-item',
    authorName: 'Priya',
    rating: 4,
    comment: 'Nice',
  });
  assert.equal(badItem.ok, false);
  assert.ok(badItem.errors.menuItemId);

  const badRating = validateReviewInput({
    menuItemId: 'falooda-classic',
    authorName: 'Priya',
    rating: 0,
    comment: 'Nice',
  });
  assert.equal(badRating.ok, false);
  assert.ok(badRating.errors.rating);

  const decimalRating = validateReviewInput({
    menuItemId: 'falooda-classic',
    authorName: 'Priya',
    rating: 4.5,
    comment: 'Nice',
  });
  assert.equal(decimalRating.ok, false);
  assert.ok(decimalRating.errors.rating);

  const emptyComment = validateReviewInput({
    menuItemId: 'falooda-classic',
    authorName: '   ',
    rating: 5,
    comment: '   ',
  });
  assert.equal(emptyComment.ok, false);
  assert.ok(emptyComment.errors.authorName);
  assert.ok(emptyComment.errors.comment);

  const oversized = validateReviewInput({
    menuItemId: 'falooda-classic',
    authorName: 'A'.repeat(REVIEW_LIMITS.authorNameMaxLength + 20),
    rating: 5,
    comment: 'B'.repeat(REVIEW_LIMITS.commentMaxLength + 50),
  });
  assert.equal(oversized.ok, true);
  assert.equal(oversized.sanitized?.authorName.length, REVIEW_LIMITS.authorNameMaxLength);
  assert.equal(oversized.sanitized?.comment.length, REVIEW_LIMITS.commentMaxLength);
});

test('computes per-item and all-item rating statistics accurately', () => {
  const faloodaStats = computeReviewStats(SAMPLE_REVIEWS, 'falooda-classic');
  assert.equal(faloodaStats.count, 2);
  assert.equal(faloodaStats.average, 4.5);
  assert.equal(faloodaStats.distribution[5], 1);
  assert.equal(faloodaStats.distribution[4], 1);
  assert.equal(faloodaStats.distribution[3], 0);

  const emptyStats = computeReviewStats(SAMPLE_REVIEWS, 'golden-fries-plate');
  assert.equal(emptyStats.count, 0);
  assert.equal(emptyStats.average, 0);

  const allStats = computeAllItemStats(SAMPLE_REVIEWS);
  assert.equal(Object.keys(allStats).length, VALID_MENU_ITEM_IDS.length);
  assert.equal(allStats['falooda-classic'].count, 2);
  assert.equal(allStats['chilli-chicken'].average, 5);
  assert.equal(allStats['mojito-refreshing'].count, 0);
});

test('builds deterministic doc IDs and handles sort, upsert, and remove', () => {
  assert.equal(buildReviewDocId('uid123', 'chicken-nuggets'), 'uid123_chicken-nuggets');

  const sorted = sortReviewsNewestFirst(SAMPLE_REVIEWS);
  assert.deepEqual(
    sorted.map((r) => r.id),
    ['u2_falooda-classic', 'u3_chilli-chicken', 'u1_falooda-classic'],
  );

  const updated = upsertReviewInList(SAMPLE_REVIEWS, {
    ...SAMPLE_REVIEWS[0],
    rating: 3,
    updatedAtMs: 5000,
  });
  assert.equal(updated.length, 3);
  assert.equal(updated[0].id, 'u1_falooda-classic');
  assert.equal(updated[0].rating, 3);

  const removed = removeReviewFromList(updated, 'u3_chilli-chicken');
  assert.equal(removed.length, 2);
  assert.equal(removed.some((r) => r.id === 'u3_chilli-chicken'), false);
});
