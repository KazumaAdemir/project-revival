import {createFileRoute} from '@tanstack/react-router';
import {AdminLogin} from '@/components/wishlist/AdminLogin';
import {pageHead} from '@/lib/page-meta';
export const Route=createFileRoute('/auth')({head:()=>pageHead('Entrar','Acesso administrativo à Wishlist do Tigas.'),component:AdminLogin});
