import {createFileRoute} from '@tanstack/react-router';
import {z} from 'zod';
import {AdminArea} from '@/components/wishlist/AdminArea';
import {AdminProductForm} from '@/components/wishlist/AdminProductForm';
import {pageHead} from '@/lib/page-meta';
export const Route=createFileRoute('/_authenticated/admin/produtos/novo')({head:()=>pageHead('Novo produto','Gestão administrativa da Wishlist do Tigas.'),component:Page});
function Page(){return <AdminArea><AdminProductForm /></AdminArea>;}
