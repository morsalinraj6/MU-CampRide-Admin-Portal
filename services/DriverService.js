import {getSupabaseClient} from "@/lib/supabaseClient";
export class DriverService{
  async getAll(){const db=getSupabaseClient();if(!db)return[];const{data,error}=await db.from("drivers").select("*").order("created_at",{ascending:false});if(error)throw error;return data||[]}
  async create(payload){const db=getSupabaseClient();if(!db)throw new Error("Supabase is not configured.");const{data,error}=await db.from("drivers").insert(payload).select().single();if(error)throw error;return data}
  async approve(id){return this.updateStatus(id,"Approved")}
  async reject(id){return this.updateStatus(id,"Blocked")}
  async updateStatus(id,status){const db=getSupabaseClient();if(!db)throw new Error("Supabase is not configured.");const{data,error}=await db.from("drivers").update({status}).eq("id",id).select().single();if(error)throw error;return data}
}
