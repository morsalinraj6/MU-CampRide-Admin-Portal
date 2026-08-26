import {BkashAdapter,NagadAdapter} from "@/lib/patterns/adapter/PaymentAdapter";
test("bKash adapter",async()=>{const api={createPayment:jest.fn().mockResolvedValue({statusCode:"0000",paymentID:"b1"})};await expect(new BkashAdapter(api).pay({amount:10})).resolves.toEqual({success:true,transactionId:"b1"})});
test("Nagad adapter",async()=>{const api={pay:jest.fn().mockResolvedValue({status:"Success",transactionId:"n1"})};await expect(new NagadAdapter(api).pay({amount:10})).resolves.toEqual({success:true,transactionId:"n1"})});
