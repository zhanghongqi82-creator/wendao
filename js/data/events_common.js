/* 通用修行事件：任意种族踏入仙途后 */
(function () {
  const G = window.G, A = G.add, ev = (e) => G.EVENTS.push(e);
  const D = (s) => s.dao && s.age >= 10;

  ev({ id: 'fangshi', once: false, cd: 12, cond: (s) => D(s) && s.realm >= 1 && s.race !== '器灵',
    text: '你来到一处坊市。摊位上琳琅满目，叫卖声此起彼伏。',
    choices: [
      { t: '买一枚破境丹（100灵石）', if: (s) => s.stones >= 100, do: (s) => { s.btTemp += 0.1; return '丹药入手温润。' + A(s, { stones: -100 }) + ' <i class="fx">〔下次突破成算+10%〕</i>'; } },
      { t: '买一卷功法残篇（60灵石）', if: (s) => s.stones >= 60, do: (s) => { if (G.has(s, 'canpian')) return '翻了几页，都是你已经会的东西。' + A(s, { stones: -60, wu: 1 }); G.flag(s, 'canpian'); s.gainMult *= 1.08; return '残篇虽缺了一角，却补上了你功法中的一处疏漏。' + A(s, { stones: -60 }) + ' <i class="fx">〔修炼速度+8%〕</i>'; } },
      { t: '在旧货摊上碰碰运气', do: (s) => G.roll(s, 0.25) ? '你花三块灵石买下一只破陶罐，罐底竟刻着一篇上古吐纳法。' + A(s, { stones: -3, cult: G.cultPct(s, 0.25) }) : '你买了一堆破烂。' + A(s, { stones: -3 }) },
      { t: '接一份猎妖悬赏', do: (s) => G.roll(s, 0.6, 'gen') ? '你带回了妖兽的獠牙。' + A(s, { stones: 40 + s.realm * 30 }) : '妖兽比悬赏上写的厉害得多，你负伤而归。' + A(s, { gen: -1 }) },
    ] });

  ev({ id: 'jiexiu', once: false, cd: 40, cond: (s) => D(s) && s.realm >= 1 && s.realm <= 4 && s.race !== '器灵', w: 1.2,
    text: '荒野古道上，三个蒙面劫修拦住了你的去路。「储物袋留下，人可以走。」',
    choices: [
      { t: '拔剑迎战', do: (s) => {
        if (G.roll(s, 0.55, 'gen')) return '你斩了为首的那个，另外两个落荒而逃。他们的储物袋归你了。' + A(s, { stones: 50 + s.realm * 40, cult: G.cultPct(s, 0.05) });
        if (Math.random() < 0.06) return '你寡不敌众。' + G.die(s, '劫修之手', 'zhan');
        return '你身中数刀，拼死遁走，储物袋丢了。' + A(s, { stones: -Math.floor(s.stones * 0.6), gen: -1 });
      } },
      { t: '交出灵石', do: (s) => '你把储物袋扔了过去。修仙路上，活着最重要。' + A(s, { stones: -Math.floor(s.stones * 0.5), xin: 1 }) },
      { t: '施展遁术', do: (s) => G.roll(s, 0.5, 'yun') ? '你化作一道遁光，把他们甩得无影无踪。' : '遁术被一张禁空符打断，你挨了一刀才逃脱。' + A(s, { stones: -Math.floor(s.stones * 0.3) }) },
    ] });

  ev({ id: 'mijing', once: false, cd: 60, cond: (s) => D(s) && s.realm >= 2 && (s.race !== '器灵' || G.has(s, 'free')), w: 1.2,
    text: '一座上古秘境的入口在雷雨中显现。各方修士蜂拥而至。',
    choices: [
      { t: '直入核心', do: (s) => {
        if (G.roll(s, 0.4, 'yun')) return '你在秘境最深处找到一具坐化的古修遗骸，他的储物戒里留着一生所得。' + A(s, { cult: G.cultPct(s, 0.5), stones: 150 * s.realm });
        if (Math.random() < 0.06) return '秘境核心的禁制被触发，万道剑光落下。' + G.die(s, '秘境禁制', 'zhan');
        return '你被守护秘境的傀儡重创，只抢到一株灵草。' + A(s, { cult: G.cultPct(s, 0.1), gen: -1 });
      } },
      { t: '只在外围搜寻', do: (s) => '外围也有些不错的灵草。' + A(s, { cult: G.cultPct(s, 0.12), stones: 40 * s.realm }) },
      { t: '守在出口，黑吃黑', do: (s) => G.roll(s, 0.5, 'gen') ? '你劫下了一个满载而归的修士。' + A(s, { stones: 120 * s.realm, karma: -15 }) : '你劫错了人——那是太玄道宗的真传。你被打得半死。' + A(s, { gen: -1, karma: -5 }) },
    ] });

  ev({ id: 'dongfu', cond: (s) => D(s) && s.realm >= 1, w: 0.7,
    text: '你避雨时误入山腹，石壁上隐约有阵纹流转——这是一座古修洞府，禁制尚存。',
    choices: [
      { t: '破阵而入', do: (s) => G.roll(s, 0.5, 'wu') ? '你解开了最后一道禁制。洞府中，一卷玉简静静悬浮——是一部完整的上乘功法。' + (s.gainMult *= 1.15, '') + A(s, { wu: 1 }) + ' <i class="fx">〔修炼速度+15%〕</i>'
        : '阵法反噬，你被震出洞外，口吐鲜血。' + A(s, { gen: -1, life: -5 }) },
      { t: '在洞口叩拜后离去', do: (s) => '你磕了三个头。离开时，一枚玉符从洞中飞出，落在你掌心。' + A(s, { yun: 1, xin: 1 }) },
    ] });

  ev({ id: 'dunwu', once: false, cd: 20, cond: (s) => D(s) && s.realm >= 1, w: (s) => (G.has(s, 'dunwu') ? 2.5 : 0.6) + s.attrs.wu * 0.05,
    text: (s) => G.pick(['你看檐角落雨，一滴一滴，忽然想通了困扰你多年的一处关隘。', '你听了一夜松涛，天明时心中一片澄明。', '你在河边看渔夫撒网，网落网收，你忽然悟了。']),
    do: (s) => '顿悟。' + A(s, { cult: G.cultPct(s, 0.3) }) });

  ev({ id: 'lingchao', once: false, cd: 100, pri: 3, cond: (s) => D(s) && s.realm >= 1 && s.year % 120 === 0,
    text: '百二十年一度的灵潮来了。天地灵气如海潮倒灌，四海八荒的修士都在疯狂吐纳。各处秘境同时开启，宗门之间的争斗也一触即发。',
    choices: [
      { t: '闭关，借灵潮冲击修为', do: (s) => '你在灵潮中枯坐整年。' + A(s, { cult: G.cultPct(s, 0.6) }) },
      { t: '出关争夺秘境', do: (s) => G.roll(s, 0.5, 'gen') ? '你从三个宗门的围抢中夺下一枚天元果。' + A(s, { cult: G.cultPct(s, 0.4), stones: 200 * s.realm, yun: 1 }) : '你被卷入宗门混战，重伤而退。' + A(s, { cult: G.cultPct(s, 0.15), gen: -1 }) },
    ] });

  ev({ id: 'xinmo', once: false, cd: 90, cond: (s) => D(s) && s.realm >= 3, w: 0.8,
    text: '闭关第七日，你的识海里浮现出一个与你一模一样的人。它笑着说：「你修了这么多年，还不是一样要死？」',
    choices: [
      { t: '斩心魔', do: (s) => {
        if (G.roll(s, 0.55, 'xin')) return '你一剑斩下，心魔消散。道心更坚。' + A(s, { xin: 1, cult: G.cultPct(s, 0.15) });
        if (Math.random() < 0.1) return '你的剑刺空了。心魔从背后抱住了你。' + G.die(s, '心魔噬体', 'zouhuo');
        return '你与心魔缠斗七七四十九天，惨胜。' + A(s, { cult: -G.cultPct(s, 0.2), life: -10 });
      } },
      { t: '与它对坐论道', do: (s) => G.roll(s, 0.45, 'wu') ? '你们从生谈到死，从长生谈到无常。最后它不见了——或者说，它成了你。' + A(s, { wu: 2, xin: 1 }) : '你被它说动了。出关后很长一段时间，你都提不起修炼的心思。' + (s.gainMult *= 0.9, '') + A(s, { xin: -1 }) },
    ] });

  ev({ id: 'zouhuo', once: false, cd: 50, cond: (s) => D(s) && s.realm >= 2 && s.attrs.xin <= 5, w: 0.4,
    text: '修炼时你急于求成，灵气在经脉中逆冲而上。',
    do: (s) => G.roll(s, 0.5, 'xin') ? '你及时散功，保住了性命。' + A(s, { cult: -G.cultPct(s, 0.25) }) : '你七窍流血，昏迷了三个月。' + A(s, { cult: -G.cultPct(s, 0.4), life: -15, gen: -1 }) });

  ev({ id: 'jiucun', once: false, cd: 40, cond: (s) => D(s) && s.realm >= 1 && s.race !== '器灵',
    text: (s) => s.race === '妖族' ? '你路过一座凡人村落。一群被血气激得发狂的同类正在冲击村寨，凡人的哭喊声刺耳。' : '一头发狂的妖兽冲进了山下的村庄。房屋倒塌，哭声震天。',
    choices: [
      { t: '出手相救', do: (s) => G.roll(s, 0.6, 'gen') ? '你挡在村口，护下了全村百余口。村民们要为你立生祠。' + A(s, { karma: 20, mei: 1, cult: G.cultPct(s, 0.05) }) : '你救下了大半村民，自己也伤得不轻。' + A(s, { karma: 20, gen: -1 }) },
      { t: '与我无关', do: (s) => '你御风而过，没有回头。' + A(s, { karma: -10 }) },
    ] });

  ev({ id: 'moxiu_tucun', cond: (s) => D(s) && s.realm >= 2 && s.race !== '魔族', w: 0.7,
    text: '你撞见一个血河宗的魔修正在屠村炼血。血池里浮着数十具凡人尸首，他抬头看见了你，舔了舔嘴唇。',
    choices: [
      { t: '拼死阻止', do: (s) => {
        if (G.roll(s, 0.45, 'gen')) return '你斩了他，在血池边埋葬了那些凡人。' + A(s, { karma: 30, cult: G.cultPct(s, 0.2) });
        if (Math.random() < 0.3) return '他比你强得太多了。' + G.die(s, '血河宗魔修之手', 'zhan');
        return '你重伤逃走，那魔修放下一句话：「我记住你了。」' + A(s, { karma: 10, gen: -1 }) + G.flag(s, 'chou_xuehe');
      } },
      { t: '隐匿气息，悄悄离开', do: (s) => '你走出很远，耳边还回荡着那些惨叫。' + A(s, { xin: -1, karma: -10 }) },
    ] });

  ev({ id: 'tianji', cond: (s) => D(s) && s.realm >= 2, w: 0.6,
    text: '茶肆里，一个盲眼老者叫住了你：「天机阁，一卦十灵石。阁下想问什么？」',
    choices: [
      { t: '问前程', do: (s) => { s.btTemp += 0.05; return `老者掐指：「${s.attrs.xin >= 7 ? '道心可用，莫负此生。' : '心不定，劫难过。'}」` + A(s, { stones: -10 }) + ' <i class="fx">〔突破成算+5%〕</i>'; } },
      { t: '问仙路为何断绝', do: (s) => '老者的手停住了。良久，他压低声音：「不是断了……是有人不让人走。」说完他收起卦摊，再也没出现过。' + A(s, { stones: -10, wu: 1 }) + G.flag(s, 'xianlu1') },
    ] });

  ev({ id: 'xianlu2', cond: (s) => D(s) && G.has(s, 'xianlu1') && s.realm >= 5,
    text: '你在西漠古墟深处，找到了一截断裂的天柱残骸。一个披灰袍的人站在残骸前，似乎已经等了你很久。「我们是守天人。你问过天机阁的话——你真想知道答案？」',
    choices: [
      { t: '想', do: (s) => '「天外天不是仙界。」灰袍人说，「是一座牢笼的顶。三千七百年前飞升的那个人，回来封死了门。」他递给你一枚骨片：「渡劫之时，捏碎它。你会看见真相。」' + G.flag(s, 'xianlu2') + A(s, { xin: 2 }) },
      { t: '不想', do: (s) => '灰袍人点点头，化作一阵沙消散了。' + A(s, { xin: 1 }) },
    ] });

  ev({ id: 'mojie', cond: (s) => D(s) && s.realm >= 3, w: 0.5,
    text: '北冥魔渊封印崩裂。七魔君之一率百万魔军南下，北燕三城一夜陷落。中州各宗发出了诛魔令。',
    choices: [
      { t: '驰援北疆', if: (s) => s.race !== '魔族', do: (s) => {
        if (Math.random() < 0.08) return '你在城头死守了九天。' + G.die(s, '魔劫之战', 'zhan');
        return '你在北疆斩魔三年，魔军终于退去。你带回了一身伤和一枚诛魔令。' + A(s, { karma: 30, cult: G.cultPct(s, 0.35), stones: 300 });
      } },
      { t: '闭关不出', if: (s) => s.race !== '魔族', do: (s) => '你关上洞府的门，任外面天翻地覆。' + A(s, { karma: -10, cult: G.cultPct(s, 0.15) }) },
      { t: '随魔君南下', if: (s) => s.race === '魔族', do: (s) => G.roll(s, 0.6, 'gen') ? '你第一次踏上中州的土地。灵气刺痛你的皮肤，可阳光真暖。' + A(s, { cult: G.cultPct(s, 0.4), stones: 200 }) + G.flag(s, 'renjian') : '你在第一场仗里就被太玄的剑阵绞碎了。' + G.die(s, '魔劫之战', 'zhan') },
      { t: '拒绝参战', if: (s) => s.race === '魔族', do: (s) => '你没有去。你听说，去的同族十不存一。' + A(s, { xin: 2 }) },
    ] });

  ev({ id: 'renyao', cond: (s) => D(s) && s.realm >= 3, w: 0.5,
    text: '东海龙宫与大胤王朝的千年盟约破裂了。镇妖司屠了东海三座妖岛，龙宫以海啸淹没了两座沿海州府。人妖大战，一触即发。',
    choices: [
      { t: '助人族', do: (s) => (s.race === '妖族' ? '你站在了人族一边，从此被同族视为叛徒。' + A(s, { karma: -10 }) + G.join(s, '大胤王朝') : '你随镇妖司出海，斩妖无数。') + A(s, { cult: G.cultPct(s, 0.25), stones: 200 }) },
      { t: '助妖族', do: (s) => (s.race === '妖族' ? '你回到了同族身边。' : '你站在了妖族一边。人族修士骂你是「妖奴」。') + A(s, { cult: G.cultPct(s, 0.25) }) + G.flag(s, 'zhu_yao') },
      { t: '奔走调停', do: (s) => G.roll(s, 0.3, 'mei') ? '你在龙宫与太极殿之间往返九次，终于促成了停战。两族都记得你的名字。' + A(s, { karma: 40, mei: 2 }) : '没有人听你的。战争持续了二十年。' + A(s, { xin: 1 }) },
    ] });

  ev({ id: 'lingshou', cond: (s) => D(s) && s.realm >= 1 && s.race !== '器灵', w: (s) => (G.has(s, 'beast') ? 2 : 0.5),
    text: '一只浑身雪白的小兽跟了你三天，赶也赶不走。',
    choices: [
      { t: '收留它', do: (s) => '你给它取名「团子」。它很能吃，但每次你遇险，它都会第一个冲出来。' + A(s, { yun: 2 }) + G.flag(s, 'tuanzi') },
      { t: '赶走它', do: (s) => '它在山口蹲了很久，才转身离开。' },
    ] });

  ev({ id: 'liandan', once: false, cd: 10, cond: (s) => D(s) && G.has(s, 'dan') && s.realm >= 1,
    text: '你开炉炼丹。',
    do: (s) => G.roll(s, 0.6, 'wu') ? '一炉九转聚灵丹，成色上佳。你卖了一半，自己留一半。' + A(s, { stones: 80 * s.realm, cult: G.cultPct(s, 0.1) }) : '火候差了一分，一炉废丹。' });

  ev({ id: 'shoutu', cond: (s) => D(s) && s.realm >= 4,
    text: '一个衣衫褴褛的少年跪在你洞府外，已经跪了七天七夜。',
    choices: [
      { t: '收他为徒', do: (s) => '你把毕生所学倾囊相授。看着他一点点长大，你忽然明白了当年师父看你的眼神。' + A(s, { xin: 1, mei: 1 }) + G.flag(s, 'tudi') },
      { t: '让他回去', do: (s) => '「仙路太苦，回去吧。」少年哭着下山了。' },
    ] });

  ev({ id: 'tudi_pan', cond: (s) => G.has(s, 'tudi') && s.realm >= 4, w: 0.6,
    text: '你的徒弟出师了。可你听说，他投靠了血河宗。某夜，他回到洞府，跪在你面前：「师父，我是来取您的金丹的。」',
    choices: [
      { t: '清理门户', do: (s) => '你废了他的修为，把他扔下了山。那一夜，你枯坐到天明。' + A(s, { xin: 2 }) },
      { t: '问他为什么', do: (s) => G.roll(s, 0.5, 'mei') ? '他哭了。他说血河宗抓了他的妹妹。你陪他杀上血河宗，把人救了回来。' + A(s, { karma: 20, mei: 1 }) : '他没有回答，只是出了手。你挡住了，心却凉透了。' + A(s, { gen: -1, xin: 1 }) },
    ] });

  ev({ id: 'shouyuan_jiang', pri: 2, cond: (s) => D(s) && s.realm >= 1 && s.lifespan - s.age === 5,
    text: '你感到寿元将尽。鬓边的白发怎么也压不住了。',
    choices: [
      { t: '闭死关，做最后一搏', do: (s) => { s.btTemp += 0.1; return '你封死了洞府的门。' + A(s, { cult: G.cultPct(s, 0.4) }); } },
      { t: '出山，再看一眼人间', do: (s) => '你走过年少时去过的地方。村口的槐树还在，认识你的人都不在了。' + A(s, { xin: 3 }) + G.flag(s, 'kanjin') },
    ] });

  ev({ id: 'chou_xuehe', cond: (s) => G.has(s, 'chou_xuehe') && s.realm >= 2, w: 1,
    text: '当年那个血河宗魔修找上门来了。他的修为又精进了。',
    choices: [
      { t: '死战', do: (s) => G.roll(s, 0.5, 'gen') ? '这一次，你赢了。' + A(s, { karma: 20, cult: G.cultPct(s, 0.25) }) : Math.random() < 0.4 ? G.die(s, '血河宗魔修之手', 'zhan') : '你又一次逃了。' + A(s, { gen: -1 }) + G.flag(s, 'chou_xuehe') },
      { t: '远遁千里', do: (s) => '你舍弃洞府，远走他乡。' + A(s, { stones: -Math.floor(s.stones * 0.3) }) },
    ] });
})();
