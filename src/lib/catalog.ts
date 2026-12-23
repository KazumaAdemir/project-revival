import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Product, Category } from '@/types/wishlist';
import { resolveProductImage } from '@/lib/product-images';

export const catalogOptions = queryOptions({
  queryKey: ['catalog'], staleTime: 15000,
  queryFn: async () => {
    const productsData: Product[] = [];
    let offset = 0;
    for (;;) {
      const { data, error } = await supabase.from('products').select('*').order('id').range(offset, offset + 199);
      if (error) throw error;
      if (!data?.length) break;
      for (const p of data) productsData.push({ ...p, image_url: resolveProductImage(p.id, p.image_url), category: p.category as Product['category'], status: p.status as Product['status'], brand: p.brand ?? undefined, author: p.author ?? undefined, original_url: p.original_url ?? undefined, price: p.price ?? undefined, store: p.store ?? undefined, volume: p.volume ?? undefined, notes: p.notes ?? undefined });
      offset += data.length;
    }
    const { data, error } = await supabase.from('categories').select('*').order('id');
    if (error) throw error;
    const categoriesData: Category[] = (data || []).map(c => ({ ...c, slug: c.slug as Category['slug'], description: c.description ?? undefined, product_count: productsData.filter(p => p.category === c.slug).length }));
    return { productsData, categoriesData };
  },
});
export function useCatalog() { return useSuspenseQuery(catalogOptions).data; }
