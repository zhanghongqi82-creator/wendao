/* 天赋：rare 1白 2蓝 3紫 4金 */
(function () {
  const G = window.G;
  const T = (id, name, rare, desc, apply, race) => ({ id, name, rare, desc, apply, race });
  G.TALENTS = [
    T('shenli', '天生神力', 1, '根骨+1', (s) => { s.attrs.gen += 1; }),
    T('congming', '聪慧', 1, '悟性+1', (s) => { s.attrs.wu += 1; }),
    T('yinren', '隐忍', 1, '心性+1', (s) => { s.attrs.xin += 1; }),
    T('xiaofu', '小福星', 1, '气运+1', (s) => { s.attrs.yun += 1; }),
    T('qingxiu', '眉目清秀', 1, '魅力+1', (s) => { s.attrs.mei += 1; }),
    T('jiacai', '家底殷实', 1, '初始灵石+120', (s) => { s.stones += 120; }),
    T('tiruo', '体弱多病', 1, '根骨-2，悟性+2', (s) => { s.attrs.gen = Math.max(0, s.attrs.gen - 2); s.attrs.wu += 2; }),
    T('xinmo', '心魔缠身', 1, '心性-2，修炼速度+20%', (s) => { s.attrs.xin = Math.max(0, s.attrs.xin - 2); s.gainMult *= 1.2; }),
    T('duanming', '短命相', 1, '寿元-20，悟性+3', (s) => { s.lifeBonus -= 20; s.attrs.wu += 3; }),
    T('guoji', '过目不忘', 2, '悟性+2', (s) => { s.attrs.wu += 2; }),
    T('fuyuan', '福缘深厚', 2, '气运+2', (s) => { s.attrs.yun += 2; }),
    T('qingcheng', '倾城之姿', 2, '魅力+3', (s) => { s.attrs.mei += 3; }),
    T('changshou', '长寿之相', 2, '寿元+30', (s) => { s.lifeBonus += 30; }),
    T('kuangren', '修炼狂人', 2, '修炼速度+25%', (s) => { s.gainMult *= 1.25; }),
    T('shafa', '杀伐果断', 2, '根骨+1，心性+1', (s) => { s.attrs.gen += 1; s.attrs.xin += 1; }),
    T('puti', '菩提心', 2, '心性+1，天生善缘', (s) => { s.attrs.xin += 1; s.karma += 20; }),
    T('duoqing', '多情种', 2, '魅力+2，结缘更易（情缘获得+50%）', (s) => { s.attrs.mei += 2; s.affMult *= 1.5; }),
    T('lengxin', '冷心冷情', 2, '心性+2，结缘更难（情缘获得-40%）', (s) => { s.attrs.xin += 2; s.affMult *= 0.6; }),
    T('guxing', '天煞孤星', 2, '气运-1，修炼速度+15%', (s) => { s.attrs.yun = Math.max(0, s.attrs.yun - 1); s.gainMult *= 1.15; }),
    T('lingshou', '灵兽亲和', 2, '更易遇见与收服灵兽；妖族对你少些敌意', (s) => { G.flag(s, 'beast'); }),
    T('jiangu', '剑骨天成', 3, '根骨+2，可入天剑阁', (s) => { s.attrs.gen += 2; G.flag(s, 'jiangu'); }),
    T('daoxin', '道心坚定', 3, '心性+3', (s) => { s.attrs.xin += 3; }),
    T('dandao', '丹道奇才', 3, '可炼丹换取灵石与丹药', (s) => { G.flag(s, 'dan'); s.attrs.wu += 1; }),
    T('dunwu', '顿悟之体', 3, '更容易顿悟', (s) => { G.flag(s, 'dunwu'); }),
    T('tiandu', '天妒英才', 3, '悟性+4，寿元减两成', (s) => { s.attrs.wu += 4; s.lifeMult *= 0.8; }),
    T('qianshi', '前世残忆', 3, '悟性+1，心性+1，偶尔梦见前世', (s) => { s.attrs.wu += 1; s.attrs.xin += 1; G.flag(s, 'qianshi'); }),
    T('wugou', '无垢道体', 4, '每次突破成算+10%', (s) => { s.btBonus += 0.1; }),
    T('qiyun', '气运之子', 4, '气运+5', (s) => { s.attrs.yun += 5; }),
    T('nitian', '逆天改命', 4, '气运+3，突破成算+5%', (s) => { s.attrs.yun += 3; s.btBonus += 0.05; }),
    T('tianling', '天灵根', 4, '灵根必为天灵根', (s) => { s.root = 2; s.rootName = '天灵根'; }, '人族'),
    T('bianyi', '灵根变异', 3, '灵根资质提升五成（无灵根者觉醒杂灵根）', (s) => { s.root = s.root ? s.root * 1.5 : 0.6; if (s.rootName === '无灵根') s.rootName = '变异杂灵根'; else s.rootName = '变异' + s.rootName; }, '人族'),
    T('fanzu', '血脉返祖', 4, '血脉之力提升四成', (s) => { s.root *= 1.4; s.rootName = '返祖' + s.rootName; }, '妖族'),
    T('kaizhi', '早开灵智', 2, '悟性+2', (s) => { s.attrs.wu += 2; }, '妖族'),
    T('moxin', '魔心通明', 3, '心性+3，不易被杀意吞噬', (s) => { s.attrs.xin += 3; G.flag(s, 'moxin'); }, '魔族'),
    T('shiling', '嗜灵', 2, '能在灵气中存活，不受侵蚀', (s) => { G.flag(s, 'shiling'); }, '魔族'),
    T('qihun', '器魂不灭', 3, '寿元+200', (s) => { s.lifeBonus += 200; }, '器灵'),
    T('shenbing', '神兵之胚', 4, '修炼速度+40%', (s) => { s.gainMult *= 1.4; }, '器灵'),
  ];
  G.RARE_NAME = ['', '凡', '良', '珍', '绝'];
  G.drawTalents = (race, n) => {
    const pool = G.TALENTS.filter((t) => !t.race || t.race === race);
    const out = []; const left = pool.slice();
    while (out.length < n && left.length) {
      const t = G.wpick(left, (x) => [0, 10, 6, 3, 1][x.rare]);
      out.push(t); left.splice(left.indexOf(t), 1);
    }
    return out;
  };
})();
