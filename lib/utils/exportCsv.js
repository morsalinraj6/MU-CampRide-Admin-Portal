export function rowsToCsv(rows){
  if(!rows?.length) return "";
  const headers=[...new Set(rows.flatMap(row=>Object.keys(row)))];
  const esc=value=>{
    if(value===null||value===undefined)return "";
    const raw=typeof value==="object"?JSON.stringify(value):String(value);
    return `"${raw.replaceAll('"','""')}"`;
  };
  return [headers.map(esc).join(","),...rows.map(row=>headers.map(h=>esc(row[h])).join(","))].join("\n");
}

export function downloadCsv(filename,rows){
  const csv=rowsToCsv(rows);
  if(typeof window==="undefined")return csv;
  const blob=new Blob([csv],{type:"text/csv;charset=utf-8;"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url;
  a.download=filename.endsWith(".csv")?filename:`${filename}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return csv;
}
