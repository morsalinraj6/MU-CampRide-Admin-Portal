jest.mock("@/lib/supabaseClient",()=>({getSupabaseClient:jest.fn()}));
import {getSupabaseClient} from "@/lib/supabaseClient";
import {RideService} from "@/services/RideService";
test("RideService getAll maps relations",async()=>{
 const chain={select:jest.fn().mockReturnThis(),order:jest.fn().mockResolvedValue({data:[{id:"r1",passengers:{name:"Rahim"},drivers:{name:"Arif"}}],error:null})};
 getSupabaseClient.mockReturnValue({from:jest.fn().mockReturnValue(chain)});
 await expect(new RideService().getAll()).resolves.toEqual([{id:"r1",passengers:{name:"Rahim"},drivers:{name:"Arif"},passenger_name:"Rahim",driver_name:"Arif"}]);
});
