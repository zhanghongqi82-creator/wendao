/* 妖族 / 魔族 / 器灵 专属事件 */
(function () {
  const G = window.G, A = G.add, ev = (e) => G.EVENTS.push(e);
  const Y = (s) => s.race === '妖族', M = (s) => s.race === '魔族', Q = (s) => s.race === '器灵';
  const B = (s, b) => s.blood === b;

  // ===== 妖族 =====
  ev({ id: 'yao_mishi', cond: (s) => Y(s) && s.age >= 1 && s.age <= 4,
    text: '你第一次独自出去觅食。林子里什么都比你大。',
    choices: [
      { t: '偷偷跟着大兽捡剩食', do: (s) => '你学会了忍耐和等待。' + A(s, { xin: 1 }) },
      { t: '去捉那只比你还大的山鸡', do: (s) => G.roll(s, 0.5, 'gen') ? '你叼着山鸡回到窝里，骄傲得像个大王。' + A(s, { gen: 1 }) : '山鸡啄瞎了你一只眼睛的眼角，留下一道疤。' + A(s, { xin: 1 }) },
    ] });

  ev({ id: 'yao_xianjing', cond: (s) => Y(s) && s.realm <= 1 && s.age >= 3 && s.age <= 25 && !G.has(s, 'pet'), w: 1.2,
    text: '你一脚踩进了猎户的捕兽夹，铁齿咬进骨头里。远处传来了脚步声。',
    choices: [
      { t: '撕开被夹住的血肉逃走', do: (s) => '你拖着伤躯逃回山里。伤口后来愈合了，只是阴雨天会疼。' + A(s, { xin: 2, gen: -1 }) },
      { t: '装死', do: (s) => G.roll(s, 0.5, 'yun') ? '来的是个小姑娘。她偷偷掰开了铁夹，把你放了。' + A(s, { karma: 5 }) + G.flag(s, 'renqing') : '猎户把你扔进了麻袋。你在集市上咬断了绳子才逃出来。' + A(s, { gen: 1 }) },
    ] });

  ev({ id: 'yao_pet', cond: (s) => Y(s) && G.has(s, 'pet') && s.age >= 3 && s.age <= 15,
    text: '豢养你的人族修士又一次用你的血入药。你蜷缩在笼子里，看见笼门的锁扣松了。',
    choices: [
      { t: '逃', do: (s) => '你冲出了笼子，冲出了洞府，冲进了你从未见过的大山。' + A(s, { xin: 1, gen: 1 }) + G.flag(s, 'pet_tao') },
      { t: '等他回来，咬断他的喉咙', do: (s) => G.roll(s, 0.4, 'gen') ? '他到死都没想明白，那只温顺的小兽为什么会扑上来。你吞下了他的金丹。' + A(s, { cult: G.cultPct(s, 2), karma: -10 }) : '你被他一掌拍在墙上，奄奄一息。他笑了：「养不熟的畜生。」第二天他放松了警惕，你逃了。' + A(s, { gen: -1, xin: 2 }) },
    ] });

  ev({ id: 'yao_tingjing', cond: (s) => Y(s) && s.age >= 5 && s.age <= 20,
    text: '山下的破庙里，一个老和尚每天傍晚诵经。你趴在墙头，听了一年。',
    do: (s) => '你听不懂，却记住了每一个字。某天你忽然开口，说出了第一句人话：「阿弥陀佛。」老和尚愣住了，然后笑了。' + A(s, { wu: 2, karma: 5 }) });

  ev({ id: 'yao_huaxing', pri: 3, cond: (s) => Y(s) && s.realm === 2 && !G.has(s, 'huaxing'),
    text: '你化形了。水面上映出一张人的脸——你该以这副模样做什么？',
    choices: [
      { t: '入人间看看', do: (s) => '你学着人的样子穿衣、说话、走路。人间很热闹，也很危险。' + G.flag(s, 'huaxing') + G.flag(s, 'renjian') + A(s, { mei: 1 }) },
      { t: '回族中', if: (s) => s.faction !== '无', do: (s) => '族中长老为你举行了化形礼。' + G.flag(s, 'huaxing') + A(s, { gen: 1 }) },
      { t: '留在山中继续修行', do: (s) => '人的样子，你并不稀罕。' + G.flag(s, 'huaxing') + A(s, { xin: 1 }) },
    ] });

  ev({ id: 'yao_huizu', cond: (s) => Y(s) && s.realm >= 2 && s.faction === '无',
    text: (s) => `一位${G.RACES.妖族.bloods[s.blood].name}长老循着血脉的气息找到了你：「流落在外的孩子，回家吧。」`,
    choices: [
      { t: '随他回族', do: (s) => G.join(s, G.RACES.妖族.bloods[s.blood].faction) + A(s, { cult: G.cultPct(s, 0.2) }) },
      { t: '我无族无主，自在惯了', do: (s) => '长老叹息着离去。' + A(s, { xin: 1, yun: 1 }) },
    ] });

  ev({ id: 'yao_zhenyao', once: false, cd: 60, cond: (s) => Y(s) && s.realm >= 2 && G.has(s, 'renjian'), w: 1.2,
    text: '镇妖司的猎妖使认出了你的妖气。一张缚妖网从天而降。',
    choices: [
      { t: '死战', do: (s) => G.roll(s, 0.5, 'gen') ? '你撕碎了缚妖网，猎妖使丢下同伴逃了。' + A(s, { cult: G.cultPct(s, 0.15), karma: -5 }) : Math.random() < 0.15 ? '你被押上了斩妖台。' + G.die(s, '镇妖司斩妖台', 'yaodan') : '你断了一条手臂才逃出来。' + A(s, { gen: -1 }) },
      { t: '化回原形，遁入山林', do: (s) => G.roll(s, 0.6, 'yun') ? '你在深山里躲了三年。' : '猎妖使的追魂香跟了你三千里。你最后跳进了一条地下暗河，才甩掉他们。' + A(s, { xin: 1 }) },
    ] });

  ev({ id: 'yao_yaodan', once: false, cd: 90, cond: (s) => Y(s) && s.realm >= 3, w: 0.4,
    text: '一伙人族修士在你洞府外布下了困妖大阵。为首的人喊道：「妖丹期的大妖！剖了丹，够咱们兄弟筑基了！」',
    choices: [
      { t: '破阵杀出', do: (s) => G.roll(s, 0.55, 'gen') ? '你一口妖火烧穿了大阵。阵中五人，无一生还。' + A(s, { cult: G.cultPct(s, 0.2), karma: -10 }) : Math.random() < 0.18 ? G.die(s, '人族修士围猎', 'yaodan') : '你拼着重伤，才从阵眼撕开一道口子。' + A(s, { gen: -2 }) },
      { t: '放弃洞府，从地下遁走', do: (s) => '你又一次失去了家。' + A(s, { stones: -Math.floor(s.stones * 0.5), xin: 1 }) },
    ] });

  ev({ id: 'long_xuemai', cond: (s) => Y(s) && B(s, 'long') && s.realm >= 2,
    text: '龙宫传来消息：老龙王病重，各支龙族要争夺储君之位。你身上的龙血，忽然成了别人眼中的刺。',
    choices: [
      { t: '入龙宫争位', do: (s) => G.roll(s, 0.35, 'gen') ? '你在龙门试炼中力压嫡系，被立为龙宫储君之一。' + G.join(s, '东海龙宫') + A(s, { cult: G.cultPct(s, 0.3), mei: 2 }) + G.flag(s, 'longchu') : '嫡系太子在试炼中暗算了你。你被逐出东海。' + G.join(s, '无') + (s.departed['东海龙宫'] = true, '') + A(s, { xin: 2 }) },
      { t: '远离东海', do: (s) => '你游向了无人知晓的深海。' + A(s, { xin: 1, cult: G.cultPct(s, 0.1) }) },
    ] });

  ev({ id: 'she_zoujiao', pri: 1, cond: (s) => Y(s) && B(s, 'she') && s.realm >= 4 && !G.has(s, 'hualong'),
    text: '你已修成蛟身。按古老的规矩，蛟要「走水」——顺江而下，一路入海，过了东海龙门，方能化龙。沿途的人族会视你为灾。',
    choices: [
      { t: '走蛟入海', do: (s) => {
        if (G.roll(s, 0.4, 'xin')) { s.root *= 1.15; s.lifeMult *= 1.1; G.recalcLife(s); return '洪水滔天，你一路冲破十三座镇江塔，在龙门前长啸一声，鳞甲化金。你化龙了。' + G.flag(s, 'hualong') + A(s, { gen: 3, karma: -10 }) + ' <i class="fx">〔血脉蜕变·龙〕</i>'; }
        return Math.random() < 0.4 ? '一个老僧站在江心，问你：「你可知这一路淹了多少人家？」他的钵盂罩了下来。' + G.die(s, '走蛟失败，镇于江底', 'zhan') : '你被斩蛟剑所伤，退回深潭。' + A(s, { gen: -1, life: -30 });
      } },
      { t: '不走水，从地下暗河入海', do: (s) => G.roll(s, 0.25, 'wu') ? '你花了一百年，在地脉中走出了一条无人知晓的路。你化龙了——没有淹死一个人。' + G.flag(s, 'hualong') + (s.root *= 1.15, '') + A(s, { karma: 30, xin: 2 }) : '暗河的尽头是一面石壁。你在黑暗中又等了五十年。' + A(s, { xin: 2 }) },
      { t: '放弃化龙', do: (s) => '你盘在深潭底，看着水面上的月亮。蛇也好，蛟也好，都是活着。' + A(s, { xin: 3 }) },
    ] });

  ev({ id: 'lang_yue', once: false, cd: 15, cond: (s) => Y(s) && B(s, 'lang') && s.realm >= 1,
    text: '满月之夜，你仰头长嗥，月华如水涌入体内。',
    do: (s) => A(s, { cult: G.cultPct(s, 0.15) }) });

  ev({ id: 'lang_qianxi', cond: (s) => Y(s) && B(s, 'lang') && s.realm >= 2 && s.faction === '苍狼部',
    text: '北原大雪，苍狼部要南迁。镇妖司的北营正卡在必经之路上。头狼看向了你。',
    choices: [
      { t: '率先锋冲营', do: (s) => G.roll(s, 0.5, 'gen') ? '你撕开了镇妖司的防线，狼群穿过了雪原。族人称你为「破营者」。' + A(s, { cult: G.cultPct(s, 0.3), mei: 2 }) : '你身中十七箭，被族人拖回来时只剩一口气。' + A(s, { gen: -1, xin: 2 }) },
      { t: '提议绕道北冥边缘', do: (s) => '绕道多走了三个月，冻死了一些老弱，但没有一头狼死在人族刀下。' + A(s, { wu: 1, xin: 1 }) },
    ] });

  ev({ id: 'hu_wei', once: false, cd: 60, cond: (s) => Y(s) && B(s, 'hu') && s.realm >= 2 && (s.flags.tails || 1) < 9,
    text: '某个清晨，你感到尾椎处一阵灼热。',
    do: (s) => { s.flags.tails = (s.flags.tails || 1) + 1; return `你生出了第${s.flags.tails}条尾巴。` + A(s, { mei: 1, cult: G.cultPct(s, 0.1) }); } });

  ev({ id: 'xiong_bili', cond: (s) => Y(s) && B(s, 'xiong') && s.realm >= 1,
    text: '黑山熊王寨每十年一次比力大会。擂台上的石锁有千斤重。',
    choices: [
      { t: '上台', do: (s) => G.roll(s, 0.5, 'gen') ? '你举起了石锁，又扔下了山崖。熊王大笑，赐你一坛百年猴儿酒。' + A(s, { gen: 1, cult: G.cultPct(s, 0.2) }) : '你被摔下了擂台。没关系，下次再来。' + A(s, { gen: 1 }) },
      { t: '躲在台下吃蜂蜜', do: (s) => '蜂蜜真甜。' + A(s, { yun: 1 }) },
    ] });

  ev({ id: 'he_ming', cond: (s) => Y(s) && B(s, 'he') && s.realm >= 1,
    text: '你在云海上独自起舞，一声鹤唳，响彻九皋。',
    do: (s) => '远处山中的一位隐士放下了茶杯，静静听完。' + A(s, { xin: 2 }) });

  ev({ id: 'feng_wutong', cond: (s) => Y(s) && B(s, 'feng') && s.realm >= 2,
    text: '凤非梧桐不栖。你找到了一株三千年的梧桐，树下却已经住了一个人族老隐士。',
    choices: [
      { t: '与他共居', do: (s) => '老隐士每天给你讲人间的事。他死的那年，梧桐开了一树的花。' + A(s, { wu: 1, xin: 1, karma: 10 }) },
      { t: '赶他走', do: (s) => '他搬走了。你在梧桐上栖了百年，却总觉得少了点什么。' + A(s, { cult: G.cultPct(s, 0.3) }) },
    ] });

  // ===== 魔族 =====
  ev({ id: 'mo_shengcun', cond: (s) => M(s) && s.age >= 2 && s.age <= 10 && !G.has(s, 'renjian'),
    text: '魔渊里没有白天。你和一群同龄的魔崽子争夺一块从裂缝里漏下来的魔晶。',
    choices: [
      { t: '抢', do: (s) => G.roll(s, 0.5, 'gen') ? '你抢到了，满嘴是血。' + A(s, { gen: 1, cult: 10 }) : '你被打得头破血流。' + A(s, { xin: 1 }) },
      { t: '分给最瘦的那个', do: (s) => '那个瘦弱的魔崽后来一直跟着你。在魔渊，有一个能背靠背的同伴，比什么都重要。' + A(s, { karma: 10, mei: 1 }) + G.flag(s, 'mo_huoban') },
    ] });

  ev({ id: 'mo_nuli', cond: (s) => M(s) && G.has(s, 'nuli') && s.age >= 8 && s.age <= 20,
    text: '奴隶营的看守喝醉了。营地的栅栏有一处被魔兽撞断了。',
    choices: [
      { t: '逃', do: (s) => G.roll(s, 0.5, 'yun') ? '你跑进了魔渊的荒野。从今天起，你是自由的。' + G.join(s, '无') + A(s, { xin: 2 }) + G.flag(s, 'free_mo') : '你被抓了回来，鞭子抽了三天。' + A(s, { gen: -1, xin: 2 }) },
      { t: '带上所有能走的人一起逃', do: (s) => G.roll(s, 0.35, 'mei') ? '一百多个奴隶跟着你冲出了营地。他们叫你「首领」。' + G.join(s, '无') + A(s, { mei: 2, karma: 20 }) + G.flag(s, 'free_mo') : '人太多，动静太大。只有你一个人逃了出来。' + G.join(s, '无') + A(s, { xin: 3 }) },
    ] });

  ev({ id: 'mo_renjian', once: false, cd: 10, cond: (s) => M(s) && G.has(s, 'renjian') && !G.has(s, 'shiling') && s.age >= 6,
    text: '中州的灵气像细针一样，一根一根扎进你的骨头。',
    do: (s) => '你又咳了一夜的黑血。' + A(s, { life: -2 }) });

  ev({ id: 'mo_qiying', cond: (s) => M(s) && G.has(s, 'renjian') && s.age >= 8 && s.age <= 18,
    text: '村里的孩子发现了你额上的魔纹。他们拿石头砸你，喊你「魔崽子」。养父母挡在你身前。',
    choices: [
      { t: '忍着', do: (s) => '你跟着养父母搬了家。他们从没问过你是什么。' + A(s, { xin: 2 }) },
      { t: '魔气失控', do: (s) => '黑气从你身上爆开。等你醒来，那几个孩子躺在地上，再也没起来。养父母看着你，眼神变了。' + A(s, { gen: 2, karma: -20 }) + G.flag(s, 'mo_shikong') },
    ] });

  ev({ id: 'mo_mojun', cond: (s) => M(s) && s.realm >= 3,
    text: '七魔君之一的「赤魇」派人送来请柬：魔渊要南下，需要你这样的人。',
    choices: [
      { t: '投效赤魇魔君', do: (s) => '你成了赤魇麾下的魔帅。' + G.join(s, '赤魇魔域') + A(s, { stones: 300, cult: G.cultPct(s, 0.2) }) },
      { t: '拒绝', do: (s) => '使者冷笑而去。你知道，在魔渊拒绝魔君，就要做好被追杀的准备。' + A(s, { xin: 2 }) + G.flag(s, 'chou_mojun') },
    ] });

  ev({ id: 'mo_xiedao', cond: (s) => M(s) && s.realm >= 4,
    text: '你在魔渊最深处发现了一处上古遗迹。壁画上，魔族与人族并肩站在天柱之下——原来很久很久以前，你们是同一族。',
    do: (s) => '你在壁画前坐了三天。' + A(s, { wu: 2, xin: 2 }) + G.flag(s, 'xianlu1') });

  // ===== 器灵 =====
  ev({ id: 'qi_dengdai', once: false, cd: 12, cond: (s) => Q(s) && !G.has(s, 'zhu') && s.age >= 2,
    text: (s) => G.pick(['又过了一年。没有人来。', '一只老鼠在你身上做了窝。', '你数着头顶石缝里漏下的光，一天，两天……', '你梦见了上一个主人。你已经记不清他的脸了。']),
    do: (s) => A(s, { xin: 1 }) });

  ev({ id: 'qi_renzhu', pri: 2, cond: (s) => Q(s) && !G.has(s, 'zhu') && s.age >= 15 && s.realm >= 1,
    text: (s) => G.has(s, 'jing') ? '铜镜前梳头的少女长大了，要远嫁。她把你收进了嫁妆箱。这一路，你听见了外面的世界。某夜，一个修士潜进了车队，伸手摸向你——' : '终于有人来了。一个满身是伤的少年，跌跌撞撞闯进了你所在的地方。他的身后，是一个追杀他的魔修。',
    choices: [
      { t: '认那少年为主', if: (s) => !G.has(s, 'jing'), do: (s) => '你的器身发出一声清鸣，飞入少年手中。那一夜，你们一起斩了魔修。他叫你「伙计」。' + G.flag(s, 'zhu', 'good') + A(s, { cult: G.cultPct(s, 0.3) }) },
      { t: '认那魔修为主', if: (s) => !G.has(s, 'jing'), do: (s) => '魔修狞笑着握住了你。少年的血，溅在了你的身上。' + G.flag(s, 'zhu', 'evil') + A(s, { gen: 2, karma: -20 }) },
      { t: '护住少女，惊走那修士', if: (s) => G.has(s, 'jing'), do: (s) => '你镜面一闪，修士惨叫着捂住了眼睛。少女从此把你贴身带着。' + G.flag(s, 'zhu', 'good') + A(s, { karma: 10 }) },
      { t: '谁也不认', do: (s) => '你沉入地底。你还要再等。' + A(s, { xin: 2 }) },
    ] });

  ev({ id: 'qi_zhusi', cond: (s) => Q(s) && G.has(s, 'zhu') && s.age >= 60, w: 1.5,
    text: '你的主人老了。临终前，主人握着你，说：「这辈子……多谢你。」',
    choices: [
      { t: '随主人一同入葬', do: (s) => '你在棺木中陪着他，又睡了很多年。' + A(s, { xin: 3 }) + G.flag(s, 'zhu', '') },
      { t: '离开，寻找新的主人', do: (s) => '你飞出了窗外。' + G.flag(s, 'zhu', '') },
      { t: '自己去看看这个世界', if: (s) => s.realm >= 3, do: (s) => '你散去旧器身，以积蓄的灵力凝成血肉。你第一次不为任何人而活。' + G.flag(s, 'zhu', '') + G.flag(s, 'free') + A(s, { xin: 2 }) },
    ] });

  ev({ id: 'qi_duoshe', cond: (s) => Q(s) && s.flags.zhu === 'evil' && s.realm >= 2,
    text: '你的魔修主人用你杀了太多人。你的器身被血浸透，器魂在怨气中翻滚。某夜，他重伤昏迷，神魂毫无防备。',
    choices: [
      { t: '夺舍他', do: (s) => G.roll(s, 0.5, 'xin') ? '你挤入了他的识海，吞掉了他的神魂。你第一次用一双手，握住了自己。' + G.flag(s, 'zhu', '') + G.flag(s, 'free') + A(s, { karma: -10, mei: 2 }) : '他醒了。他用三昧真火烧了你七天七夜。' + A(s, { gen: -2, life: -100 }) },
      { t: '继续做他的刀', do: (s) => '刀，就该是刀。' + A(s, { cult: G.cultPct(s, 0.3), karma: -15 }) },
    ] });

  ev({ id: 'qi_xiufu', once: false, cd: 25, cond: (s) => Q(s) && s.realm >= 1 && s.age >= 20,
    text: '你的器身上又多了几道裂纹。',
    choices: [
      { t: '吞噬天材地宝修补', if: (s) => s.stones >= 80, do: (s) => '裂纹愈合了，你的器身更加坚韧。' + A(s, { stones: -80, life: 10, cult: G.cultPct(s, 0.15) }) },
      { t: '沉眠温养', do: (s) => '你沉睡了很久。' + A(s, { life: 3 }) },
    ] });

  ev({ id: 'qi_jiyi', cond: (s) => Q(s) && s.realm >= 3,
    text: '你的器魂深处，有什么东西松动了。一段记忆浮了上来：你是在一场惊天大战中被铸成的，铸你的人，用的是自己的魂。',
    do: (s) => '你忽然明白，自己身上为何总有一缕不属于你的温度。' + A(s, { wu: 2, xin: 1 }) });
})();
