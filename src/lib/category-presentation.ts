import type { CSSProperties } from 'react';
import type { Category } from '@/types/wishlist';

// Stored legacy color names are presentation tokens, never category identities.
const colorTokens: Record<string, string> = {
  books: 'blue', perfumes: 'pink', hygiene: 'green', manga: 'yellow', tools: 'black', misc: 'pink',
};
export function categoryStyle(color?: string): CSSProperties {
  const token = color?.replace(/^(nb-badge-|bg-nb-|nb-)/, '') || 'off-white';
  const resolved = colorTokens[token] || token;
  if (/^#[\da-f]{3}([\da-f]{3})?$/i.test(resolved)) {
    const hex = resolved.slice(1); const full = hex.length === 3 ? hex.split('').map(c => c+c).join('') : hex;
    const rgb = [0,2,4].map(i => parseInt(full.slice(i,i+2),16));
    const light = (rgb[0]! * 299 + rgb[1]! * 587 + rgb[2]! * 114) / 1000 > 145;
    return { backgroundColor: resolved, color: `var(--color-nb-${light ? 'black' : 'white'})` };
  }
  const valid = ['blue','pink','green','yellow','black','white','off-white'].includes(resolved) ? resolved : 'off-white';
  return { backgroundColor: `var(--color-nb-${valid})`, color: `var(--color-nb-${valid === 'black' ? 'white' : 'black'})` };
}
export function findCategory(categories: Category[], slug: string) {
  return categories.find(category => category.slug === slug);
}
