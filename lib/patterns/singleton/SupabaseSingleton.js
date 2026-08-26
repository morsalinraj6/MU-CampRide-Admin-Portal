import {createClient} from "@supabase/supabase-js";

export class SupabaseSingleton{
  static instance=null;

  static getInstance(){
    if(SupabaseSingleton.instance)return SupabaseSingleton.instance;

    const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if(!url||!key)return null;

    SupabaseSingleton.instance=createClient(url,key);
    return SupabaseSingleton.instance;
  }

  static reset(){SupabaseSingleton.instance=null;}
}
