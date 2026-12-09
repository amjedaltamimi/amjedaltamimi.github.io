import { safeURL } from './html.js';
import { icon } from './icons.js';

// Images are decorative: the surrounding link supplies the accessible label.
// Use a fixed CSS box for every icon, regardless of its intrinsic dimensions.
export function imageIcon(path) {
  const src = safeURL(path);
  return src ? `<img class="custom-icon" src="${src}" alt="" width="24" height="24" decoding="async">` : icon('link');
}
