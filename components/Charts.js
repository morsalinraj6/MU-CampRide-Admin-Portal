"use client";
import {ResponsiveContainer,AreaChart,Area,CartesianGrid,XAxis,YAxis,Tooltip,BarChart,Bar,PieChart,Pie,Cell,Legend} from "recharts";
import {weeklyRides,monthlyRevenue,paymentMix} from "@/lib/demoData";
const COLORS=["#0F9D92","#22D3EE","#7C3AED"];
export function RevenueChart(){return <div data-testid="revenue-chart"><ResponsiveContainer width="100%" height={280}><AreaChart data={monthlyRevenue}><CartesianGrid strokeDasharray="4 4" vertical={false}/><XAxis dataKey="month"/><YAxis/><Tooltip/><Area dataKey="revenue" type="monotone" stroke="#0F9D92" fill="#CCFBF1" strokeWidth={3}/></AreaChart></ResponsiveContainer></div>}
export function RideActivityChart(){return <div data-testid="ride-chart"><ResponsiveContainer width="100%" height={280}><BarChart data={weeklyRides}><CartesianGrid strokeDasharray="4 4" vertical={false}/><XAxis dataKey="day"/><YAxis/><Tooltip/><Bar dataKey="completed" fill="#0D2436" radius={[8,8,0,0]}/><Bar dataKey="cancelled" fill="#22D3EE" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></div>}
export function PaymentMixChart(){return <div data-testid="payment-chart"><ResponsiveContainer width="100%" height={235}><PieChart><Pie data={paymentMix} dataKey="value" nameKey="name" innerRadius={56} outerRadius={82}>{paymentMix.map((_,i)=><Cell key={i} fill={COLORS[i]}/>)}</Pie><Legend/></PieChart></ResponsiveContainer></div>}
