import {getSupabaseClient} from "@/lib/supabaseClient";
export class RideService{
  async getAll(){const db=getSupabaseClient();if(!db)return[];const{data,error}=await db.from("rides").select("*,passengers(name),drivers(name)").order("requested_at",{ascending:false});if(error)throw error;return(data||[]).map(r=>({...r,passenger_name:r.passengers?.name||"Unknown",driver_name:r.drivers?.name||"Searching"}))}
  async updateStatus(id,status){const db=getSupabaseClient();if(!db)throw new Error("Supabase is not configured.");const{data,error}=await db.from("rides").update({status}).eq("id",id).select().single();if(error)throw error;return data}
}
