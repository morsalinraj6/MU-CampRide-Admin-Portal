"use client";
import {useEffect,useMemo,useState} from "react";
import {
 LayoutDashboard,Users,UserRound,CarFront,WalletCards,MessageSquareWarning,ChartNoAxesCombined,Settings,
 Menu,Bell,Search,Check,X,LogOut,ShieldCheck,Activity,Route,CircleDollarSign,Gauge,Clock3,Download,
 Plus,Filter,Save,Calculator,RefreshCw,FileDown
} from "lucide-react";
import BrandLogo from "./BrandLogo";
import StatusBadge from "./StatusBadge";
import {RevenueChart,RideActivityChart,PaymentMixChart} from "./Charts";
import {demoDrivers,demoPassengers,demoRides,demoPayments,demoComplaints} from "@/lib/demoData";
import {CampRideFacade} from "@/lib/patterns/facade/CampRideFacade";
import {StandardFareStrategy,SurgeFareStrategy,FareCalculator} from "@/lib/patterns/strategy/FareStrategy";
import {ReportFactory} from "@/lib/patterns/factory/ReportFactory";
import {DashboardObserver,subscribeToSupabaseRealtime} from "@/lib/patterns/observer/DashboardObserver";
import {getSupabaseClient} from "@/lib/supabaseClient";
import {DriverService} from "@/services/DriverService";
import {PassengerService} from "@/services/PassengerService";
import {ComplaintService} from "@/services/ComplaintService";
import {SettingsService} from "@/services/SettingsService";
import {downloadCsv} from "@/lib/utils/exportCsv";

const nav=[["Dashboard",LayoutDashboard],["Passengers",Users],["Drivers",UserRound],["Rides",CarFront],["Payments",WalletCards],["Complaints",MessageSquareWarning],["Reports & Analytics",ChartNoAxesCombined],["System Settings",Settings]];

const makeId=(prefix)=>`${prefix}-${Date.now().toString().slice(-6)}`;

export default function AdminPortal(){
 const[logged,setLogged]=useState(false),[page,setPage]=useState("Dashboard"),[mobile,setMobile]=useState(false);
 const[drivers,setDrivers]=useState(demoDrivers),[passengers,setPassengers]=useState(demoPassengers),[rides,setRides]=useState(demoRides),[payments,setPayments]=useState(demoPayments),[complaints,setComplaints]=useState(demoComplaints),[source,setSource]=useState("Demo"),[reload,setReload]=useState(0);
 const[globalSearch,setGlobalSearch]=useState(false),[globalQuery,setGlobalQuery]=useState("");

 async function load(){
  try{
   const d=await new CampRideFacade().getDashboardData();
   if(d.drivers.length)setDrivers(d.drivers);
   if(d.passengers.length)setPassengers(d.passengers);
   if(d.rides.length)setRides(d.rides);
   if(d.payments.length)setPayments(d.payments);
   if(d.complaints.length)setComplaints(d.complaints);
   if(Object.values(d).some(x=>x.length))setSource("Supabase");
  }catch{}
 }
 useEffect(()=>{load()},[reload]);
 useEffect(()=>{
  const db=getSupabaseClient();if(!db)return;
  const refresh=()=>setReload(x=>x+1);
  const a=DashboardObserver.subscribe("rides:changed",refresh),b=DashboardObserver.subscribe("payments:changed",refresh),c=DashboardObserver.subscribe("complaints:changed",refresh);
  const stop=subscribeToSupabaseRealtime(db);
  return()=>{a();b();c();stop()}
 },[]);

 async function logout(){
  const db=getSupabaseClient();
  if(db)await db.auth.signOut();
  setLogged(false);
 }

 if(!logged)return <Login onLogin={()=>setLogged(true)}/>;

 const revenue=payments.filter(p=>p.status==="Completed").reduce((s,p)=>s+Number(p.amount||0),0);
 const pages={
  "Dashboard":<Dashboard drivers={drivers} rides={rides} payments={payments} complaints={complaints} revenue={revenue} source={source} refresh={()=>setReload(x=>x+1)}/>,
  "Passengers":<Passengers data={passengers} setData={setPassengers} source={source}/>,
  "Drivers":<Drivers data={drivers} setData={setDrivers} source={source}/>,
  "Rides":<Rides data={rides}/>,
  "Payments":<Payments data={payments}/>,
  "Complaints":<Complaints data={complaints} setData={setComplaints} source={source}/>,
  "Reports & Analytics":<Reports rides={rides} payments={payments} drivers={drivers}/>,
  "System Settings":<SettingsPanel source={source}/>
 };

 return <div className="min-h-screen">
  {globalSearch&&<GlobalSearchModal query={globalQuery} setQuery={setGlobalQuery} onClose={()=>setGlobalSearch(false)} data={{passengers,drivers,rides,payments,complaints}}/>}
  {mobile&&<div className="fixed inset-0 z-40 bg-midnight/50 lg:hidden" onClick={()=>setMobile(false)}/>}
  <aside className={`fixed inset-y-0 left-0 z-50 w-[276px] bg-midnight text-white transition-transform ${mobile?"translate-x-0":"-translate-x-full lg:translate-x-0"}`}>
   <div className="flex h-24 items-center px-5"><BrandLogo dark/></div>
   <div className="px-5 pb-3 text-[10px] font-black uppercase tracking-[.2em] text-slate-500">Metropolitan University</div>
   <nav className="space-y-1 px-3">{nav.map(([name,Icon])=><button key={name} onClick={()=>{setPage(name);setMobile(false)}} className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-bold ${page===name?"bg-white text-midnight":"text-slate-400 hover:bg-white/5 hover:text-white"}`}><span className={`grid h-8 w-8 place-items-center rounded-lg ${page===name?"bg-teal-50 text-tealx":"bg-white/5"}`}><Icon size={17}/></span>{name}</button>)}</nav>
   <div className="absolute bottom-0 w-full p-4"><div className="mb-3 rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-slate-300"><ShieldCheck className="mr-2 inline text-tealx" size={15}/>Secure Admin Session</div><button onClick={logout} className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-2.5 text-xs font-bold text-slate-300"><LogOut size={15}/>Sign out</button></div>
  </aside>
  <main className="lg:pl-[276px]">
   <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-line bg-white/90 px-4 backdrop-blur-xl md:px-7">
    <div className="flex items-center gap-3"><button className="btn-light p-2.5 lg:hidden" onClick={()=>setMobile(true)}><Menu size={18}/></button><div><h1 className="text-xl font-black md:text-2xl">{page}</h1><p className="hidden text-xs text-muted sm:block">MU CampRide · Functional v6</p></div></div>
    <div className="flex items-center gap-2"><span className={`hidden rounded-full px-3 py-1.5 text-xs font-black sm:inline ${source==="Supabase"?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700"}`}>{source}</span><button onClick={()=>setGlobalSearch(true)} className="btn-light hidden md:flex"><Search size={16}/>Search</button><button className="btn-light p-2.5"><Bell size={18}/></button><div className="grid h-10 w-10 place-items-center rounded-xl bg-midnight text-xs font-black text-white">MU</div></div>
   </header>
   <section className="p-4 md:p-7">{pages[page]}</section>
  </main>
 </div>
}

function Login({onLogin}){
 const[email,setEmail]=useState("admin@campride.com"),[password,setPassword]=useState("admin123"),[error,setError]=useState("");
 async function submit(){const db=getSupabaseClient();if(db){const{error}=await db.auth.signInWithPassword({email,password});if(error){setError("Invalid admin credentials.");return}}onLogin()}
 return <div className="grid min-h-screen lg:grid-cols-2"><div className="hidden bg-midnight p-12 text-white lg:flex lg:flex-col lg:justify-between"><BrandLogo dark/><div><h1 className="text-5xl font-black">MU CampRide Admin</h1><p className="mt-4 max-w-xl text-slate-400">Complete campus mobility administration for Metropolitan University.</p></div><p className="text-xs text-slate-500">Sylhet, Bangladesh</p></div><div className="grid place-items-center bg-cloud p-5"><div className="card w-full max-w-md p-8"><ShieldCheck className="text-tealx" size={30}/><h2 className="mt-5 text-3xl font-black">Admin Sign In</h2><label className="label mt-7">Email</label><input aria-label="Email" className="input" value={email} onChange={e=>setEmail(e.target.value)}/><label className="label mt-4">Password</label><input aria-label="Password" className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)}/>{error&&<p role="alert" className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}<button className="btn-primary mt-6 w-full" onClick={submit}>Continue to Dashboard</button></div></div></div>
}

function Dashboard({drivers,rides,complaints,revenue,source,refresh}){
 const active=drivers.filter(d=>d.status==="Approved").length,ongoing=rides.filter(r=>["Ongoing","Searching"].includes(r.status)).length,open=complaints.filter(c=>c.status==="Open").length;
 return <div className="space-y-6"><div className="relative overflow-hidden rounded-[26px] bg-midnight p-7 text-white"><div className="relative flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-teal-300"><Activity size={14}/>Operations healthy</span><h2 className="mt-4 text-4xl font-black">Welcome to MU CampRide</h2><p className="mt-2 text-sm text-slate-400">Premium real-time university ride administration.</p></div><button onClick={refresh} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold"><RefreshCw className="mr-2 inline" size={16}/>Refresh Data</button></div></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Kpi icon={CircleDollarSign} label="Revenue" value={`৳${revenue}`}/><Kpi icon={Route} label="Total Rides" value={rides.length}/><Kpi icon={Gauge} label="Approved Drivers" value={active}/><Kpi icon={Clock3} label="Active Rides" value={ongoing}/></div><div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]"><div className="card p-6"><Head t="Revenue Intelligence" s="Six-month trend"/><RevenueChart/></div><div className="card p-6"><Head t="Payment Mix" s="Gateway distribution"/><PaymentMixChart/></div></div><div className="grid gap-6 xl:grid-cols-[1.4fr_.6fr]"><div className="card p-6"><Head t="Ride Performance" s="Completed vs cancelled"/><RideActivityChart/></div><div className="card-dark p-6"><h3 className="font-black">Live Operations</h3><div className="mt-6 space-y-4">{[["Approved drivers",active],["Active rides",ongoing],["Open complaints",open],["Data source",source]].map(([a,b])=><div key={a} className="flex justify-between border-b border-white/10 pb-3 text-sm"><span className="text-slate-400">{a}</span><b>{b}</b></div>)}</div></div></div></div>
}

function Kpi({icon:Icon,label,value}){return <div className="card p-5"><div className="grid h-11 w-11 place-items-center rounded-2xl bg-midnight text-white"><Icon size={20}/></div><div className="mt-5 text-3xl font-black">{value}</div><div className="mt-1 text-sm font-bold text-muted">{label}</div></div>}
function Head({t,s}){return <div className="mb-2"><h3 className="font-black">{t}</h3><p className="text-xs text-muted">{s}</p></div>}
function TableTitle({t,s,onExport}){return <div className="flex items-center justify-between border-b border-line p-5"><div><h3 className="font-black">{t}</h3><p className="text-xs text-muted">{s}</p></div><button onClick={onExport} className="btn-light"><Download size={15}/>Export CSV</button></div>}

function ListToolbar({query,setQuery,status,setStatus,onAdd,placeholder,options=["All","Active","Pending","Approved","Blocked","Suspended"]}){
 return <div className="card mb-5 flex flex-col gap-3 p-4 md:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-3 text-slate-400" size={17}/><input className="input pl-10" placeholder={placeholder} value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="relative"><Filter className="pointer-events-none absolute left-3 top-3 text-slate-400" size={16}/><select className="input min-w-[150px] pl-9" value={status} onChange={e=>setStatus(e.target.value)}>{options.map(x=><option key={x}>{x}</option>)}</select></div>{onAdd&&<button onClick={onAdd} className="btn-primary"><Plus size={16}/>Add New</button>}</div>
}

function Passengers({data,setData,source}){
 const[q,setQ]=useState(""),[status,setStatus]=useState("All"),[open,setOpen]=useState(false);
 const service=new PassengerService();
 const list=data.filter(p=>(status==="All"||p.status===status)&&`${p.name} ${p.student_id||""} ${p.department||""} ${p.user_type||""}`.toLowerCase().includes(q.toLowerCase()));
 async function add(form){let newItem={id:makeId("PAS"),total_rides:0,total_spent:0,status:"Active",university:"Metropolitan University",...form};if(source==="Supabase"){try{newItem=await service.create(newItem)}catch(e){alert(e.message);return}}setData(x=>[newItem,...x]);setOpen(false)}
 return <div>{open&&<PassengerModal onClose={()=>setOpen(false)} onSave={add}/>}<ListToolbar query={q} setQuery={setQ} status={status} setStatus={setStatus} onAdd={()=>setOpen(true)} placeholder="Search passenger, student ID, department..."/><div className="card overflow-x-auto"><TableTitle t="Passenger Management" s={`${list.length} accounts`} onExport={()=>downloadCsv("mu-campride-passengers",list)}/><table className="w-full min-w-[900px] text-sm"><thead className="table-head"><tr><th className="px-5 py-3">Passenger</th><th>Type</th><th>Department</th><th>Pickup</th><th>Rides</th><th>Status</th></tr></thead><tbody>{list.map(p=><tr className="border-t border-line" key={p.id}><td className="px-5 py-4"><b>{p.name}</b><div className="text-xs text-muted">{p.student_id}</div></td><td>{p.user_type||"Student"}</td><td>{p.department}</td><td>{p.pickup_location}</td><td>{p.total_rides||0}</td><td><StatusBadge status={p.status}/></td></tr>)}</tbody></table></div></div>
}

function Drivers({data,setData,source}){
 const[q,setQ]=useState(""),[status,setStatus]=useState("All"),[open,setOpen]=useState(false);const service=new DriverService();
 const list=data.filter(d=>(status==="All"||d.status===status)&&`${d.name} ${d.phone||""} ${d.vehicle_model||""} ${d.vehicle_number||""}`.toLowerCase().includes(q.toLowerCase()));
 async function change(id,next){if(source==="Supabase"){try{next==="Approved"?await service.approve(id):await service.reject(id)}catch(e){alert(e.message);return}}setData(x=>x.map(d=>d.id===id?{...d,status:next}:d))}
 async function add(form){let item={id:makeId("DRV"),rating:0,total_rides:0,status:"Pending",area:"Sylhet",...form};if(source==="Supabase"){try{item=await service.create(item)}catch(e){alert(e.message);return}}setData(x=>[item,...x]);setOpen(false)}
 return <div>{open&&<DriverModal onClose={()=>setOpen(false)} onSave={add}/>}<ListToolbar query={q} setQuery={setQ} status={status} setStatus={setStatus} onAdd={()=>setOpen(true)} placeholder="Search driver, phone, vehicle..."/><div className="card overflow-x-auto"><TableTitle t="Driver Management" s={`${list.length} drivers`} onExport={()=>downloadCsv("mu-campride-drivers",list)}/><table className="w-full min-w-[900px] text-sm"><thead className="table-head"><tr><th className="px-5 py-3">Driver</th><th>Vehicle</th><th>Rating</th><th>Status</th><th>Action</th></tr></thead><tbody>{list.map(d=><tr className="border-t border-line" key={d.id}><td className="px-5 py-4"><b>{d.name}</b><div className="text-xs text-muted">{d.phone}</div></td><td>{d.vehicle_model}<div className="text-xs text-muted">{d.vehicle_number}</div></td><td>⭐ {d.rating}</td><td><StatusBadge status={d.status}/></td><td>{d.status==="Pending"?<div className="flex gap-2"><button onClick={()=>change(d.id,"Approved")} className="btn-soft"><Check size={15}/>Approve</button><button onClick={()=>change(d.id,"Blocked")} className="btn-danger"><X size={15}/>Reject</button></div>:<span className="text-xs text-muted">Reviewed</span>}</td></tr>)}</tbody></table></div></div>
}

function Rides({data}){
 const[q,setQ]=useState(""),[status,setStatus]=useState("All");
 const list=data.filter(r=>(status==="All"||r.status===status)&&`${r.id} ${r.passenger_name} ${r.driver_name} ${r.pickup_location} ${r.destination}`.toLowerCase().includes(q.toLowerCase()));
 return <div><ListToolbar query={q} setQuery={setQ} status={status} setStatus={setStatus} placeholder="Search ride, passenger, driver, route..." options={["All","Completed","Ongoing","Searching","Cancelled"]}/><div className="card overflow-x-auto"><TableTitle t="Ride Management" s={`${list.length} rides`} onExport={()=>downloadCsv("mu-campride-rides",list)}/><table className="w-full min-w-[900px] text-sm"><thead className="table-head"><tr><th className="px-5 py-3">Ride</th><th>Passenger</th><th>Driver</th><th>Route</th><th>Fare</th><th>Status</th></tr></thead><tbody>{list.map(r=><tr className="border-t border-line" key={r.id}><td className="px-5 py-4 font-black">{r.id}</td><td>{r.passenger_name}</td><td>{r.driver_name}</td><td>{r.pickup_location} → {r.destination}</td><td>৳{r.fare}</td><td><StatusBadge status={r.status}/></td></tr>)}</tbody></table></div></div>
}

function Payments({data}){
 const[q,setQ]=useState(""),[status,setStatus]=useState("All");
 const list=data.filter(p=>(status==="All"||p.status===status)&&`${p.id} ${p.passenger_name} ${p.payment_method} ${p.transaction_id}`.toLowerCase().includes(q.toLowerCase()));
 return <div><ListToolbar query={q} setQuery={setQ} status={status} setStatus={setStatus} placeholder="Search payment, passenger, method..." options={["All","Completed","Pending","Refunded"]}/><div className="card overflow-x-auto"><TableTitle t="Payment Management" s={`${list.length} transactions`} onExport={()=>downloadCsv("mu-campride-payments",list)}/><table className="w-full min-w-[800px] text-sm"><thead className="table-head"><tr><th className="px-5 py-3">Payment</th><th>Passenger</th><th>Amount</th><th>Method</th><th>Transaction</th><th>Status</th></tr></thead><tbody>{list.map(p=><tr className="border-t border-line" key={p.id}><td className="px-5 py-4 font-black">{p.id}</td><td>{p.passenger_name}</td><td>৳{p.amount}</td><td>{p.payment_method}</td><td>{p.transaction_id}</td><td><StatusBadge status={p.status}/></td></tr>)}</tbody></table></div></div>
}

function Complaints({data,setData,source}){
 const[q,setQ]=useState(""),[status,setStatus]=useState("All");const service=new ComplaintService();
 const list=data.filter(c=>(status==="All"||c.status===status)&&`${c.subject} ${c.passenger_name} ${c.description}`.toLowerCase().includes(q.toLowerCase()));
 async function resolve(id){if(source==="Supabase"){try{await service.resolve(id)}catch(e){alert(e.message);return}}setData(x=>x.map(c=>c.id===id?{...c,status:"Resolved"}:c))}
 return <div><ListToolbar query={q} setQuery={setQ} status={status} setStatus={setStatus} placeholder="Search complaint..." options={["All","Open","Investigating","Resolved"]}/><div className="mb-5 flex justify-end"><button onClick={()=>downloadCsv("mu-campride-complaints",list)} className="btn-light"><Download size={15}/>Export CSV</button></div><div className="grid gap-4 xl:grid-cols-2">{list.map(c=><div className="card p-5" key={c.id}><div className="flex justify-between"><div><b>{c.subject}</b><p className="text-sm text-muted">{c.passenger_name}</p></div><StatusBadge status={c.status}/></div><p className="mt-4 text-sm text-slate-600">{c.description}</p>{c.status!=="Resolved"&&<button onClick={()=>resolve(c.id)} className="btn-soft mt-5">Resolve Complaint</button>}</div>)}</div></div>
}

function Reports({rides,payments,drivers}){
 const cfg=[["daily-rides","Daily Ride Report",rides],["revenue","Revenue Report",payments],["driver-performance","Driver Performance",drivers]];
 function generate(type,name,rows){const report=ReportFactory.create(type,rows).generate();downloadCsv(name.toLowerCase().replaceAll(" ","-"),Array.isArray(report.rows)?report.rows:[report])}
 return <div className="grid gap-5 md:grid-cols-3">{cfg.map(([type,name,rows])=>{const r=ReportFactory.create(type,rows).generate();return <div className="card p-6" key={type}><ChartNoAxesCombined className="text-tealx"/><h3 className="mt-4 font-black">{name}</h3><p className="mt-2 text-sm text-muted">{type==="revenue"?`Total: ৳${r.total}`:`Records: ${r.count}`}</p><button onClick={()=>generate(type,name,rows)} className="btn-dark mt-5 w-full"><FileDown size={15}/>Generate CSV</button></div>})}</div>
}

function SettingsPanel({source}){
 const[distance,setDistance]=useState(5),[waiting,setWaiting]=useState(0),[surge,setSurge]=useState(false),[saved,setSaved]=useState(false);
 const[settings,setSettings]=useState({portal_brand:"MU CampRide Admin",university_name:"Metropolitan University",base_fare:50,per_km_fare:20,waiting_charge:2});
 const calc=new FareCalculator(surge?new SurgeFareStrategy(2):new StandardFareStrategy({baseFare:Number(settings.base_fare),perKmFare:Number(settings.per_km_fare),waitingPerMinute:Number(settings.waiting_charge)}));
 const fare=calc.calculate({distanceKm:Number(distance),waitingMinutes:Number(waiting)});
 async function save(){if(source==="Supabase"){try{await new SettingsService().save(settings)}catch(e){alert(e.message);return}}setSaved(true);setTimeout(()=>setSaved(false),1600)}
 const change=(k,v)=>setSettings(x=>({...x,[k]:v}));
 return <div className="grid gap-5 xl:grid-cols-2"><div className="card p-6"><h3 className="font-black">System Settings</h3><label className="label mt-6">Brand</label><input className="input" value={settings.portal_brand} onChange={e=>change("portal_brand",e.target.value)}/><label className="label mt-4">University</label><input className="input" value={settings.university_name} onChange={e=>change("university_name",e.target.value)}/><label className="label mt-4">Base Fare</label><input className="input" type="number" value={settings.base_fare} onChange={e=>change("base_fare",e.target.value)}/><label className="label mt-4">Per KM</label><input className="input" type="number" value={settings.per_km_fare} onChange={e=>change("per_km_fare",e.target.value)}/><label className="label mt-4">Waiting / min</label><input className="input" type="number" value={settings.waiting_charge} onChange={e=>change("waiting_charge",e.target.value)}/><button onClick={save} className="btn-primary mt-5"><Save size={16}/>{saved?"Saved Successfully":"Save Settings"}</button></div><div className="card p-6"><div className="flex items-center gap-2"><Calculator className="text-tealx"/><h3 className="font-black">Fare Strategy Demo</h3></div><label className="label mt-6">Distance KM</label><input className="input" type="number" value={distance} onChange={e=>setDistance(e.target.value)}/><label className="label mt-4">Waiting Minutes</label><input className="input" type="number" value={waiting} onChange={e=>setWaiting(e.target.value)}/><label className="mt-4 flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={surge} onChange={e=>setSurge(e.target.checked)}/>2x Surge Pricing</label><div className="mt-5 rounded-2xl bg-cloud p-5"><div className="text-xs font-bold text-muted">Calculated Fare</div><div className="mt-1 text-3xl font-black">৳{fare}</div></div></div></div>
}

function ModalShell({title,onClose,children}){
 return <div className="fixed inset-0 z-[80] grid place-items-center bg-midnight/60 p-4 backdrop-blur-sm"><div className="card w-full max-w-lg p-6"><div className="flex items-center justify-between"><h3 className="text-xl font-black">{title}</h3><button onClick={onClose} className="btn-light p-2"><X size={16}/></button></div>{children}</div></div>
}

function PassengerModal({onClose,onSave}){
 const[f,setF]=useState({name:"",email:"",phone:"",student_id:"",department:"CSE",user_type:"Student",pickup_location:""});
 const c=(k,v)=>setF(x=>({...x,[k]:v}));
 return <ModalShell title="Add Passenger" onClose={onClose}><div className="mt-5 grid gap-3"><input className="input" placeholder="Full name" value={f.name} onChange={e=>c("name",e.target.value)}/><input className="input" placeholder="Student/Teacher/Staff ID" value={f.student_id} onChange={e=>c("student_id",e.target.value)}/><select className="input" value={f.user_type} onChange={e=>c("user_type",e.target.value)}><option>Student</option><option>Teacher</option><option>Staff</option></select><input className="input" placeholder="Department" value={f.department} onChange={e=>c("department",e.target.value)}/><input className="input" placeholder="Email" value={f.email} onChange={e=>c("email",e.target.value)}/><input className="input" placeholder="Phone" value={f.phone} onChange={e=>c("phone",e.target.value)}/><input className="input" placeholder="Pickup area" value={f.pickup_location} onChange={e=>c("pickup_location",e.target.value)}/><button disabled={!f.name||!f.student_id} onClick={()=>onSave(f)} className="btn-primary mt-2">Save Passenger</button></div></ModalShell>
}

function DriverModal({onClose,onSave}){
 const[f,setF]=useState({name:"",email:"",phone:"",license_number:"",vehicle_type:"Car",vehicle_model:"",vehicle_number:""});
 const c=(k,v)=>setF(x=>({...x,[k]:v}));
 return <ModalShell title="Add Driver" onClose={onClose}><div className="mt-5 grid gap-3"><input className="input" placeholder="Driver name" value={f.name} onChange={e=>c("name",e.target.value)}/><input className="input" placeholder="License number" value={f.license_number} onChange={e=>c("license_number",e.target.value)}/><select className="input" value={f.vehicle_type} onChange={e=>c("vehicle_type",e.target.value)}><option>Car</option><option>Bike</option><option>CNG</option></select><input className="input" placeholder="Vehicle model" value={f.vehicle_model} onChange={e=>c("vehicle_model",e.target.value)}/><input className="input" placeholder="Vehicle number" value={f.vehicle_number} onChange={e=>c("vehicle_number",e.target.value)}/><input className="input" placeholder="Phone" value={f.phone} onChange={e=>c("phone",e.target.value)}/><input className="input" placeholder="Email" value={f.email} onChange={e=>c("email",e.target.value)}/><button disabled={!f.name||!f.license_number} onClick={()=>onSave(f)} className="btn-primary mt-2">Save Driver</button></div></ModalShell>
}

function GlobalSearchModal({query,setQuery,onClose,data}){
 const rows=useMemo(()=>{
  if(!query.trim())return[];
  const q=query.toLowerCase();
  return Object.entries(data).flatMap(([type,items])=>items.filter(item=>JSON.stringify(item).toLowerCase().includes(q)).slice(0,5).map(item=>({type,item})));
 },[query,data]);
 return <ModalShell title="Global Search" onClose={onClose}><div className="relative mt-5"><Search className="absolute left-3 top-3 text-slate-400" size={17}/><input autoFocus className="input pl-10" placeholder="Search students, drivers, rides, payments..." value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="mt-4 max-h-[420px] space-y-2 overflow-auto">{!query&&<p className="py-6 text-center text-sm text-muted">Type something to search the entire admin portal.</p>}{query&&rows.length===0&&<p className="py-6 text-center text-sm text-muted">No result found.</p>}{rows.map(({type,item},i)=><div key={`${type}-${item.id||i}`} className="rounded-xl border border-line p-3"><div className="text-[10px] font-black uppercase text-tealx">{type}</div><div className="mt-1 text-sm font-bold">{item.name||item.subject||item.id||item.transaction_id}</div><div className="mt-1 truncate text-xs text-muted">{item.email||item.pickup_location||item.description||item.payment_method||""}</div></div>)}</div></ModalShell>
}
