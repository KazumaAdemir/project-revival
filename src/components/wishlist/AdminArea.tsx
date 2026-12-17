import { useEffect, useState, type ReactNode, Suspense } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';
import { Button } from './ui/Button';
import { QueryErrorResetBoundary } from '@tanstack/react-query';
export function AdminArea({children}:{children:ReactNode}) {
 const [state,setState]=useState<'loading'|'denied'|'allowed'>('loading'); const navigate=useNavigate();
 useEffect(()=>{ let alive=true;
 const check=async()=>{const {data:{user}}=await supabase.auth.getUser(); if(!user || !user.email_confirmed_at){if(alive)setState('denied');return;} await supabase.rpc('claim_imported_identity'); const {data,error}=await supabase.rpc('has_role',{_user_id:user.id,_role:'admin'}); if(alive)setState(!error && data ? 'allowed':'denied');};
 void check(); const {data:{subscription}}=supabase.auth.onAuthStateChange(()=>{setTimeout(()=>void check(),0);}); return ()=>{alive=false;subscription.unsubscribe();}; },[]);
 if(state==='loading')return <div className="nb-container nb-section">Verificando acesso...</div>;
 if(state==='denied')return <div className="nb-container nb-section"><h1 className="nb-heading-md">Acesso administrativo</h1><p className="nb-body my-6">Entre com uma conta de administrador verificada. As contas anteriores precisam ser importadas antes do primeiro acesso.</p><Link to="/admin/login" className="nb-btn nb-btn-primary nb-btn-md">Entrar</Link><Link to="/" className="nb-btn nb-btn-outline nb-btn-md ml-4">Voltar ao site</Link></div>;
 return <div className="min-h-screen"><header className="bg-nb-white border-b-2 border-nb-black p-5"><div className="nb-container flex flex-wrap gap-4 items-center"><h1 className="nb-heading-sm mr-auto">ADMIN · TIGAS</h1><Link to="/admin">Dashboard</Link><Link to="/admin/produtos">Produtos</Link><Link to="/admin/reservas">Reservas</Link><Link to="/admin/categorias">Categorias</Link><Link to="/">Ver site</Link><Button size="sm" variant="outline" onClick={async()=>{await supabase.auth.signOut();await navigate({to:'/admin/login'});}}>Sair</Button></div></header><QueryErrorResetBoundary><Suspense fallback={<div className="nb-container nb-section">Carregando...</div>}>{children}</Suspense></QueryErrorResetBoundary></div>;
}
