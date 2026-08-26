import {POST} from "@/app/api/reports/route";
test("reports API",async()=>{const req=new Request("http://x/api/reports",{method:"POST",body:JSON.stringify({type:"revenue",rows:[{amount:10},{amount:20}]})});const res=await POST(req);expect(res.status).toBe(200);expect((await res.json()).data.total).toBe(30)});
