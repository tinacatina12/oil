// App controller — page router, theme, sidebar, FAB
window.App = {
  pages:{},
  current:'dashboard',
  init(){
    this.pages = {
      dashboard:DashboardPage, sales:SalesPage, pricing:PricingPage,
      customers:CustomersPage, reports:ReportsPage, analytics:AnalyticsPage,
      backup:BackupPage, settings:SettingsPage
    };
    Seed.run();
    this._initTheme();
    this._bind();
    this.refreshPriceChip();
    this.navigate('dashboard');
    setTimeout(()=>document.getElementById('app-loader').classList.add('hide'),250);
  },
  _initTheme(){
    const s = settingsRepo.get();
    document.documentElement.setAttribute('data-theme', s.theme||'light');
    this._updateThemeIcon();
  },
  _updateThemeIcon(){
    const dark = document.documentElement.getAttribute('data-theme')==='dark';
    const i = document.querySelector('#btn-theme i');
    if(i) i.className = `fa-solid ${dark?'fa-sun':'fa-moon'}`;
  },
  toggleTheme(){
    const cur = document.documentElement.getAttribute('data-theme')==='dark'?'dark':'light';
    const next = cur==='dark'?'light':'dark';
    document.documentElement.setAttribute('data-theme',next);
    const s = settingsRepo.get(); s.theme=next; settingsRepo.save(s);
    this._updateThemeIcon();
    // Re-render current page to refresh chart colors
    this.navigate(this.current);
  },
  _bind(){
    document.getElementById('btn-toggle-sidebar').addEventListener('click',()=>this.toggleSidebar());
    document.getElementById('sidebar-backdrop').addEventListener('click',()=>this.toggleSidebar(false));
    document.getElementById('btn-theme').addEventListener('click',()=>this.toggleTheme());
    document.querySelectorAll('.nav-item').forEach(n=>{
      n.addEventListener('click',(e)=>{ e.preventDefault(); this.navigate(n.dataset.page); if(window.innerWidth<992) this.toggleSidebar(false); });
    });
    document.getElementById('fab-new-sale').addEventListener('click',()=>SalesPage.openForm());
  },
  toggleSidebar(force){
    const sb=document.getElementById('sidebar');
    const bd=document.getElementById('sidebar-backdrop');
    const show = force===undefined ? !sb.classList.contains('open') : force;
    sb.classList.toggle('open',show);
    bd.classList.toggle('show',show);
  },
  navigate(name){
    if(!this.pages[name]){ name='dashboard'; }
    this.current = name;
    ChartFactory.destroyAll();
    document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.page===name));
    const p = this.pages[name];
    document.getElementById('page-title').textContent = p.title;
    document.getElementById('page-subtitle').textContent = p.subtitle;
    p.render();
    window.scrollTo({top:0,behavior:'smooth'});
  },
  refreshPriceChip(){
    const p = PricingService.active();
    document.getElementById('active-price-value').textContent = p?Fmt.currency(p.pricePerKg)+' /kg':'No active price';
  }
};

document.addEventListener('DOMContentLoaded',()=>App.init());
