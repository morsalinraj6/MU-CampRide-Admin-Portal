jest.mock("@/lib/supabaseClient",()=>({getSupabaseClient:jest.fn()}));
import {getSupabaseClient} from "@/lib/supabaseClient";
import {SettingsService} from "@/services/SettingsService";
test("SettingsService get uses mocked Supabase",async()=>{
 const chain={select:jest.fn().mockReturnThis(),eq:jest.fn().mockReturnThis(),maybeSingle:jest.fn().mockResolvedValue({data:{id:1},error:null})};
 getSupabaseClient.mockReturnValue({from:jest.fn().mockReturnValue(chain)});
 await expect(new SettingsService().get()).resolves.toEqual({id:1});
});
