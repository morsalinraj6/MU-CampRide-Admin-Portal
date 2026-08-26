export default function BrandLogo({dark=false}){
  return <div className="flex items-center gap-3">
    <div className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-tealx via-cyanx to-violetx font-black text-white shadow-glow"><span className="relative z-10 text-sm">MU</span><span className="absolute -bottom-2 -right-2 h-7 w-7 rounded-full bg-white/20"/></div>
    <div><div className={`font-black tracking-tight ${dark?"text-white":"text-ink"}`}>MU CampRide</div><div className={`text-[9px] font-black uppercase tracking-[.22em] ${dark?"text-slate-400":"text-muted"}`}>Admin Portal</div></div>
  </div>
}
