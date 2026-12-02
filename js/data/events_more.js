/* 扩充事件（第一批）：散修、万鬼门、血河宗、北燕、大胤、陆氏、姜氏、凡人、妖族、魔族、器灵、通用修行 */
(function () {
  const G = window.G, A = G.add, P = G.cultPct;
  const ev = (e) => G.EVENTS.push(Object.assign({ authored: true }, e));
  const H = (s) => s.race === '人族';
  const Y = (s) => s.race === '妖族';
  const M = (s) => s.race === '魔族';
  const Q = (s) => s.race === '器灵';
  const loose = (s) => ['无', '散修'].includes(s.faction);

  // ================= 散修 =================
  ev({ id: 'sx_lianmeng', social: true, humanWorld: true, cultivator: true, story: true, chain: 'sanxiu', chainGap: 6,
    cond: (s) => loose(s) && s.realm >= 1 && s.age >= 16,
    text: '散修联盟在落霞渡设了一间木棚，棚主杜三娘是个独臂女修。她说联盟没有宗规，只有一条：同道遇险，能帮就帮。',
    choices: [
      { t: '登记名册，交十块灵石会费', if: (s) => s.stones >= 10, do: (s) => '杜三娘在名册上写下你的名字，又塞给你一枚铜哨：「吹响了，附近的散修会来。」' + A(s, { stones: -10 }) + G.flag(s, 'sx_member') },
      { t: '独来独往惯了', do: (s) => '杜三娘也不强求，只说棚里的茶水不要钱。' },
    ] });

  ev({ id: 'sx_shaozi', social: true, cultivator: true, group: 'ambush', groupCd: 12, requires: ['sx_member'],
    cond: (s) => s.realm >= 1 && s.realm <= 4,
    text: '深夜，远处山谷传来三长一短的哨声——是散修联盟的求救信号。你的洞府离那里最近。',
    choices: [
      { t: '赶去救人', do: (s) => G.roll(s, 0.55, 'gen') ? '被困的是个筑基散修，被一头三阶妖狼堵在石缝里。你们联手斩了妖狼，他把狼丹分了你一半。' + A(s, { cult: P(s, 0.25), karma: 10 }) + G.flag(s, 'sx_en') : '你赶到时，那人已经死了。妖狼转过头来，你拼死才脱身。' + A(s, { gen: -1, karma: 5 }) },
      { t: '装作没听见', do: (s) => '哨声响了很久，后来停了。第二天杜三娘在名册上划掉了一个名字，看了你一眼，什么都没说。' + A(s, { karma: -10 }) + G.flag(s, 'sx_member', 0) },
    ] });

  ev({ id: 'sx_jiaoyi', social: true, humanWorld: true, cultivator: true,
    cond: (s) => loose(s) && s.realm >= 2,
    text: '一个散修拦住你，打开包袱：一截发黑的枯枝。「雷击木心，三百年的。我急着用钱给闺女买筑基丹，五十灵石就卖。」你看不出真假。',
    choices: [
      { t: '买下', if: (s) => s.stones >= 50, do: (s) => G.roll(s, 0.5, 'yun') ? '是真的。你用它炼了一柄雷木剑。' + A(s, { stones: -50, cult: P(s, 0.3), gen: 1 }) : '回去一验，是普通的焦木。可你后来在坊市又见到那个散修，他正牵着女儿买糖葫芦。你没有上前。' + A(s, { stones: -50, xin: 1 }) },
      { t: '不买', do: (s) => '他把包袱合上，去问下一个人。' },
    ] });

  ev({ id: 'sx_dongfu_zheng', social: true, cultivator: true, group: 'ambush', groupCd: 12,
    cond: (s) => loose(s) && s.realm >= 2,
    text: '你看中的一处灵眼洞府，被一个金丹散修抢先占了。他在洞口立了块牌子：「先到先得，不服来战。」',
    choices: [
      { t: '上门挑战', do: (s) => s.realm >= 3 && G.roll(s, 0.5, 'gen') ? '你赢了。他收拾东西走的时候说：「好好修，别浪费这口灵眼。」' + A(s, { cult: P(s, 0.4) }) : '你被一掌打出洞口，在山下躺了三天。' + A(s, { gen: -1, life: -3 }) },
      { t: '另寻他处', do: (s) => '你在更远的荒山里找到一处稍差的洞府。灵气薄些，但清净。' + A(s, { xin: 1 }) },
      { t: '提议合租，灵眼轮流用', do: (s) => G.roll(s, 0.5, 'mei') ? '他愣了一下，竟然答应了。此后几十年，你们成了隔着一道石门的邻居。' + A(s, { cult: P(s, 0.2) }) + G.flag(s, 'sx_linju') : '他冷笑一声，关上了洞门。' },
    ] });

  ev({ id: 'sx_linju_si', social: true, requires: ['sx_linju'], cultivator: true,
    cond: (s) => s.realm >= 3,
    text: '石门那边的邻居很久没有动静了。你推开门，他盘坐在灵眼旁，已经坐化。案上压着一张字条：「洞府归你。我那点家当，替我送到青萝镇给我娘，她要是不在了，就埋在她坟边。」',
    choices: [
      { t: '去青萝镇', do: (s) => '他娘早就不在了，坟头的草有一人高。你把他的储物袋埋在旁边，立了块碑。回来的路上，你第一次觉得长生是件很孤单的事。' + A(s, { xin: 2, karma: 15 }) },
      { t: '收下遗物，继续闭关', do: (s) => '储物袋里有三百灵石和半部功法。你收下了，那张字条压在了箱底。' + A(s, { stones: 300, cult: P(s, 0.2), karma: -10 }) },
    ] });

  // ================= 万鬼门 =================
  ev({ id: 'wg_zhaohun', social: true, humanWorld: true, cultivator: true,
    cond: (s) => s.realm >= 2 && s.race !== '器灵',
    text: '一个万鬼门的鬼修找上你，说能替你招来已故之人的魂魄说上一刻钟的话，代价是你十年寿元。',
    choices: [
      { t: '想见一个人', do: (s) => {
        const who = s.flags.partner_dead && s.partner ? '{n:__P}' : s.flags.yigu ? '素未谋面的生母' : s.flags.shi_laodao ? '当年的邋遢老道' : '幼时的玩伴';
        return `招魂幡下，${who}的影子出现了。你们说了什么，只有你们知道。一刻钟后，影子散了。` + A(s, { life: -10, xin: 2 });
      } },
      { t: '死者已矣', do: (s) => '鬼修收起招魂幡：「你比大多数人看得开。」' + A(s, { xin: 1 }) },
    ] });

  ev({ id: 'wg_shichao', cultivator: true, group: 'ambush', groupCd: 12,
    cond: (s) => s.realm >= 3 && G.social(s),
    text: '万鬼门的尸潮漫过了沧州三县。成千上万的行尸在月光下游荡，其中有你认识的面孔。',
    choices: [
      { t: '闯入尸潮，斩断控尸的阴幡', do: (s) => G.roll(s, 0.45, 'gen') ? '你斩断了阴幡。行尸一个个倒下，像终于可以睡了。' + A(s, { karma: 30, cult: P(s, 0.3) }) : Math.random() < 0.1 ? G.die(s, '万鬼门尸潮', 'zhan') : '阴气侵入经脉，你退了出来，在寒潭里泡了三个月才驱尽尸毒。' + A(s, { gen: -1, life: -10 }) },
      { t: '在外围设阵护住还活着的人', do: (s) => '你守住了一座小镇。三县，只救下了一座镇。' + A(s, { karma: 15, xin: 1 }) },
    ] });

  ev({ id: 'wg_guiqi', social: true, cultivator: true,
    cond: (s) => s.realm >= 3 && s.karma < -20,
    text: '万鬼门门主派人送来一封信：「阁下杀孽深重，与我门有缘。若肯入门，可修鬼道，不惧天劫。」',
    choices: [
      { t: '入万鬼门', if: (s) => s.race !== '魔族', do: (s) => '你在阴山之巅换上黑袍。从此你不再怕雷劫，却开始怕光。' + G.join(s, '万鬼门') + A(s, { cult: P(s, 0.5), life: 100 }) + (s.btBonus += 0.05, '') + G.flag(s, 'guidao') },
      { t: '撕了信', do: (s) => '你烧了那封信，却怎么也烧不掉心里那句「杀孽深重」。' + A(s, { xin: 1 }) },
    ] });

  // ================= 血河宗 =================
  ev({ id: 'xh_shenpan', social: true, cultivator: true, story: true, chain: 'xuehe', chainGap: 10,
    cond: (s) => s.realm >= 3 && s.karma >= 30 && s.faction !== '血河宗',
    text: '血河宗在南荒设下血祭大阵，抓了三千凡人。正道各宗还在商议出兵的日子。你知道，等他们商量完，三千人都已经死了。',
    choices: [
      { t: '独自潜入阵中，救一个是一个', do: (s) => G.roll(s, 0.4, 'gen') ? '你在阵眼下挖开一条地道，带出了七百多人。血河宗的人追了你三天三夜。' + A(s, { karma: 40, cult: P(s, 0.2) }) + G.flag(s, 'chou_xuehe') : Math.random() < 0.12 ? G.die(s, '血河宗血祭大阵', 'zhan') : '你只救出了几十个孩子，自己被血煞之气重伤。' + A(s, { karma: 20, gen: -2 }) },
      { t: '去各宗游说，催他们出兵', do: (s) => G.roll(s, 0.35, 'mei') ? '你在太玄山门前跪了一天一夜。三日后，正道联军出发了。还来得及救下一半。' + A(s, { karma: 25, mei: 1 }) : '各宗都说「从长计议」。大阵开启那天，南荒的天红了七日。' + A(s, { xin: 2 }) },
    ] });

  ev({ id: 'xh_pantu', social: true, cultivator: true,
    cond: (s) => s.realm >= 2,
    text: '一个满身血污的少年跪在你面前。他说他是血河宗的血奴，偷跑出来，求你收留。他的手腕上，还有血河宗的血印。',
    choices: [
      { t: '收留他', do: (s) => G.roll(s, 0.6, 'xin') ? '他真的是逃出来的。他在你洞府外劈了十年柴，后来去了凡间，开了家铁匠铺。' + A(s, { karma: 15 }) : '那血印是追魂印。三日后，血河宗的人顺着印找来了。你带着少年突围，他在半路替你挡了一刀。' + A(s, { karma: 15, gen: -1, xin: 2 }) },
      { t: '替他剜去血印，再送他走', if: (s) => s.realm >= 3, do: (s) => '剜印时他一声没吭。你给了他盘缠和一张去北燕的路引。' + A(s, { karma: 20, stones: -30 }) },
      { t: '赶他走', do: (s) => '他磕了个头，跌跌撞撞走进了夜色里。' + A(s, { karma: -5 }) },
    ] });

  ev({ id: 'xh_youhuo', social: true, cultivator: true,
    cond: (s) => s.realm >= 3 && s.lifespan - s.age < 60 && s.realm < 6,
    text: '血河宗长老夜访洞府，带来一枚猩红的丹药：「血婴丹，以百名童男女精血炼成，可延寿三百年。阁下寿元将尽，何必与天争？」',
    choices: [
      { t: '吞下血婴丹', do: (s) => '药入口的那一刻，你听见了一百个孩子的哭声。那哭声再也没停过。' + A(s, { life: 300, karma: -100, xin: -3 }) + G.flag(s, 'xueying') },
      { t: '捏碎丹药', do: (s) => '你把那枚丹药捏成粉末，撒在了洞府外的桃树下。长老冷笑而去。' + A(s, { karma: 20, xin: 2 }) },
    ] });

  // ================= 天剑阁 =================
  ev({ id: 'tj_wenjian', faction: '天剑阁', social: true, cultivator: true, story: true, chain: 'tianjian', chainGap: 8,
    cond: (s) => s.realm >= 2,
    text: '天剑阁的规矩：金丹弟子要独自上问剑峰，在万剑冢里寻一柄认你的剑。三天之内找不到，便终身不得用剑。',
    choices: [
      { t: '入冢', do: (s) => G.roll(s, 0.5, 'gen') ? '第三天黄昏，一柄锈迹斑斑的古剑自己从土里跳出来，落在你手里。剑身上刻着两个字：「不悔」。' + A(s, { gen: 2, cult: P(s, 0.4) }) + G.flag(s, 'buhui') : '三天里，没有一柄剑看你一眼。你走出剑冢时，天下着雨。' + A(s, { xin: 3, gen: -1 }) + G.flag(s, 'wujian') },
    ] });

  ev({ id: 'tj_buhui', requires: ['buhui'], cultivator: true, story: true, chain: 'tianjian', chainGap: 15,
    cond: (s) => s.realm >= 4,
    text: '「不悔」剑在夜里自己出鞘，悬在你面前。剑中浮现出上一任剑主的残念：他是三千七百年前死在天柱下的那个人。「替我去看看，」残念说，「那扇门后面到底是什么。」',
    choices: [
      { t: '应下', do: (s) => '剑归鞘，再没有动静。可你知道，从这一天起，你背着两个人的道。' + G.flag(s, 'xianlu1') + A(s, { wu: 2 }) },
      { t: '我只修我自己的道', do: (s) => '剑静了很久，然后轻轻鸣了一声，像是在笑。' + A(s, { xin: 2 }) },
    ] });

  ev({ id: 'tj_wujian', requires: ['wujian'], cultivator: true,
    cond: (s) => s.realm >= 4,
    text: '你终身不得用剑。这些年，你练掌、练拳、练指，却始终觉得少了些什么。直到某天，你折下一根柳枝，随手一挥——柳枝在空中划出一道剑气。',
    do: (s) => '天剑阁长老听说后，亲自来看。他沉默很久，说：「原来剑冢不认你，是因为你本就是剑。」' + A(s, { gen: 3, cult: P(s, 0.5) }) + G.flag(s, 'wujian', 0) });

  // ================= 北燕 =================
  ev({ id: 'by_shoucheng', social: true, humanWorld: true, group: 'war', groupCd: 30, major: true,
    cond: (s) => s.realm >= 2 && (s.flags.jiangmen || s.race === '人族') && s.race !== '魔族',
    text: '北燕告急。魔渊第七域的魔潮已经压到孤雁关下，城中只剩三千守军。北燕王的使者在各地征召修士。',
    choices: [
      { t: '北上守城', do: (s) => {
        if (Math.random() < 0.1) return '城破那天，你站在最后一段城墙上。' + G.die(s, '孤雁关城破', 'zhan');
        return '你在孤雁关守了四十九天，直到援军到来。城下的魔尸堆得和城墙一样高。' + A(s, { karma: 30, gen: 1, cult: P(s, 0.4) }) + G.flag(s, 'beijiang', (s.flags.beijiang || 0) + 1);
      } },
      { t: '送粮草药材北上', if: (s) => s.stones >= 100, do: (s) => '你的粮车走了一个月才到。押粮的老兵说，这批药救了三百个人。' + A(s, { stones: -100, karma: 15 }) },
      { t: '北燕与我何干', do: (s) => '你听说孤雁关最后守住了，只是城里再也没有一个完整的家。' },
    ] });

  ev({ id: 'by_jiangjun', social: true, humanWorld: true, story: true, chain: 'beiyan', chainGap: 20,
    cond: (s) => s.realm >= 4 && (s.flags.beijiang || 0) >= 1,
    text: '北燕王亲自上门。「孤雁关不能没有你。孤封你为镇北将军，世袭罔替。」他的鬓角全白了，才四十出头。',
    choices: [
      { t: '受封，镇守北疆', do: (s) => '你在孤雁关建了一座洞府。往后很多年，魔潮每次南下，都会在这里停住。' + G.flag(s, 'beijiang', 5) + G.join(s, '北燕') + A(s, { stones: 400 }) + (s.gainMult *= 0.9, '') },
      { t: '辞谢，但答应魔潮来时必至', do: (s) => '北燕王叹了口气，给你留下一枚虎符：「见符如见孤。」' + A(s, { mei: 1 }) },
    ] });

  ev({ id: 'by_guafu', social: true, humanWorld: true,
    cond: (s) => (s.flags.beijiang || 0) >= 1 && s.age >= 30,
    text: '孤雁关城下有个卖饼的寡妇，丈夫死在了上一次魔潮里。她每天早上都给守城的兵送一筐饼，不收钱。今天她来找你：「仙师，我儿子想参军。他才十四。」',
    choices: [
      { t: '收他做亲兵，带在身边', do: (s) => '那孩子后来成了北燕的一员猛将。他每年清明都会来给你磕头。' + A(s, { karma: 10, mei: 1 }) },
      { t: '劝她让孩子去读书', do: (s) => '你替那孩子交了三年的束脩。他后来做了县令，治下从没饿死过一个人。' + A(s, { karma: 15, stones: -30 }) },
    ] });

  // ================= 大胤 =================
  ev({ id: 'dy_longmai', social: true, humanWorld: true, cultivator: true,
    cond: (s) => s.realm >= 3 && s.faction !== '大胤王朝',
    text: '你在深山中发现了一条小龙脉。按大胤律法，私占龙脉者斩。可这条龙脉的灵气，足够你修炼百年。',
    choices: [
      { t: '偷偷占下', do: (s) => G.roll(s, 0.6, 'yun') ? '你在龙脉上修炼了三十年，无人察觉。' + A(s, { cult: P(s, 0.8) }) : '钦天监的人找来了。你弃了洞府连夜逃走，从此上了大胤的通缉榜。' + A(s, { cult: P(s, 0.3) }) + G.flag(s, 'dy_tongji') },
      { t: '上报钦天监', do: (s) => '钦天监赏了你五百灵石。那条龙脉后来被圈进了皇家园林。' + A(s, { stones: 500 }) },
    ] });

  ev({ id: 'dy_tongji', requires: ['dy_tongji'], social: true, humanWorld: true, cultivator: true, group: 'ambush', groupCd: 12,
    cond: (s) => s.realm >= 3,
    text: '你在城门口看见了自己的画像。悬赏三千灵石，死活不论。一个卖糖人的老头盯着你看了半天。',
    choices: [
      { t: '若无其事地走过去', do: (s) => G.roll(s, 0.5, 'xin') ? '老头低下头继续捏他的糖人。你走出很远才回头，他冲你挥了挥手。' : '老头扯着嗓子喊了起来。你杀出了城门，背上多了一道刀伤。' + A(s, { gen: -1 }) },
      { t: '易容改名，远走他乡', do: (s) => '你在南楚换了个名字，住了五十年。没有人知道你是谁，连你自己有时也快忘了。' + A(s, { xin: 2, mei: -1 }) + G.flag(s, 'dy_tongji', 0) },
    ] });

  ev({ id: 'dy_huangling', social: true, humanWorld: true, faction: '大胤王朝', cultivator: true,
    cond: (s) => s.realm >= 3,
    text: '先帝陵寝夜夜传出龙吟。钦天监派你下陵查看。墓道最深处，先帝的棺椁开了，里面空无一物——只有一行字：「朕未死，朕去天外天了。」',
    choices: [
      { t: '如实上报', do: (s) => '新帝看完奏报，下令封陵，斩了三个知情的太监。他看你的眼神，从此多了一分忌惮。' + A(s, { xin: 1 }) + G.flag(s, 'xianlu1') },
      { t: '把那行字抹去', do: (s) => '你什么都没说。可你记住了那行字的笔迹——和天机阁那个盲眼老者写的卦辞，一模一样。' + G.flag(s, 'xianlu1') + A(s, { wu: 1 }) },
    ] });

  ev({ id: 'dy_hongzai', social: true, humanWorld: true, cultivator: true, major: true,
    cond: (s) => s.realm >= 2,
    text: '黄河决堤，下游七州一片汪洋。朝廷的赈灾银被层层克扣，到灾民手里只剩一碗稀粥。',
    choices: [
      { t: '施法堵住决口', if: (s) => s.realm >= 4, do: (s) => '你在决口站了七天七夜，以修为化堤。水退那日，你的头发白了一半。' + A(s, { karma: 50, life: -30, cult: -P(s, 0.3) }) },
      { t: '散尽灵石买粮施粥', if: (s) => s.stones >= 50, do: (s) => `你把全部${s.stones}灵石换成了米。粥棚开了三个月。` + (s.stones = 0, '') + A(s, { karma: 30 }) },
      { t: '去京城揭发贪官', do: (s) => G.roll(s, 0.4, 'mei') ? '你把账本拍在了御史台的案上。三个尚书下了狱，赈灾粮终于到了。' + A(s, { karma: 25 }) : '你被当作妖人赶出了京城。' + A(s, { xin: 1 }) },
    ] });

  // ================= 陆氏 / 姜氏 =================
  ev({ id: 'lu_canzhen', social: true, cultivator: true,
    cond: (s) => s.realm >= 2 && s.attrs.wu >= 6,
    text: '你在旧书摊上淘到一本残破的阵图，扉页印着「陆氏」二字。阵图后半部被人撕掉了，只剩一句批注：「此阵可困天，亦可困己。」',
    choices: [
      { t: '闭关参悟', do: (s) => G.roll(s, 0.5, 'wu') ? '你参透了前半部。从此你布下的阵，连金丹修士也难以破开。' + A(s, { wu: 1, cult: P(s, 0.3) }) + G.flag(s, 'zhenfa') : '你参了三年，越参越糊涂，最后连做梦都在画阵纹。' + A(s, { xin: -1 }) },
      { t: '送还陆氏', do: (s) => '陆家老家主捧着阵图，老泪纵横：「这是我曾祖的手迹……」他执意要你收下陆家的客卿令。' + A(s, { karma: 10, mei: 1 }) + G.flag(s, 'lu_keqing') },
    ] });

  ev({ id: 'lu_fuxing', requires: ['lu_keqing'], social: true, cultivator: true,
    cond: (s) => s.realm >= 3,
    text: '陆氏的护族大阵年久失修，云氏趁机要吞并陆家的灵田。陆老家主来找你：「客卿，陆家只剩这口气了。」',
    choices: [
      { t: '替陆家修阵', do: (s) => G.roll(s, 0.5, 'wu') || s.flags.zhenfa ? '大阵重新亮起的那夜，云氏的人在山门外站了一宿，最后退走了。' + A(s, { karma: 15, cult: P(s, 0.2), stones: 200 }) : '你修了一半，力有不逮。陆家最终割让了三成灵田。' + A(s, { xin: 1 }) },
      { t: '劝陆家暂避锋芒', do: (s) => '陆家迁去了南楚。走的那天，老家主回头看了很久。' },
    ] });

  ev({ id: 'jiang_shuimian', social: true, cultivator: true,
    cond: (s) => s.realm >= 3 && !s.flags.jiang_free,
    text: '你途经一座荒废的姜氏祠堂。供桌后面，有一具水晶棺，棺里躺着一个人，面容如生，呼吸极慢——一百年才一次。',
    choices: [
      { t: '守着，等他呼吸一次', do: (s) => '你守了三天，什么都没等到。临走前，你在棺上放了一枝梅花。很多年后，有人告诉你：姜家那个长眠者醒来那天，手里握着一枝干梅。' + A(s, { xin: 2 }) + G.flag(s, 'jiang_mei') },
      { t: '查看棺上的符文', do: (s) => G.roll(s, 0.5, 'wu') ? '符文不是封印，是借据。借出的是他的醒着的时间，借方的落款——是「天」。' + G.flag(s, 'xianlu1') + A(s, { wu: 1 }) : '符文太古老了，你看不懂。' },
    ] });

  // ================= 凡人线 =================
  ev({ id: 'fan_kaidian', cond: (s) => H(s) && !s.dao && s.age >= 22 && s.age <= 45 && s.stones >= 40,
    text: '你攒够了钱，想在镇上盘一间铺子。东街是粮铺，西街是药铺，南街的老茶馆也在出兑。',
    choices: [
      { t: '开粮铺', do: (s) => '粮铺生意平平，但荒年时你开仓平价卖米，镇上的人都记得你。' + A(s, { stones: -40, karma: 15 }) + G.flag(s, 'fan_pu', 'liang') },
      { t: '开药铺', do: (s) => '你跟着老郎中学了三年，后来也能看些小病。' + A(s, { stones: -40, wu: 1 }) + G.flag(s, 'fan_pu', 'yao') },
      { t: '盘下茶馆', do: (s) => '茶馆里每天都有说书人讲仙人的故事。你听了几十年，比谁都清楚那些故事哪里是编的。' + A(s, { stones: -40, mei: 1 }) + G.flag(s, 'fan_pu', 'cha') },
    ] });

  ev({ id: 'fan_zinv', cond: (s) => H(s) && !s.dao && s.age >= 24 && s.age <= 40 && s.flags.fan_hun,
    text: '你的孩子出生了。接生婆抱出来，是个哭声很响的孩子。',
    choices: [
      { t: '盼他读书明理', do: (s) => '孩子在你膝前一天天长大。' + A(s, { xin: 1 }) + G.flag(s, 'fan_zi') },
      { t: '盼他有仙缘', do: (s) => '你托人去请测灵的道士。道士说：「三灵根，可入仙门。」你又欢喜，又难过——他要去一个你永远去不了的地方。' + A(s, { xin: 1 }) + G.flag(s, 'fan_zi') + G.flag(s, 'fan_zi_xian') },
    ] });

  ev({ id: 'fan_zi_xian', requires: ['fan_zi_xian'], cond: (s) => H(s) && !s.dao && s.age >= 50,
    text: '仙门的孩子回来看你了。他踩着飞剑落在院子里，看起来比你年轻二十岁——不，是比你年轻了一辈子。',
    choices: [
      { t: '让他多住几天', do: (s) => '他住了三天，陪你下棋、喝酒。临走时，他跪下磕了三个头：「爹，下次回来，可能就见不到您了。」' + A(s, { xin: 2 }) },
      { t: '让他别惦记家里，好好修行', do: (s) => '你送他到村口，看着那道剑光消失在云里。你没有哭，回家后在他小时候的床边坐了很久。' + A(s, { xin: 3 }) },
    ] });

  ev({ id: 'fan_huangnian', cond: (s) => H(s) && !s.dao && s.age >= 20 && s.age <= 70,
    text: '大旱三年，颗粒无收。村里开始有人吃树皮、吃观音土。邻居家的孩子饿得只剩一把骨头。',
    choices: [
      { t: '把存粮分给邻里', if: (s) => s.stones >= 20, do: (s) => '你家的米缸见了底，可全村人都熬到了第二年开春。' + A(s, { stones: -20, karma: 30 }) },
      { t: '带着家人逃荒', do: (s) => G.roll(s, 0.6, 'gen') ? '你们一路南逃到了南楚，在那里落了脚。' + A(s, { xin: 1 }) : '路上你病倒了，没能熬过去。' + G.die(s, '逃荒途中病故', 'zhan') },
    ] });

  ev({ id: 'fan_xianren_guo', cond: (s) => H(s) && !s.dao && s.age >= 30,
    text: '一个仙人在你的茶摊歇脚，喝了你一碗茶，随手留下一颗丹药：「吃了能多活十年。」他走后，你盯着那颗丹药看了很久。',
    choices: [
      { t: '自己吃了', do: (s) => '你多活了十年。' + A(s, { life: 10 }) },
      { t: '给病重的老母亲', do: (s) => '母亲吃了丹药，又活了十年。她走的时候说，这十年是她这辈子最好的日子。' + A(s, { karma: 20, xin: 2 }) },
      { t: '卖了换钱', do: (s) => '那颗丹药卖了八十两银子。你翻修了房子，给孩子请了先生。' + A(s, { stones: 80 }) },
    ] });

  ev({ id: 'fan_laolai', cond: (s) => H(s) && !s.dao && s.age >= 65,
    text: (s) => `你老了，眼睛花了，牙也掉了。孙子问你：「${s.gender === '男' ? '爷爷' : '奶奶'}，你这辈子后悔没去当神仙吗？」`,
    choices: [
      { t: '「后悔过。」', do: (s) => '你说了实话。孙子想了想说：「那我替你去。」你笑了。' + A(s, { xin: 1 }) },
      { t: '「不后悔。」', do: (s) => '你看着院子里的老槐树、灶台上的炊烟、孙子脏兮兮的小脸。真的不后悔。' + A(s, { xin: 3 }) },
    ] });

  // ================= 妖族通用 =================
  ev({ id: 'yao_renxin', social: true, cond: (s) => Y(s) && s.realm >= 2 && s.flags.renjian,
    text: '你化形后在人间生活了些年，一个凡人孩子把你当成了亲人。他不知道你是妖。',
    choices: [
      { t: '告诉他真相', do: (s) => G.roll(s, 0.5, 'mei') ? '孩子愣了一会儿，问：「那你还会陪我玩吗？」你点头，他就笑了。' + A(s, { xin: 2, karma: 10 }) + G.flag(s, 'renyao_home') : '孩子尖叫着跑回了家。第二天，镇妖司的人来了。' + A(s, { xin: 1 }) + G.flag(s, 'renjian', 0) },
      { t: '什么都不说，陪他长大', do: (s) => '你陪他长大、娶亲、生子、变老。他临终时握着你的手：「你一点都没变。我早就知道了。」' + A(s, { xin: 3 }) + G.flag(s, 'renyao_home') },
    ] });

  ev({ id: 'yao_yaodan_shi', social: true, cultivator: true, cond: (s) => Y(s) && s.realm >= 3,
    text: '黑市上，有人在卖妖丹。摊位上摆着十几颗，你认出其中一颗——是你小时候一起长大的同族。',
    choices: [
      { t: '买回来，带它回家安葬', if: (s) => s.stones >= 150, do: (s) => '你把那颗妖丹埋在了你们小时候常去的山涧边。' + A(s, { stones: -150, xin: 2 }) },
      { t: '掀了摊子', do: (s) => G.roll(s, 0.5, 'gen') ? '你夺回了所有妖丹，摊主被你一爪撕开了半边脸。' + A(s, { karma: -5, cult: P(s, 0.1) }) + G.flag(s, 'renjian', 0) : '黑市的护卫一拥而上，你重伤遁走。' + A(s, { gen: -1 }) },
      { t: '忍住，走开', do: (s) => '你走出黑市，一直走到城外，才发现指甲已经掐进了掌心。' + A(s, { xin: 1 }) },
    ] });

  ev({ id: 'yao_youzai', cond: (s) => Y(s) && s.realm >= 3,
    text: '你在山里捡到一只刚出生的幼崽，母兽死在猎人的箭下，它还在拱着冰冷的肚子找奶。',
    choices: [
      { t: '带回去养大', do: (s) => '它长大后成了你最忠心的护法。你教它开灵智，就像当年没有人教过你。' + A(s, { karma: 10, yun: 1 }) + G.flag(s, 'yao_tudi') },
      { t: '找一窝同族托付', do: (s) => '你把它放进了一窝野兽的巢里。母兽嗅了嗅，把它拢进了怀里。' + A(s, { karma: 5 }) },
    ] });

  ev({ id: 'yao_dujie_ren', social: true, cultivator: true, cond: (s) => Y(s) && s.realm >= 4,
    text: '你渡劫后受了伤，伏在山中养伤。一个采药的少女发现了你——一只巨大的、浑身焦黑的妖兽。她犹豫了很久，放下了背篓里的草药。',
    choices: [
      { t: '收下草药', do: (s) => '她每天都来。直到你伤好那天，你化作人形送她下山，她才知道救的是什么。她没有怕。' + A(s, { karma: 10, xin: 1 }) + G.flag(s, 'renyao_home') },
      { t: '吓走她', do: (s) => '你低吼一声，她吓得跑了。可第二天，草药还是出现在了洞口。' + A(s, { xin: 1 }) },
    ] });

  ev({ id: 'long_longmen', cultivator: true, story: true, cond: (s) => Y(s) && s.blood === 'long' && s.realm >= 4,
    text: '东海龙门百年一开。所有龙族都要去跳一次——跃过去，血脉返祖；跃不过，鳞甲尽碎。',
    choices: [
      { t: '跃龙门', do: (s) => G.roll(s, 0.45, 'gen') ? '你冲上九天，龙门在你身后炸开万道金光。你的血脉里响起了上古祖龙的长吟。' + (s.root *= 1.2, '') + A(s, { gen: 2, cult: P(s, 0.5) }) : Math.random() < 0.15 ? G.die(s, '龙门之下鳞甲尽碎', 'zhan') : '你撞在了龙门上，跌回海里，鳞甲碎了大半。' + A(s, { gen: -2, life: -50 }) },
      { t: '不跃', do: (s) => '龙宫的族人看你的眼神变了。你不在乎。' + A(s, { xin: 2 }) },
    ] });

  ev({ id: 'feng_niepan_meng', cond: (s) => Y(s) && s.blood === 'feng' && s.flags.niepan,
    text: '涅槃之后，你偶尔会梦见前一世的事——一个人的脸，一句没说完的话。醒来后，那张脸就模糊了。',
    choices: [
      { t: '去找梦里的人', do: (s) => G.roll(s, 0.35, 'yun') ? '你找到了他的墓。墓碑上的名字你不认识，可你在墓前坐下时，眼泪自己掉了下来。' + A(s, { xin: 3 }) : '你找了很多年，什么都没找到。' + A(s, { xin: 1 }) },
      { t: '前尘已焚，不必再寻', do: (s) => '你不再追那些梦。梦也渐渐不来了。' + A(s, { xin: 2, cult: P(s, 0.2) }) },
    ] });

  ev({ id: 'lang_toulang', faction: '苍狼部', cultivator: true, story: true, cond: (s) => Y(s) && s.blood === 'lang' && s.realm >= 4,
    text: '老头狼死了。按苍狼部的规矩，谁能在雪原上独自猎杀一头冰原巨熊，谁就是新的头狼。',
    choices: [
      { t: '去猎熊', do: (s) => G.roll(s, 0.45, 'gen') ? '你拖着巨熊的尸体回到族地时，整个苍狼部都在月下长嗥。你是新的头狼了。' + A(s, { mei: 2, cult: P(s, 0.3) }) + G.flag(s, 'toulang') : '巨熊撕开了你的肩膀。你没死，但头狼之位是别人的了。' + A(s, { gen: -1 }) },
      { t: '让给更年轻的', do: (s) => '你看着年轻的狼冲进风雪。它回来的时候，你第一个迎了上去。' + A(s, { xin: 2 }) },
    ] });

  ev({ id: 'he_xianhe', cond: (s) => Y(s) && s.blood === 'he' && s.realm >= 3,
    text: '一位人族老道在山顶结庐，每日清晨都对着云海吹笛。你每天都会飞来，落在他的庐前听。',
    choices: [
      { t: '化形与他相见', if: (s) => s.realm >= 2, do: (s) => '他看见你，一点都不意外：「来了这么多年，总算肯露面了。」你们做了一辈子的忘年交。他坐化那天，你在他的庐前站了一夜。' + A(s, { wu: 2, xin: 1 }) },
      { t: '就这样听下去', do: (s) => '后来笛声停了。你又来了很多年，直到那间草庐塌了。' + A(s, { xin: 2 }) },
    ] });

  ev({ id: 'xiong_dongmian', cond: (s) => Y(s) && s.blood === 'xiong' && s.realm >= 1,
    text: '入冬了，你又困了。这一觉，按熊族的本性，要睡上好些年。',
    choices: [
      { t: '睡吧', do: (s) => '你醒来时，外面已经过了十个春秋。你的修为在梦里长了一截。' + A(s, { cult: P(s, 0.4), xin: 1 }) },
      { t: '硬撑着不睡，继续修炼', do: (s) => '你困得眼皮打架，修炼事倍功半。' + A(s, { gen: 1, xin: -1 }) },
    ] });

  ev({ id: 'hu_qingqiu_ji', faction: '青丘', social: true, cond: (s) => Y(s) && s.blood === 'hu' && s.realm >= 3,
    text: '青丘的长老们要你去人间「历情劫」——去让一个人爱上你，再离开他。这是九尾狐成长的必经之路。',
    choices: [
      { t: '去', do: (s) => '你做到了。离开那天，那个人追着你的车马跑了三里路。从此你多了一条尾巴，心上多了一道疤。' + A(s, { cult: P(s, 0.5), xin: -1 }) + G.flag(s, 'tails', (s.flags.tails || 1) + 1) },
      { t: '拒绝', do: (s) => '长老们罚你面壁百年。你在石壁前想：情，难道是能拿来修炼的东西吗？' + A(s, { xin: 3 }) },
    ] });

  ev({ id: 'she_tuopi', cond: (s) => Y(s) && s.blood === 'she' && s.realm >= 1,
    text: '你又要蜕皮了。旧皮紧紧裹在身上，每一寸都痛。这是最虚弱的时候。',
    choices: [
      { t: '藏进最深的石缝里', do: (s) => '你蜕下了完整的一张旧皮，新的鳞片在月光下闪着光。' + A(s, { gen: 1, life: 3 }) },
      { t: '借蜕皮之痛冲击经脉', do: (s) => G.roll(s, 0.5, 'xin') ? '剧痛中，你冲开了一道淤塞已久的经脉。' + A(s, { cult: P(s, 0.4) }) : '你痛昏了过去，醒来时旧皮还没蜕干净。' + A(s, { gen: -1 }) },
    ] });

  // ================= 魔族 =================
  ev({ id: 'mo_qimojun', cultivator: true, story: true, chain: 'mojun', chainGap: 15, cond: (s) => M(s) && s.realm >= 4 && !s.flags.renjian,
    text: '七魔君齐聚魔渊之心。玄烬魔君被镇压三千年，他的旧部要推举新的魔君。有人提了你的名字。',
    choices: [
      { t: '争魔君之位', do: (s) => G.roll(s, 0.35, 'gen') ? '你在魔渊之心连战三日，坐上了第七把交椅。' + A(s, { cult: P(s, 0.6), stones: 500 }) + G.flag(s, 'mojun') + G.join(s, '魔渊') : Math.random() < 0.15 ? G.die(s, '魔君之争', 'zhan') : '你败给了赤魇的心腹，被打下了魔渊之心。' + A(s, { gen: -2 }) },
      { t: '推举他人', do: (s) => '新魔君记下了你的情分。' + A(s, { stones: 200 }) },
    ] });

  ev({ id: 'mo_mojun_hehe', requires: ['mojun'], cultivator: true, story: true, chain: 'mojun', chainGap: 20, cond: (s) => M(s) && s.realm >= 5,
    text: '你做魔君已有些年。族人们一年年在魔气中死去，魔渊的裂隙也在缩小——再过千年，魔族将无处可去。人族的使者来了，带着一份和约：开放北燕边境三百里，换魔族永不南侵。',
    choices: [
      { t: '签下和约', do: (s) => '另外六位魔君骂你是叛徒。可那三百里土地上，第一年就长出了魔族孩子种的麦子。' + A(s, { karma: 60, xin: 2 }) + G.flag(s, 'heyue') },
      { t: '撕毁和约，举兵南下', do: (s) => '你带着百万魔军压向北燕。' + (G.roll(s, 0.4, 'gen') ? '你夺下了北燕七城，魔族第一次在中州有了一块土地。代价是三十万条人命。' + A(s, { karma: -80, cult: P(s, 0.8) }) : '太玄和天剑阁联手，你的大军在孤雁关下全军覆没。' + G.die(s, '南征失败', 'zhan')) },
    ] });

  ev({ id: 'mo_yangguang', cond: (s) => M(s) && s.flags.renjian && s.age >= 20,
    text: '你第一次在中州的春天里醒来。窗外有鸟叫，有花香，有一种你说不出名字的暖意落在脸上。灵气刺得你皮肤生疼，可你舍不得关窗。',
    do: (s) => '你在窗前站了一整个上午。' + A(s, { xin: 2, life: -2 }) });

  ev({ id: 'mo_yizu', social: true, cond: (s) => M(s) && s.flags.renjian && s.realm >= 2,
    text: '你在中州遇到了另一个藏身人间的魔族。她在一座小城里开了间裁缝铺，额上的魔纹用胭脂遮着，已经三十年了。',
    choices: [
      { t: '和她结伴', do: (s) => '你们像亲人一样互相照应。逢年过节，她会给你做一件新衣裳。' + A(s, { xin: 1, mei: 1 }) },
      { t: '劝她回魔渊', do: (s) => '她笑了：「回去做什么？这里有阳光。」' + A(s, { xin: 1 }) },
      { t: '向镇妖司告发她，换取自己的安全', do: (s) => '你拿到了一张良民的路引。那间裁缝铺关了门，再也没开过。' + A(s, { karma: -40, xin: -2 }) + G.flag(s, 'renjian', 1) },
    ] });

  // ================= 器灵 =================
  ev({ id: 'qi_xin_zhu', cond: (s) => Q(s) && !s.flags.free && s.flags.zhu === 'good' && s.realm >= 2,
    text: '主人和人斗法，把你祭了出去。对方的法宝比你强得多，你的器身发出了不堪重负的悲鸣。',
    choices: [
      { t: '拼尽器魂硬接', do: (s) => G.roll(s, 0.5, 'gen') ? '你硬接下了那一击，主人趁机反败为胜。他抱着满是裂纹的你，第一次哭了。' + A(s, { cult: P(s, 0.3), life: -30 }) : '你碎了一角。主人赢了，可你昏睡了三年。' + A(s, { life: -60, gen: -1 }) },
      { t: '自行退回，保全器身', do: (s) => '主人输了，受了重伤。他没有怪你，只是说：「你也会怕，挺好。」' + A(s, { xin: 2 }) },
    ] });

  ev({ id: 'qi_lianqi_shi', cond: (s) => Q(s) && s.realm >= 3,
    text: '天工坊的一位老炼器师见到你，说能用千年寒铁为你重铸器身，让你更进一步。但重铸时，你会失去一部分记忆。',
    choices: [
      { t: '重铸', do: (s) => '你醒来时，器身焕然一新，可有一段记忆再也想不起来了。你隐约觉得，那是很重要的事。' + A(s, { cult: P(s, 0.8), life: 100 }) },
      { t: '不重铸', do: (s) => '老炼器师点点头：「器灵也有舍不得的东西。」' + A(s, { xin: 2 }) },
    ] });

  ev({ id: 'qi_tonglei', cond: (s) => Q(s) && s.realm >= 2,
    text: '你在一处战场遗迹里，感受到了同类的气息——一柄断枪的器灵，已经快要散了。它问你：「外面……还有人记得我的主人吗？」',
    choices: [
      { t: '吞下它的残魂', do: (s) => '它没有反抗。你得到了它所有的记忆：它的主人是一位女将军，三千年前死在了天柱之下。' + A(s, { cult: P(s, 0.5) }) + G.flag(s, 'xianlu1') },
      { t: '告诉它「有」，陪它到散去', do: (s) => '你编了一个故事，说它的主人如今被人供在庙里，香火不断。它安心地散了。' + A(s, { xin: 2, karma: 10 }) },
    ] });

  ev({ id: 'qi_huaxing_yuan', requires: ['free'], social: true, cond: (s) => Q(s) && s.realm >= 3,
    text: '你化成人形已有些年头了，可你还是学不会很多事：为什么人看见落花会难过？为什么人明知会死还要爱？',
    choices: [
      { t: '去人间住一阵', do: (s) => '你在江南一个小镇住了二十年，学会了吃饭、喝酒、为一个陌生人的死掉眼泪。' + A(s, { mei: 2, xin: 1 }) },
      { t: '回到兵器架上安静一阵', do: (s) => '你变回原形，在旧日的兵器架上躺了三年。还是这样舒服——可你已经回不去了。' + A(s, { xin: 2 }) },
    ] });

  // ================= 通用修行 =================
  ev({ id: 'gu_youren', social: true, cultivator: true, cond: (s) => s.realm >= 3 && s.age >= 80 && G.social(s),
    text: '坊市里，一个白发苍苍的老人喊住了你，叫出了你的乳名。你想了好久才认出来，是幼时一起长大的玩伴。他没有灵根，已经快八十了，而你还是少年模样。',
    choices: [
      { t: '陪他喝一顿酒', do: (s) => '你们喝到半夜，他絮絮叨叨讲了一辈子的事：娶妻、生子、丧妻、孙子考了秀才。你什么都插不上话。' + A(s, { xin: 2 }) },
      { t: '送他一颗延寿丹', if: (s) => s.stones >= 60, do: (s) => '他把丹药推回来：「我这辈子够了。你还年轻，留着吧。」你一时不知道谁才是那个活得更长的人。' + A(s, { xin: 3 }) },
    ] });

  ev({ id: 'gu_tianshi', cultivator: true, cond: (s) => s.realm >= 2,
    text: '一颗陨石坠在你洞府百里外，砸出一个大坑。坑底的陨铁泛着星光——这是炼器的极品材料。附近好几道遁光正往这边赶。',
    choices: [
      { t: '抢先去挖', do: (s) => G.roll(s, 0.5, 'yun') ? '你抢在所有人前面挖走了星陨铁。' + A(s, { stones: 300, cult: P(s, 0.1) }) : '你和三个金丹修士撞在一起，混战中被人打伤，陨铁被谁拿走了都不知道。' + A(s, { gen: -1 }) },
      { t: '远远看着', do: (s) => '坑边打了三天三夜，死了七个人。最后，一只路过的乌鸦叼走了最小的那块。' + A(s, { xin: 1 }) },
    ] });

  ev({ id: 'gu_wenxin', cultivator: true, cond: (s) => s.realm >= 4,
    text: '你走上了传说中的问心路。路上的每一块石阶，都会映出你这一生做过的一件事。',
    do: (s) => {
      if (s.karma >= 50) return '石阶上映出的，大多是你救过的人。走到尽头时，你的心一片澄明。' + A(s, { xin: 3, cult: P(s, 0.5) });
      if (s.karma <= -50) return '石阶上映出的，是一张张死去的脸。你走到一半，跪了下去。' + A(s, { xin: -2, life: -20 });
      return '石阶上映出的，有善有恶，大多是些平常日子。你走到尽头，觉得自己活得不算好，也不算坏。' + A(s, { xin: 1 });
    } });

  ev({ id: 'gu_kaizong', social: true, cultivator: true, story: true, major: true, cond: (s) => s.realm >= 5 && loose(s),
    text: '你修为已至化神，身边陆续聚了一些前来求道的人。有人提议：不如开宗立派。',
    choices: [
      { t: '开宗立派', do: (s) => '你在青冥山立下山门，门规只有三条：不欺凡人，不弃同门，不问出身。' + G.join(s, '青冥宗') + G.flag(s, 'chuandao') + A(s, { mei: 2 }) + (s.gainMult *= 0.9, '') },
      { t: '只传道，不立派', do: (s) => '来的人学了几年就走了，去了天南地北。很多年后，你在各地都听到了相似的心法口诀。' + A(s, { karma: 20 }) + G.flag(s, 'chuandao') },
    ] });

  ev({ id: 'gu_lingmai_zheng', social: true, cultivator: true, group: 'war', groupCd: 30, cond: (s) => s.realm >= 3 && !loose(s) && G.social(s),
    text: (s) => `${s.faction}与邻近势力为争一条灵脉开战了。门中召你出战。`,
    choices: [
      { t: '出战', do: (s) => Math.random() < 0.08 ? G.die(s, '灵脉之争', 'zhan') : '仗打了三年。灵脉争下来了，你认识的人少了一半。' + A(s, { cult: P(s, 0.3), stones: 200, karma: -10 }) },
      { t: '称病不出', do: (s) => '你被罚了三年的月例，背后有人说你贪生怕死。' + A(s, { stones: -50, xin: 1 }) },
    ] });

  ev({ id: 'gu_dengxian', cultivator: true, cond: (s) => s.realm >= 6,
    text: '渡劫境。你站在山巅，伸手似乎就能碰到天。可越往上走，你越觉得那扇门后面，并没有人在等你。',
    choices: [
      { t: '继续往前走', do: (s) => '你知道路的尽头可能什么都没有。你还是要去看一眼。' + A(s, { xin: 2 }) + (s.btTemp += 0.05, '') },
      { t: '回头看看人间', do: (s) => '你下了山，在人间走了一圈。回来的时候，你觉得那扇门不那么冷了。' + A(s, { xin: 3, cult: -P(s, 0.2) }) },
    ] });
})();
