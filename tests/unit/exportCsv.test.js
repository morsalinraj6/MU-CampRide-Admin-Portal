import {rowsToCsv} from "@/lib/utils/exportCsv";
test("rowsToCsv creates headers and escaped values",()=>{
  const csv=rowsToCsv([{name:'A "User"',status:"Active"}]);
  expect(csv).toContain('"name","status"');
  expect(csv).toContain('"A ""User"""');
  expect(csv).toContain('"Active"');
});
