import { CartItem, MeasurementProfile, ProductItem } from '../types';

export const BRAND_CONFIG = {
  name: 'SPENCER CLOTHINGS',
  tagline: 'Luxury Bespoke & Contemporary African Menswear',
  phoneDisplay: '081077382757',
  phoneCall: 'tel:081077382757',
  whatsappRaw: '2347035576669',
  address: 'Opposite Dambold fueling Station, Camp, Abeokuta, Ogun State.',
  city: 'Abeokuta, Ogun State',
  instagram: 'https://instagram.com/spencer_clothings',
  instagramHandle: '@spencer_clothings',
  tiktok: 'https://tiktok.com/@spencer.clothings',
  tiktokHandle: '@spencer.clothings',
  workingHours: 'Mon - Sat: 8:00 AM - 7:00 PM | Sun: By Appointment',
};

/**
 * Formats a WhatsApp URL with standard phone number 2347035576669
 */
export function createWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BRAND_CONFIG.whatsappRaw}?text=${encoded}`;
}

/**
 * Pre-fills an order inquiry for a single garment
 */
export function getProductOrderWhatsAppUrl(
  product: ProductItem,
  selectedSize?: string,
  selectedColor?: string,
  customNotes?: string
): string {
  const sizeText = selectedSize ? `\n• Size: ${selectedSize}` : '';
  const colorText = selectedColor ? `\n• Preferred Color: ${selectedColor}` : '';
  const notesText = customNotes ? `\n• Custom Request / Notes: ${customNotes}` : '';

  const message = `Hello Spencer Clothings, I would like to order this bespoke piece:

👑 *${product.title.toUpperCase()}*
• Collection: ${product.category.replace('_', ' ').toUpperCase()}
• Price: ${product.priceFormatted}${sizeText}${colorText}${notesText}
• Location / Delivery: Please confirm availability & fitting timeline.

Kindly guide me on the next steps for measurements and fabric selection. Thank you!`;

  return createWhatsAppUrl(message);
}

/**
 * Pre-fills an inquiry for Measurement Studio booking
 */
export function getMeasurementBookingWhatsAppUrl(profile: MeasurementProfile): string {
  const unit = profile.unit === 'inches' ? 'in' : 'cm';
  
  const measurementsList = [
    profile.chest ? `• Chest: ${profile.chest} ${unit}` : null,
    profile.shoulder ? `• Shoulder: ${profile.shoulder} ${unit}` : null,
    profile.sleeveLength ? `• Sleeve Length: ${profile.sleeveLength} ${unit}` : null,
    profile.shirtLength ? `• Top / Shirt Length: ${profile.shirtLength} ${unit}` : null,
    profile.neck ? `• Neck Collar: ${profile.neck} ${unit}` : null,
    profile.waist ? `• Trouser Waist: ${profile.waist} ${unit}` : null,
    profile.trouserLength ? `• Trouser Length: ${profile.trouserLength} ${unit}` : null,
    profile.thigh ? `• Thigh: ${profile.thigh} ${unit}` : null,
    profile.filaCapCircumference ? `• Fila Cap Circumference: ${profile.filaCapCircumference} ${unit}` : null,
  ].filter(Boolean).join('\n');

  const message = `👑 *SPENCER CLOTHINGS - BESPOKE MEASUREMENT SUBMISSION*

*Client Profile:*
• Full Name: ${profile.fullName || 'Valued Client'}
• Phone: ${profile.phoneNumber || 'N/A'}
• Event Date: ${profile.occasionDate || 'Not specified'}
• Target Style: ${profile.preferredGarment.replace('_', ' ').toUpperCase()}
• Fabric Preference: ${profile.fabricPreference || 'Spencer Luxury Selection'}

*Body Measurements (${profile.unit.toUpperCase()}):*
${measurementsList || '• Standard sizing requested'}

*Additional Client Notes:*
${profile.customNotes || 'Looking forward to expert consultation.'}

Please confirm receipt and booking of my bespoke tailored fitting session at the Abeokuta showroom or delivery schedule.`;

  return createWhatsAppUrl(message);
}

/**
 * Pre-fills an order for full Shopping Bag checkout
 */
export function getCartCheckoutWhatsAppUrl(
  items: CartItem[],
  totalAmount: number,
  deliveryLocation?: string
): string {
  const itemsText = items
    .map(
      (item, idx) =>
        `${idx + 1}. *${item.product.title}* (Qty: ${item.quantity})\n   - Price: ₦${(item.product.price * item.quantity).toLocaleString()}\n   - Size: ${item.selectedSize}${item.selectedColor ? ` | Color: ${item.selectedColor}` : ''}${item.customNotes ? `\n   - Notes: ${item.customNotes}` : ''}`
    )
    .join('\n\n');

  const message = `👑 *SPENCER CLOTHINGS - BESPOKE ORDER INQUIRY*

Hello Spencer Clothings, I have selected the following items from your catalog:

${itemsText}

━━━━━━━━━━━━━━━━━━━━━
💰 *Estimated Total: ₦${totalAmount.toLocaleString()}*
━━━━━━━━━━━━━━━━━━━━━
📍 *Delivery / Fitting City:* ${deliveryLocation || 'Abeokuta / Delivery Nationwide'}

Please review my order details, fabric availability, and payment details for deposit. Thank you!`;

  return createWhatsAppUrl(message);
}

/**
 * Quick General WhatsApp Consultation
 */
export function getGeneralConsultationWhatsAppUrl(topic?: string): string {
  const topicMsg = topic ? ` regarding ${topic}` : '';
  const message = `Hello Spencer Clothings, I am contacting you from your online showroom${topicMsg}. I would like to make an inquiry about bespoke tailoring and your current collections in Abeokuta.`;
  return createWhatsAppUrl(message);
}
