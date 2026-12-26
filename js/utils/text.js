// Escape editable text before it enters an HTML template. Kept free of other imports so the
// first visit can load it without the logo data.
export const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
export const text = (value, lang) => escapeHTML(typeof value === 'object' && value !== null ? value[lang] ?? value.en : value);
