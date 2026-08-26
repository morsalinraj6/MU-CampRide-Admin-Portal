jest.mock("@/lib/supabaseClient",()=>({getSupabaseClient:jest.fn()}));
import {getSupabaseClient} from "@/lib/supabaseClient";
import {PassengerService} from "@/services/PassengerService";
test("PassengerService getAll uses mocked Supabase",async()=>{
 const chain={select:jest.fn().mockReturnThis(),order:jest.fn().mockResolvedValue({data:[{id:"x1"}],error:null})};
 getSupabaseClient.mockReturnValue({from:jest.fn().mockReturnValue(chain)});
 await expect(new PassengerService().getAll()).resolves.toEqual([{id:"x1"}]);
});
