/* admin.js — لوحة التحكم في المنيو.
   بتقرأ المنيو الحالي من data.js، بتعدّل عليه، وبتنزّل data.js جديد + الصور في ملف zip.
   الصفحة دي لوحدها مبتغيّرش الموقع الأونلاين: التعديل بيظهر للعملاء بس لما ترفع الملفات. */

const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const KEY = 'menuAdminDraft_v1';

let menu = clone(MENU);
let pending = {}; // مسار الصورة -> dataURL (صور اترفعت ولسه متنزلتش)

/* ---------- مسودة محفوظة في المتصفح (عشان الريفريش ميضيعش الشغل) ---------- */
function saveDraft() {
  try { localStorage.setItem(KEY, JSON.stringify({ menu, pending })); } catch (e) { /* مفيش مشكلة لو مش متاح */ }
}
function loadDraft() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (d && d.menu && confirm('فيه تعديلات محفوظة ومتنزلتش. تكمّل عليها؟\n(إلغاء = ابدأ من المنيو الحالي)')) {
      menu = d.menu; pending = d.pending || {};
    } else if (d) localStorage.removeItem(KEY);
  } catch (e) { /* تجاهل */ }
}

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.style.display = 'block';
  clearTimeout(toast.t); toast.t = setTimeout(() => t.style.display = 'none', 3500);
}

/* ---------- الرسم ---------- */
function thumbHTML(sec, it, si, ii) {
  const emoji = it.emoji || sec.emoji || '🍽️';
  const src = it.image ? (pending[it.image] || it.image) : '';
  const inner = src
    ? `<img src="${esc(src)}" alt="" onerror="this.replaceWith(document.createTextNode('${emoji}'))">`
    : emoji;
  return `<label class="thumb" title="ارفع صورة">${inner}<i>📷</i>
    <input type="file" accept="image/*" data-act="img" data-si="${si}" data-ii="${ii}"></label>`;
}

function render() {
  $('#list').innerHTML = menu.map((sec, si) => `
    <section class="asec">
      <div class="shead">
        <input class="sname" data-f="sname" data-si="${si}" value="${esc(sec.category)}">
        <span class="cnt">${sec.items.length} صنف</span>
        <button class="delsec" data-act="delsec" data-si="${si}">حذف القسم</button>
      </div>
      ${sec.items.map((it, ii) => `
        <div class="arow ${it.hidden ? 'off' : ''}">
          ${thumbHTML(sec, it, si, ii)}
          <input class="nm" data-f="name" data-si="${si}" data-ii="${ii}" value="${esc(it.name)}" placeholder="اسم الصنف">
          <input class="pr" type="number" inputmode="numeric" min="0" data-f="price" data-si="${si}" data-ii="${ii}" value="${it.price == null ? '' : it.price}" placeholder="اسأل">
          <label class="tg"><input type="checkbox" data-f="avail" data-si="${si}" data-ii="${ii}" ${it.hidden ? '' : 'checked'}> متاح</label>
          <button class="del" data-act="delitem" data-si="${si}" data-ii="${ii}" aria-label="حذف">🗑</button>
        </div>`).join('')}
      <button class="addit" data-act="additem" data-si="${si}">+ صنف جديد في «${esc(sec.category)}»</button>
    </section>`).join('') + `<button class="addsec" data-act="addsec">+ قسم جديد</button>`;
}

/* ---------- التعديل ---------- */
document.addEventListener('input', e => {
  const d = e.target.dataset;
  if (!d.f) return;
  if (d.f === 'sname') menu[+d.si].category = e.target.value;
  if (d.f === 'name') menu[+d.si].items[+d.ii].name = e.target.value;
  if (d.f === 'price') menu[+d.si].items[+d.ii].price = e.target.value === '' ? null : Number(e.target.value);
  saveDraft();
});

document.addEventListener('change', async e => {
  const d = e.target.dataset;
  if (d.f === 'avail') {
    const it = menu[+d.si].items[+d.ii];
    if (e.target.checked) delete it.hidden; else it.hidden = true;
    e.target.closest('.arow').classList.toggle('off', !e.target.checked);
    saveDraft();
  }
  if (d.act === 'img' && e.target.files[0]) {
    try {
      const url = await resizeImage(e.target.files[0], 800, 0.82);
      const it = menu[+d.si].items[+d.ii];
      const path = `images/item-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}.jpg`;
      pending[path] = url;
      it.image = path;
      saveDraft(); render();
    } catch (err) { toast('مقدرتش أقرأ الصورة دي، جرّب صورة تانية'); }
  }
});

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset, si = +d.si, ii = +d.ii;
  if (d.act === 'delitem') {
    if (!confirm(`تمسح «${menu[si].items[ii].name || 'الصنف'}»؟`)) return;
    menu[si].items.splice(ii, 1);
  } else if (d.act === 'additem') {
    menu[si].items.push({ name: '', price: null, image: '' });
    saveDraft(); render();
    const rows = document.querySelectorAll('.asec')[si].querySelectorAll('.nm');
    rows[rows.length - 1].focus();
    return;
  } else if (d.act === 'delsec') {
    if (!confirm(`تمسح القسم «${menu[si].category}» بكل أصنافه؟`)) return;
    menu.splice(si, 1);
  } else if (d.act === 'addsec') {
    menu.push({ category: 'قسم جديد', emoji: '🍽️', items: [] });
  } else return;
  saveDraft(); render();
});

$('#btnReset').onclick = () => {
  if (!confirm('ترجع للمنيو الحالي وتمسح التعديلات اللي متنزلتش؟')) return;
  try { localStorage.removeItem(KEY); } catch (e) { /* */ }
  menu = clone(MENU); pending = {}; render(); toast('رجعنا للمنيو الحالي');
};

/* ---------- الصور: تصغير قبل الحفظ عشان الموقع يفضل سريع ---------- */
function resizeImage(file, maxW, quality) {
  return new Promise((ok, no) => {
    const img = new Image(), u = URL.createObjectURL(file);
    img.onload = () => {
      const r = Math.min(1, maxW / img.width);
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u);
      ok(c.toDataURL('image/jpeg', quality));
    };
    img.onerror = no;
    img.src = u;
  });
}

/* ---------- التنزيل ---------- */
function cleanMenu() {
  return menu.map(sec => {
    const s = { ...sec, items: sec.items.filter(it => it.name.trim()).map(it => {
      const o = { ...it, name: it.name.trim(), price: it.price == null || isNaN(it.price) ? null : it.price };
      if (!o.image) delete o.image;
      if (!o.hidden) delete o.hidden;
      return o;
    }) };
    s.category = s.category.trim() || 'قسم';
    return s;
  });
}

function buildDataJs(m) {
  return `/* data.js — اتولّد من لوحة التحكم (admin.html).
   تقدر برضه تعدّله بإيدك، الشرح في README.md.
   hidden: true على الصنف = مخفي من الموقع (خلص). */

const CONFIG = ${JSON.stringify(CONFIG, null, 2)};

const OPTION_GROUPS = ${JSON.stringify(OPTION_GROUPS, null, 2)};

const MENU = ${JSON.stringify(m, null, 2)};
`;
}

function save(name, data, type) {
  const blob = data instanceof Blob ? data : new Blob([data], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

$('#btnDownload').onclick = async () => {
  const m = cleanMenu();
  const used = new Set(m.flatMap(s => s.items.map(i => i.image)).filter(Boolean));
  const imgs = Object.entries(pending).filter(([p]) => used.has(p));
  const js = buildDataJs(m);

  if (window.JSZip) {
    const z = new JSZip();
    z.file('data.js', js);
    imgs.forEach(([p, url]) => z.file(p, url.split(',')[1], { base64: true }));
    save('menu-update.zip', await z.generateAsync({ type: 'blob' }));
    toast('اتنزّل menu-update.zip — فكّه وارفع محتواه على الاستضافة');
  } else { // لو مفيش نت لمكتبة الـ zip: ننزّل الملفات واحد واحد
    save('data.js', js, 'text/javascript');
    imgs.forEach(([p, url], k) => setTimeout(() => fetch(url).then(r => r.blob()).then(b => save(p.split('/').pop(), b)), 400 * (k + 1)));
    toast('اتنزّل data.js' + (imgs.length ? ' والصور — حط الصور في فولدر images' : ''));
  }
};

loadDraft();
render();
