import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { ProductGrid } from '@/components/wishlist/ProductGrid';
import { catalogOptions, useCatalog } from '@/lib/catalog';
import { pageHead, CatalogError, CatalogNotFound } from '@/lib/page-meta';
const searchSchema = z.object({ search: z.string().optional(), category: z.string().optional(), min: z.coerce.number().optional(), max: z.coerce.number().optional(), sort: z.string().optional(), order: z.string().optional(), available: z.coerce.boolean().optional() });
export const Route = createFileRoute('/produtos/')({ validateSearch: searchSchema, head: () => pageHead('Produtos','Explore e reserve os presentes da Wishlist do Tigas.'), loader: ({context}) => context.queryClient.ensureQueryData(catalogOptions), component: Products, errorComponent: CatalogError, notFoundComponent: CatalogNotFound });
function Products() {
 const { productsData, categoriesData } = useCatalog(); const search = Route.useSearch(); const navigate = Route.useNavigate();
 return <div className="nb-container nb-section"><h1 className="nb-heading-lg mb-2">TODOS OS PRODUTOS</h1><p className="nb-body text-nb-black/60 mb-6">{productsData.length} itens na lista completa. Use os filtros para encontrar o que procura.</p><div className="flex flex-wrap gap-2 mb-10"><button className={`nb-btn nb-btn-sm ${!search.category ? 'nb-btn-primary' : 'nb-btn-outline'}`} onClick={() => navigate({to:'.',search:{}})}>Todas</button>{categoriesData.map(c => <button key={c.slug} className={`nb-btn nb-btn-sm ${search.category===c.slug?'nb-btn-primary':'nb-btn-outline'}`} onClick={() => navigate({to:'.',search: prev => ({...prev,category:c.slug})})}>{c.name}</button>)}</div><ProductGrid products={productsData}/></div>;
}
