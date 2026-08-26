import {NextResponse} from "next/server";
import {FareCalculator,StandardFareStrategy,SurgeFareStrategy} from "@/lib/patterns/strategy/FareStrategy";
export async function POST(request){try{const b=await request.json();const strategy=b.surge?new SurgeFareStrategy(b.multiplier||1.5):new StandardFareStrategy();return NextResponse.json({fare:new FareCalculator(strategy).calculate({distanceKm:Number(b.distanceKm),waitingMinutes:Number(b.waitingMinutes||0)})})}catch(e){return NextResponse.json({error:e.message},{status:400})}}
