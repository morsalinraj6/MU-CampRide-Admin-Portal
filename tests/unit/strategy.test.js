import {FareCalculator,StandardFareStrategy,SurgeFareStrategy} from "@/lib/patterns/strategy/FareStrategy";
test("standard strategy",()=>expect(new FareCalculator(new StandardFareStrategy()).calculate({distanceKm:5,waitingMinutes:0})).toBe(160));
test("surge strategy",()=>expect(new FareCalculator(new SurgeFareStrategy(2)).calculate({distanceKm:5,waitingMinutes:0})).toBe(310));
test("can switch strategy",()=>{const c=new FareCalculator(new StandardFareStrategy());c.setStrategy(new SurgeFareStrategy(2));expect(c.calculate({distanceKm:10,waitingMinutes:5})).toBe(530)});
test("negative input rejected",()=>expect(()=>new FareCalculator(new StandardFareStrategy()).calculate({distanceKm:-1,waitingMinutes:0})).toThrow());
