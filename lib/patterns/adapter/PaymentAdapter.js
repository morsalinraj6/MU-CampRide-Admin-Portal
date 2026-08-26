export class PaymentGateway{async pay(){throw new Error("pay() must be implemented.")}async refund(){throw new Error("refund() must be implemented.")}}

export class BkashAdapter extends PaymentGateway{
  constructor(api){super();this.api=api}
  async pay(request){const r=await this.api.createPayment(request);return{success:r.statusCode==="0000",transactionId:r.paymentID}}
  async refund(transactionId,amount){const r=await this.api.refund(transactionId,amount);return{success:r.transactionStatus==="Completed",transactionId:r.trxID||transactionId}}
}
export class NagadAdapter extends PaymentGateway{
  constructor(api){super();this.api=api}
  async pay(request){const r=await this.api.pay(request);return{success:r.status==="Success",transactionId:r.transactionId}}
  async refund(transactionId,amount){const r=await this.api.refund({transactionId,amount});return{success:r.status==="Success",transactionId:r.refundId||transactionId}}
}
