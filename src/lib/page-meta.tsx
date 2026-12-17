import { Link, type ErrorComponentProps } from '@tanstack/react-router';
export function pageHead(title: string, description: string) {
  const full = `${title} · Wishlist do Tigas`;
  return { meta: [{ title: full }, { name: 'description', content: description }, { property: 'og:title', content: full }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
export function CatalogError({ reset }: ErrorComponentProps) { return <div className="nb-container nb-section"><h1 className="nb-heading-md">Não foi possível carregar a lista</h1><p className="nb-body my-4">Tente novamente em instantes.</p><button className="nb-btn nb-btn-primary nb-btn-md" onClick={reset}>Tentar novamente</button></div>; }
export function CatalogNotFound() { return <div className="nb-container nb-section"><h1 className="nb-heading-md">Produto não encontrado</h1><Link to="/produtos" className="nb-btn nb-btn-outline nb-btn-md mt-6">Voltar à lista</Link></div>; }
