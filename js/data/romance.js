/* 道侣情缘：首批角色与通用情缘事件
   names: [男版, 女版] —— 主角为女时取男版，主角为男时取女版 */
(function () {
  const G = window.G, A = G.add, L = G.love, ev = (e) => G.EVENTS.push(e);
  const rc = G.rc;
  const met = (s, id) => s.rel[id] && s.rel[id].met;
  const free = (s, id) => !G.rejected(s, id) && !s.flags.lianyin && !s.flags.fan_hun && !met(s, id) && !s.partner && (s.race !== '器灵' || G.has(s, 'free'));

  Object.assign(G.CHARS, {
    jian: { names: ['沈既白', '沈清辞'], title: '太玄道宗 · 掌教亲传', desc: '清冷剑修。被宗门当作「补天之器」培养。' },
    huang: { names: ['姬承渊', '姬昭宁'], title: '大胤王朝 · 皇嗣', desc: '修人皇道的皇子/公主，身陷夺嫡。' },
    hu: { names: ['白霁', '白芷'], title: '青丘 · 九尾狐', desc: '九尾狐族的继承者，情劫未渡。' },
    mo: { names: ['夜阑', '阿烬'], title: '魔裔 · 流浪者', desc: '人魔混血，被两族共弃。' },
  });

  // ================= 沈既白 / 沈清辞（太玄剑修） =================
  ev({ id: 'jian_1', cond: (s) => free(s, 'jian') && s.realm >= 1 && (s.faction === '太玄道宗' || s.realm >= 2) && s.race !== '器灵', w: (s) => (s.faction === '太玄道宗' ? 3 : 0.6),
    text: (s) => s.faction === '太玄道宗'
      ? '宗门小比，你抽中的对手是掌教亲传{n:jian}。{t}一袭白衣立在台上，剑未出鞘，台下已经安静了。'
      : '秘境中你被妖兽围困，一道剑光自天外落下，斩尽兽群。持剑的人一袭白衣，冷冷看了你一眼：「太玄{n:jian}。不必言谢。」',
    choices: [
      { t: '全力出手', do: (s) => '你拼尽全力，也只在{t}的衣角留下了一道剑痕。{t}低头看了看，第一次正眼看你：「你叫什么？」' + L(s, 'jian', 10) + A(s, { gen: 1 }) },
      { t: '以守代攻，观{t}的剑', do: (s) => '你没有赢，却看清了{t}的每一剑。{t}收剑时多看了你一眼。' + L(s, 'jian', 7) + A(s, { wu: 1 }) },
    ] });

  ev({ id: 'jian_2', cond: (s) => rc(s, 'jian', 7, 2),
    text: '后山寒潭边，你又遇见了{n:jian}。{t}独自练剑，一招一式，像在跟谁较劲。',
    choices: [
      { t: '上前请教', do: (s) => '{t}没有拒绝。那一夜你们论剑到天明，{t}说你的剑「有烟火气」，不知是褒是贬。' + L(s, 'jian', 12) + A(s, { wu: 1 }) },
      { t: '静静看完，悄然离去', do: (s) => '你走时，听见身后剑声停了一瞬。' + L(s, 'jian', 8) },
    ] });

  ev({ id: 'jian_3', cond: (s) => rc(s, 'jian', 25, 3) && s.realm >= 2,
    text: '你无意间在问道峰下听见掌教与长老密谈：「{n:jian}乃补天之器。待其化神，便以其身补那天柱裂隙……此事，万不可让{t}知道。」',
    choices: [
      { t: '告诉{n:jian}', do: (s) => '{t}听完很久没有说话。最后{t}笑了一下，那是你第一次见{t}笑：「原来如此。难怪师尊从不让我下山。」' + L(s, 'jian', 15) + G.trust(s, 'jian', 20) + G.flag(s, 'jian_zhi') },
      { t: '把秘密藏在心里', do: (s) => '你什么都没说。再见{t}时，你不敢看{t}的眼睛。' + L(s, 'jian', 5) + G.flag(s, 'jian_mi') },
    ] });

  ev({ id: 'jian_4', cond: (s) => rc(s, 'jian', 45, 3),
    text: '大雪封山。{n:jian}来你的洞府避雪，两人围着一炉炭火，许久无话。{t}忽然问：「若有一日，要你在大道与我之间选一个，你选什么？」',
    choices: [
      { t: '「选你。」', do: (s) => '{t}别过脸去，耳根却红了。「……傻子。」' + L(s, 'jian', 18) },
      { t: '「大道。可我会带着你一起走。」', do: (s) => '{t}愣了一下，低声道：「好。」' + L(s, 'jian', 15) + A(s, { xin: 1 }) },
      { t: '「我不知道。」', do: (s) => '{t}点点头：「这才是实话。」' + L(s, 'jian', 8) + G.trust(s, 'jian', 10) },
    ] });

  ev({ id: 'jian_5', key: true, cond: (s) => rc(s, 'jian', 65, 3) && s.realm >= 3,
    text: (s) => '掌教下令：{n:jian}即刻入问心关，修无情道，斩尽尘缘。' + (G.has(s, 'jian_zhi') ? '你们都知道，无情道成之日，就是{t}被送上天柱之时。' : '{t}临入关前来找你，欲言又止。') + '这一次，你必须做出选择。',
    choices: [
      { t: '带{t}叛出太玄', do: (s) => {
        G.flag(s, 'tx_pan');
        if (G.roll(s, 0.5, 'gen')) return '你们在护山大阵合拢前一刻冲了出去。身后万剑齐鸣，你握紧了{t}的手。' + G.marry(s, 'jian') + G.join(s, '散修') + A(s, { karma: 10 });
        return '执法长老的剑追了上来。{t}回身挡在你面前。' + G.marry(s, 'jian') + G.join(s, '散修') + A(s, { gen: -2 }) + '<br>你们逃出来了，可{t}的剑骨裂了一道缝。';
      } },
      { t: '守在问心关外，等{t}出关', do: (s) => '你在关外结庐而居。春去秋来，石门始终没有打开。' + G.flag(s, 'jian_deng') + A(s, { xin: 2 }) },
      { t: '转身离去，成全{t}的道', do: (s) => '你没有回头。很多年后你听说，{n:jian}道成那日，问心关外的雪下了三天。' + G.endRel(s, 'jian') + A(s, { xin: 3 }) },
    ] });

  ev({ id: 'jian_6', key: true, cond: (s) => G.has(s, 'jian_deng') && !s.partner && s.rel.jian && !s.rel.jian.end && s.age - (s.seen.jian_5 ?? s.rel.jian.last) >= 20,
    text: '问心关的石门，在第二十年的一个清晨打开了。{n:jian}走了出来，目光扫过你，没有停留。',
    choices: [
      { t: '喊出{t}的名字', do: (s) => {
        const r = s.rel.jian;
        if (G.roll(s, (r.aff - 40) / 100 + (r.trust - 50) / 200, 'mei'))
          return '{t}的脚步停住了。剑鸣声里，有什么东西裂开了——是无情道心。{t}转过身，眼泪落下来：「你怎么……还在。」' + G.marry(s, 'jian') + G.flag(s, 'tx_pan') + G.join(s, '散修');
        return '{t}看着你，像看一个陌生人：「道友，有事？」你张了张嘴，什么也没说出来。' + G.endRel(s, 'jian') + A(s, { xin: 3 });
      } },
      { t: '什么也不说，看着{t}走远', do: (s) => '你看着那道白衣消失在云海里。这样也好。' + G.endRel(s, 'jian') + A(s, { xin: 4 }) },
    ] });

  ev({ id: 'jian_7', cond: (s) => s.partner === 'jian' && !s.flags.partner_dead && G.has(s, 'tx_pan') && s.age - s.rel.jian.since >= 15, w: 1.5,
    text: '太玄的追兵找到了你们隐居的山谷。来的是{n:jian}的师尊——当今掌教。「补天之器，不能落在外面。」',
    choices: [
      { t: '与{t}并肩迎战', do: (s) => {
        if (G.roll(s, 0.35, 'gen')) return '你们双剑合璧，竟逼退了掌教。他看着你们，长叹一声：「天柱的裂隙，总得有人去补。罢了……老夫自己去。」' + A(s, { cult: G.cultPct(s, 0.4) }) + G.love(s, 'jian', 10);
        return '掌教一剑落下，{t}推开了你。' + G.loseP(s) + '<br>{t}倒在你怀里，说：「这些年……我很快活。」' + A(s, { xin: 3 });
      } },
      { t: '以身代{t}补天', if: (s) => s.realm >= 5, do: (s) => '你走向掌教：「补天之器，不止{t}一个。」' + G.die(s, '以身补天', 'butian') },
    ] });

  // ================= 姬承渊 / 姬昭宁（大胤皇嗣） =================
  ev({ id: 'huang_1', cond: (s) => free(s, 'huang') && s.age >= 15 && s.age <= 80 && s.race !== '器灵' && (s.race === '人族' || G.has(s, 'renjian')), w: (s) => (s.faction === '大胤王朝' || G.has(s, 'huang') ? 2.5 : 0.8),
    text: '上元灯会，你在京城长街上撞见一伙黑衣刺客围住了一个锦衣华服的{shao}。那人手无寸铁，却站得笔直：「我乃大胤皇嗣{n:huang}。谁派你们来的？」',
    choices: [
      { t: '出手相救', do: (s) => G.roll(s, 0.6, 'gen') ? '你击退了刺客。{n:huang}看着你，把腰间玉佩解下来递给你：「京城有事，拿它找我。」' + L(s, 'huang', 12) : '你挡下了致命的一刀，自己也受了伤。{t}亲自扶你回了府。' + L(s, 'huang', 15) + A(s, { gen: -1 }) },
      { t: '冷眼旁观', do: (s) => '你转身走进了人群。身后传来兵刃声，不知结局。' + G.flag(s, 'huang_skip') },
    ] });

  ev({ id: 'huang_2', cond: (s) => rc(s, 'huang', 10, 2),
    text: '{n:huang}微服来访，提着两坛酒。「宫里太闷了。陪我说说话。」',
    choices: [
      { t: '陪{t}登城楼看灯火', do: (s) => '{t}指着满城灯火说：「这些，都是我要守的。」那一刻{t}眼里的光，比灯火还亮。' + L(s, 'huang', 12) },
      { t: '跟{t}讲修仙界的事', do: (s) => '{t}听得入神：「若我不是皇嗣，也想去看看。」' + L(s, 'huang', 10) + A(s, { mei: 1 }) },
    ] });

  ev({ id: 'huang_3', key: true, cond: (s) => rc(s, 'huang', 28, 3),
    text: '夺嫡之争白热化。三皇子请动了血河宗的长老，要在秋猎时对{n:huang}下手。{t}找到你：「我身边，能信的人不多了。」',
    choices: [
      { t: '护{t}周全', do: (s) => G.roll(s, 0.5, 'gen') ? '秋猎那日，你一剑斩落了血河宗长老的血手。三皇子事败，被圈禁终身。' + L(s, 'huang', 18) + A(s, { cult: G.cultPct(s, 0.2) }) + G.flag(s, 'huang_zhu') : '你重伤，却护住了{t}。{t}守在你床边三天三夜没合眼。' + L(s, 'huang', 22) + A(s, { gen: -1 }) + G.flag(s, 'huang_zhu') },
      { t: '劝{t}放弃皇位，远离是非', do: (s) => '{t}摇头：「我不争，死的就是我身后所有人。」{t}没有怪你，只是很失望。' + L(s, 'huang', 3) + G.trust(s, 'huang', -10) },
    ] });

  ev({ id: 'huang_4', cond: (s) => rc(s, 'huang', 45, 3),
    text: '{n:huang}带你走进皇陵深处的龙脉之地。金色的国运之气在地底流淌，{t}的手按在龙脉上，脸色苍白：「人皇道，以国运养身，也以国运锁身。我活不过一百岁。」',
    choices: [
      { t: '「那我陪你一百年。」', do: (s) => '{t}看着你，很久很久。' + L(s, 'huang', 18) },
      { t: '「我替你找续命之法。」', do: (s) => '{t}笑了：「好。我等你。」' + L(s, 'huang', 14) + G.flag(s, 'huang_xuming') },
    ] });

  ev({ id: 'huang_5', key: true, cond: (s) => rc(s, 'huang', 65, 3) && G.has(s, 'huang_zhu'),
    text: '老皇帝驾崩，{n:huang}即将登基。钦天监正跪在殿前：「祖制，人皇不得与修士结合，否则龙气与灵气相冲，国运必衰。」满朝文武都在等{t}的答复。',
    choices: [
      { t: '助{t}登基，以国师之名相伴', do: (s) => '登基那日，{t}当着百官的面废了那条祖制：「朕的国运，朕自己担。」' + G.marry(s, 'huang') + G.flag(s, 'huangpartner') + G.join(s, '大胤王朝') + A(s, { stones: 500 }) },
      { t: '劝{t}弃位，随你修仙', do: (s) => G.roll(s, 0.4, 'mei') ? '{t}把传国玉玺放在案上，转身握住了你的手。「这江山，让给想要的人吧。」' + G.marry(s, 'huang') + G.join(s, '散修') + G.flag(s, 'huang_qiwei') : '{t}摇了摇头：「我走了，这天下就乱了。」' + G.trust(s, 'huang', -20) + L(s, 'huang', -10) },
      { t: '成全{t}的江山，悄然离开', do: (s) => '你没有参加登基大典。后来你听说，新帝终身未立后。' + G.endRel(s, 'huang') + A(s, { xin: 3 }) },
    ] });

  ev({ id: 'huang_6', key: true, cond: (s) => s.partner === 'huang' && !s.flags.partner_dead && s.age - s.rel.huang.since >= 55,
    text: (s) => G.has(s, 'huang_qiwei') ? '{n:huang}散了人皇道，跟你学了几十年的粗浅功法，终究资质有限。这年冬天，{t}躺在你膝上，头发全白了。' : '{n:huang}在位五十余年，天下太平。可人皇道的代价终于来了，{t}卧病在龙榻上，握着你的手。',
    choices: [
      { t: '以一半寿元为{t}续命', if: (s) => s.realm >= 3, do: (s) => { const h = Math.floor((s.lifespan - s.age) / 2); s.lifeBonus -= h; G.recalcLife(s); return '你耗去一半寿元，为{t}逆天改命。{t}醒来时，第一句话是骂你：「傻子。」又陪了你很多年。' + ` <i class="fx">〔寿元-${h}〕</i>` + L(s, 'huang', 20); } },
      { t: '陪{t}走完最后一程', do: (s) => '你握着{t}的手，直到它变冷。窗外下雪了。' + G.loseP(s) + A(s, { xin: 3 }) },
    ] });

  ev({ id: 'huang_7', cond: (s) => s.partner === 'huang' && !s.flags.partner_dead && s.age - s.rel.huang.since >= 110,
    text: '这一次，没有续命之法了。{n:huang}在你怀里安静地睡去，唇边带着笑。',
    do: (s) => G.loseP(s) + A(s, { xin: 2 }) });

  // ================= 白霁 / 白芷（青丘九尾） =================
  ev({ id: 'hu_1', cond: (s) => free(s, 'hu') && s.age >= 10 && s.race !== '器灵' && s.blood !== 'hu', w: (s) => (G.has(s, 'fang_hu') ? 3 : 0.9),
    text: (s) => G.has(s, 'fang_hu') ? '你在山中遇见了一只白狐——额上一点朱砂，正是当年你放走的那只狐妖的孩子。它被猎户的铁夹夹住了。' : '山涧边，一只雪白的狐狸被捕兽夹夹住了后腿，冲着你龇牙。它的身后，隐约有好几条尾巴的影子。',
    choices: [
      { t: '掰开铁夹放了它', do: (s) => '白狐瘸着腿钻进了林子，又回头看了你一眼。' + L(s, 'hu', G.has(s, 'fang_hu') ? 15 : 10) + A(s, { karma: 10 }) },
      { t: '捉回去卖了', do: (s) => '你在坊市上卖了一个好价钱。那夜你梦见一双眼睛在看你。' + A(s, { stones: 80, karma: -15 }) + G.flag(s, 'hu_mai') },
    ] });

  ev({ id: 'hu_2', cond: (s) => rc(s, 'hu', 8, 2),
    text: '一个白衣人出现在你的洞府前，眉心一点朱砂，手里提着一篮灵果。「报恩来的。我叫{n:hu}。」',
    choices: [
      { t: '收下灵果', do: (s) => '{t}放下篮子就走了。灵果甜得过分。' + L(s, 'hu', 8) + A(s, { cult: G.cultPct(s, 0.1) }) },
      { t: '「不必报恩，常来坐坐就好。」', do: (s) => '{t}歪着头看了你半天，笑了：「你真奇怪。」此后，{t}常来。' + L(s, 'hu', 14) },
    ] });

  ev({ id: 'hu_3', cond: (s) => rc(s, 'hu', 25, 3),
    text: '你在洞府中醒来，发现自己身处一场盛大的婚礼——新人是你，另一个，却是你最想见的那个人。宾客们的脸都很模糊。这是幻境。',
    choices: [
      { t: '看破幻境', do: (s) => G.roll(s, 0.5, 'xin') ? '你一指点在虚空。幻境碎裂，{n:hu}坐在你对面，脸色发白：「你……你看见的是谁？」' + L(s, 'hu', 15) + A(s, { xin: 1 }) : '你看破了，却出了一身冷汗。{n:hu}低着头：「对不起，是族里让我试你的心。」' + L(s, 'hu', 10) },
      { t: '在幻境里多待一会儿', do: (s) => '你知道是假的，可是舍不得醒。幻境散去时，{n:hu}的眼睛红了。' + L(s, 'hu', 18) + A(s, { xin: -1 }) },
    ] });

  ev({ id: 'hu_4', key: true, cond: (s) => rc(s, 'hu', 45, 3) && s.realm >= 2,
    text: '你遭仇家伏击，重伤濒死。昏迷中，有一条温暖的尾巴裹住了你。醒来时，{n:hu}靠在床边睡着了，身后的尾巴，少了一条。',
    choices: [
      { t: '握住{t}的手', do: (s) => '{t}醒了，想把手抽回去，你没有放。「断一尾，少百年修为。」你说。{t}笑了：「我乐意。」' + L(s, 'hu', 20) },
      { t: '质问{t}为何如此', do: (s) => '「九尾狐，一尾一劫。」{t}说，「这一劫，是你。」' + L(s, 'hu', 15) },
    ] });

  ev({ id: 'hu_5', key: true, cond: (s) => rc(s, 'hu', 65, 3),
    text: '青丘长老来了。「{n:hu}，九尾成圣之劫将至。按祖训，须斩断情缘，方能渡劫。否则，你将永远停在八尾。」{t}看向你，什么都没说。',
    choices: [
      { t: '「我不要你成圣。我要你。」', do: (s) => '{t}跪在长老面前，以第九尾换了一纸逐出青丘的文书。走出青丘那天，{t}说：「从今以后，我只有你了。」' + G.marry(s, 'hu') + A(s, { karma: 10 }) },
      { t: '劝{t}成圣', do: (s) => '{t}看了你很久，最后点点头。九尾成圣那日，青丘万狐朝拜。{t}在高台上，没有看向你。' + G.endRel(s, 'hu') + A(s, { xin: 3, karma: 10 }) },
      { t: '与青丘为敌，打破祖训', if: (s) => s.realm >= 4, do: (s) => G.roll(s, 0.4, 'gen') ? '你一人一剑，闯青丘九重禁地，斩断了那块祖训石碑。{t}在你身后，九尾全开。' + G.marry(s, 'hu') + G.flag(s, 'hu_jiuwei') + A(s, { mei: 2 }) : '你败了。{t}跪下为你求情，答应斩情成圣。你被扔出了青丘。' + G.endRel(s, 'hu') + A(s, { gen: -2 }) },
    ] });

  ev({ id: 'hu_6', cond: (s) => s.partner === 'hu' && !s.flags.partner_dead && s.realm >= 4 && s.age - s.rel.hu.since >= 30, w: 1,
    text: '{n:hu}的情劫还是来了——不是天雷，是一个梦。{t}在梦中看见你移情别恋、背弃誓言。{t}醒来后，用一种陌生的眼神看着你。',
    choices: [
      { t: '入{t}的梦，去找{t}', do: (s) => G.roll(s, 0.5, 'xin') ? '你在{t}的梦里走了三天三夜，终于在一片桃林里找到了那个哭泣的小狐狸。你抱住了它。' + L(s, 'hu', 15) + G.flag(s, 'tongxin') : '你迷失在{t}的梦里，耗去了十年寿元才出来。可{t}醒了，扑进了你怀里。' + A(s, { life: -10 }) + L(s, 'hu', 15) + G.flag(s, 'tongxin') },
      { t: '等{t}自己走出来', do: (s) => '{t}走出来了，可你们之间，总像是隔了一层薄纱。' + G.trust(s, 'hu', -15) },
    ] });

  // ================= 夜阑 / 阿烬（魔裔） =================
  ev({ id: 'mo_1', cond: (s) => free(s, 'mo') && s.age >= 12 && s.realm >= 1, w: (s) => (s.race === '魔族' ? 2 : 0.8),
    text: '坊市的巷子里，一群修士正围殴一个衣衫褴褛的{shao}。{t}额上的魔纹若隐若现，被打得满脸是血，却一声不吭，死死护着怀里的半块饼。',
    choices: [
      { t: '出手赶走那些修士', do: (s) => '那人看着你，眼神像一匹受伤的狼：「……为什么帮我？我是魔裔。」「饼要凉了。」你说。{t}愣了很久，低声道：「我叫{n:mo}。」' + L(s, 'mo', 12) + A(s, { karma: 10 }) },
      { t: '不管闲事', do: (s) => '你走过巷口。那双眼睛在你背后，一直看着。' + G.flag(s, 'mo_skip') },
    ] });

  ev({ id: 'mo_2', cond: (s) => rc(s, 'mo', 10, 2),
    text: '你被仇家追杀，逃进了一座破庙。一个身影从房梁上翻下来，拉着你钻进了地窖——是{n:mo}。「欠你的，还你。」',
    choices: [
      { t: '和{t}背靠背守了一夜', do: (s) => '追兵走了。天亮时，{t}靠着你的肩膀睡着了。你没有动。' + L(s, 'mo', 14) },
      { t: '分给{t}一半伤药', do: (s) => '{t}看着那瓶药，手在抖：「从来没人……」{t}没说完。' + L(s, 'mo', 12) },
    ] });

  ev({ id: 'mo_3', cond: (s) => rc(s, 'mo', 28, 3),
    text: '{n:mo}的魔血又发作了。{t}蜷在地上，黑气从七窍里往外冒，咬着牙让你走：「离我远点……会伤到你。」',
    choices: [
      { t: '留下来，教{t}控制魔血', do: (s) => G.roll(s, 0.5, 'wu') ? '你以自己的灵力为引，一点点把魔气导回{t}的经脉。天亮时，黑气退了。{t}看着你：「你是第一个没跑的。」' + L(s, 'mo', 18) + A(s, { wu: 1 }) : '魔气反噬，你也受了伤。可你没走。' + L(s, 'mo', 20) + A(s, { gen: -1 }) },
      { t: '退到门外守着', do: (s) => '你在门外守了一夜。{t}熬过来了，看见你还在，眼眶一下就红了。' + L(s, 'mo', 12) },
    ] });

  ev({ id: 'mo_4', cond: (s) => rc(s, 'mo', 45, 3),
    text: '{n:mo}终于说出了身世：{t}的母亲是人族修士，父亲是被镇压在北冥的魔君「玄烬」。{t}生来就被两族追杀。「你现在知道了。要走，还来得及。」',
    choices: [
      { t: '「我不走。」', do: (s) => '{t}别过脸去，肩膀在抖。' + L(s, 'mo', 18) + G.trust(s, 'mo', 20) },
      { t: '「你父亲是谁，与你何干？」', do: (s) => '{t}愣住了，然后笑了，笑着笑着就哭了。' + L(s, 'mo', 16) },
    ] });

  ev({ id: 'mo_5', key: true, cond: (s) => rc(s, 'mo', 65, 3),
    text: '{n:mo}的魔血彻底暴走，失控中毁了一座凡人小镇。太玄、大觉寺、镇妖司联手发下诛魔令。他们找到你：「交出魔裔，你仍是正道中人。」',
    choices: [
      { t: '护{t}到底', do: (s) => '你挡在{t}身前，面对整个正道。从这天起，你也成了「魔」。' + G.marry(s, 'mo') + G.join(s, '散修') + A(s, { karma: -20 }) + G.flag(s, 'zhengdao_di') },
      { t: '冒死封印{t}的魔血', if: (s) => s.realm >= 3, do: (s) => G.roll(s, 0.45, 'wu') ? '你以半身修为为代价，封住了{t}体内的魔君血脉。{t}醒来时，额上的魔纹不见了。「我……是人了？」「你一直都是。」' + G.marry(s, 'mo') + A(s, { cult: -G.cultPct(s, 0.5), karma: 20 })
        : '封印失败。{t}在你怀里，用最后的清醒说：「杀了我……趁我还是我。」' + G.endRel(s, 'mo') + A(s, { xin: 3 }) },
      { t: '交出{t}', do: (s) => '{t}没有反抗，只是看着你。被押走的时候，{t}说：「饼……那天的饼，挺好吃的。」' + G.endRel(s, 'mo') + A(s, { karma: -30, xin: -2 }) },
    ] });

  ev({ id: 'mo_6', cond: (s) => s.partner === 'mo' && !s.flags.partner_dead && G.has(s, 'zhengdao_di') && s.age - s.rel.mo.since >= 10, w: 1.5,
    text: '正道围剿的大阵将你们困在了绝谷。{n:mo}看着你满身的伤，忽然笑了：「我把魔君血脉全放出来，能撑一炷香。你走。」',
    choices: [
      { t: '「要走一起走。」', do: (s) => G.roll(s, 0.45, 'gen') ? '你们杀出了一条血路。从此隐姓埋名，在南疆的深山里，种了一院子的菜。' + L(s, 'mo', 10) + G.flag(s, 'yinju') : '你们没能一起走出去。你挡在了{t}身前。' + G.die(s, '正道围剿', 'xunqing') },
      { t: '让{t}走，你来断后', do: (s) => G.roll(s, 0.3, 'gen') ? '你断后三日，竟然活了下来。{t}在南疆等了你三年，见到你时，哭得像个孩子。' + L(s, 'mo', 15) : G.die(s, '为道侣断后', 'xunqing') },
    ] });

  // ================= 通用情缘事件 =================
  ev({ id: 'g_shang', once: false, cd: 25, cond: (s) => s.dao && s.realm >= 1 && G.topRel(s, 20), w: 0.8,
    text: (s) => '你遭强敌伏击，重伤倒在雨夜的山道上。意识模糊之际，有人把你背了起来——是{n:' + G.topRel(s, 20) + '}。',
    do: (s) => { const id = G.topRel(s, 20); return '你昏迷了七天，{t}守了七天。' + L(s, id, 10) + A(s, { gen: -1 }); } });

  ev({ id: 'g_yue', once: false, cd: 12, cond: (s) => !s.partner && G.topRel(s, 30), w: 0.8,
    text: (s) => '中秋夜，{n:' + G.topRel(s, 30) + '}提着一壶酒来找你。「一个人赏月，太冷清了。」',
    choices: [
      { t: '陪{t}饮酒到天明', do: (s) => '那夜的月亮很圆。' + L(s, G.topRel(s, 30), 8) },
      { t: '与{t}论道', do: (s) => '你们谈了一夜的道，各有所得。' + L(s, G.topRel(s, 30), 5) + A(s, { wu: 1 }) },
    ] });

  ev({ id: 'g_tiqin', cond: (s) => !s.partner && G.topRel(s, 40) && G.topRel(s, 40) !== 'mo', w: 0.6,
    text: (s) => '消息传来：{n:' + G.topRel(s, 40) + '}被安排了一门亲事，下月便要成礼。{t}没有来找你，一次也没有。',
    choices: [
      { t: '去抢亲', do: (s) => { const id = G.topRel(s, 40); return G.roll(s, 0.5, 'gen') ? '你一身风尘闯进喜堂，掀翻了喜案。{t}看见你，眼泪终于落了下来：「你来了。」' + L(s, id, 20) + A(s, { karma: -5 }) : '你被拦在了门外。可{t}听说你来过，那门亲事，终究是黄了。' + L(s, id, 12); } },
      { t: '成全{t}', do: (s) => { const id = G.topRel(s, 40); return '你托人送去了一份贺礼。' + G.endRel(s, id) + A(s, { xin: 2 }); } },
    ] });

  ev({ id: 'g_cu', cond: (s) => !s.partner && Object.values(s.rel).filter((r) => r.met && !r.end && r.aff >= 35).length >= 2, w: 1,
    text: (s) => { const ids = Object.keys(s.rel).filter((k) => s.rel[k].met && !s.rel[k].end && s.rel[k].aff >= 35); return '{n:' + ids[0] + '}撞见了你和{n:' + ids[1] + '}同游。{t}什么也没说，转身走了。'; },
    choices: [
      { t: '追上去解释', do: (s) => { const id = Object.keys(s.rel).filter((k) => s.rel[k].met && !s.rel[k].end && s.rel[k].aff >= 35)[0]; return '{t}听完，哼了一声，却没有再走。' + L(s, id, 5) + G.trust(s, id, -5); } },
      { t: '不解释', do: (s) => { const id = Object.keys(s.rel).filter((k) => s.rel[k].met && !s.rel[k].end && s.rel[k].aff >= 35)[0]; return '你们之间，生出了一道裂痕。' + L(s, id, -15) + G.trust(s, id, -15); } },
    ] });

  ev({ id: 'g_shuangxiu', cond: (s) => s.partner && !s.flags.partner_dead && s.realm >= 1,
    text: '合籍之后，你与{n:' + '__P' + '}结庐而居。你们依古法双修，阴阳调和，灵气在两人之间流转不息。',
    do: (s) => '修行一日千里。' + G.flag(s, 'shuangxiu') + ' <i class="fx">〔双修：修炼速度+20%〕</i>' });

  ev({ id: 'g_zisi', cond: (s) => s.partner && !s.flags.partner_dead && s.age - (s.rel[s.partner].since || 0) >= 8, w: 0.8,
    text: (s) => (s.gender === '男' ? '{n:__P}有了身孕。' : '你有了身孕。') + '洞府里多了一个小小的摇篮。',
    choices: [
      { t: '为孩子取名', do: (s) => '孩子很像{t}，也像你。' + A(s, { xin: 1 }) + G.flag(s, 'child') + L(s, s.partner, 8) },
    ] });

  ev({ id: 'g_qingjie', key: true, cond: (s) => s.partner && s.realm >= 5,
    text: '渡化神后的情劫降临。你的心魔，化作了{n:__P}的模样。它站在你面前，笑着说：「你修了这么多年的道，不就是为了有一天，不必再为我心痛吗？」',
    choices: [
      { t: '斩了它', do: (s) => '你一剑斩下。心魔消散的那一刻，你感到心里有什么东西永远地空了。从此大道坦途，却再无波澜。' + G.flag(s, 'wuqing') + A(s, { xin: 3 }) + (s.btBonus += 0.1, '') + ' <i class="fx">〔无情道·突破成算+10%〕</i>' },
      { t: '拥抱它', do: (s) => G.roll(s, 0.5, 'xin') ? '你抱住了那个心魔。「是，我会心痛。我愿意。」心魔在你怀里化作了光。道心圆满。' + G.flag(s, 'tongxin') + A(s, { xin: 2 }) + L(s, s.partner, 15) : '心魔趁机侵入了你的识海，你昏迷了三年。醒来时，{t}一直守在你身边。' + A(s, { cult: -G.cultPct(s, 0.3), life: -50 }) + L(s, s.partner, 10) },
    ] });

  ev({ id: 'g_qianshi', cond: (s) => G.meta && G.meta.lastPartner && G.CHARS[G.meta.lastPartner] && s.age >= 16 && !s.partner && !met(s, G.meta.lastPartner), w: 0.6,
    text: (s) => '你在人群中看见一个陌生人，心口忽然一痛。那人也停下了脚步，怔怔地看着你：「我们……是不是在哪里见过？」——是前世的道侣，{n:' + G.meta.lastPartner + '}。',
    choices: [
      { t: '「见过。很久以前。」', do: (s) => { const id = G.meta.lastPartner; return '{t}的眼泪毫无预兆地落了下来。' + L(s, id, 40); } },
      { t: '「认错人了。」', do: (s) => '你们擦肩而过。这一世，就让{t}自由吧。' + A(s, { xin: 2 }) },
    ] });
})();
