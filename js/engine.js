/* 问道一生 · 核心引擎 */
(function () {
  const G = (window.G = window.G || {});
  G.EVENTS = [];
  G.CHARS = {};
  G.ATTR = { gen: '根骨', wu: '悟性', xin: '心性', yun: '气运', mei: '魅力' };

  // ---------- 工具 ----------
  G.rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  G.pick = (a) => a[Math.floor(Math.random() * a.length)];
  G.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  G.shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  G.wpick = (items, wf) => {
    let tot = 0; const ws = items.map((i) => { const w = Math.max(0, wf(i) || 0); tot += w; return w; });
    if (!tot) return null; let r = Math.random() * tot;
    for (let i = 0; i < items.length; i++) { r -= ws[i]; if (r <= 0) return items[i]; }
    return items[items.length - 1];
  };

  // ---------- 境界 ----------
  const NEED = [30, 100, 320, 1000, 3000, 9000, 40000];
  const LIFE = [80, 120, 250, 500, 1000, 2000, 3000, 99999];
  const BT = [0.92, 0.78, 0.62, 0.5, 0.4, 0.32, 0.24];
  G.need = s => NEED[s.realm] * (s.realm === 6 ? ({'人族':1, '妖族':1.4, '魔族':1.2, '器灵':1}[s.race]) : 1);
  G.NEED = NEED; G.LIFE = LIFE;
  G.realmName = (s, i = s.realm) => G.RACES[s.race].realms[i];
  G.recalcLife = (s) => { s.lifespan = Math.max(1, Math.floor(LIFE[s.realm] * s.lifeMult) + s.lifeBonus); };

  // ---------- 新的一生 ----------
  G.newLife = function (o) {
    const race = G.RACES[o.race];
    const s = {
      name: o.name, gender: o.gender, race: o.race, blood: o.blood || null, origin: o.origin,
      age: 0, realm: 0, cult: 0, dao: !!race.daoFromBirth, root: 1, rootName: '',
      stones: 0, karma: 0, attrs: Object.assign({}, o.attrs), flags: {}, seen: {}, rel: {},
      eventCounts: {}, groups: {}, chains: {}, lastStory: -999, majorYear: -1, pending: null, departed: {}, partner: null, faction: '无', talents: o.talents.slice(),
      gainMult: 1, btBonus: 0, btTemp: 0, affMult: 1, lifeMult: race.lifeMult, lifeBonus: 0,
      log: [], dead: false, endId: null, deathReason: '', year: G.rnd(0, 119),
    };
    if (o.blood) { const b = race.bloods[o.blood]; s.lifeMult = b.lifeMult; s.root = b.root; s.rootName = b.name + '血脉'; }
    else if (race.rollRoot) race.rollRoot(s);
    else { s.root = race.root; s.rootName = race.rootName; }
    const org = G.ORIGINS.find((x) => x.id === o.origin);
    if (org && org.apply) org.apply(s);
    s.talents.forEach((id) => { const t = G.TALENTS.find((x) => x.id === id); if (t && t.apply) t.apply(s); });
    G.recalcLife(s);
    return s;
  };

  // ---------- 文本 ----------
  G.cname = (s, id) => { const c = G.CHARS[id]; return s.gender === '男' ? c.names[1] : c.names[0]; };
  G.cta = (s) => (s.gender === '男' ? '她' : '他');
  G.fmt = function (s, str) {
    if (typeof str === 'function') str = str(s);
    if (!str) return '';
    return String(str)
      .replace(/\{n:(\w+)\}/g, (_, id) => G.cname(s, id === '__P' ? s.partner : id))
      .replace(/\{shao\}/g, s.gender === '男' ? '少女' : '少年')
      .replace(/\{t\}/g, G.cta(s))
      .replace(/\{realm\}/g, G.realmName(s))
      .replace(/\{name\}/g, s.name)
      .replace(/\{blood\}/g, s.blood ? G.RACES[s.race].bloods[s.blood].name : '')
      .replace(/\{faction\}/g, s.faction);
  };

  // ---------- 效果 ----------
  const LABEL = Object.assign({ cult: '修为', stones: '灵石', life: '寿元' }, G.ATTR);
  G.add = function (s, o) {
    const parts = [];
    for (const k in o) {
      let v = o[k];
      if (k === 'cult') { v = Math.round(v); s.cult = Math.max(0, s.cult + v); }
      else if (k === 'stones') s.stones = Math.max(0, s.stones + v);
      else if (k === 'karma') { s.karma += v; continue; }
      else if (k === 'life') { s.lifeBonus += v; G.recalcLife(s); }
      else if (k in G.ATTR) { const nv = G.clamp(s.attrs[k] + v, 0, 20); v = nv - s.attrs[k]; s.attrs[k] = nv; }
      if (LABEL[k] && v) parts.push(LABEL[k] + (v > 0 ? '+' : '') + v);
    }
    return parts.length ? ` <i class="fx">〔${parts.join(' · ')}〕</i>` : '';
  };
  // 按当前境界折算的修为奖励
  // 事件奖励折算为「若干年的正常修炼」，避免奖励随境界无限膨胀
  G.baseGain = (s) => (3 + Math.min(s.attrs.wu, 12)) * Math.max(s.root, 0.3) * 0.22 * Math.pow(1.15, s.realm) * s.gainMult * (G.RACES[s.race].cultMult || 1);
  G.cultPct = (s, p) => Math.max(1, Math.round(G.baseGain(s) * p * 18));
  G.chance = (s, p, attr) => G.clamp(p + (attr ? (s.attrs[attr] - 5) * 0.04 : 0) + (s.attrs.yun - 5) * 0.012, 0.03, 0.97);
  G.roll = (s, p, attr) => Math.random() < G.chance(s, p, attr);
  G.has = (s, f) => !!s.flags[f];
  G.flag = (s, f, v = 1) => { s.flags[f] = v; return ''; };
  G.factionBans = { '太玄道宗': ['tx_pan', 'zhengdao_di'], '大胤王朝': ['dy_pan'], '云氏': ['yun_hunted'], '魔渊': ['free_mo'] };
  G.canJoin = (s, f) => !s.departed[f] && !(G.factionBans[f] || []).some(k => s.flags[k]);
  G.join = (s, f) => {
    if (s.faction === f) return '';
    if (!G.canJoin(s, f)) return '旧日盟誓已断，此处再无你的席位。';
    const old = s.faction;
    if (!['无', '散修'].includes(old)) s.departed[old] = true;
    const offices = { '太玄道宗': ['waimen', 'neimen', 'zhenchuan', 'zhangjiao'], '大胤王朝': ['guoshi'], '云氏': ['yun_wait', 'jiazhu'] };
    if (old === '太玄道宗' && s.flags.zhangjiao) s.gainMult /= 0.85;
    (offices[old] || []).forEach(k => delete s.flags[k]);
    s.faction = f;
    return ` <i class="fx">〔势力：${f}〕</i>`;
  };
  G.enterDao = (s, faction) => { s.dao = true; if (faction) G.join(s, faction); return ' <i class="fx">〔踏入仙途〕</i>'; };
  G.die = function (s, reason, endId) {
    if (s.blood === 'feng' && !s.flags.niepan && !['old', 'shoutian', 'lunhui', 'butian'].includes(endId)) {
      s.flags.niepan = 1; s.cult = Math.floor(s.cult * 0.4);
      return '<br>——可就在此时，你骨血深处燃起一缕凤火。烈焰焚尽残躯，你于灰烬中涅槃重生。<i class="fx">〔涅槃·修为大损〕</i>';
    }
    s.dead = true; s.deathReason = reason; s.endId = endId; return '';
  };

  // ---------- 情缘 ----------
  G.STAGES = [[0, '陌路'], [10, '相识'], [30, '知交'], [50, '倾心'], [70, '结缘'], [85, '道侣'], [100, '同心']];
  G.stage = (aff, isPartner) => { if (isPartner) return aff >= 100 ? '同心' : '道侣'; let n = '陌路'; for (const [v, t] of G.STAGES) if (aff >= v && v < 85) n = t; return n; };
  G.rel = (s, id) => (s.rel[id] = s.rel[id] || { aff: 0, trust: 50, met: false, last: -99, end: false });
  G.love = function (s, id, n) {
    const r = G.rel(s, id); r.met = true; r.last = s.age;
    if (n > 0) n = Math.round(n * s.affMult);
    r.aff = G.clamp(r.aff + n, 0, 100);
    return n ? ` <i class="fx">〔${G.cname(s, id)} 情缘${n > 0 ? '+' : ''}${n}〕</i>` : '';
  };
  G.trust = (s, id, n) => { const r = G.rel(s, id); r.trust = G.clamp(r.trust + n, 0, 100); return ''; };
  G.endRel = (s, id) => { G.rel(s, id).end = true; return ''; };
  G.marry = (s, id) => { if (s.partner && s.partner !== id) return ''; s.partner = id; delete s.flags.partner_dead; const r = G.rel(s, id); r.aff = Math.max(r.aff, 85); r.since = s.age; return ` <i class="fx">〔与${G.cname(s, id)}结为道侣〕</i>`; };
  G.loseP = (s) => { if (s.partner) { s.flags.partner_dead = 1; G.endRel(s, s.partner); } delete s.flags.shuangxiu; return ''; };
  // 情缘链推进条件
  G.rc = (s, id, min, gap = 2) => {
    const r = s.rel[id];
    return !s.flags.partner_dead && !G.rejected(s, id) && !!r && r.met && !r.end && r.aff >= min && s.age - r.last >= Math.max(1, gap) && !(s.partner && s.partner !== id);
  };
  G.topRel = (s, min = 0) => {
    let best = null;
    for (const id in s.rel) { const r = s.rel[id]; if (r.met && !r.end && !G.rejected(s, id) && !(s.partner && s.partner !== id) && !(s.partner === id && s.flags.partner_dead) && r.aff >= min && (!best || r.aff > s.rel[best].aff)) best = id; }
    if (s.partner && !s.flags.partner_dead) return s.partner;
    return best;
  };

  // ---------- 修炼 ----------
  G.gain = function (s) {
    if (!s.dao || s.realm >= 7) return 0;
    let g = (3 + Math.min(s.attrs.wu, 12)) * s.root * 0.22 * Math.pow(1.15, s.realm) * s.gainMult * (G.RACES[s.race].cultMult || 1);
    if (s.flags.shuangxiu && s.partner && !s.flags.partner_dead) g *= 1.2;
    return Math.max(1, Math.round(g * (0.8 + Math.random() * 0.4) * 10) / 10);
  };

  G.btChance = (s) => G.clamp(BT[s.realm] + (s.attrs.xin - 5) * 0.025 + (s.attrs.yun - 5) * 0.01 + s.btBonus + s.btTemp
    + (s.partner && !s.flags.partner_dead ? 0.05 : 0) + (s.flags.tongxin ? 0.05 : 0) - Math.max(0, -s.karma) * 0.001, 0.05, 0.97);

  G.btEvent = function (s) {
    const i = s.realm, cur = G.realmName(s), next = G.realmName(s, i + 1);
    let text;
    if (i === 6) text = '天穹裂开一线，仙光自九天垂落。三千七百年来无人走通的那条路，此刻就在你头顶。飞升之劫，九死一生。';
    else if (s.race === '妖族' && i === 1) text = `妖力圆满，周身骨骼噼啪作响。化形之劫将至——过此劫，你便能化作人形。`;
    else if (i >= 2) text = `修为已至${cur}巅峰。你感到天地间雷云暗涌——欲成${next}，须渡天劫。`;
    else text = `修为已至${cur}圆满，${next}之关近在咫尺。`;
    const p = G.btChance(s);
    return {
      id: '__bt', bt: true, text,
      choices: [
        { t: `冲击${next}（成算约${Math.round(p * 100)}%）`, do: (s) => G.tryBt(s) },
        { t: '再稳固几年', if: (s) => !s.btWaited, do: (s) => { s.btWait = 3; s.btWaited = true; s.btTemp += 0.08; return '你压下突破的冲动，回头打磨根基。 <i class="fx">〔突破成算略升〕</i>'; } },
      ],
    };
  };

  G.tryBt = function (s) {
    const p = G.btChance(s), i = s.realm;
    s.btWaited = false; s.btTemp = 0;
    if (Math.random() < p) {
      s.cult -= G.need(s); s.realm++;
      if (s.realm === 7) { s.dead = true; s.endId = 'ascend'; return '仙光如瀑，将你托起。脚下山河渐小，三千七百年的断路，在你身后合拢。'; }
      G.recalcLife(s);
      const nm = G.realmName(s);
      const tail = s.race === '妖族' && s.realm === 2 ? '你第一次以人的模样，低头看见自己的手。' : i >= 2 ? '雷云散尽，' : '';
      return `${tail}你踏入「${nm}」之境。 <i class="fx">〔寿元 ${s.lifespan}〕</i>`;
    }
    if (i >= 2 && Math.random() < 0.08 + i * 0.03 - (s.attrs.xin - 5) * 0.01) {
      const t = '天雷落下，你肉身崩碎，神魂在雷光中寸寸消散。';
      return t + G.die(s, '渡劫失败', 'jie');
    }
    s.cult = Math.floor(s.cult * 0.6);
    const lose = Math.floor(LIFE[i] * s.lifeMult * 0.06);
    s.lifeBonus -= lose; G.recalcLife(s);
    return `突破失败。你经脉寸断，修为倒退，枯坐半年方才缓过来。 <i class="fx">〔寿元-${lose}〕</i>`;
  };

  // ---------- 回合 ----------
  const QUIET = {
    mortal: ['日子平淡地过去了。', '这一年风调雨顺，无甚大事。', '你帮家里干了一年的活。', '你又长高了一些。'],
    dao: ['你闭关修炼，修为渐长。', '吐纳天地灵气，一年弹指而过。', '你在洞府中参悟功法。', '山中无甲子，寒尽不知年。', '你外出游历一番，见了些人间烟火。'],
    yao: ['你在山林间吞吐月华。', '一年又一年，你的妖力缓缓积攒。', '你伏在洞中，听山风过林。'],
    mo: ['魔渊的黑风吹了一整年。', '你吞噬魔气，暗自修行。'],
    qi: ['你在黑暗中静静温养器魂。', '岁月在你的器身上落下一层薄锈。'],
  };
  G.quiet = (s) => G.pick(!s.dao ? QUIET.mortal : s.race === '妖族' ? QUIET.yao.concat(QUIET.dao.slice(0, 2)) : s.race === '魔族' ? QUIET.mo : s.race === '器灵' && !s.flags.free ? QUIET.qi : QUIET.dao);

  G.rejected = (s, id) => !!(s.flags[id + '_skip'] || (id === 'hu' && s.flags.hu_mai) || s.rel[id]?.end);
  G.social = (s) => (s.race !== '器灵' || s.flags.free) && (s.race !== '妖族' || s.realm >= 2);
  // excludes 与 requiresNot 均为禁止出现的状态标记；requires 为全部必需标记。
  G.eligible = (s, e) => {
    if (s.dead || (e.cond && !e.cond(s))) return false;
    const list = v => v ? (Array.isArray(v) ? v : [v]) : [];
    if (list(e.excludes).concat(list(e.requiresNot)).some(k => s.flags[k])) return false;
    if (list(e.requires).some(k => !s.flags[k])) return false;
    if (list(e.after).some(id => s.seen[id] === undefined)) return false;
    if (e.social && !G.social(s)) return false;
    if (e.cultivator && !s.dao) return false;
    if (e.humanWorld && s.race === '魔族' && !s.flags.renjian) return false;
    if (e.faction && (s.faction !== e.faction || !G.canJoin(s, e.faction))) return false;
    if (e.character && (s.flags.lianyin || s.flags.fan_hun || G.rejected(s, e.character) || (s.partner && s.partner !== e.character) || s.flags.partner_dead)) return false;
    if (e.major && s.majorYear === s.age) return false;
    if (e.story && s.age - s.lastStory < (e.storyGap ?? 3)) return false;
    if (e.chain && s.age - (s.chains[e.chain] ?? -999) < (e.chainGap ?? 2)) return false;
    if (list(e.group).some(k => s.age - (s.groups[k] ?? -999) < (e.groupCd ?? 6))) return false;
    return true;
  };
  G.available = (s) => G.EVENTS.filter(e => {
    if (e.maxTimes && (s.eventCounts[e.id] || 0) >= e.maxTimes) return false;
    const seen = s.seen[e.id];
    if (seen !== undefined && (e.once !== false || s.age - seen < (e.cd || 10))) return false;
    return G.eligible(s, e);
  });
  G.markEvent = (s, e) => {
    s.seen[e.id] = s.age;
    s.eventCounts[e.id] = (s.eventCounts[e.id] || 0) + 1;
    if (e.major) s.majorYear = s.age;
    if (e.story) s.lastStory = s.age;
    if (e.chain) s.chains[e.chain] = s.age;
    for (const k of (Array.isArray(e.group) ? e.group : e.group ? [e.group] : [])) s.groups[k] = s.age;
  };

  // 推进一年；返回 {lines:[{text,cls}], ev}
  G.step = function (s) {
    const lines = [];
    if (s.dead) return { lines };
    if (s.pending) return { lines, ev: s.pending };
    s.age++; s.year++;
    const g = G.gain(s); if (g) s.cult = Math.round((s.cult + g) * 10) / 10;
    if (s.age >= s.lifespan) {
      lines.push({ text: s.dao ? '大限已至。你盘坐洞府，感到生机如沙漏般流尽。' : '你老了。某个寻常的清晨，你没有再醒来。', cls: 'key' });
      G.die(s, '寿元耗尽', 'old'); return { lines };
    }
    if (s.btWait > 0) s.btWait--;
    if (s.dao && s.realm < 7 && s.cult >= G.need(s) && !(s.btWait > 0)) {
      const b = G.btEvent(s); b.choices = b.choices.filter((c) => !c.if || c.if(s)); s.majorYear = s.age; s.pending = b; return { lines, ev: b };
    }

    const cand = G.available(s);
    const pri = cand.filter((e) => e.pri);
    let ev = null;
    if (pri.length) { pri.sort((a, b) => b.pri - a.pri); ev = pri[0]; }
    else if (Math.random() < (s.age < 16 ? 0.55 : 0.72)) ev = G.wpick(cand, (e) => (typeof e.w === 'function' ? e.w(s) : e.w ?? 1));
    if (!ev) { lines.push({ text: G.quiet(s), cls: 'quiet' }); return { lines }; }
    G.markEvent(s, ev);
    const text = G.fmt(s, ev.text);
    const choices = (ev.choices || []).filter((c) => !c.if || c.if(s));
    if (!choices.length) {
      const res = ev.do ? G.fmt(s, ev.do(s)) : '';
      lines.push({ text: text + (res ? ' ' + res : ''), cls: ev.key ? 'key' : '' });
      return { lines };
    }
    s.pending = { id: ev.id, text, choices, bt: false };
    return { lines, ev: s.pending };
  };

  G.choose = function (s, ev, c) {
    if (s.dead || s.pending !== ev || !ev.choices.includes(c)) return '';
    s.pending = null;
    const res = G.fmt(s, c.do(s));
    return res;
  };

  // ---------- 结局 ----------
  G.resolveEnding = (s) => G.ENDINGS.find((e) => e.cond(s)) || G.ENDINGS[G.ENDINGS.length - 1];

  // ---------- 存档 ----------
  const KEY = 'wendao_meta_v1';
  G.meta = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (_) { return null; } })() || { points: 0, lives: 0, endings: {} };
  G.saveMeta = () => { try { localStorage.setItem(KEY, JSON.stringify(G.meta)); } catch (_) {} };
})();
