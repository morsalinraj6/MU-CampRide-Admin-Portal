import {FareCalculator,StandardFareStrategy,SurgeFareStrategy} from "@/lib/patterns/strategy/FareStrategy";
test.each([[0,0,60],[5,0,160],[10,5,270]])("standard fare d=%d w=%d => %d",(distanceKm,waitingMinutes,expected)=>expect(new FareCalculator(new StandardFareStrategy()).calculate({distanceKm,waitingMinutes})).toBe(expected));
test.each([[5,0,310],[10,5,530]])("2x surge d=%d w=%d => %d",(distanceKm,waitingMinutes,expected)=>expect(new FareCalculator(new SurgeFareStrategy(2)).calculate({distanceKm,waitingMinutes})).toBe(expected));
