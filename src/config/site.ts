const phone = process.env.CONTACT_PHONE || '+216 96948280';
const email = process.env.CONTACT_EMAIL || 'habibessefi1999@gmail.com';
const whatsappNumber = (
  process.env.WHATSAPP_NUMBER ||
  process.env.CONTACT_PHONE ||
  '+216 96948280'
).replace(/\D/g, '');

export const siteConfig = {
  name: 'Jobaura International',
  email,
  phone,
  phoneHref: `tel:${phone.replace(/[^\d+]/g, '')}`,
  whatsappNumber,
  website: process.env.CONTACT_WEBSITE || 'https://jobaurainternational.com',
  facebook:
    process.env.CONTACT_FACEBOOK || 'https://www.facebook.com/jobaura.international'
} as const;

export function whatsappHref(message: string): string {
  const text = encodeURIComponent(message);
  return siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`
    : `https://wa.me/?text=${text}`;
}
