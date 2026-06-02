window.AnalyticsService = {
  trends(){
    const sales = salesRepo.all();
    const byDay = ReportsService.groupByDay(sales);
    const byMonth = ReportsService.groupByMonth(sales);
    const last30 = byDay.slice(-30);
    const peakDay = byDay.slice().sort((a,b)=>b.revenue-a.revenue)[0] || null;
    // weekday distribution
    const wd=[0,0,0,0,0,0,0];
    const wdLabels=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    sales.forEach(s=>{ wd[new Date(s.date).getDay()] += s.amount||0; });
    const growth = (()=>{
      if(byMonth.length<2) return 0;
      const a=byMonth[byMonth.length-2].revenue, b=byMonth[byMonth.length-1].revenue;
      return a===0?100:((b-a)/a)*100;
    })();
    const totals = SalesService.totals(sales);
    return {byDay,byMonth,last30,peakDay,wd,wdLabels,growth,totals};
  }
};
