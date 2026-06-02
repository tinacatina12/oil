window.ReportsService = {
  groupByDay(sales){
    const m=new Map();
    sales.forEach(s=>{
      const k=s.date;
      if(!m.has(k)) m.set(k,{date:k,count:0,revenue:0,kg:0});
      const o=m.get(k); o.count+=1; o.revenue+=s.amount||0; o.kg+=s.kilograms||0;
    });
    return [...m.values()].sort((a,b)=>a.date.localeCompare(b.date));
  },
  groupByMonth(sales){
    const m=new Map();
    sales.forEach(s=>{
      const k=(s.date||'').slice(0,7);
      if(!m.has(k)) m.set(k,{period:k,count:0,revenue:0,kg:0});
      const o=m.get(k); o.count+=1; o.revenue+=s.amount||0; o.kg+=s.kilograms||0;
    });
    return [...m.values()].sort((a,b)=>a.period.localeCompare(b.period));
  },
  rangeReport(fromISO,toISO){
    const sales = SalesService.betweenDates(fromISO,toISO);
    const totals = SalesService.totals(sales);
    return { from:fromISO, to:toISO, sales, totals, byDay:this.groupByDay(sales), byMonth:this.groupByMonth(sales) };
  },
  daily(d=Fmt.todayISO()){ return this.rangeReport(d,d); },
  weekly(){
    const start=Fmt.iso(Fmt.startOfWeek());
    return this.rangeReport(start,Fmt.todayISO());
  },
  monthly(){
    const start=Fmt.iso(Fmt.startOfMonth());
    return this.rangeReport(start,Fmt.todayISO());
  },
  annual(){
    const start=Fmt.iso(Fmt.startOfYear());
    return this.rangeReport(start,Fmt.todayISO());
  },
  toCSV(rows){
    if(!rows||!rows.length) return '';
    const headers=Object.keys(rows[0]);
    const esc=v=>{ const s=String(v??''); return /[",\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s; };
    return [headers.join(','), ...rows.map(r=>headers.map(h=>esc(r[h])).join(','))].join('\n');
  },
  download(name, content, mime='text/csv'){
    const blob=new Blob([content],{type:mime});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a'); a.href=url; a.download=name; document.body.appendChild(a); a.click();
    setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},100);
  }
};
