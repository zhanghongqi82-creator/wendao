/* 界面 */
(function () {
  const G = window.G;
  const $ = (q) => document.querySelector(q);
  const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const show = (id) => { document.querySelectorAll('.screen').forEach((e) => e.classList.toggle('on', e.id === id)); window.scrollTo(0, 0); };

  // ================= 标题 =================
  function renderTitle() {
    const m = G.meta;
    $('#meta-line').textContent = m.lives ? `已历 ${m.lives} 世　·　轮回点 ${m.points}　·　见证结局 ${Object.keys(m.endings).length}/${G.ENDINGS.length}` : '';
    show('title');
  }
  $('#btn-start').onclick = () => startCreate();
  $('#btn-gallery').onclick = () => renderGallery();
  $('#btn-gallery-back').onclick = () => renderTitle();

  function renderGallery() {
    const m = G.meta;
    $('#gallery-body').innerHTML = `<p class="hint">已历 ${m.lives} 世，轮回点 ${m.points}。</p><div class="gal-grid">` +
      G.ENDINGS.map((e) => m.endings[e.id] ? `<div class="gal"><b>${e.name}</b>见证 ${m.endings[e.id]} 次</div>` : `<div class="gal off"><b>？？？</b>尚未见证</div>`).join('') + '</div>';
    show('gallery');
  }

  // ================= 开局 =================
  const STEPS = ['姓名', '种族', '出身', '天赋', '属性'];
  let C;
  function startCreate() {
    C = { step: 0, name: '', gender: '男', race: null, blood: null, origins: null, origin: null, rerolled: false, pool: null, talents: [], alloc: { gen: 0, wu: 0, xin: 0, yun: 0, mei: 0 } };
    show('create'); renderCreate();
  }
  const FREE = 10;
  function baseAttrs() {
    const r = G.RACES[C.race], b = Object.assign({}, r.base);
    const add = (o) => o && Object.keys(o).forEach((k) => (b[k] += o[k]));
    if (C.blood) add(r.bloods[C.blood].attrs);
    const o = G.ORIGINS.find((x) => x.id === C.origin); if (o) add(o.attrs);
    return b;
  }
  function drawOrigins() {
    const pool = G.ORIGINS.filter((o) => o.race === C.race && (!o.blood || o.blood === C.blood));
    C.origins = G.shuffle(pool).slice(0, 3); C.origin = null;
  }
  function canNext() {
    if (C.step === 0) return C.name.trim().length > 0;
    if (C.step === 1) return C.race && (C.race !== '妖族' || C.blood);
    if (C.step === 2) return !!C.origin;
    if (C.step === 3) return C.talents.length === 3;
    return true;
  }
  function renderCreate() {
    $('#create-steps').innerHTML = STEPS.map((t, i) => `<span class="${i === C.step ? 'on' : ''}">${i + 1}·${t}</span>`).join('');
    const body = $('#create-body');
    let h = '';
    if (C.step === 0) {
      h = `<h2>入世</h2><p class="hint">此生何名？</p>
        <div class="field"><label>姓名</label><input id="in-name" maxlength="8" placeholder="例如：陆长生" value="${esc(C.name)}"></div>
        <div class="field"><label>性别</label><div class="seg">
          ${['男', '女'].map((g) => `<button class="btn ${C.gender === g ? '' : 'ghost'} mini" data-g="${g}">${g}</button>`).join('')}
        </div></div>`;
    } else if (C.step === 1) {
      h = `<h2>种族</h2><p class="hint">生而为何物，便注定了一半的路。</p><div class="cards">` +
        Object.keys(G.RACES).map((k) => `<div class="card ${C.race === k ? 'sel' : ''}" data-race="${k}"><h3>${k}</h3><p>${G.RACES[k].desc}</p></div>`).join('') + '</div>';
      if (C.race === '妖族') {
        const bl = G.RACES.妖族.bloods;
        h += `<p class="hint" style="margin-top:18px">血脉</p><div class="cards">` +
          Object.keys(bl).map((k) => `<div class="card ${C.blood === k ? 'sel' : ''}" data-blood="${k}"><h3>${bl[k].name}</h3><p>${bl[k].desc}</p></div>`).join('') + '</div>';
      }
    } else if (C.step === 2) {
      if (!C.origins) drawOrigins();
      h = `<h2>出身</h2><p class="hint">命数已定三途，择其一。</p><div class="cards">` +
        C.origins.map((o) => `<div class="card ${C.origin === o.id ? 'sel' : ''}" data-origin="${o.id}"><h3>${o.name}</h3><p>${o.desc}</p><p style="margin-top:6px;color:var(--jade)">${fx(o.attrs)}</p></div>`).join('') + '</div>' +
        (C.rerolled ? '' : `<p style="margin-top:14px"><button class="btn ghost mini" id="btn-reorigin">重推命数（仅一次）</button></p>`);
    } else if (C.step === 3) {
      if (!C.pool) C.pool = G.drawTalents(C.race, 10);
      h = `<h2>天赋</h2><p class="hint">择三。已选 ${C.talents.length}/3</p><div class="cards">` +
        C.pool.map((t) => `<div class="card rare${t.rare} ${C.talents.includes(t.id) ? 'sel' : ''}" data-tal="${t.id}"><span class="tag r${t.rare}">${G.RARE_NAME[t.rare]}</span><h3 class="r${t.rare}">${t.name}</h3><p>${t.desc}</p></div>`).join('') + '</div>';
    } else {
      const b = baseAttrs(), used = Object.values(C.alloc).reduce((a, c) => a + c, 0);
      h = `<h2>属性</h2><p class="hint">尚余 ${FREE - used} 点可分配。天赋效果将在降生时生效。${C.race === '人族' ? '灵根于降生时显现。' : ''}</p>` +
        Object.keys(G.ATTR).map((k) => `<div class="attr-row"><b>${G.ATTR[k]}</b>
          <button class="btn ghost mini" data-dec="${k}">－</button><span class="v">${b[k] + C.alloc[k]}</span><button class="btn ghost mini" data-inc="${k}">＋</button>
          <small>${{ gen: '体魄、斗法、渡劫', wu: '修炼速度、参悟', xin: '突破、心魔', yun: '奇遇、逢凶化吉', mei: '人缘、情缘' }[k]}</small></div>`).join('') +
        `<p style="margin-top:12px"><button class="btn ghost mini" id="btn-randattr">随机分配</button></p>`;
    }
    body.innerHTML = h;
    $('#btn-prev').style.visibility = C.step ? 'visible' : 'hidden';
    $('#btn-next').textContent = C.step === 4 ? '降　生' : '下一步';
    $('#btn-next').disabled = !canNext();
    bindCreate();
  }
  const fx = (o) => (o ? Object.keys(o).map((k) => G.ATTR[k] + (o[k] > 0 ? '+' : '') + o[k]).join(' ') : '');
  function bindCreate() {
    const inp = $('#in-name');
    if (inp) { inp.oninput = () => { C.name = inp.value; $('#btn-next').disabled = !canNext(); }; inp.focus(); }
    document.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { C.gender = b.dataset.g; renderCreate(); }));
    document.querySelectorAll('[data-race]').forEach((b) => (b.onclick = () => { if (C.race !== b.dataset.race) { C.race = b.dataset.race; C.blood = null; C.origins = null; C.pool = null; C.talents = []; C.rerolled = false; } renderCreate(); }));
    document.querySelectorAll('[data-blood]').forEach((b) => (b.onclick = () => { C.blood = b.dataset.blood; C.origins = null; renderCreate(); }));
    document.querySelectorAll('[data-origin]').forEach((b) => (b.onclick = () => { C.origin = b.dataset.origin; renderCreate(); }));
    const ro = $('#btn-reorigin'); if (ro) ro.onclick = () => { C.rerolled = true; drawOrigins(); renderCreate(); };
    document.querySelectorAll('[data-tal]').forEach((b) => (b.onclick = () => {
      const id = b.dataset.tal, i = C.talents.indexOf(id);
      if (i >= 0) C.talents.splice(i, 1); else if (C.talents.length < 3) C.talents.push(id);
      renderCreate();
    }));
    const used = () => Object.values(C.alloc).reduce((a, c) => a + c, 0);
    document.querySelectorAll('[data-inc]').forEach((b) => (b.onclick = () => { const k = b.dataset.inc; if (used() < FREE && baseAttrs()[k] + C.alloc[k] < 10) { C.alloc[k]++; renderCreate(); } }));
    document.querySelectorAll('[data-dec]').forEach((b) => (b.onclick = () => { const k = b.dataset.dec; if (C.alloc[k] > 0) { C.alloc[k]--; renderCreate(); } }));
    const ra = $('#btn-randattr'); if (ra) ra.onclick = () => {
      Object.keys(C.alloc).forEach((k) => (C.alloc[k] = 0));
      const b = baseAttrs(); let n = FREE, guard = 200;
      while (n > 0 && guard--) { const k = G.pick(Object.keys(C.alloc)); if (b[k] + C.alloc[k] < 10) { C.alloc[k]++; n--; } }
      renderCreate();
    };
  }
  $('#btn-prev').onclick = () => { if (C.step > 0) { C.step--; renderCreate(); } };
  $('#btn-next').onclick = () => {
    if (!canNext()) return;
    if (C.step < 4) { C.step++; renderCreate(); return; }
    const b = baseAttrs(); Object.keys(b).forEach((k) => (b[k] += C.alloc[k]));
    beginLife(G.newLife({ name: C.name.trim(), gender: C.gender, race: C.race, blood: C.blood, origin: C.origin, talents: C.talents, attrs: b }));
  };

  // ================= 游戏 =================
  let S = null, pending = null;
  function beginLife(s) {
    S = s; pending = null;
    $('#log').innerHTML = '';
    const o = G.ORIGINS.find((x) => x.id === s.origin);
    log(0, G.fmt(s, o.birth), 'key');
    const tn = s.talents.map((id) => G.TALENTS.find((t) => t.id === id).name).join('、');
    log(0, `命格：${tn}。` + (s.race === '人族' ? `灵根：${s.rootName}。` : `${s.rootName}。`), 'quiet');
    show('game'); renderSide(); setActions();
  }
  function log(age, html, cls = '') {
    const d = document.createElement('div');
    d.className = 'entry ' + cls;
    d.innerHTML = `<span class="age">${age}岁</span><div class="txt">${html}</div>`;
    const L = $('#log'); L.appendChild(d); L.scrollTop = L.scrollHeight;
    if (cls.includes('key') || cls.includes('bt')) S.log.push({ age, text: html.replace(/<i class="fx">.*?<\/i>/g, '').replace(/<[^>]+>/g, '') });
  }
  function renderSide() {
    const s = S, race = G.RACES[s.race];
    const need = s.realm < 7 ? G.need(s) : 1;
    const attrs = Object.keys(G.ATTR).map((k) => `<div class="kv"><span>${G.ATTR[k]}</span><span>${s.attrs[k]}</span></div>`).join('');
    const tals = s.talents.map((id) => { const t = G.TALENTS.find((x) => x.id === id); return `<div class="tal r${t.rare}">◆ ${t.name}</div>`; }).join('');
    const rels = Object.keys(s.rel).filter((id) => s.rel[id].met).map((id) => {
      const r = s.rel[id], isP = s.partner === id;
      const st = isP ? (s.flags.partner_dead ? '已故道侣' : G.stage(r.aff, true)) : r.end ? '缘尽' : G.stage(r.aff);
      return `<div class="rel"><span>${G.cname(s, id)}</span><em>${st}</em></div>`;
    }).join('') || '<div class="sub">尚无情缘</div>';
    $('#side').innerHTML = `
      <h2>${esc(s.name)}</h2>
      <div class="sub">${s.gender} · ${s.race}${s.blood ? '·' + race.bloods[s.blood].name : ''} · ${G.ORIGINS.find((o) => o.id === s.origin).name}</div>
      <h4>境界</h4>
      <div class="kv"><span>境界</span><span>${G.realmName(s)}${!s.dao ? '（未入道）' : ''}</span></div>
      <div class="bar"><i style="width:${s.dao ? Math.min(100, (s.cult / need) * 100) : 0}%"></i></div>
      <div class="kv"><span>修为</span><span>${s.dao ? s.cult + ' / ' + need : '—'}</span></div>
      <div class="kv"><span>${s.race === '人族' ? '灵根' : '根脚'}</span><span>${s.rootName}</span></div>
      <div class="kv"><span>年岁</span><span>${s.age} / ${s.lifespan}</span></div>
      <div class="bar life"><i style="width:${Math.min(100, (s.age / s.lifespan) * 100)}%"></i></div>
      <div class="kv"><span>灵石</span><span>${s.stones}</span></div>
      <div class="kv"><span>势力</span><span>${s.faction}</span></div>
      <h4>属性</h4>${attrs}
      <h4>天赋</h4>${tals}
      <h4>情缘</h4>${rels}`;
  }
  function setActions() {
    const card = $('#event-card'), btns = $('#year-btns');
    if (pending) {
      card.classList.remove('hidden'); btns.classList.add('hidden');
      card.innerHTML = `<p class="etext">${pending.text}</p><div class="choices">` +
        pending.choices.map((c, i) => `<button class="btn ghost" data-c="${i}">${G.fmt(S, c.t)}</button>`).join('') + '</div>';
      card.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => choose(+b.dataset.c)));
    } else {
      card.classList.add('hidden'); btns.classList.remove('hidden');
    }
  }
  function choose(i) {
    if (!pending || S.dead) return;
    const ev = pending, c = ev.choices[i];
    pending = null;
    const res = G.choose(S, ev, c);
    log(S.age, `${ev.text}<br><span class="choice">▸ ${G.fmt(S, c.t)}</span><br>${res}`, ev.bt ? 'bt key' : 'key');
    after();
  }
  function stepOnce() {
    const r = G.step(S);
    r.lines.forEach((l) => log(S.age, l.text, l.cls));
    if (r.ev) pending = r.ev;
    return !S.dead && !r.ev;
  }
  function after() {
    renderSide();
    if (S.dead) { $('#event-card').classList.add('hidden'); $('#year-btns').classList.add('hidden'); return setTimeout(finish, 1200); }
    setActions();
  }
  $('#btn-year').onclick = () => { if (S.dead || pending) return; stepOnce(); after(); };
  $('#btn-ten').onclick = () => { if (S.dead || pending) return; for (let i = 0; i < 10; i++) if (!stepOnce()) break; after(); };

  // ================= 结局 =================
  function finish() {
    const s = S, e = G.resolveEnding(s), m = G.meta;
    const isNew = !m.endings[e.id];
    const pts = s.realm * 15 + Math.floor(s.age / 30) + (isNew ? 20 : 0) + (s.partner ? 10 : 0);
    m.points += pts; m.lives += 1; m.endings[e.id] = (m.endings[e.id] || 0) + 1;
    m.lastPartner = s.partner || null;
    m.guideMemory = (m.guideMemory || 0) + 1; // 每一世终了都会在渡口见到引魂使
    G.saveMeta();
    const text = typeof e.text === 'function' ? e.text(s) : e.text;
    $('#ending-body').innerHTML = `
      <div class="seal">终</div>
      <h1 class="end-name">${e.name}${isNew ? ' <small style="font-size:16px;color:var(--gold)">新</small>' : ''}</h1>
      <p class="end-text">${text}</p>
      <p class="hint">${esc(s.name)} · ${s.race} · 享年 ${s.age} · ${G.realmName(s)} · 获得轮回点 ${pts}</p>
      <h4>一生</h4>
      <div class="timeline">${s.log.map((l) => `<div><b>${l.age}岁</b>${esc(l.text).slice(0, 80)}${l.text.length > 80 ? '……' : ''}</div>`).join('')}</div>
      <div class="end-btns"><button class="btn" id="btn-again">再入轮回</button><button class="btn ghost" id="btn-home">返回</button></div>`;
    $('#btn-again').onclick = () => startCreate();
    $('#btn-home').onclick = () => renderTitle();
    show('ending');
  }

  G.UI = { renderTitle, startCreate };
  renderTitle();
})();
