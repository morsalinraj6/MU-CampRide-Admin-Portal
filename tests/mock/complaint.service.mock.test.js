jest.mock("@/lib/supabaseClient",()=>({getSupabaseClient:jest.fn()}));
import {getSupabaseClient} from "@/lib/supabaseClient";
import {ComplaintService} from "@/services/ComplaintService";
test("ComplaintService getAll maps passenger",async()=>{
 const chain={select:jest.fn().mockReturnThis(),order:jest.fn().mockResolvedValue({data:[{id:"c1",passengers:{name:"Rahim"}}],error:null})};
 getSupabaseClient.mockReturnValue({from:jest.fn().mockReturnValue(chain)});
 await expect(new ComplaintService().getAll()).resolves.toEqual([{id:"c1",passengers:{name:"Rahim"},passenger_name:"Rahim"}]);
});
