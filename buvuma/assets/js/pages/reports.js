window.ReportsPage = {
  title:'Reports', subtitle:'Daily, weekly, monthly and annual performance',
  _type:'daily', _from:Fmt.todayISO(), _to:Fmt.todayISO(),
  render(){
    const root=document.getElementById('page-content');
    root.innerHTML = `
      <div class="card-x">
        <div class="toolbar">
          <div class="left">
            <select id="r-type" class="form-control">
              <option value="daily">Today</option>
              <option value="weekly">This Week</option>
              <option value="monthly">This Month</option>
              <option value="annual">This Year</option>
              <option value="custom">Custom Range</option>
            </select>
            <input type="date" id="r-from" class="form-control" value="${this._from}"/>
            <input type="date" id="r-to" class="form-control" value="${this._to}"/>
            <button class="btn btn-primary" id="r-run"><i class="fa-solid fa-play"></i> Run</button>
          </div>
          <div class="right">
            <button class="btn" id="r-csv"><i class="fa-solid fa-file-csv"></i> Export CSV</button>
            <button class="btn" id="r-print"><i class="fa-solid fa-print"></i> Print</button>
          </div>
        </div>
      </div>
      <div id="r-output"></div>
    `;
    root.querySelector('#r-type').value=this._type;
    root.querySelector('#r-run').addEventListener('click',()=>this._run());
    root.querySelector('#r-type').addEventListener('change',e=>{this._type=e.target.value; this._applyRange(); this._run();});
    root.querySelector('#r-csv').addEventListener('click',()=>this._csv());
    root.querySelector('#r-print').addEventListener('click',()=>window.print());
    this._applyRange();
    this._run();
  },
  _applyRange(){
    const t=this._type;
    if(t==='daily'){ this._from=Fmt.todayISO(); this._to=Fmt.todayISO(); }
    else if(t==='weekly'){ this._from=Fmt.iso(Fmt.startOfWeek()); this._to=Fmt.todayISO(); }
    else if(t==='monthly'){ this._from=Fmt.iso(Fmt.startOfMonth()); this._to=Fmt.todayISO(); }
    else if(t==='annual'){ this._from=Fmt.iso(Fmt.startOfYear()); this._to=Fmt.todayISO(); }
    document.getElementById('r-from').value=this._from;
    document.getElementById('r-to').value=this._to;
  },
  _currentReport(){
    this._from=document.getElementById('r-from').value||this._from;
    this._to=document.getElementById('r-to').value||this._to;
    return ReportsService.rangeReport(this._from,this._to);
  },
  _run(){
    const r = this._currentReport();
    const prev = (()=>{ // previous equivalent window for growth
      const days = Math.max(1,(new Date(r.to)-new Date(r.from))/86400000+1);
      const pf=new Date(r.from); pf.setDate(pf.getDate()-days);
      const pt=new Date(r.from); pt.setDate(pt.getDate()-1);
      return ReportsService.rangeReport(pf.toISOString().slice(0,10),pt.toISOString().slice(0,10));
    })();
    const growth = prev.totals.revenue===0 ? (r.totals.revenue>0?100:0) : ((r.totals.revenue-prev.totals.revenue)/prev.totals.revenue)*100;
    const out=document.getElementById('r-output');
    out.innerHTML = `
      <div class="stat-grid">
        <div class="stat"><span class="icon"><i class="fa-solid fa-coins"></i></span><span class="label">Revenue</span><span class="value">${Fmt.currency(r.totals.revenue)}</span><span class="delta ${growth<0?'neg':''}">${growth>=0?'▲':'▼'} ${Fmt.number(Math.abs(growth),1)}% vs previous</span></div>
        <div class="stat"><span class="icon"><i class="fa-solid fa-weight-scale"></i></span><span class="label">KG Sold</span><span class="value">${Fmt.kg(r.totals.kg)}</span></div>
        <div class="stat"><span class="icon"><i class="fa-solid fa-receipt"></i></span><span class="label">Transactions</span><span class="value">${Fmt.number(r.totals.count)}</span></div>
        <div class="stat"><span class="icon"><i class="fa-solid fa-chart-simple"></i></span><span class="label">Average Sale</span><span class="value">${Fmt.currency(r.totals.avg)}</span></div>
      </div>
      <div class="card-x">
        <h3><i class="fa-solid fa-chart-area"></i> Trend (${Fmt.date(r.from)} → ${Fmt.date(r.to)})</h3>
        <div class="chart-wrap tall"><canvas id="r-chart"></canvas></div>
      </div>
      <div class="card-x" style="padding:0">
        <div class="table-wrap"><table class="dt-table">
          <thead><tr><th>Date</th><th>Transactions</th><th>KG</th><th>Revenue</th></tr></thead>
          <tbody>${r.byDay.map(d=>`<tr><td>${Fmt.date(d.date)}</td><td>${d.count}</td><td>${Fmt.number(d.kg,2)}</td><td><b>${Fmt.currency(d.revenue)}</b></td></tr>`).join('')
            || `<tr><td colspan="4" class="empty"><i class="fa-solid fa-folder-open"></i><div>No data for this range</div></td></tr>`}</tbody>
        </table></div>
      </div>
    `;
    if(r.byDay.length){
      ChartFactory.lineRevenue('r-chart',document.getElementById('r-chart'),
        r.byDay.map(d=>Fmt.date(d.date)), r.byDay.map(d=>d.revenue));
    }
  },
  _csv(){
    const r=this._currentReport();
    if(!r.sales.length){ Toast.warn('Nothing to export'); return; }
    const rows = r.sales.map(s=>({date:s.date,buyer:s.buyerName,phone:s.phone,kg:s.kilograms,unit:s.unitPrice,amount:s.amount,payment:s.paymentMethod}));
    ReportsService.download(`buvuma-report-${r.from}_to_${r.to}.csv`, ReportsService.toCSV(rows));
    Toast.success('Report exported');
  }
};
