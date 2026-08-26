import {PassengerService} from "@/services/PassengerService";
import {DriverService} from "@/services/DriverService";
import {RideService} from "@/services/RideService";
import {PaymentService} from "@/services/PaymentService";
import {ComplaintService} from "@/services/ComplaintService";

export class CampRideFacade{
  constructor(services={}){
    this.passengerService=services.passengerService||new PassengerService();
    this.driverService=services.driverService||new DriverService();
    this.rideService=services.rideService||new RideService();
    this.paymentService=services.paymentService||new PaymentService();
    this.complaintService=services.complaintService||new ComplaintService();
  }

  async getDashboardData(){
    const[passengers,drivers,rides,payments,complaints]=await Promise.all([
      this.passengerService.getAll(),
      this.driverService.getAll(),
      this.rideService.getAll(),
      this.paymentService.getAll(),
      this.complaintService.getAll()
    ]);
    return{passengers,drivers,rides,payments,complaints};
  }
}
