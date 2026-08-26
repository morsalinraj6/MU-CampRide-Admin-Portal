import {SupabaseSingleton} from "@/lib/patterns/singleton/SupabaseSingleton";
export function getSupabaseClient(){return SupabaseSingleton.getInstance();}
