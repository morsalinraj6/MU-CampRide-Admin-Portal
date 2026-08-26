export default function StatusBadge({status}){
 const map={Approved:"bg-emerald-50 text-emerald-700",Active:"bg-emerald-50 text-emerald-700",Completed:"bg-emerald-50 text-emerald-700",Paid:"bg-emerald-50 text-emerald-700",Resolved:"bg-emerald-50 text-emerald-700",Pending:"bg-amber-50 text-amber-700",Investigating:"bg-blue-50 text-blue-700",Searching:"bg-cyan-50 text-cyan-700",Ongoing:"bg-blue-50 text-blue-700",Open:"bg-rose-50 text-rose-700",Blocked:"bg-rose-50 text-rose-700",Suspended:"bg-orange-50 text-orange-700",Cancelled:"bg-rose-50 text-rose-700",Refunded:"bg-slate-100 text-slate-700"}
 return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-black ${map[status]||"bg-slate-100 text-slate-600"}`}>{status}</span>
}
