jest.mock("@/lib/supabaseClient",()=>({getSupabaseClient:jest.fn(()=>null)}));
jest.mock("recharts",()=>({
 ResponsiveContainer:({children})=><div>{children}</div>,AreaChart:({children})=><div>{children}</div>,Area:()=>null,CartesianGrid:()=>null,XAxis:()=>null,YAxis:()=>null,Tooltip:()=>null,
 BarChart:({children})=><div>{children}</div>,Bar:()=>null,PieChart:({children})=><div>{children}</div>,Pie:({children})=><div>{children}</div>,Cell:()=>null,Legend:()=>null
}));
import {render,screen,fireEvent} from "@testing-library/react";
import AdminPortal from "@/components/AdminPortal";
test("demo login opens dashboard",()=>{render(<AdminPortal/>);fireEvent.click(screen.getByText("Continue to Dashboard"));expect(screen.getByText("Welcome to MU CampRide")).toBeInTheDocument()});
