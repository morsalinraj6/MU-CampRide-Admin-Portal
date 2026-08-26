import {getSupabaseClient} from "@/lib/supabaseClient";
export class SettingsService{
  async get(){const db=getSupabaseClient();if(!db)return null;const{data,error}=await db.from("system_settings").select("*").eq("id",1).maybeSingle();if(error)throw error;return data}
  async save(settings){const db=getSupabaseClient();if(!db)throw new Error("Supabase is not configured.");const{data,error}=await db.from("system_settings").upsert({id:1,...settings,updated_at:new Date().toISOString()}).select().single();if(error)throw error;return data}
}
