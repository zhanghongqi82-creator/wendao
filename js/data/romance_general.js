/* 通用情缘事件（第一批）与新增结局
   求缘类：尚无道侣，取情缘最深者；相守类：已有道侣且道侣在世 */
(function () {
  const G = window.G, A = G.add, L = G.love, P = G.cultPct;
  const C = (s, min) => (!s.partner ? G.topRel(s, min) : null);
  const ok = (s) => s.partner && !s.flags.partner_dead;
  const since = (s) => s.age - ((s.rel[s.partner] && s.rel[s.partner].since) || s.age);
  const court = (e) => G.EVENTS.push(Object.assign({ authored: true, social: true, group: 'romance_gen', groupCd: 4, requiresNot: ['lianyin', 'fan_hun'] }, e));
  const pair = (e) => G.EVENTS.push(Object.assign({ authored: true, social: true, group: 'romance_gen', groupCd: 4 }, e));
  const N = (id) => '{n:' + id + '}';

  // ================= 求缘 =================
  court({ id: 'rg_mijing_kun', cultivator: true, cond: (s) => s.realm >= 2 && C(s, 15),
    text: (s) => `秘境坍塌，你和${N(C(s, 15))}被困在同一处石室里。出口要等十日后禁制自行松动。`,
    choices: [
      { t: '把仅剩的辟谷丹分给{t}', do: (s) => '十天里，你们说了这辈子最多的话。出来的时候，你们都瘦了一圈，却谁也没提那十天。' + L(s, C(s, 15), 15) },
      { t: '各自打坐，等禁制松开', do: (s) => '石室里很安静。第九天夜里，{t}忽然说：「你呼吸的声音，我记住了。」' + L(s, C(s, 15), 8) + A(s, { cult: P(s, 0.1) }) },
    ] });

  court({ id: 'rg_xinwu', cond: (s) => C(s, 30),
    text: (s) => `${N(C(s, 30))}临别时塞给你一样东西，转身就走，连句话都没留。你打开一看——`,
    choices: [
      { t: '是一缕用红绳系着的头发', do: (s) => '结发。你把它贴身放着，很多年都没有拿出来过。' + L(s, C(s, 30), 12) + G.flag(s, 'xinwu') },
      { t: '是一块刻了一半的玉佩', do: (s) => '另一半刻着什么，你要等下次见面才知道。' + L(s, C(s, 30), 10) + G.flag(s, 'xinwu') },
    ] });

  court({ id: 'rg_shengchen', cond: (s) => C(s, 25),
    text: (s) => `你无意中得知，今天是${N(C(s, 25))}的生辰。{t}自己大概都忘了。`,
    choices: [
      { t: '亲手煮一碗长寿面送去', do: (s) => '{t}捧着那碗面，很久没有动筷子。「从来没人……」后面的话，{t}没说出口。' + L(s, C(s, 25), 12) + G.trust(s, C(s, 25), 10) },
      { t: '送一件贵重法器', if: (s) => s.stones >= 80, do: (s) => '{t}收下了，道了谢。礼很重，可{t}好像没有你想的那么高兴。' + A(s, { stones: -80 }) + L(s, C(s, 25), 6) },
      { t: '假装不知道', do: (s) => '很多年后{t}提起这天，说那年生辰过得很冷清。你什么也没说。' },
    ] });

  court({ id: 'rg_shenfen', cond: (s) => C(s, 35) && s.race !== '人族',
    text: (s) => `${N(C(s, 35))}一直以为你是人族。今夜月圆，你的${s.race === '妖族' ? '妖纹' : s.race === '魔族' ? '魔纹' : '器纹'}压不住了。`,
    choices: [
      { t: '坦白一切', do: (s) => { const id = C(s, 35); return G.roll(s, 0.55, 'mei') ? '{t}看了你很久，伸手摸了摸那道纹路：「疼吗？」' + L(s, id, 15) + G.trust(s, id, 20) : '{t}退后了一步。那一步很小，你却记了很多年。' + L(s, id, -10); } },
      { t: '找借口离开', do: (s) => '你躲了三天。再见面时，{t}什么都没问，可你知道{t}看见了。' + G.trust(s, C(s, 35), -15) },
    ] });

  court({ id: 'rg_jiuhou', cond: (s) => C(s, 40),
    text: (s) => `庆功宴上，${N(C(s, 40))}喝多了，靠在你肩上，含含糊糊说了一句什么。`,
    choices: [
      { t: '问{t}说了什么', do: (s) => '{t}醒了一半，红着脸说：「没什么。」第二天，{t}躲了你一整天。' + L(s, C(s, 40), 10) },
      { t: '假装没听清', do: (s) => '其实你听清了。你把那句话放在心里，等{t}清醒的时候再说一遍。' + L(s, C(s, 40), 8) },
    ] });

  court({ id: 'rg_jiuqing', cond: (s) => C(s, 30),
    text: (s) => `有人告诉你，${N(C(s, 30))}年少时曾有过一个心上人，后来那人死了。{t}至今每年都去扫墓。`,
    choices: [
      { t: '陪{t}去扫墓', do: (s) => '墓前，{t}讲了很多那个人的事。临走时，{t}对着墓碑说：「我遇到一个人。你会替我高兴的吧。」' + L(s, C(s, 30), 15) },
      { t: '不去打扰', do: (s) => '你没有问，也没有提。{t}后来知道你知道，反而松了口气。' + L(s, C(s, 30), 5) + G.trust(s, C(s, 30), 10) },
    ] });

  court({ id: 'rg_beizhua', cultivator: true, group: ['romance_gen', 'ambush'], groupCd: 6, cond: (s) => s.realm >= 2 && C(s, 35),
    text: (s) => `${N(C(s, 35))}被仇家掳走了。对方传话：拿你的命来换。`,
    choices: [
      { t: '只身赴约', do: (s) => G.roll(s, 0.5, 'gen') ? '你杀穿了那座山寨。{t}看着满身是血的你，扑进了你怀里。' + L(s, C(s, 35), 20) : Math.random() < 0.08 ? '你救出了{t}，自己却倒在了山门前。' + G.die(s, '为救心上人', 'xunqing') : '你们都活着出来了。你在床上躺了半年。' + L(s, C(s, 35), 20) + A(s, { gen: -1 }) },
      { t: '搬救兵，设计周旋', do: (s) => G.roll(s, 0.5, 'wu') ? '你设了一个局，兵不血刃救出了{t}。' + L(s, C(s, 35), 12) : '救兵来晚了。{t}受了重伤，好在性命无碍。' + L(s, C(s, 35), 6) },
    ] });

  court({ id: 'rg_shimen_zu', cond: (s) => C(s, 45),
    text: (s) => `${N(C(s, 45))}的长辈找上门来：「你配不上{t}。离{t}远一点。」`,
    choices: [
      { t: '「配不配，{t}说了算。」', do: (s) => '长辈拂袖而去。{t}知道后，第一次当着你的面哭了。' + L(s, C(s, 45), 12) },
      { t: '以实力证明自己', do: (s) => G.roll(s, 0.4, 'gen') ? '你在长辈面前接下了三招。长辈收回了那句话。' + L(s, C(s, 45), 10) + A(s, { cult: P(s, 0.1) }) : '你接了两招就倒下了。长辈摇摇头走了，{t}却把你扶了起来。' + L(s, C(s, 45), 8) + A(s, { gen: -1 }) },
      { t: '默默疏远', do: (s) => '你开始躲着{t}。{t}来找过你几次，后来就不来了。' + L(s, C(s, 45), -20) },
    ] });

  court({ id: 'rg_yuanxing', cond: (s) => C(s, 30) && s.age >= 20,
    text: (s) => `你要远行了，去一个很远的地方，不知道几年能回来。${N(C(s, 30))}来送你，站在渡口不说话。`,
    choices: [
      { t: '「等我回来。」', do: (s) => '{t}点了点头。你回来的时候，{t}还在渡口。' + L(s, C(s, 30), 12) },
      { t: '「一起走吧。」', do: (s) => G.roll(s, 0.5, 'mei') ? '{t}犹豫了一下，跳上了船。那一路，是你这辈子最好的日子。' + L(s, C(s, 30), 18) + A(s, { cult: P(s, 0.1) }) : '{t}摇摇头：「我走不了。」船开的时候，{t}一直在岸边挥手。' + L(s, C(s, 30), 5) },
      { t: '什么都不说，转身上船', do: (s) => '船开了很远，你回头，{t}还站在那里。' + L(s, C(s, 30), 3) },
    ] });

  court({ id: 'rg_huaxiang', cond: (s) => C(s, 20),
    text: (s) => `你在${N(C(s, 20))}的书案上，看见了一幅没画完的画像。画上的人，是你。`,
    choices: [
      { t: '提笔替{t}补完', do: (s) => '{t}回来看见，愣在原地。你们谁也没说话，可那幅画后来一直挂在{t}的房里。' + L(s, C(s, 20), 10) },
      { t: '悄悄放回原处', do: (s) => '你装作没看见。可从那天起，你开始注意{t}看你的眼神。' + L(s, C(s, 20), 6) },
    ] });

  court({ id: 'rg_qinggu', cultivator: true, cond: (s) => s.realm >= 2 && C(s, 20),
    text: (s) => `你中了南疆的情蛊。蛊虫在心口发烫，催着你去找最在意的人——你脑海里浮现的，是${N(C(s, 20))}。`,
    choices: [
      { t: '去找{t}', do: (s) => '你在{t}面前说了很多平时说不出口的话。蛊解了，话却收不回来了。' + L(s, C(s, 20), 15) + A(s, { xin: -1 }) },
      { t: '闭关硬扛', do: (s) => G.roll(s, 0.5, 'xin') ? '你以心火炼化了蛊虫，三天三夜没合眼。' + A(s, { xin: 2 }) : '蛊毒入了心脉，你折损了一些修为。' + A(s, { cult: -P(s, 0.3), life: -5 }) },
    ] });

  court({ id: 'rg_jiuming', cultivator: true, cond: (s) => s.realm >= 2 && C(s, 10),
    text: (s) => `你在斗法中失手，眼看就要被一剑穿心——${N(C(s, 10))}替你挡住了。{t}的手臂上多了一道很深的口子。`,
    choices: [
      { t: '亲手为{t}包扎', do: (s) => '你包扎得很笨，{t}疼得直抽气，却一直在笑。' + L(s, C(s, 10), 12) },
      { t: '许诺他日必报此恩', do: (s) => '{t}说：「谁要你报恩。」' + L(s, C(s, 10), 8) },
    ] });

  court({ id: 'rg_yuxie', cond: (s) => C(s, 15),
    text: (s) => `暴雨，你和${N(C(s, 15))}挤在一座破亭子里。亭子漏雨，只剩一个角是干的。`,
    choices: [
      { t: '把干的那个角让给{t}', do: (s) => '你淋了一夜的雨。{t}把外衣搭在你身上，自己也湿透了。' + L(s, C(s, 15), 10) },
      { t: '和{t}挤在一起', do: (s) => '你们肩膀挨着肩膀，听了一夜的雨。' + L(s, C(s, 15), 12) },
    ] });

  court({ id: 'rg_xiangqin', cond: (s) => C(s, 50),
    text: (s) => `${N(C(s, 50))}问你：「你想过……以后吗？」`,
    choices: [
      { t: '「想过。想和你一起。」', do: (s) => '{t}没有说话，只是把手伸了过来。' + L(s, C(s, 50), 15) },
      { t: '「修道之人，不想以后。」', do: (s) => '{t}笑了一下：「也是。」那笑容很淡，你过了很多年才明白是什么意思。' + L(s, C(s, 50), -5) + A(s, { xin: 1 }) },
    ] });

  // ================= 相守 =================
  pair({ id: 'rp_hufa', cultivator: true, cond: (s) => ok(s) && s.realm >= 2,
    text: '{n:__P}要闭关冲击瓶颈，让你替{t}护法。七七四十九天，洞府外不能离人。',
    choices: [
      { t: '守满四十九天', do: (s) => '第三十天，有劫修来犯，你把他们挡在了百里之外。{t}出关时，看见你满身是伤，一句话都说不出来。' + L(s, s.partner, 10) + A(s, { gen: -1 }) },
      { t: '布下阵法，自己也去修炼', do: (s) => '阵法守住了。{t}出关时，你们一起突破了一个小境界。' + A(s, { cult: P(s, 0.2) }) },
    ] });

  pair({ id: 'rp_chaojia', cond: (s) => ok(s) && since(s) >= 5,
    text: '你和{n:__P}为一件小事吵了起来。吵到最后，你们都忘了最开始是为什么吵的。{t}摔门出去了。',
    choices: [
      { t: '追出去', do: (s) => '{t}就蹲在洞府外的石阶上，等着你追出来。' + L(s, s.partner, 5) },
      { t: '等{t}自己回来', do: (s) => '{t}在外面坐到天亮才回来。你们谁都没提昨晚的事，但那天你给{t}煮了粥。' + L(s, s.partner, 2) },
    ] });

  pair({ id: 'rp_guonian', cond: (s) => ok(s) && G.social(s),
    text: '除夕。你和{n:__P}在洞府里守岁。山下凡人的村子里，爆竹声一阵接一阵。',
    choices: [
      { t: '下山去凑热闹', do: (s) => '你们混在凡人里看了一场社火，吃了糖葫芦，{t}还被人当成了你的凡人亲眷。' + L(s, s.partner, 6) + A(s, { xin: 1 }) },
      { t: '就在洞府里', do: (s) => '你们煮了一锅饺子，围着炉火说了一夜的话。' + L(s, s.partner, 6) },
    ] });

  pair({ id: 'rp_shoutu', cultivator: true, cond: (s) => ok(s) && s.realm >= 4 && since(s) >= 20,
    text: '{n:__P}从山下捡回一个孤儿，说想收作你们共同的弟子。',
    choices: [
      { t: '收下', do: (s) => `孩子很快学会了叫你们「师父」「${s.gender === '男' ? '师娘' : '师爹'}」，后来干脆分不清，两个都叫「师父」。` + L(s, s.partner, 8) + G.flag(s, 'tudi') + A(s, { xin: 1 }) },
      { t: '送去宗门', do: (s) => '{t}有些失望，但没有坚持。' + L(s, s.partner, -3) },
    ] });

  pair({ id: 'rp_shouyuan_cha', cond: (s) => ok(s) && since(s) >= 30 && s.realm >= 3,
    text: '你发现{n:__P}的鬓角有了白发。{t}的境界落后你太多，寿元也短了太多。',
    choices: [
      { t: '耗费积蓄为{t}寻延寿灵药', if: (s) => s.stones >= 200, do: (s) => '你跑遍了三州，买回一株千年寿元果。{t}吃下后，白发又黑了回去。' + A(s, { stones: -200 }) + L(s, s.partner, 10) },
      { t: '放慢自己的修行，陪{t}一起修', do: (s) => '你停下了冲击瓶颈，每天陪{t}打坐。{t}的境界一点点追了上来。' + A(s, { cult: -P(s, 0.4) }) + L(s, s.partner, 15) + G.flag(s, 'tongxin') },
      { t: '假装没看见', do: (s) => '你没说，{t}也没说。可你们都知道，那一天总会来。' },
    ] });

  pair({ id: 'rp_beipan_yi', cond: (s) => ok(s) && since(s) >= 10,
    text: '有人在你耳边说，{n:__P}暗中与你的仇家往来。还拿出了一封信，确是{t}的笔迹。',
    choices: [
      { t: '当面问{t}', do: (s) => '{t}看完信，脸色发白：「这是我替你向他求和的信。我不想你再拿命去拼了。」' + L(s, s.partner, 10) + G.trust(s, s.partner, 15) },
      { t: '暗中查证', do: (s) => '你查了三个月，查明了真相：{t}是在替你求和。你一直没敢告诉{t}你查过。' + G.trust(s, s.partner, -10) },
      { t: '信{t}，把信烧了', do: (s) => '你把信扔进火里，对挑拨的人说：「滚。」' + L(s, s.partner, 8) + G.trust(s, s.partner, 20) },
    ] });

  pair({ id: 'rp_gongjie', cultivator: true, cond: (s) => ok(s) && s.realm >= 3,
    text: '你渡劫的那天，{n:__P}没有退到安全的地方。{t}站在你身边，说：「要劈，一起劈。」',
    choices: [
      { t: '把{t}推开', do: (s) => '你把{t}推出了雷劫的范围。最后一道雷落下时，你听见{t}在喊你的名字。' + L(s, s.partner, 10) + (s.btTemp += 0.05, '') },
      { t: '握住{t}的手', do: (s) => '雷劫落在两个人身上，你们各分了一半。' + L(s, s.partner, 15) + (s.btTemp += 0.1, '') + A(s, { gen: -1 }) },
    ] });

  pair({ id: 'rp_hezang', cond: (s) => ok(s) && since(s) >= 50,
    text: '{n:__P}忽然问你：「我们以后，葬在一起好不好？」',
    choices: [
      { t: '「好。选一座看得见日出的山。」', do: (s) => '你们走了很多地方，最后选了东海边的一座小山。{t}在山顶种了一棵树。' + L(s, s.partner, 10) + G.flag(s, 'hezang') },
      { t: '「说什么死不死的。」', do: (s) => '{t}笑着打了你一下。可你心里记下了。' + L(s, s.partner, 5) },
    ] });

  pair({ id: 'rp_shouli', cultivator: true, group: ['romance_gen', 'ambush'], groupCd: 6, cond: (s) => ok(s) && s.realm >= 3 && since(s) >= 15,
    text: '{n:__P}外出历练，三个月没有音讯。魂灯的火苗越来越弱。',
    choices: [
      { t: '循着魂灯去找', do: (s) => {
        if (G.roll(s, 0.55, 'yun')) return '你在一座塌了的秘境里挖出了{t}。{t}还有一口气。你背着{t}走了七天七夜。' + L(s, s.partner, 15) + A(s, { gen: -1 });
        return '你找到的时候，魂灯刚刚熄灭。' + G.loseP(s) + A(s, { xin: 3 });
      } },
      { t: '守着魂灯等', do: (s) => G.roll(s, 0.5, 'yun') ? '第九十九天，{t}拖着一身伤回来了。' + L(s, s.partner, 8) : '魂灯在第一百天熄了。' + G.loseP(s) + A(s, { xin: 2 }) },
    ] });

  pair({ id: 'rp_zhaosheng', cond: (s) => ok(s) && since(s) >= 3,
    text: '清晨，你醒来，看见{n:__P}还在睡。窗外有鸟叫，一缕阳光正好落在{t}的眉心。',
    do: (s) => '你没有叫醒{t}。这一刻，你忽然觉得长生与否，都没那么重要了。' + L(s, s.partner, 5) + A(s, { xin: 1 }) });

  pair({ id: 'rp_yiyuan', cond: (s) => s.partner && s.flags.partner_dead && !s.flags.yiyuan,
    text: '{n:__P}走后，你整理{t}的遗物，翻出一封没寄出的信。信是写给你的，开头是：「如果你看到这封信……」',
    choices: [
      { t: '读完它', do: (s) => '{t}在信里说，希望你好好活下去，去看{t}没看过的地方。你照做了。' + A(s, { xin: 3 }) + G.flag(s, 'yiyuan') },
      { t: '原封不动地收起来', do: (s) => '你一直没敢拆。那封信陪了你很多年。' + A(s, { xin: 1 }) + G.flag(s, 'yiyuan') },
    ] });

  pair({ id: 'rp_xunhun', cultivator: true, cond: (s) => s.partner && s.flags.partner_dead && s.realm >= 4 && !s.flags.xunhun,
    text: '你听说幽冥渡口的引魂使，可以让生者再见亡魂一面。代价是一百年寿元。',
    choices: [
      { t: '去幽冥渡口', do: (s) => '你在渡口见到了{n:__P}。{t}说：「别等我了。」你说：「好。」然后你们都哭了。' + A(s, { life: -100, xin: 4 }) + G.flag(s, 'xunhun') },
      { t: '不去', do: (s) => '你没有去。你怕见了，就再也走不回来了。' + G.flag(s, 'xunhun') + A(s, { xin: 1 }) },
    ] });

  pair({ id: 'rp_tongxin_si', cultivator: true, cond: (s) => s.partner && s.flags.partner_dead && s.flags.tongxin && !s.flags.tx_choice,
    text: '你们结过同心契。{n:__P}走了，契约的另一端空了，你的心脉也开始一寸寸冷下去。',
    choices: [
      { t: '随{t}而去', do: (s) => '你闭上眼睛，任由同心契把你带走。' + G.die(s, '同心契断', 'tongxinshi') },
      { t: '斩断同心契，带着{t}的那份活下去', do: (s) => '斩契时，你吐了很多血。之后的岁月里，你常常觉得身边还有一个人。' + A(s, { life: -50, xin: 3 }) + G.flag(s, 'tx_choice') },
    ] });

  // ================= 新增结局 =================
  const E = (id, name, cond, text) => ({ id, name, cond, text });
  const pn = (s) => (s.partner ? G.cname(s, s.partner) : '那人');
  const before = (id) => G.ENDINGS.findIndex((e) => e.id === id);
  const insert = (at, list) => G.ENDINGS.splice(before(at), 0, ...list);
  insert('zhan', [
    E('tongxinshi', '同心而逝', (s) => s.endId === 'tongxinshi', (s) => `同心契的另一端，${pn(s)}在等你。你们说好的，要一起走。`),
  ]);
  insert('dushou', [
    E('beijiang', '镇守北疆', (s) => (s.flags.beijiang || 0) >= 5, '你在孤雁关守了一辈子。坐化那天，魔渊的黑风停了一日。北燕人说，那是魔族也在为你送行。'),
    E('chuandao', '开宗立派', (s) => s.flags.chuandao, '你没有飞升，却把道传了下去。很多年后，你的徒孙们在山门前立了一块碑，上面只刻着你说过的一句话。'),
    E('heyue', '魔君和约', (s) => s.flags.heyue, '你签下的那份和约，让魔族第一次在阳光下种出了麦子。你死后，那块边地被叫作「君麦原」。'),
    E('renyao', '人妖同归', (s) => s.race === '妖族' && s.flags.renyao_home, '你在人间住了很久，久到镇上的人都忘了你是妖。你死后，他们按人的规矩给你立了坟，坟头年年有人添土。'),
    E('xueying', '血债', (s) => s.flags.xueying, '你靠血婴丹多活了三百年。这三百年里，那一百个孩子的哭声从来没有停过。你死的那天，终于安静了。'),
  ]);
  insert('zuohua', [
    E('hezang', '同穴', (s) => s.flags.hezang && s.flags.partner_dead, (s) => `你被葬在东海边那座小山上，和${pn(s)}在一起。山顶那棵树，已经很高了。`),
    E('yiyuan', '替你看遍', (s) => s.flags.yiyuan && s.flags.kanjin, (s) => `你替${pn(s)}走完了信里写的每一个地方。最后一站，是你们初遇的地方。`),
  ]);
})();
