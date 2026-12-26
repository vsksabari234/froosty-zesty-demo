import type { MenuCategoryId, MenuEntry } from '../data/frostyData';

/**
 * Filters Frosty Zesty menu entries by selected category.
 */
export function filterMenuEntries(
  entries: MenuEntry[],
  category: MenuCategoryId
): MenuEntry[] {
  if (category === 'all') {
    return entries;
  }
  return entries.filter((entry) => entry.category === category);
}

/**
 * Formats an Indian 10-digit mobile number cleanly as "+91 XXXXX XXXXX".
 */
export function formatIndianPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return phone;
}

/**
 * Builds a valid WhatsApp click-to-chat URL with an encoded enquiry message.
 */
export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, '');
  const fullNumber = digits.length === 10 ? `91${digits}` : digits;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${fullNumber}?text=${encoded}`;
}

/**
 * Builds a tel: href for direct phone dialing on mobile/desktop.
 */
export function buildTelUrl(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  const fullNumber = digits.length === 10 ? `+91${digits}` : `+${digits}`;
  return `tel:${fullNumber}`;
}

/**
 * Builds a clear enquiry message tailored for either a menu item or celebration order.
 */
export function buildEnquiryMessage(options: {
  topic: 'general' | 'menu' | 'event';
  itemName?: string;
  occasionType?: string;
  guestCount?: string;
  eventDate?: string;
  note?: string;
}): string {
  const lines: string[] = ['Hi Frosty Zesty!'];

  if (options.topic === 'event') {
    lines.push('I would like to enquire about a special occasion / function order.');
    if (options.occasionType?.trim()) {
      lines.push(`Occasion: ${options.occasionType.trim()}`);
    }
    if (options.guestCount?.trim()) {
      lines.push(`Approx. Guests: ${options.guestCount.trim()}`);
    }
    if (options.eventDate?.trim()) {
      lines.push(`Preferred Date: ${options.eventDate.trim()}`);
    }
  } else if (options.topic === 'menu' && options.itemName?.trim()) {
    lines.push(`I would like to check availability & price for: ${options.itemName.trim()}.`);
  } else {
    lines.push('I would like to know today’s menu, prices, and home delivery availability.');
  }

  if (options.note?.trim()) {
    lines.push(`Details: ${options.note.trim()}`);
  }

  return lines.join('\n');
}

/**
 * Toggles a gallery post id inside a liked array without duplicates.
 */
export function toggleGalleryLike(likedIds: string[], postId: string): string[] {
  return likedIds.includes(postId)
    ? likedIds.filter((id) => id !== postId)
    : [...likedIds, postId];
}
