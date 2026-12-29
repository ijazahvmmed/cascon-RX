export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.cascondigital.com').replace(/\/$/, '');
export const SITE_NAME = 'Cascon Digital';
export const SITE_DESCRIPTION = 'Cascon Digital is a Shopify agency and AI media studio in Bangalore and Dubai. We build ecommerce stores and create content, marketing and search foundations for brands in India and the UAE.';
/** Registered company name. The Google Business Profile uses it, so it stands beside the India number on the site. */
export const LEGAL_NAME = 'Cascon Digital Labs Private Limited';
export const FOUNDED_YEAR = '2026';
export const CONTACT_EMAIL = 'info@cascondigital.com';
export const CAL_LINK = 'https://cal.com/cascon-haw2fz/15min';
/** One name for the booking link everywhere, so people and AI agents can find it. */
export const CAL_LABEL = 'Book a 15-minute call';
export const PLAUSIBLE_DOMAIN = 'www.cascondigital.com';
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '1444150007832418';

export const SOCIAL = {
  instagram: 'https://www.instagram.com/wearecascon',
  sortlist: 'https://www.sortlist.com/agency/cascon-digital-labs',
  designrush: 'https://www.designrush.com/agency/profile/cascon-digital-labs',
};

export const LOCATIONS = {
  coventry: {
    label: 'Dubai',
    address: 'Office #2220, 22nd Floor, Tower Plaza\nSheikh Zayed Road, Dubai\nUnited Arab Emirates',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Tower+Plaza+Sheikh+Zayed+Road+Dubai',
    phone: '+971 54 747 5998',
  },
  bangalore: {
    label: 'Bangalore',
    address: 'No. 33, 4th Floor, 1st Main, Ganganagar Gramatana\nHMT Layout, CBI Road\nBangalore 560032\nIndia',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=No.+33+4th+Floor+1st+Main+Ganganagar+Gramatana+HMT+Layout+CBI+Road+Bangalore+560032',
    phone: '+91 82816 63376',
  },
};

export const VIMEO = {
  desktop: '1177636206',
  mobile: '1177636252',
};

export const WHATSAPP_URL = `https://wa.me/${LOCATIONS.bangalore.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hi Cascon, I would like to discuss a project.')}`;
