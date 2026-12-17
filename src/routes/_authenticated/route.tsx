import {createFileRoute,redirect,Outlet} from '@tanstack/react-router';
import {supabase} from '@/integrations/supabase/client';
export const Route=createFileRoute('/_authenticated')({ssr:false,beforeLoad:async()=>{const {data:{user}}=await supabase.auth.getUser();if(!user?.email_confirmed_at)throw redirect({to:'/auth'});await supabase.rpc('claim_imported_identity');const {data,error}=await supabase.rpc('has_role',{_user_id:user.id,_role:'admin'});if(error||!data)throw redirect({to:'/auth'});return {userId:user.id};},component:Outlet});
