import {createFileRoute} from '@tanstack/react-router';
import {z} from 'zod';
import {AdminArea} from '@/components/wishlist/AdminArea';
import {AdminReservations} from '@/components/wishlist/AdminReservations';
import {pageHead} from '@/lib/page-meta';
export const Route=createFileRoute('/_authenticated/admin/reservas')({validateSearch: z.object({q:z.string().optional(),category:z.string().optional(),status:z.string().optional()}),head:()=>pageHead('Reservas','Gestão administrativa da Wishlist do Tigas.'),component:Page});
function Page(){return <AdminArea><AdminReservations /></AdminArea>;}
