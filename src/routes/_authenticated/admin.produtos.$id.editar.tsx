import {createFileRoute} from '@tanstack/react-router';
import {z} from 'zod';
import {AdminArea} from '@/components/wishlist/AdminArea';
import {AdminProductForm} from '@/components/wishlist/AdminProductForm';
import {pageHead} from '@/lib/page-meta';
export const Route=createFileRoute('/_authenticated/admin/produtos/$id/editar')({head:()=>pageHead('Editar produto','Gestão administrativa da Wishlist do Tigas.'),component:Page});
function Page(){return <AdminArea><AdminProductForm id={Route.useParams().id}/></AdminArea>;}
