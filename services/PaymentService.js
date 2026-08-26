import {getSupabaseClient} from "@/lib/supabaseClient";
export class PaymentService{
  async getAll(){const db=getSupabaseClient();if(!db)return[];const{data,error}=await db.from("payments").select("*,passengers(name)").order("paid_at",{ascending:false});if(error)throw error;return(data||[]).map(p=>({...p,passenger_name:p.passengers?.name||"Unknown"}))}
  async refund(id,amount){if(Number(amount)<=0)throw new Error("Refund amount must be greater than zero.");const db=getSupabaseClient();if(!db)throw new Error("Supabase is not configured.");const{data,error}=await db.from("payments").update({status:"Refunded",refund_amount:Number(amount)}).eq("id",id).select().single();if(error)throw error;return data}
}
