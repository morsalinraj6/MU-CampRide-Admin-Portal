const listeners=new Map();

export const DashboardObserver={
  subscribe(event,handler){
    if(!listeners.has(event))listeners.set(event,new Set())
    listeners.get(event).add(handler)
    return()=>listeners.get(event)?.delete(handler)
  },
  publish(event,payload){listeners.get(event)?.forEach(handler=>handler(payload))},
  clear(){listeners.clear()}
};

export function subscribeToSupabaseRealtime(supabase){
  if(!supabase)return()=>{}
  const channel=supabase.channel("campride-realtime")
    .on("postgres_changes",{event:"*",schema:"public",table:"rides"},p=>DashboardObserver.publish("rides:changed",p))
    .on("postgres_changes",{event:"*",schema:"public",table:"payments"},p=>DashboardObserver.publish("payments:changed",p))
    .on("postgres_changes",{event:"*",schema:"public",table:"complaints"},p=>DashboardObserver.publish("complaints:changed",p))
    .subscribe()
  return()=>supabase.removeChannel(channel)
}
