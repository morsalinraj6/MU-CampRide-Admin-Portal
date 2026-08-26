import {getSupabaseClient} from "@/lib/supabaseClient";
export class PassengerService{
  async getAll(){const db=getSupabaseClient();if(!db)return[];const{data,error}=await db.from("passengers").select("*").order("created_at",{ascending:false});if(error)throw error;return data||[]}
  async create(payload){const db=getSupabaseClient();if(!db)throw new Error("Supabase is not configured.");const{data,error}=await db.from("passengers").insert(payload).select().single();if(error)throw error;return data}
  async updateStatus(id,status){const db=getSupabaseClient();if(!db)throw new Error("Supabase is not configured.");const{data,error}=await db.from("passengers").update({status}).eq("id",id).select().single();if(error)throw error;return data}
}
