import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { catalogOptions, useCatalog } from '@/lib/catalog';
import { ProductCard } from '@/components/wishlist/ProductCard';
import { pageHead, CatalogError, CatalogNotFound } from '@/lib/page-meta';
export const Route = createFileRoute('/produtos/$id')({ loader: async ({context,params}) => { const data = await context.queryClient.ensureQueryData(catalogOptions); const p=data.productsData.find(p=>p.id===params.id); if(!p) throw notFound(); return {name:p.name}; }, head: ({loaderData}) => pageHead(loaderData?.name || 'Presente','Detalhes e reserva de presente na Wishlist do Tigas.'), component: ProductDetails, errorComponent: CatalogError, notFoundComponent: CatalogNotFound });
function ProductDetails(){const {id}=Route.useParams();const {productsData}=useCatalog();const p=productsData.find(p=>p.id===id);if(!p)return <CatalogNotFound/>;return <div className="nb-container nb-section"><Link to="/produtos" className="nb-btn nb-btn-outline nb-btn-md mb-8">← Voltar à lista</Link><div className="max-w-lg mx-auto"><ProductCard product={p}/></div></div>;}
