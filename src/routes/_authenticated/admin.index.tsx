import { createFileRoute } from '@tanstack/react-router';
import { AdminArea } from '@/components/wishlist/AdminArea';
import { AdminDashboard } from '@/components/wishlist/AdminDashboard';
import { pageHead } from '@/lib/page-meta';
export const Route=createFileRoute('/_authenticated/admin/')({head:()=>pageHead('Dashboard','Estatísticas e gestão da Wishlist do Tigas.'),component:()=> <AdminArea><AdminDashboard/></AdminArea>});
