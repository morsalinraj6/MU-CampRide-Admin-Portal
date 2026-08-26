import {DashboardObserver,subscribeToSupabaseRealtime} from "@/lib/patterns/observer/DashboardObserver";
beforeEach(()=>DashboardObserver.clear());
test("observer publishes event",()=>{const fn=jest.fn();DashboardObserver.subscribe("x",fn);DashboardObserver.publish("x",{id:1});expect(fn).toHaveBeenCalledWith({id:1})});
test("unsubscribe works",()=>{const fn=jest.fn();const off=DashboardObserver.subscribe("x",fn);off();DashboardObserver.publish("x",1);expect(fn).not.toHaveBeenCalled()});
test("null supabase returns cleanup",()=>expect(typeof subscribeToSupabaseRealtime(null)).toBe("function"));
