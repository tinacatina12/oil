// Number/date formatting utilities
window.Fmt = {
  currency(n){
    n = Number(n)||0;
    return 'UGX ' + n.toLocaleString('en-UG',{maximumFractionDigits:0});
  },
  number(n,d=0){ return (Number(n)||0).toLocaleString('en-UG',{minimumFractionDigits:d,maximumFractionDigits:d}); },
  kg(n){ return Fmt.number(n,2) + ' kg'; },
  date(d){ if(!d) return '—'; const dt=new Date(d); return dt.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}); },
  dateTime(d){ if(!d) return '—'; const dt=new Date(d); return dt.toLocaleString('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}); },
  iso(d){ const dt=d?new Date(d):new Date(); return dt.toISOString().slice(0,10); },
  todayISO(){ return new Date().toISOString().slice(0,10); },
  startOfWeek(d=new Date()){ const x=new Date(d); const day=x.getDay()||7; x.setDate(x.getDate()-day+1); x.setHours(0,0,0,0); return x; },
  startOfMonth(d=new Date()){ const x=new Date(d.getFullYear(),d.getMonth(),1); x.setHours(0,0,0,0); return x; },
  startOfYear(d=new Date()){ const x=new Date(d.getFullYear(),0,1); x.setHours(0,0,0,0); return x; },
};
