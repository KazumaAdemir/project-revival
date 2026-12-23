import {useEffect,useState} from 'react';
import { createFileRoute, useSearch } from '@tanstack/react-router';
import { CategoryIcon } from '@/components/wishlist/CategoryIcon';
import { categoryStyle } from '@/lib/category-presentation';
import { ProductGrid } from '@/components/wishlist/ProductGrid';
import { catalogOptions, useCatalog } from '@/lib/catalog';
import { pageHead, CatalogError, CatalogNotFound } from '@/lib/page-meta';

export const Route = createFileRoute('/produtos/')({ head: () => pageHead('Produtos','Explore e reserve os presentes da Wishlist do Tigas.'), loader: ({context}) => context.queryClient.ensureQueryData(catalogOptions), component: Products, errorComponent: CatalogError, notFoundComponent: CatalogNotFound });
function Products() {
 const [ready,setReady]=useState(false);useEffect(()=>setReady(true),[]);
 const { productsData, categoriesData } = useCatalog(); const search = useSearch({from:"/produtos"}); const navigate = Route.useNavigate();
 return <div className="nb-container nb-section">{ready && <span data-testid="catalog-ready" className="sr-only">Lista pronta</span>}<h1 className="nb-heading-lg mb-2">TODOS OS PRODUTOS</h1><p className="nb-body text-nb-black/60 mb-6">{productsData.length} itens na lista completa. Use os filtros para encontrar o que procura.</p><div className="flex gap-2 overflow-x-auto pb-3 mb-4 snap-x snap-mandatory" aria-label="Atalhos de categoria"><button className={`nb-btn nb-btn-sm shrink-0 snap-start ${!search.category ? 'nb-btn-primary' : 'nb-btn-outline'}`} onClick={() => navigate({to:'/produtos',search:{}})}>Todas</button>{categoriesData.map(c => <button key={c.slug} style={search.category === c.slug ? undefined : categoryStyle(c.color)} className={`nb-btn nb-btn-sm shrink-0 snap-start ${search.category===c.slug?'nb-btn-primary':'nb-btn-outline'}`} onClick={() => navigate({to:'/produtos',search: prev => ({...prev,category:c.slug})})}><CategoryIcon icon={c.icon} />{c.name}</button>)}</div><ProductGrid products={productsData}/></div>;
}
