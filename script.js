// script.js: tách riêng logic tương tác
document.addEventListener('DOMContentLoaded', ()=> {
  const bgColor = document.getElementById('bgColor');
  const cardColor = document.getElementById('cardColor');
  const textColor = document.getElementById('textColor');
  const accentColor = document.getElementById('accentColor');

  const resetBtn = document.getElementById('resetBtn');
  const exportBtn = document.getElementById('exportBtn');

  // Áp màu lên root biến CSS
  function applyColors(c){
    const r = document.documentElement;
    if(c.bg) r.style.setProperty('--bg', c.bg);
    if(c.card) r.style.setProperty('--card', c.card);
    if(c.text) r.style.setProperty('--text', c.text);
    if(c.accent) r.style.setProperty('--accent', c.accent);
  }

  // Khởi tạo giá trị pickers từ biến CSS
  function initPickers(){
    const cs = getComputedStyle(document.documentElement);
    bgColor.value = toHex(cs.getPropertyValue('--bg').trim()) || '#ffffff';
    cardColor.value = toHex(cs.getPropertyValue('--card').trim()) || '#ffffff';
    textColor.value = toHex(cs.getPropertyValue('--text').trim()) || '#111111';
    accentColor.value = toHex(cs.getPropertyValue('--accent').trim()) || '#1e90ff';
  }

  // chuyển value màu RGB -> HEX nếu cần (đảm bảo)
  function toHex(v){
    if(!v) return '';
    v = v.replace(/\s+/g,'');
    if(v.startsWith('#')) return v;
    // rgb(...)
    const m = v.match(/rgba?\((\d+),(\d+),(\d+)/i);
    if(m){
      return '#'+[1,2,3].map(i => {
        const n = parseInt(m[i],10).toString(16);
        return n.length===1 ? '0'+n : n;
      }).join('');
    }
    return v;
  }

  function readColorPickers(){
    return {
      bg: bgColor.value,
      card: cardColor.value,
      text: textColor.value,
      accent: accentColor.value
    };
  }

  // lắng nghe thay đổi
  [bgColor, cardColor, textColor, accentColor].forEach(el=>{
    el.addEventListener('input', ()=> applyColors(readColorPickers()));
  });

  resetBtn.addEventListener('click', ()=>{
    const defaults = {bg:'#ffffff', card:'#ffffff', text:'#111111', accent:'#1e90ff'};
    bgColor.value = defaults.bg;
    cardColor.value = defaults.card;
    textColor.value = defaults.text;
    accentColor.value = defaults.accent;
    applyColors(defaults);
  });

  exportBtn.addEventListener('click', ()=>{
    const cfg = readColorPickers();
    const blob = new Blob([JSON.stringify(cfg, null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dpi_theme_config.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  // Cập nhật thời gian
  function updateTime(){
    const el = document.getElementById('timeText');
    const now = new Date();
    el.textContent = now.toLocaleTimeString();
  }
  setInterval(updateTime, 1000);
  updateTime();

  // Khởi tạo
  initPickers();
});
