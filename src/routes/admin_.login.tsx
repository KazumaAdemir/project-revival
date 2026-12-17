import { createFileRoute } from '@tanstack/react-router';
import { AdminLogin } from '@/components/wishlist/AdminLogin';
import { pageHead } from '@/lib/page-meta';
export const Route=createFileRoute('/admin_/login')({head:()=>pageHead('Entrar','Acesso administrativo à Wishlist do Tigas.'),component:AdminLogin});
