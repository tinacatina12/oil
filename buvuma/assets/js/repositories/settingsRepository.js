window.SettingsRepository = class {
  constructor(){ this.key='settings'; }
  get(){
    return storage.readObject(this.key) || {
      businessName:'Buvuma Palm Oil Co.',
      location:'Buvuma Islands, Uganda',
      currency:'UGX',
      theme:'light',
      contactPhone:'+256 700 000 000',
      taxRate:0
    };
  }
  save(s){ storage.writeObject(this.key, s); return s; }
};
window.settingsRepo = new SettingsRepository();
