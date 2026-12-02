/* 旧事件的显式兼容标签。新事件直接声明同一套元数据。最后加载。 */
(function () {
  const G = window.G;
  const assign = (ids, data) => ids.split(' ').forEach(id => {
    const e = G.EVENTS.find(e => e.id === id);
    if (!e) throw new Error('未知事件：' + id);
    Object.assign(e, data);
  });
  const legacy = G.EVENTS.filter(e => !e.authored);
  const solitary = new Set('qianshi_meng dunwu lingchao xinmo zouhuo shouyuan_jiang lang_yue hu_wei he_ming'.split(' '));
  for (const e of legacy) {
    e.major = !!e.key;
    e.social = !/^(qi_|yao_|mo_(shengcun|nuli|renjian|qiying|mojun|xiedao)|lang_|hu_wei|xiong_|he_|feng_|she_)/.test(e.id) && !solitary.has(e.id);
    if (/^(tx_|dy_)/.test(e.id)) Object.assign(e, { faction: e.id.startsWith('tx_') ? '太玄道宗' : '大胤王朝', story: true, chain: e.id.split('_')[0], cultivator: true });
    if (/^yun_(dishu|laozu|duoshe|lianyin)/.test(e.id)) Object.assign(e, { faction: '云氏', requiresNot: ['yun_hunted'], story: true, chain: 'yun' });
    const m = e.id.match(/^(jian|huang|hu|mo)_\d+$/);
    if (m) Object.assign(e, { character: m[1], chain: 'rel_' + m[1], story: true, major: true, social: true, cultivator: true, requiresNot: [m[1] + '_skip', ...(m[1] === 'hu' ? ['hu_mai'] : [])] });
    if (m && +e.id.split('_')[1] >= 3 && +e.id.split('_')[1] <= 5) e.after = [m[1] + '_' + (+e.id.split('_')[1] - 1)];
    if (/^g_/.test(e.id)) Object.assign(e, { social: true, group: 'romance_gen', groupCd: 5, requiresNot: ['partner_dead', 'lianyin', 'fan_hun'], cultivator: true });
  }
  assign('yao_yaodan yao_zhenyao', { maxTimes: 3 });
  assign('jiexiu', { maxTimes: 6 });
  assign('mijing', { maxTimes: 6 });
  assign('xinmo', { maxTimes: 4 });
  assign('jiexiu yao_yaodan yao_zhenyao chou_xuehe g_shang mo_2 hu_4 jian_7 mo_6 huang_3', { group: 'ambush', groupCd: 12, major: true });
  assign('fangshi tianji mo_1 huang_1', { humanWorld: true, social: true });
  assign('dongfu mijing jiucun moxiu_tucun liandan shoutu tudi_pan renyao mojie', { social: true, cultivator: true });
  assign('yao_yaodan', { condExtra: s => s.realm === 3 });
  assign('long_xuemai', { condExtra: s => G.canJoin(s, '东海龙宫') });
  assign('lang_qianxi', { faction: '苍狼部' });
  assign('xiong_bili', { faction: '黑山熊王寨' });
  assign('huang_7', { after: ['huang_6'] });
  assign('huang_5', { condExtra: s => G.canJoin(s, '大胤王朝') });
  assign('mo_qiying', { condExtra: s => s.origin === 'qiying' });
  assign('xinmo g_qingjie', { condExtra: s => s.race !== '魔族' });
  assign('xianlu2 tianji', { story: true, chain: 'xianlu' });
  assign('shoutu tudi_pan', { story: true, chain: 'tudi', chainGap: 15 });
  assign('yun_lianyin fan_hunshi', { condExtra: s => !s.partner && !s.flags.lianyin && !s.flags.fan_hun });
  assign('yao_huizu', { condExtra: s => G.canJoin(s, G.RACES.妖族.bloods[s.blood].faction) });
  assign('mo_mojun', { condExtra: s => G.canJoin(s, '赤魇魔域') && !s.departed['魔渊'], humanWorld: false });
  assign('qi_dengdai qi_renzhu qi_zhusi qi_duoshe qi_xiufu qi_jiyi', { requiresNot: ['free'] });
  assign('g_zisi', { condExtra: s => s.race !== '器灵' && s.partner !== 'sword' });
  assign('g_qianshi', { condExtra: s => !G.rejected(s, G.meta.lastPartner) && !s.flags.lianyin && !s.flags.fan_hun });
  assign('jian_1', { requiresNot: ['tx_pan'] });
  const byId = id => G.EVENTS.find(e => e.id === id);
  byId('fangshi').choices[2].if = s => s.stones >= 3;
  assign('tianji', { condExtra: s => s.stones >= 10 });
  const oldDunwu = byId('dunwu').text;
  byId('dunwu').text = s => s.race === '器灵' && !s.flags.free ? '雨水落在器身上，一滴一滴。你终于听懂了裂纹深处的回声。' : oldDunwu(s);
  const oldAge = byId('shouyuan_jiang');
  oldAge.text = s => s.race === '器灵' && !s.flags.free ? '器身上最后一道铭文渐渐暗淡。你知道留给自己的岁月已经不多。' : '你感到寿元将尽。鬓边的白发怎么也压不住了。';
  oldAge.choices[1].if = s => G.social(s);
  byId('lingchao').choices[1].if = s => G.social(s);
  for (const e of G.EVENTS) {
    if (e.social && !e.character && !/^(g_|fan_|zhuazhou|sishu|luoshui|qier_|jiangmen_|yigu_|qianshi_)/.test(e.id)) e.humanWorld = true;
    if (e.condExtra) { const old = e.cond; e.cond = s => (!old || old(s)) && e.condExtra(s); }
  }
})();
