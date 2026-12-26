import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { OperationType, auth, db, handleFirestoreError } from '../firebase';
import {
  buildReviewDocId,
  sortReviewsNewestFirst,
  validateReviewInput,
  type MenuReview,
  type ReviewDraft,
} from '../utils/reviews';

const REVIEWS_COLLECTION = 'menuReviews';
const MAX_REVIEWS_FETCH = 200;

function toMillis(value: unknown): number {
  if (value instanceof Timestamp) return value.toMillis();
  if (value && typeof value === 'object' && 'toMillis' in value && typeof value.toMillis === 'function') {
    return value.toMillis();
  }
  return 0;
}

export async function fetchAllMenuReviews(): Promise<MenuReview[]> {
  try {
    const q = query(
      collection(db, REVIEWS_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(MAX_REVIEWS_FETCH),
    );
    const snapshot = await getDocs(q);
    const items: MenuReview[] = snapshot.docs.map((snap) => {
      const data = snap.data();
      return {
        id: snap.id,
        menuItemId: String(data.menuItemId ?? ''),
        authorUid: String(data.authorUid ?? ''),
        authorName: String(data.authorName ?? 'Guest'),
        rating: Number(data.rating ?? 5),
        comment: String(data.comment ?? ''),
        createdAtMs: toMillis(data.createdAt),
        updatedAtMs: toMillis(data.updatedAt),
      };
    });
    return sortReviewsNewestFirst(items);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, REVIEWS_COLLECTION);
  }
}

export async function saveMenuReview(
  draft: ReviewDraft,
  isUpdatingExisting: boolean,
): Promise<MenuReview> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Please sign in with Google to submit a review.');
  }
  if (!user.emailVerified) {
    throw new Error('Please verify your Google email address before posting a review.');
  }

  const validation = validateReviewInput(draft);
  if (!validation.ok || !validation.sanitized) {
    const firstError =
      validation.errors.rating ??
      validation.errors.authorName ??
      validation.errors.comment ??
      validation.errors.menuItemId ??
      'Invalid review input.';
    throw new Error(firstError);
  }

  const { menuItemId, authorName, rating, comment } = validation.sanitized;
  const docId = buildReviewDocId(user.uid, menuItemId);
  const path = `${REVIEWS_COLLECTION}/${docId}`;
  const docRef = doc(db, REVIEWS_COLLECTION, docId);
  const nowMs = Date.now();

  try {
    if (isUpdatingExisting) {
      await updateDoc(docRef, {
        authorName,
        rating,
        comment,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        menuItemId,
        authorUid: user.uid,
        authorName,
        rating,
        comment,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    return {
      id: docId,
      menuItemId,
      authorUid: user.uid,
      authorName,
      rating,
      comment,
      createdAtMs: nowMs,
      updatedAtMs: nowMs,
    };
  } catch (error) {
    handleFirestoreError(
      error,
      isUpdatingExisting ? OperationType.UPDATE : OperationType.CREATE,
      path,
    );
  }
}

export async function deleteMenuReview(reviewId: string): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Please sign in to delete your review.');
  }
  const path = `${REVIEWS_COLLECTION}/${reviewId}`;
  try {
    await deleteDoc(doc(db, REVIEWS_COLLECTION, reviewId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
