window.CustomersPage = {
  title:'Customers', subtitle:'Auto-generated from sales records',
  _q:'',
  render(){
    CustomersService.rebuild();
    const root=document.getElementById('page-content');
    root.innerHTML = `
      <div class="card-x">
        <div class="toolbar">
          <div class="left">
            <div class="search-input"><i class="fa-solid fa-magnifying-glass"></i>
              <input id="c-search" placeholder="Search by name or phone" class="form-control" value="${this._q}"/>
            </div>
          </div>
          <div class="right">
            <button class="btn" id="c-export"><i class="fa-solid fa-file-csv"></i> Export CSV</button>
          </div>
        </div>
      </div>
      <div class="card-x" style="padding:0">
        <div class="table-wrap"><table class="dt-table" id="cust-table"></table></div>
      </div>
    `;
    root.querySelector('#c-search').addEventListener('input',e=>{this._q=e.target.value; this._renderTable();});
    root.querySelector('#c-export').addEventListener('click',()=>BackupService.exportCustomersCSV());
    this._renderTable();
  },
  _renderTable(){
    const items = CustomersService.search(this._q);
    const tbl = document.getElementById('cust-table');
    if($.fn.DataTable.isDataTable(tbl)) $(tbl).DataTable().destroy();
    tbl.innerHTML = `
      <thead><tr><th>Customer</th><th>Phone</th><th>Total Purchases</th><th>Total KG</th><th>Total Spent</th><th>Last Purchase</th></tr></thead>
      <tbody>${items.map(c=>`
        <tr>
          <td><b>${c.name}</b></td>
          <td>${c.phone||'—'}</td>
          <td>${Fmt.number(c.totalPurchases)}</td>
          <td>${Fmt.number(c.totalKg,2)} kg</td>
          <td><b>${Fmt.currency(c.totalSpent)}</b></td>
          <td>${Fmt.date(c.lastPurchase)}</td>
        </tr>`).join('') || `<tr><td colspan="6" class="empty"><i class="fa-solid fa-user-slash"></i><div>No customers yet</div></td></tr>`}
      </tbody>`;
    if(items.length) $(tbl).DataTable({ pageLength:10, order:[[4,'desc']] });
  }
};
