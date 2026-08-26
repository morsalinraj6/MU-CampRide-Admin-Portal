jest.mock("@/services/DriverService",()=>({DriverService:jest.fn().mockImplementation(()=>({getAll:jest.fn().mockResolvedValue([{id:"d1"}]),approve:jest.fn().mockResolvedValue({id:"d1",status:"Approved"}),reject:jest.fn().mockResolvedValue({id:"d1",status:"Blocked"})}))}));
import {GET,PATCH} from "@/app/api/drivers/route";
test("drivers GET",async()=>{const res=await GET();expect(res.status).toBe(200);expect((await res.json()).data).toHaveLength(1)});
test.each([["approve","Approved"],["reject","Blocked"]])("drivers PATCH %s",async(action,status)=>{const req=new Request("http://x/api/drivers",{method:"PATCH",body:JSON.stringify({id:"d1",action})});const res=await PATCH(req);expect(res.status).toBe(200);expect((await res.json()).data.status).toBe(status)});
