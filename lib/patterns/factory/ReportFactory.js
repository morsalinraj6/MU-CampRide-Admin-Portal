export class DailyRideReport{
  constructor(rows){this.rows=rows}
  generate(){return{type:"Daily Ride Report",count:this.rows.length,rows:this.rows}}
}
export class RevenueReport{
  constructor(rows){this.rows=rows}
  generate(){return{type:"Revenue Report",total:Number(this.rows.reduce((s,r)=>s+Number(r.amount||r.fare||0),0).toFixed(2)),transactions:this.rows.length}}
}
export class DriverPerformanceReport{
  constructor(rows){this.rows=rows}
  generate(){return{type:"Driver Performance Report",count:this.rows.length,approved:this.rows.filter(x=>x.status==="Approved").length}}
}
export class ReportFactory{
  static create(type,rows){
    if(type==="daily-rides")return new DailyRideReport(rows)
    if(type==="revenue")return new RevenueReport(rows)
    if(type==="driver-performance")return new DriverPerformanceReport(rows)
    throw new Error(`Unsupported report type: ${type}`)
  }
}
