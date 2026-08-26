import {POST} from "@/app/api/fare/route";
test("fare API standard",async()=>{const req=new Request("http://x/api/fare",{method:"POST",body:JSON.stringify({distanceKm:5,waitingMinutes:0})});const res=await POST(req);expect(res.status).toBe(200);await expect(res.json()).resolves.toEqual({fare:160})});
test("fare API invalid",async()=>{const req=new Request("http://x/api/fare",{method:"POST",body:JSON.stringify({distanceKm:-1,waitingMinutes:0})});const res=await POST(req);expect(res.status).toBe(400)});
