window.DashboardPage = {
  title:'Dashboard', subtitle:"Overview of your palm oil business",
  render(){
    const sales = salesRepo.all();
    const today = Fmt.todayISO();
    const todaySales = sales.filter(s=>s.date===today);
    const weekSales = SalesService.betweenDates(Fmt.iso(Fmt.startOfWeek()), today);
    const monthSales = SalesService.betweenDates(Fmt.iso(Fmt.startOfMonth()), today);
    const totals = SalesService.totals(sales);
    const tToday = SalesService.totals(todaySales);
    const tWeek = SalesService.totals(weekSales);
    const tMonth = SalesService.totals(monthSales);
    const price = PricingService.active();

    const stats = [
      ['Today Revenue', Fmt.currency(tToday.revenue), 'fa-coins'],
      ['Today KG Sold', Fmt.kg(tToday.kg), 'fa-weight-scale'],
      ['Weekly Revenue', Fmt.currency(tWeek.revenue), 'fa-calendar-week'],
      ['Monthly Revenue', Fmt.currency(tMonth.revenue), 'fa-calendar-days'],
      ['Total Revenue', Fmt.currency(totals.revenue), 'fa-sack-dollar'],
      ['Total Transactions', Fmt.number(totals.count), 'fa-receipt'],
      ['Average Sale', Fmt.currency(totals.avg), 'fa-chart-simple'],
      ['Active Price /kg', price?Fmt.currency(price.pricePerKg):'Not set', 'fa-tag']
    ];

    const root = document.getElementById('page-content');
    root.innerHTML = `
      <div class="stat-grid">
        ${stats.map(([l,v,i])=>`
          <div class="stat">
            <span class="icon"><i class="fa-solid ${i}"></i></span>
            <span class="label">${l}</span>
            <span class="value">${v}</span>
          </div>`).join('')}
      </div>
      <div class="grid-2">
        <div class="card-x">
          <h3><i class="fa-solid fa-chart-area"></i> Revenue — last 30 days</h3>
          <div class="chart-wrap"><canvas id="dash-line"></canvas></div>
        </div>
        <div class="card-x">
          <h3><i class="fa-solid fa-money-bill-transfer"></i> Payment Methods</h3>
          <div class="chart-wrap"><canvas id="dash-pay"></canvas></div>
        </div>
      </div>
      <div class="card-x">
        <div class="toolbar" style="margin-bottom:14px">
          <h3 style="margin:0"><i class="fa-solid fa-clock-rotate-left"></i> Recent Sales</h3>
          <a class="btn btn-primary btn-sm" data-link="sales"><i class="fa-solid fa-arrow-right"></i> View all</a>
        </div>
        <div class="table-wrap">
          <table class="dt-table">
            <thead><tr><th>Date</th><th>Buyer</th><th>KG</th><th>Unit</th><th>Amount</th><th>Payment</th></tr></thead>
            <tbody>
              ${sales.slice(0,8).map(s=>`
                <tr>
                  <td>${Fmt.date(s.date)}</td>
                  <td>${s.buyerName}</td>
                  <td>${Fmt.number(s.kilograms,2)}</td>
                  <td>${Fmt.currency(s.unitPrice)}</td>
                  <td><b>${Fmt.currency(s.amount)}</b></td>
                  <td><span class="badge-pill">${s.paymentMethod||'—'}</span></td>
                </tr>`).join('') || `<tr><td colspan="6" class="empty"><i class="fa-solid fa-inbox"></i><div>No sales yet</div></td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;

    // Charts
    const analytics = AnalyticsService.trends();
    const last30 = analytics.last30;
    if(last30.length){
      ChartFactory.lineRevenue('dash-line', document.getElementById('dash-line'),
        last30.map(d=>Fmt.date(d.date)), last30.map(d=>d.revenue));
    }
    const payMap={};
    sales.forEach(s=>{ const k=s.paymentMethod||'Cash'; payMap[k]=(payMap[k]||0)+(s.amount||0); });
    if(Object.keys(payMap).length){
      ChartFactory.doughnutPayments('dash-pay', document.getElementById('dash-pay'),
        Object.keys(payMap), Object.values(payMap));
    }

    root.querySelectorAll('[data-link]').forEach(b=>b.addEventListener('click',()=>App.navigate(b.dataset.link)));
  }
};
