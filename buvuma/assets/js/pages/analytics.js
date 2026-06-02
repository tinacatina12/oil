window.AnalyticsPage = {
  title:'Analytics', subtitle:'Business intelligence and growth insights',
  render(){
    const a = AnalyticsService.trends();
    const root=document.getElementById('page-content');
    const bestMonth = a.byMonth.slice().sort((x,y)=>y.revenue-x.revenue)[0];
    root.innerHTML = `
      <div class="stat-grid">
        <div class="stat"><span class="icon"><i class="fa-solid fa-arrow-trend-up"></i></span><span class="label">MoM Growth</span><span class="value">${Fmt.number(a.growth,1)}%</span></div>
        <div class="stat"><span class="icon"><i class="fa-solid fa-trophy"></i></span><span class="label">Peak Day</span><span class="value">${a.peakDay?Fmt.date(a.peakDay.date):'—'}</span><span class="delta">${a.peakDay?Fmt.currency(a.peakDay.revenue):''}</span></div>
        <div class="stat"><span class="icon"><i class="fa-solid fa-calendar-check"></i></span><span class="label">Best Month</span><span class="value">${bestMonth?bestMonth.period:'—'}</span><span class="delta">${bestMonth?Fmt.currency(bestMonth.revenue):''}</span></div>
        <div class="stat"><span class="icon"><i class="fa-solid fa-coins"></i></span><span class="label">Lifetime Revenue</span><span class="value">${Fmt.currency(a.totals.revenue)}</span></div>
      </div>
      <div class="grid-2">
        <div class="card-x"><h3><i class="fa-solid fa-chart-line"></i> Daily Revenue</h3><div class="chart-wrap tall"><canvas id="a-line"></canvas></div></div>
        <div class="card-x"><h3><i class="fa-solid fa-chart-column"></i> Monthly Revenue</h3><div class="chart-wrap tall"><canvas id="a-bar"></canvas></div></div>
      </div>
      <div class="grid-2">
        <div class="card-x"><h3><i class="fa-solid fa-calendar-week"></i> Best Selling Weekdays</h3><div class="chart-wrap"><canvas id="a-wd"></canvas></div></div>
        <div class="card-x"><h3><i class="fa-solid fa-medal"></i> Top Customers</h3>
          <div class="table-wrap"><table class="dt-table">
            <thead><tr><th>#</th><th>Customer</th><th>Spent</th><th>KG</th></tr></thead>
            <tbody>${CustomersService.all().slice(0,8).map((c,i)=>`<tr><td>${i+1}</td><td>${c.name}</td><td><b>${Fmt.currency(c.totalSpent)}</b></td><td>${Fmt.number(c.totalKg,2)}</td></tr>`).join('')
              || `<tr><td colspan="4" class="empty">No data</td></tr>`}</tbody>
          </table></div>
        </div>
      </div>
    `;
    if(a.byDay.length) ChartFactory.lineRevenue('a-line',document.getElementById('a-line'),a.byDay.map(d=>Fmt.date(d.date)),a.byDay.map(d=>d.revenue));
    if(a.byMonth.length) ChartFactory.barMonthly('a-bar',document.getElementById('a-bar'),a.byMonth.map(d=>d.period),a.byMonth.map(d=>d.revenue));
    ChartFactory.weekdayBar('a-wd',document.getElementById('a-wd'),a.wdLabels,a.wd);
  }
};
