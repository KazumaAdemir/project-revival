import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect,useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Input } from '@/components/wishlist/ui/Input';
import { Button } from '@/components/wishlist/ui/Button';
import { pageHead } from '@/lib/page-meta';
export const Route=createFileRoute('/reset-password')({head:()=>pageHead('Definir senha','Verifique seu e-mail e defina sua senha de acesso.'),component:ResetPassword});
function ResetPassword(){const [password,setPassword]=useState('');const [ready,setReady]=useState(false);const [done,setDone]=useState(false);const [error,setError]=useState('');const [busy,setBusy]=useState(false);
 useEffect(()=>{const recovery=window.location.hash.includes('type=recovery');const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{if(session && (event==='PASSWORD_RECOVERY'||event==='SIGNED_IN'||event==='INITIAL_SESSION'))setReady(true);});void supabase.auth.getUser().then(({data:{user}})=>{if(user?.email_confirmed_at && (recovery || user))setReady(true);});return()=>subscription.unsubscribe();},[]);
 return <div className="nb-container nb-section max-w-lg"><div className="nb-card p-8"><h1 className="nb-heading-md mb-6">DEFINIR NOVA SENHA</h1>{done?<><p role="status">Senha atualizada. Entre novamente para acessar o painel.</p><Link to="/admin/login" className="nb-btn nb-btn-primary nb-btn-md mt-6">Entrar</Link></>:ready?<form className="space-y-5" onSubmit={async e=>{e.preventDefault();setBusy(true);const {error}=await supabase.auth.updateUser({password});setBusy(false);if(error){setError(error.message);return;}await supabase.rpc('claim_imported_identity');await supabase.auth.signOut();setDone(true);}}><Input label="Nova senha" type="password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)} error={error} autoComplete="new-password"/><Button type="submit" loading={busy}>SALVAR SENHA</Button></form>:<><p>Abra o link enviado ao seu e-mail para verificar sua identidade.</p><Link to="/admin/login" className="underline mt-5 block">Solicitar link</Link></>}</div></div>;
}
