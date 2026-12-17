import { queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
export const adminStatsOptions=queryOptions({queryKey:['admin-stats'],queryFn:async()=>{const {data,error}=await supabase.rpc('get_dashboard_stats');if(error)throw error;return data?.[0];}});
export const reservationsOptions=queryOptions({queryKey:['reservations'],queryFn:async()=>{let rows=[];let offset=0;for(;;){const {data,error}=await supabase.from('reservations').select('*,products(name)').order('created_at',{ascending:false}).order('id').range(offset,offset+199);if(error)throw error;if(!data?.length)break;rows.push(...data);offset+=data.length;}return rows;}});
