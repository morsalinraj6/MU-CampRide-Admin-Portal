import {ReportFactory} from "@/lib/patterns/factory/ReportFactory";
test.each([
 ["daily-rides",[{id:1},{id:2}],"count",2],
 ["revenue",[{amount:100},{amount:250}],"total",350],
 ["driver-performance",[{status:"Approved"},{status:"Pending"}],"approved",1]
])("%s report",(type,rows,key,expected)=>expect(ReportFactory.create(type,rows).generate()[key]).toBe(expected));
