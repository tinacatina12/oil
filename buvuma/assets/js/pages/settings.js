window.SettingsPage = {
  title:'Settings', subtitle:'Business profile and preferences',
  render(){
    const s = settingsRepo.get();
    const root=document.getElementById('page-content');
    root.innerHTML = `
      <div class="card-x">
        <h3><i class="fa-solid fa-building"></i> Business Profile</h3>
        <form id="set-form" class="form-grid">
          <div class="field"><label>Business Name</label><input name="businessName" value="${s.businessName}"/></div>
          <div class="field"><label>Location</label><input name="location" value="${s.location}"/></div>
          <div class="field"><label>Contact Phone</label><input name="contactPhone" value="${s.contactPhone}"/></div>
          <div class="field"><label>Currency</label><input name="currency" value="${s.currency}" readonly/></div>
          <div class="field"><label>Theme</label>
            <select name="theme">
              <option value="light" ${s.theme==='light'?'selected':''}>Light</option>
              <option value="dark" ${s.theme==='dark'?'selected':''}>Dark</option>
            </select>
          </div>
        </form>
        <div style="margin-top:14px"><button class="btn btn-primary" id="set-save"><i class="fa-solid fa-save"></i> Save Settings</button></div>
      </div>
      <div class="card-x">
        <h3><i class="fa-solid fa-circle-info"></i> About</h3>
        <p class="muted small">Buvuma Palm Oil Sales Management System — built as a premium SaaS-ready interface. Frontend-only with localStorage; architected for seamless future migration to PHP + MySQL via the repository/service layer.</p>
      </div>
    `;
    document.getElementById('set-save').addEventListener('click',()=>{
      const fd=new FormData(document.getElementById('set-form'));
      const data=Object.fromEntries(fd.entries());
      settingsRepo.save(data);
      document.documentElement.setAttribute('data-theme',data.theme);
      Toast.success('Settings saved');
    });
  }
};
