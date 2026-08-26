jest.mock("@/lib/supabaseClient",()=>({getSupabaseClient:jest.fn()}));
import {getSupabaseClient} from "@/lib/supabaseClient";
import {PaymentService} from "@/services/PaymentService";
test("PaymentService getAll maps passenger",async()=>{
 const chain={select:jest.fn().mockReturnThis(),order:jest.fn().mockResolvedValue({data:[{id:"p1",passengers:{name:"Rahim"}}],error:null})};
 getSupabaseClient.mockReturnValue({from:jest.fn().mockReturnValue(chain)});
 await expect(new PaymentService().getAll()).resolves.toEqual([{id:"p1",passengers:{name:"Rahim"},passenger_name:"Rahim"}]);
});
