import { createFileRoute } from '@tanstack/react-router';
import { AdminArea } from '@/components/wishlist/AdminArea';
import { useCatalog } from '@/lib/catalog';
import { pageHead } from '@/lib/page-meta';
export const Route=createFileRoute('/_authenticated/admin/categorias')({head:()=>pageHead('Categorias administrativas','Categorias da Wishlist do Tigas.'),component:()=> <AdminArea><Categories/></AdminArea>});
function Categories(){const {categoriesData}=useCatalog();return <div className="nb-container nb-section"><h2 className="nb-heading-lg mb-8">CATEGORIAS</h2><div className="nb-grid nb-grid-cols-3">{categoriesData.map(c=><div key={c.id} className="nb-card p-6"><h3 className="nb-heading-md">{c.name}</h3><p className="nb-body my-4">{c.description}</p><span className="nb-badge">{c.product_count} produtos</span></div>)}</div><p className="nb-body-sm mt-8">A edição de categorias não estava implementada no projeto original.</p></div>;}
