jest.mock("@supabase/supabase-js",()=>({createClient:jest.fn(()=>({id:"client"}))}));
import {createClient} from "@supabase/supabase-js";
import {SupabaseSingleton} from "@/lib/patterns/singleton/SupabaseSingleton";

describe("Singleton Pattern",()=>{
  beforeEach(()=>{SupabaseSingleton.reset();process.env.NEXT_PUBLIC_SUPABASE_URL="https://x.supabase.co";process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY="key"});
  test("returns same instance",()=>{const a=SupabaseSingleton.getInstance(),b=SupabaseSingleton.getInstance();expect(a).toBe(b);expect(createClient).toHaveBeenCalledTimes(1)});
  test("returns null without config",()=>{SupabaseSingleton.reset();delete process.env.NEXT_PUBLIC_SUPABASE_URL;expect(SupabaseSingleton.getInstance()).toBeNull()});
});
