import {PaymentService} from "@/services/PaymentService";
test.each([0,-1,-50])("refund rejects %d",async amount=>await expect(new PaymentService().refund("p1",amount)).rejects.toThrow("Refund amount must be greater than zero."));
