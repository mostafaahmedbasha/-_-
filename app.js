/* app.js — منطق الموقع (مش محتاج تعدّل فيه. التعديلات كلها في data.js) */

const $ = s => document.querySelector(s);

// تسطيح المنيو لقايمة واحدة، وكل صنف ياخد رقم (id)
const P = [];
MENU.forEach(sec => sec.items.forEach(it => it.hidden || P.push({
  cat: sec.category,
  emoji: it.emoji || sec.emoji || '🍽️',
  name: it.name,
  desc: it.desc || '',
  price: it.price == null ? null : it.price,
  image: it.image || '',
  // الاختيارات: من الصنف نفسه لو موجودة، وإلا من القسم، وإلا مفيش
  options: it.options || sec.options || []
})));

// السلة: كل سطر = { id, opts:{مجموعة:اختيار}, note, qty }
const cart = [];
let cat = 'الكل';
let picking = null; // الصنف اللي بيتختار له دلوقتي
let revealObserver = null;

const total = () => cart.reduce((t, l) => t + (P[l.id].price || 0) * l.qty, 0);
const count = () => cart.reduce((a, l) => a + l.qty, 0);
const hasAsk = () => cart.some(l => P[l.id].price == null);
const money = n => `${n} ${CONFIG.currency}`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const optText = l => Object.entries(l.opts).map(([g, v]) => `${OPTION_GROUPS[g].label}: ${v}`).join(' · ');

function initStatic() {
  document.title = `${CONFIG.name} | ${CONFIG.owner}`;
  $('#logo').src = CONFIG.logo;
  $('#logo').onload = () => $('#logoFallback').style.display = 'none';
  $('#logo').onerror = () => {
    $('#logo').style.display = 'none';
    $('#logoFallback').style.display = 'grid';
  };
  $('#shopName').textContent = CONFIG.name;
  $('#owner').textContent = CONFIG.owner;
  $('#subtitle').textContent = CONFIG.subtitle;
  $('#tagline').textContent = CONFIG.tagline;
  $('#phones').innerHTML = CONFIG.phones.map(p => `<a href="tel:${p}">${p}</a>`).join('·');
  document.body.classList.remove('loading');
}

function picHTML(p) {
  return p.image
    ? `<div class="pic"><img src="${p.image}" alt="${esc(p.name)}" loading="lazy" data-emoji="${p.emoji}"></div>`
    : `<div class="pic">${p.emoji}</div>`;
}

function chipsHTML(attr) {
  return CONFIG.quickNotes.map(t => `<button type="button" class="chip" ${attr} data-q="${esc(t)}">${esc(t)}</button>`).join('');
}

function draw() {
  const cats = [...new Set(P.map(p => p.cat))];
  $('#tabs').innerHTML = ['الكل', ...cats]
    .map(c => `<button class="${c === cat ? 'on' : ''}" data-cat="${c}">${c}</button>`).join('');

  let html = '', last = '';
  P.forEach((p, i) => {
    if (cat !== 'الكل' && p.cat !== cat) return;
    if (cat === 'الكل' && p.cat !== last) { html += `<div class="sec">${p.cat}</div>`; last = p.cat; }
    html += `<div class="card">${picHTML(p)}<div class="info"><h3>${p.name}</h3><small>${p.desc}</small>
      <div class="row">${p.price == null ? '<span class="ask">اسأل عن السعر</span>' : `<span class="price">${money(p.price)}</span>`}
      <button class="add" data-add="${i}">أضف +</button></div></div></div>`;
  });
  $('#menu').innerHTML = html;
  revealOnScroll();
  drawCart();
}

function revealOnScroll() {
  const targets = $('#menu').querySelectorAll('.card, .sec');
  if (revealObserver) revealObserver.disconnect();
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  revealObserver = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -36px 0px', threshold: 0.08 });

  targets.forEach((el, index) => {
    el.classList.add('scroll-reveal');
    el.style.setProperty('--reveal-delay', `${(index % 5) * 45}ms`);
    revealObserver.observe(el);
  });
}

function drawCart() {
  $('#items').innerHTML = cart.map((l, k) => {
    const p = P[l.id], ot = optText(l);
    return `<div class="line">
      <div class="item"><span>${p.emoji} ${p.name}${ot ? `<br><small class="opt">${esc(ot)}</small>` : ''}</span>
        <span class="qty"><button data-line="${k}" data-d="1">+</button><b>${l.qty}</b><button data-line="${k}" data-d="-1">−</button></span></div>
      <input class="lnote" data-note="${k}" placeholder="ملحوظة على الصنف (مثال: بدون كاتشب)" value="${esc(l.note)}">
      <div class="chips">${chipsHTML(`data-chipline="${k}"`)}</div>
    </div>`;
  }).join('') || '<p class="item">السلة فاضية</p>';

  $('#total').textContent = money(total());
  $('#pn').textContent = hasAsk() ? '* الأصناف اللي بدون سعر هيتم تأكيد سعرها على واتساب ومش محسوبة في الإجمالي.' : '';
  $('#bar').textContent = `🛒 السلة (${count()}) — ${money(total())}`;
}

// إضافة سطر للسلة (بيتدمج مع سطر موجود لو نفس الصنف ونفس الاختيارات وبدون ملحوظة)
function addLine(id, opts, note) {
  const same = cart.find(l => l.id === id && !l.note && !note && JSON.stringify(l.opts) === JSON.stringify(opts));
  if (same) same.qty++;
  else cart.push({ id, opts, note: note || '', qty: 1 });
  drawCart();
}

function openPicker(id) {
  const p = P[id];
  const opts = {};
  p.options.forEach(g => { opts[g] = OPTION_GROUPS[g].choices[0]; });
  picking = { id, opts };
  $('#pickTitle').textContent = `${p.emoji} ${p.name}`;
  $('#pickNote').value = '';
  renderPicker();
  $('#picker').classList.add('open');
}

function renderPicker() {
  $('#pickGroups').innerHTML = P[picking.id].options.map(g => {
    const G = OPTION_GROUPS[g];
    return `<div class="grp"><b>${G.label}</b><div class="choices">` +
      G.choices.map(c => `<button type="button" class="choice ${picking.opts[g] === c ? 'on' : ''}" data-grp="${g}" data-val="${esc(c)}">${esc(c)}</button>`).join('') +
      `</div></div>`;
  }).join('');
  $('#pickChips').innerHTML = chipsHTML('data-chippick="1"');
}

// لو الصورة مش موجودة، نرجع للإيموجي
document.addEventListener('error', e => {
  const img = e.target;
  if (img.tagName === 'IMG' && img.dataset.emoji) img.parentNode.textContent = img.dataset.emoji;
  if (img.id === 'logo') img.style.display = 'none';
}, true);

document.addEventListener('click', e => {
  const t = e.target.closest('button');
  if (!t) return;
  const d = t.dataset;

  if (d.cat) { cat = d.cat; draw(); return; }

  if (d.add !== undefined) {
    const id = +d.add;
    if (P[id].options.length) openPicker(id); else addLine(id, {}, '');
    return;
  }

  if (d.line !== undefined) {
    const l = cart[+d.line];
    l.qty += +d.d;
    if (l.qty < 1) cart.splice(+d.line, 1);
    drawCart();
    return;
  }

  if (d.grp) { picking.opts[d.grp] = d.val; renderPicker(); return; }

  if (d.chippick) { // إضافة جملة سريعة لملحوظة نافذة الاختيار
    const inp = $('#pickNote');
    inp.value = inp.value ? inp.value + '، ' + d.q : d.q;
    return;
  }

  if (d.chipline !== undefined) { // إضافة جملة سريعة لملحوظة سطر في السلة
    const k = +d.chipline, l = cart[k];
    l.note = l.note ? l.note + '، ' + d.q : d.q;
    document.querySelector(`[data-note="${k}"]`).value = l.note;
    return;
  }

  if (t.id === 'pickConfirm') {
    addLine(picking.id, picking.opts, $('#pickNote').value.trim());
    $('#picker').classList.remove('open');
    picking = null;
    return;
  }
  if (t.id === 'pickCancel') { $('#picker').classList.remove('open'); picking = null; }
});

// كتابة ملحوظة على سطر في السلة
document.addEventListener('input', e => {
  if (e.target.dataset.note !== undefined) cart[+e.target.dataset.note].note = e.target.value;
});

$('#bar').onclick = () => $('#cart').classList.add('open');
$('.close').onclick = () => $('#cart').classList.remove('open');

[$('#cart'), $('#picker')].forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
});

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  $('#cart').classList.remove('open');
  $('#picker').classList.remove('open');
  picking = null;
});

function message() {
  const lines = [];
  cart.forEach(l => {
    const p = P[l.id], ot = optText(l);
    lines.push(p.price == null
      ? `• ${p.name} × ${l.qty} (السعر عند التأكيد)`
      : `• ${p.name} × ${l.qty} = ${money(p.price * l.qty)}`);
    if (ot) lines.push(`   - ${ot}`);
    if (l.note.trim()) lines.push(`   - ملحوظة: ${l.note.trim()}`);
  });
  return [
    `طلب جديد - ${CONFIG.name}`,
    ...lines,
    `الإجمالي: ${money(total())}` + (hasAsk() ? ' (+ أصناف بدون سعر)' : ''),
    ...($('#gnote').value.trim() ? [`ملاحظات على الطلب: ${$('#gnote').value.trim()}`] : []),
    `الاسم: ${$('#name').value}`,
    `العنوان: ${$('#addr').value}`
  ].join('\n');
}

$('#sendBtn').onclick = () => {
  if (!count()) return alert('السلة فاضية');
  if (!$('#name').value.trim() || !$('#addr').value.trim()) return alert('اكتب الاسم والعنوان');
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message())}`);
};

initStatic();
draw();
