/* 种族与出身 */
(function () {
  const G = window.G;

  G.RACES = {
    人族: {
      desc: '万族之中天赋最平庸，悟性却最高。擅长「法」与「器」，占据中州九成灵脉。',
      realms: ['凡人', '练气', '筑基', '金丹', '元婴', '化神', '渡劫', '飞升'],
      base: { gen: 3, wu: 4, xin: 3, yun: 3, mei: 3 }, lifeMult: 1, daoFromBirth: false,
      rollRoot(s) {
        const r = G.wpick([
          ['天灵根', 2.0, 4], ['双灵根', 1.5, 18], ['三灵根', 1.0, 38], ['杂灵根', 0.6, 28], ['无灵根', 0, 12],
        ], (x) => x[2]);
        s.rootName = r[0]; s.root = r[1];
      },
    },
    妖族: {
      desc: '开灵智的禽兽，生于万妖山海。以血脉为尊，血脉越纯上限越高，却越难化形。',
      realms: ['开灵', '炼妖', '化形', '妖丹', '妖王', '妖皇', '妖圣', '化真'],
      base: { gen: 4, wu: 2, xin: 3, yun: 3, mei: 3 }, lifeMult: 1.5, cultMult: 0.96, daoFromBirth: true,
      bloods: {
        long: { name: '龙族', root: 1.25, lifeMult: 1.35, attrs: { gen: 3 }, faction: '东海龙宫', desc: '万妖之首。根骨极高，寿元极长，化形极难。亲水、雷。' },
        feng: { name: '凤族', root: 1.15, lifeMult: 1.4, attrs: { mei: 2 }, faction: '凤栖宫', desc: '与龙并尊。火之亲和，陨落时可涅槃重生一次。' },
        lang: { name: '狼族', root: 1.18, lifeMult: 1.3, attrs: { gen: 2, xin: 1 }, faction: '苍狼部', desc: '群居好战，重血亲。月夜修炼更快。' },
        he: { name: '鹤族', root: 1.18, lifeMult: 1.35, attrs: { xin: 2 }, faction: '九霄羽族', desc: '羽族中最清贵的一支。寿长，性情平和，遁速极快。' },
        xiong: { name: '熊族', root: 1.1, lifeMult: 1.4, attrs: { gen: 4, wu: -1 }, faction: '黑山熊王寨', desc: '力大体坚，憨直少谋。肉身成圣之路。' },
        she: { name: '蛇族', root: 1.22, lifeMult: 1.3, attrs: { wu: 1 }, faction: '万蛇窟', desc: '阴冷善谋。可走「化蛟、化龙」之路。' },
        hu: { name: '狐族', root: 1.25, lifeMult: 1.3, attrs: { mei: 4 }, faction: '青丘', desc: '幻术魅惑之族。尾数即境界，情劫最难。' },
      },
    },
    魔族: {
      desc: '上古被天道遗弃的一族，以魔气为生。在灵气中缓缓衰亡，渴望重回中州。',
      realms: ['魔胎', '魔卒', '魔将', '魔帅', '魔王', '魔尊', '魔君', '魔神'],
      base: { gen: 4, wu: 3, xin: 2, yun: 3, mei: 3 }, lifeMult: 1.2, cultMult: 1.25, daoFromBirth: true, root: 1.3, rootName: '魔种',
    },
    器灵: {
      desc: '上古法宝诞生的灵智。本体不毁则不灭，须认主方能离开原地。',
      realms: ['器胚', '法器', '灵宝', '法宝', '通灵法宝', '道器', '半仙器', '仙器'],
      base: { gen: 3, wu: 3, xin: 4, yun: 3, mei: 2 }, lifeMult: 1.5, daoFromBirth: true, root: 0.9, cultMult: 1.15, rootName: '器魂',
    },
  };

  const O = (o) => o;
  G.ORIGINS = [
    // —— 人族 ——
    O({ id: 'nong', race: '人族', name: '农家子', desc: '生在青石村的佃农之家，四季耕作，衣食勉强。', attrs: { gen: 1 },
      birth: '你出生在青石村一户佃农家中。那夜下了一场大雨，父亲说是好兆头。' }),
    O({ id: 'shuxiang', race: '人族', name: '书香门第', desc: '父亲是落第秀才，家中藏书千卷。', attrs: { wu: 2 },
      birth: '你出生在临江城一户读书人家。父亲抱着你，给你取名「{name}」。' }),
    O({ id: 'qier', race: '人族', name: '乞儿', desc: '不知父母，在城隍庙里长大。', attrs: { xin: 2, yun: 1, gen: -1 },
      birth: '你被人丢在城隍庙的供桌下，一个瞎眼老乞丐收养了你。', apply: (s) => G.flag(s, 'qier') }),
    O({ id: 'jiangmen', race: '人族', name: '北燕将门', desc: '北燕边军世家，三代戍守魔渊防线。', attrs: { gen: 2, xin: 1 },
      birth: '你生于北燕边城。父亲是守关校尉，城外就是终年不散的魔雾。', apply: (s) => G.flag(s, 'jiangmen') }),
    O({ id: 'huang', race: '人族', name: '大胤宗室', desc: '皇族旁支，锦衣玉食，却也身在漩涡之中。', attrs: { mei: 1, yun: 1 },
      birth: '你生在大胤京城一座王府里，是宗室旁支的子嗣。', apply: (s) => { s.stones += 80; G.flag(s, 'huang'); } }),
    O({ id: 'yun_di', race: '人族', name: '云氏嫡子', desc: '中州第一长生世家的嫡系血脉。资源丰厚，期望也重。', attrs: { wu: 1, mei: 1 },
      birth: '你出生在云氏祖宅。族老亲自为你点了眉心朱砂。', apply: (s) => { s.stones += 150; s.faction = '云氏'; G.flag(s, 'yun'); G.flag(s, 'yun_di'); } }),
    O({ id: 'yun_shu', race: '人族', name: '云氏庶子', desc: '同是云氏血脉，却是婢女所出。', attrs: { xin: 2 },
      birth: '你出生在云氏偏院。母亲只是个婢女，族谱上你的名字写得很小。', apply: (s) => { s.faction = '云氏'; G.flag(s, 'yun'); G.flag(s, 'yun_shu'); } }),
    O({ id: 'yigu', race: '人族', name: '宗门遗孤', desc: '青阳宗一夜覆灭，你是唯一被救出的婴孩。', attrs: { yun: 1, xin: 1 }, w: 0.6,
      birth: '你出生那夜，青阳宗满门被屠。一位重伤的师叔抱着你逃出火海，把你托付给山下的猎户。', apply: (s) => G.flag(s, 'yigu') }),
    // —— 妖族 ——
    O({ id: 'shanye', race: '妖族', name: '山野生灵', desc: '生于深山，无族无主，自在也孤独。', attrs: { yun: 1 },
      birth: '你在一个落雪的冬天出生于深山。母亲在第二年春天没有回来。' }),
    O({ id: 'zu', race: '妖族', name: '族中幼崽', desc: '生在族群之中，受长辈庇护，也受族规约束。', attrs: { gen: 1 },
      birth: '你在{blood}的族地中破壳/降生，长老说你血脉尚可。', apply: (s) => { s.faction = G.RACES.妖族.bloods[s.blood].faction; } }),
    O({ id: 'yangchong', race: '妖族', name: '人间灵宠', desc: '幼时被人族修士捉去豢养。', attrs: { mei: 1, wu: 1 },
      birth: '你还没睁眼，就被一个人族修士从窝里捉走，关进了笼子。', apply: (s) => G.flag(s, 'pet') }),
    O({ id: 'longpang', race: '妖族', blood: 'long', name: '龙宫旁支', desc: '龙族旁系，血脉被正统所轻。', attrs: { xin: 1 },
      birth: '你是东海龙宫的旁支幼龙，生在偏殿的暗礁里。', apply: (s) => { s.faction = '东海龙宫'; } }),
    // —— 魔族 ——
    O({ id: 'guizhou', race: '魔族', name: '魔渊贵胄', desc: '七魔君麾下大族之后，生来便有魔奴伺候。', attrs: { gen: 1, mei: 1 },
      birth: '你生在魔渊第三域的黑曜宫殿中。', apply: (s) => { s.stones += 100; s.faction = '魔渊'; } }),
    O({ id: 'nuli', race: '魔族', name: '魔裔奴隶', desc: '血脉混杂，生来为奴。', attrs: { xin: 2, gen: 1 },
      birth: '你生在魔渊的奴隶营里。你母亲用最后一口魔气护住了你。', apply: (s) => { s.faction = '魔渊'; G.flag(s, 'nuli'); } }),
    O({ id: 'qiying', race: '魔族', name: '人间魔婴', desc: '被遗弃在中州的魔族婴孩，由凡人养大。', attrs: { mei: 1, xin: 1 },
      birth: '你被遗弃在中州一处山村外，一对没有孩子的老夫妇捡到了你。他们没看见你额上一闪而过的魔纹。', apply: (s) => { G.flag(s, 'renjian'); } }),
    // —— 器灵 ——
    O({ id: 'gujian', race: '器灵', name: '古墓残剑', desc: '一柄断剑，在上古战场的墓中埋了万年。', attrs: { gen: 2 },
      birth: '你醒来时，四周一片漆黑。你是一柄断剑，插在一具早已化为白骨的手中。', apply: (s) => G.flag(s, 'jian') }),
    O({ id: 'zhenpai', race: '器灵', name: '镇派之宝', desc: '太玄道宗藏经阁中的一方镇纸。', attrs: { wu: 2 },
      birth: '你在太玄道宗藏经阁的檀木案上醒来。你是一方青玉镇纸，压着一卷无人能解的古经。', apply: (s) => { s.faction = '太玄道宗'; G.flag(s, 'zhenzhi'); } }),
    O({ id: 'tongjing', race: '器灵', name: '家传铜镜', desc: '凡人家中代代相传的一面铜镜。', attrs: { mei: 2 },
      birth: '你是一面铜镜，挂在凡人人家的妆台前。你醒来时，看见一个少女在对你梳头。', apply: (s) => G.flag(s, 'jing') }),
    O({ id: 'moqi', race: '器灵', name: '封印魔器', desc: '上古魔兵，被镇压在锁妖塔下。', attrs: { gen: 3, xin: -1 },
      birth: '你在锁链的叮当声中醒来。九道封印压着你——你是一柄饮过千万人血的魔刀。', apply: (s) => { G.flag(s, 'moqi'); s.karma -= 20; } }),
  ];
})();
