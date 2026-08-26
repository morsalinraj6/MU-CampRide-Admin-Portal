export class FareStrategy{calculate(){throw new Error("calculate() must be implemented.")}}

export class StandardFareStrategy extends FareStrategy{
  constructor({baseFare=50,perKmFare=20,waitingPerMinute=2,serviceCharge=10}={}){super();Object.assign(this,{baseFare,perKmFare,waitingPerMinute,serviceCharge})}
  calculate({distanceKm,waitingMinutes=0}){return Number((this.baseFare+distanceKm*this.perKmFare+waitingMinutes*this.waitingPerMinute+this.serviceCharge).toFixed(2))}
}

export class SurgeFareStrategy extends FareStrategy{
  constructor(multiplier=1.5){super();if(multiplier<1)throw new Error("Surge multiplier must be >= 1.");this.multiplier=multiplier}
  calculate({distanceKm,waitingMinutes=0}){return Number(((50+distanceKm*20+waitingMinutes*2)*this.multiplier+10).toFixed(2))}
}

export class FareCalculator{
  constructor(strategy){this.strategy=strategy}
  setStrategy(strategy){this.strategy=strategy}
  calculate(input){if(input.distanceKm<0||input.waitingMinutes<0)throw new Error("Distance and waiting minutes cannot be negative.");return this.strategy.calculate(input)}
}
