import {CampRideFacade} from "@/lib/patterns/facade/CampRideFacade";
test("Facade combines all services",async()=>{
 const service=data=>({getAll:jest.fn().mockResolvedValue(data)});
 const f=new CampRideFacade({passengerService:service(["p"]),driverService:service(["d"]),rideService:service(["r"]),paymentService:service(["pay"]),complaintService:service(["c"])});
 await expect(f.getDashboardData()).resolves.toEqual({passengers:["p"],drivers:["d"],rides:["r"],payments:["pay"],complaints:["c"]});
});
