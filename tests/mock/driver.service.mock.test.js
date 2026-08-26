jest.mock("@/lib/supabaseClient",()=>({getSupabaseClient:jest.fn()}));
import {getSupabaseClient} from "@/lib/supabaseClient";
import {DriverService} from "@/services/DriverService";
test("DriverService getAll uses mocked Supabase",async()=>{
 const chain={select:jest.fn().mockReturnThis(),order:jest.fn().mockResolvedValue({data:[{id:"x1"}],error:null})};
 getSupabaseClient.mockReturnValue({from:jest.fn().mockReturnValue(chain)});
 await expect(new DriverService().getAll()).resolves.toEqual([{id:"x1"}]);
});
