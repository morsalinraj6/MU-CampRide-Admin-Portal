import {ReportFactory,DailyRideReport,RevenueReport,DriverPerformanceReport} from "@/lib/patterns/factory/ReportFactory";
test("daily report",()=>expect(ReportFactory.create("daily-rides",[])).toBeInstanceOf(DailyRideReport));
test("revenue report",()=>expect(ReportFactory.create("revenue",[])).toBeInstanceOf(RevenueReport));
test("driver report",()=>expect(ReportFactory.create("driver-performance",[])).toBeInstanceOf(DriverPerformanceReport));
test("unknown report throws",()=>expect(()=>ReportFactory.create("x",[])).toThrow());
