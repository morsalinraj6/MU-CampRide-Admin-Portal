import {NextResponse} from "next/server";import {ReportFactory} from "@/lib/patterns/factory/ReportFactory";
export async function POST(request){try{const{type,rows=[]}=await request.json();return NextResponse.json({data:ReportFactory.create(type,rows).generate()})}catch(e){return NextResponse.json({error:e.message},{status:400})}}
