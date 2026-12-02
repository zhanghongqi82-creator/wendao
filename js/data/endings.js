/* 结局：按顺序匹配，第一个满足条件者生效 */
(function () {
  const G = window.G;
  const pn = (s) => (s.partner ? G.cname(s, s.partner) : '');
  const E = (id, name, cond, text) => ({ id, name, cond, text });
  G.ENDINGS = [
    E('xianlv', '神仙眷侣', (s) => s.endId === 'ascend' && s.partner && !s.flags.partner_dead,
      (s) => `飞升那日，${pn(s)}握着你的手，与你一同踏入仙光。三千七百年的断路，原来要两个人才走得通。`),
    E('wuqing', '无情证道', (s) => s.endId === 'ascend' && s.flags.wuqing,
      '你斩尽尘缘，以无情之心叩开天门。仙光之中，你回头望了一眼人间，什么也没有想起。'),
    E('hualong', '鱼龙变化', (s) => s.endId === 'ascend' && s.flags.hualong,
      '你从一条深潭小蛇，走蛟入海，化龙登天。龙吟响彻东海，万妖俯首。'),
    E('feisheng', '白日飞升', (s) => s.endId === 'ascend',
      (s) => `你以${G.RACES[s.race].realms[6]}之身破开天门。仙路断绝三千七百年，${s.name}是第一个走过去的人。天外天究竟是什么，你很快就会知道了。`),
    E('duoshe', '为他人作嫁衣', (s) => s.endId === 'duoshe', '老祖的神魂涌入你的识海。你最后看见的，是自己的手抬起来，却不再听你使唤。云氏的族谱上，你的名字被悄悄改成了老祖的。'),
    E('yaodan', '妖丹被剖', (s) => s.endId === 'yaodan', '人族修士剖开你的腹部，取出那枚温热的妖丹。你的身躯被丢在山涧里，渐渐化回了原形。'),
    E('jie', '身死道消', (s) => s.endId === 'jie', '天劫之下，众生平等。你的名字很快被人遗忘，只有那座被雷劈焦的山头，还记得有人曾在这里问过道。'),
    E('zouhuo', '走火入魔', (s) => s.endId === 'zouhuo', '心魔吞噬了你的神智。你在狂乱中焚毁了洞府，最后死在自己的剑下。'),
    E('butian', '以身补天', (s) => s.endId === 'butian', (s) => `你走上天柱残骸，以一身修为填进那道裂隙。天柱合拢的那一刻，你回头看了${pn(s) || '人间'}最后一眼。`),
    E('xunqing', '殉情', (s) => s.endId === 'xunqing', (s) => `你替${pn(s) || '那人'}挡下了那一击。倒下时，你听见有人在喊你的名字。`),
    E('zhan', '血染长空', (s) => s.endId === 'zhan', (s) => `你死于${s.deathReason}。修仙路上，死于非命者十之八九，你只是其中之一。`),
    E('yaozhe', '少年夭折', (s) => s.age < 16, '你还没来得及看见这个世界的模样，便早早离开了。'),
    E('zhangjiao', '一宗之主', (s) => s.flags.zhangjiao, '你执掌太玄道宗百年，门下弟子万千。坐化那日，满山钟声长鸣。可那条飞升之路，你终究没有走完。'),
    E('renhuang', '人皇之侣', (s) => s.flags.huangpartner, (s) => `你陪着${pn(s)}守了一辈子江山。大胤的史书里，帝侧那个位置，只写了「仙人」二字。`),
    E('guoshi', '一代国师', (s) => s.flags.guoshi, '你以国师之身镇守大胤百年，护得一方山河太平。百姓为你立了生祠，香火至今不绝。'),
    E('jiazhu', '长生世家之主', (s) => s.flags.jiazhu, '你取代了老祖，成为云氏的新主人。坐在祠堂最高处时，你忽然明白了老祖当年为何要夺舍——长生的诱惑，谁能抵得住？'),
    E('yaohuang', '妖皇', (s) => s.race === '妖族' && s.realm >= 5, '你登临妖皇之位，万妖山海俯首称臣。寿尽那日，你化回原形，伏在山巅，像很多年前那只小兽一样看着月亮。'),
    E('mozun', '魔尊之殁', (s) => s.race === '魔族' && s.realm >= 5, '你成了魔渊的尊者，却终究没能带着族人回到中州。魔气散尽时，你想起了从未见过的、传说中的阳光。'),
    E('qihuaren', '器灵化人', (s) => s.race === '器灵' && s.flags.free, '你舍弃了器身，以凡人之躯走完了最后一程。你终于知道了冷暖，也知道了疼。你觉得值得。'),
    E('qisan', '器毁灵散', (s) => s.race === '器灵', '你的器身布满裂纹，终于在某个寂静的夜里断成两截。器魂散入天地，像一声很轻的叹息。'),
    E('dushou', '独守长生', (s) => s.flags.partner_dead && s.realm >= 2, (s) => `${pn(s) || '那人'}走后，你又独自活了很多年。长生原来是这样的：所有人都会离开，只剩你记得。`),
    E('baishou', '白首同归', (s) => s.partner && !s.flags.partner_dead, (s) => `你与${pn(s)}相守一生，在同一年的同一个冬天，相继坐化于洞府。洞府外的梅花开了。`),
    E('fanren', '凡人一生', (s) => !s.dao, '你从未踏入仙途。娶妻生子，耕田读书，老来在院中晒太阳。仙人的故事，只是孙辈床前的传说。'),
    E('baishou_wendao', '白首问道', (s) => s.realm <= 2, (s) => `你止步于${G.RACES[s.race].realms[s.realm]}，耗尽寿元也没能再进一步。临终前你仍在打坐，像每一个普通的修士。`),
    E('zuohua', '坐化洞府', (s) => s.realm >= 3, (s) => `你以${G.RACES[s.race].realms[s.realm]}之身坐化。洞府封闭，留下一卷手札，等待下一个有缘人。`),
    E('chengui', '尘归尘', () => true, '你的一生落幕了。'),
  ];
})();

/* 明确终局优先，生平成就只在寿终时参与匹配。 */
(function () {
  const G=window.G;
  const E=(id,name,cond,text)=>({id,name,cond,text});
  const rows=[
    ['tj','留剑后人','你将剑祭从阁规中删去，留下一池清水与无数无需献命的剑。'],
    ['dj','古寺晚钟','最后一声晚钟响时，山门仍向人、妖与流民开着。'],
    ['dd','丹方济世','你的药典没有封在秘库里。临终时，窗外有人来送今年新采的药。'],
    ['tg','万器有名','器灵把自己的名字刻在炉边。你离去之后，没有人再把它们称作无主炉材。'],
    ['hh','春水解契','你守了一生的新规留了下来。合修者可相守，也可自由离去。'],
    ['xh','血池止流','你未能挽回所有死者，却让后来的人不用再填进那座血池。'],
    ['wg','渡尽无名','乌九送来最后一本魂账，上面已没有无人认领的空行。'],
    ['sx','无门之市','你的墓在散修集市后山，没人知道你的师承，每个摊主却都记得你。'],
    ['dynew','山河有籍','旧粮账与亡者名册留在民间。你寿尽时，沿河有许多人为你燃灯。'],
    ['by','孤关余灯','孤雁关重建后的第一个雪夜，你安静离去。城门为最后一队归人留着灯。'],
    ['lu','阵图无锁','后人按你的图解开旧阵，不必再以血脉献祭。你在阵中安睡。'],
    ['jiang','百年故友','姜迟再次醒来时，你已经不在。桌上留着地图和你替他送回的信。'],
    ['qinew','器铭长存','你的器身终会锈蚀，刻在炉壁上的名字却传到后来者的耳中。'],
    ['mortalnew','乡间长灯','你没留下仙法，留下了渠、屋和几册书。乡人说起你的名字时，总会添一件小事。']
  ];
  // 原来的生平结局不可抢占死亡原因。
  const oldOnly=['zhangjiao','renhuang','guoshi','jiazhu','yaohuang','mozun','qihuaren','qisan','dushou','baishou','fanren','baishou_wendao','zuohua'];
  for(const e of G.ENDINGS) if(oldOnly.includes(e.id)){const cond=e.cond;e.cond=s=>s.endId==='old'&&cond(s);}
  G.ENDINGS.find(e=>e.id==='fanren').text='你从未踏入仙途。耕田读书，老来在院中晒太阳。仙人的故事，成了乡人晚饭后的闲谈。';
  G.ENDINGS.unshift(
    E('truth','天外天真相',s=>s.endId==='ascend'&&s.flags.truth_path,'你循虚空潮越过索魂的牢笼，将第一封不受天门截留的信送回玄黄界。后来者终于知道，天外仍有路。'),
    E('shoutian','长夜守天',s=>s.endId==='shoutian','你接过封门印。岁月从天柱旁流过，你记得每一个为守住人间付过代价的名字。'),
    E('lunhui','携忆入轮回',s=>s.endId==='lunhui','引魂灯映着那一页记忆。谢灯没有催你，你读完最后一行，才松开了这一世的手。')
  );
  const wuqingIndex=G.ENDINGS.findIndex(e=>e.id==='wuqing');
  const [wuqing]=G.ENDINGS.splice(wuqingIndex,1);
  G.ENDINGS.splice(G.ENDINGS.findIndex(e=>e.id==='xianlv'),0,wuqing);
  const extras=rows.map(([id,name,text])=>E('legacy_'+id,name,s=>s.endId==='old'&&(s.flags['merit_'+id]||0)>=3,text));
  for(const [id,name,text] of [
    ['dragon','潮生同契','你与龙裔守着海堤走完余生。潮退之后，两族的人都来添上一块石。'],
    ['phoenix','梧桐旧约','最后一次凤火熄灭时，你们仍记得彼此。树下旧纸上的字已经淡了，约定没有。'],
    ['sword','铸剑为犁','你与剑灵一起老去，旧剑化作农具。田间的风再没有喊过谁是主人。']
  ]) extras.unshift(E('vow_'+id,name,s=>s.endId==='old'&&s.partner===id&&!s.flags.partner_dead&&s.flags['vow_'+id],text));
  G.ENDINGS.splice(G.ENDINGS.findIndex(e=>e.id==='yaohuang'),0,...extras);
})();
