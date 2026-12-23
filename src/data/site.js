export const phone = '+306984252289';
export const displayPhone = '+30 698 425 2289';
export const whatsapp = `https://wa.me/${phone.slice(1)}`;
export const quoteLink = (message) => `${whatsapp}?text=${encodeURIComponent(message)}`;
export const asset = (path) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
export const languagePath = (lang) => asset(lang === 'en' ? 'en/' : '');
