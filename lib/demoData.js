export const demoPassengers=[
{id:"PAS-001",student_id:"MU-2026-001",name:"Rahim Ahmed",email:"rahim@student.demo",phone:"01711000001",department:"CSE",pickup_location:"Bateshwar",total_rides:18,total_spent:3560,status:"Active"},
{id:"PAS-002",student_id:"MU-2026-002",name:"Sadia Islam",email:"sadia@student.demo",phone:"01711000002",department:"BBA",pickup_location:"Shahjalal Upashahar",total_rides:27,total_spent:5890,status:"Active"},
{id:"PAS-003",student_id:"MU-2026-003",name:"Tanvir Hasan",email:"tanvir@student.demo",phone:"01711000003",department:"SWE",pickup_location:"Amberkhana",total_rides:34,total_spent:6240,status:"Active"},
{id:"PAS-004",student_id:"MU-2026-004",name:"Nusrat Jahan",email:"nusrat@student.demo",phone:"01711000004",department:"English",pickup_location:"Zindabazar",total_rides:12,total_spent:2140,status:"Active"},
{id:"PAS-005",student_id:"MU-2026-005",name:"Fahim Chowdhury",email:"fahim@student.demo",phone:"01711000005",department:"EEE",pickup_location:"Subid Bazar",total_rides:21,total_spent:4080,status:"Suspended"}];

export const demoDrivers=[
{id:"DRV-001",name:"Arif Hasan",email:"arif@campride.demo",phone:"01811000001",license_number:"SYL-DL-10001",vehicle_type:"Car",vehicle_model:"Toyota Axio",vehicle_number:"SYL-11-1234",rating:4.9,total_rides:245,status:"Approved",area:"Sylhet"},
{id:"DRV-002",name:"Sabbir Ahmed",email:"sabbir@campride.demo",phone:"01811000002",license_number:"SYL-DL-10002",vehicle_type:"Car",vehicle_model:"Honda Grace",vehicle_number:"SYL-12-5678",rating:4.8,total_rides:187,status:"Approved",area:"Sylhet"},
{id:"DRV-003",name:"Nayeem Rahman",email:"nayeem@campride.demo",phone:"01811000003",license_number:"SYL-DL-10003",vehicle_type:"Car",vehicle_model:"Toyota Premio",vehicle_number:"SYL-13-9012",rating:4.7,total_rides:156,status:"Approved",area:"Sylhet"},
{id:"DRV-004",name:"Imran Hossain",email:"imran@campride.demo",phone:"01811000004",license_number:"SYL-DL-10004",vehicle_type:"Car",vehicle_model:"Nissan Bluebird",vehicle_number:"SYL-14-3344",rating:4.5,total_rides:76,status:"Pending",area:"Sylhet"},
{id:"DRV-005",name:"Rasel Mia",email:"rasel@campride.demo",phone:"01811000005",license_number:"SYL-DL-10005",vehicle_type:"Bike",vehicle_model:"Yamaha FZ",vehicle_number:"SYL-B-7788",rating:4.6,total_rides:98,status:"Blocked",area:"Sylhet"}];

export const demoRides=[
{id:"RID-001",passenger_name:"Rahim Ahmed",driver_name:"Arif Hasan",pickup_location:"Bateshwar",destination:"Metropolitan University",distance_km:6,fare:180,status:"Completed",payment_status:"Paid"},
{id:"RID-002",passenger_name:"Sadia Islam",driver_name:"Sabbir Ahmed",pickup_location:"Shahjalal Upashahar",destination:"Metropolitan University",distance_km:8.1,fare:220,status:"Completed",payment_status:"Paid"},
{id:"RID-003",passenger_name:"Tanvir Hasan",driver_name:"Nayeem Rahman",pickup_location:"Amberkhana",destination:"Metropolitan University",distance_km:5.2,fare:150,status:"Ongoing",payment_status:"Pending"},
{id:"RID-004",passenger_name:"Nusrat Jahan",driver_name:"Searching",pickup_location:"Zindabazar",destination:"Metropolitan University",distance_km:7.1,fare:190,status:"Searching",payment_status:"Pending"},
{id:"RID-005",passenger_name:"Fahim Chowdhury",driver_name:"Arif Hasan",pickup_location:"Subid Bazar",destination:"Metropolitan University",distance_km:4.8,fare:140,status:"Cancelled",payment_status:"Refunded"}];

export const demoPayments=[
{id:"PAY-001",ride_id:"RID-001",passenger_name:"Rahim Ahmed",amount:180,payment_method:"bKash",transaction_id:"BK-001",status:"Completed"},
{id:"PAY-002",ride_id:"RID-002",passenger_name:"Sadia Islam",amount:220,payment_method:"Nagad",transaction_id:"NG-002",status:"Completed"},
{id:"PAY-003",ride_id:"RID-003",passenger_name:"Tanvir Hasan",amount:150,payment_method:"Cash",transaction_id:"CASH-003",status:"Pending"},
{id:"PAY-004",ride_id:"RID-005",passenger_name:"Fahim Chowdhury",amount:140,payment_method:"bKash",transaction_id:"BK-004",status:"Refunded"}];

export const demoComplaints=[
{id:"CMP-001",passenger_name:"Rahim Ahmed",subject:"Driver arrived late",description:"Driver arrived around 15 minutes late.",priority:"Medium",status:"Open"},
{id:"CMP-002",passenger_name:"Nusrat Jahan",subject:"Fare issue",description:"Fare was higher than the ride estimate.",priority:"High",status:"Investigating"},
{id:"CMP-003",passenger_name:"Sadia Islam",subject:"Tracking problem",description:"Live route tracking stopped temporarily.",priority:"Low",status:"Resolved"}];

export const weeklyRides=[{day:"Mon",completed:42,cancelled:5},{day:"Tue",completed:58,cancelled:7},{day:"Wed",completed:49,cancelled:4},{day:"Thu",completed:73,cancelled:8},{day:"Fri",completed:65,cancelled:6},{day:"Sat",completed:89,cancelled:9},{day:"Sun",completed:78,cancelled:5}];
export const monthlyRevenue=[{month:"Mar",revenue:29800},{month:"Apr",revenue:34400},{month:"May",revenue:38900},{month:"Jun",revenue:42100},{month:"Jul",revenue:46800},{month:"Aug",revenue:52400}];
export const paymentMix=[{name:"bKash",value:48},{name:"Nagad",value:31},{name:"Cash",value:21}];
