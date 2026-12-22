import { describe, expect, it } from 'vitest';
import { categoryStyle, findCategory } from '@/lib/category-presentation';
import { formatPrice } from '@/lib/wishlist-utils';

describe('catalog presentation rules', () => {
  it('uses newly registered categories without a fixed slug list', () => {
    const category = { id: 'new', slug: 'tecnologia', name: 'Tecnologia', color: '#123456', icon: 'laptop', product_count: 0 };
    expect(findCategory([category], 'tecnologia')).toBe(category);
    expect(categoryStyle(category.color).backgroundColor).toBe('#123456');
  });
  it('shows the requested wording for missing prices, not for zero', () => {
    expect(formatPrice(null)).toBe('Consultar preço na loja');
    expect(formatPrice(undefined)).toBe('Consultar preço na loja');
    expect(formatPrice(0)).toContain('0,00');
  });
});
