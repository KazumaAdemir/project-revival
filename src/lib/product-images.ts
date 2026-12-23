// Used only when the product's image_url in the database is empty; a URL set in the admin panel always wins.
const localProductImages: Record<string, string> = {
  'prod-62': '/images/products/kit-churrasco.webp',
  'prod-63': '/images/products/kit-pesca.jpg',
  'prod-64': '/images/products/berrante.webp',
  'prod-66': '/images/products/miniatura-f1.webp',
  'prod-67': '/images/products/bota-caterpillar.webp',
  'prod-70': '/images/products/caneca-madeira.webp',
  'prod-73': '/images/products/carabina.webp',
  'prod-78': '/images/products/chaleira.webp',
  'prod-79': '/images/products/moedor-cafe.webp',
  'prod-80': '/images/products/balanca-cafe.webp',
  'prod-81': '/images/products/rotulador.webp',
  'prod-84': '/images/products/mini-macarico.webp',
  'prod-85': '/images/products/copo-whisky.webp',
  'prod-86': '/images/products/taca-whisky.webp',
};

export function resolveProductImage(id: string, imageUrl: string | null | undefined): string {
  return imageUrl?.trim() ? imageUrl : localProductImages[id] ?? '';
}
