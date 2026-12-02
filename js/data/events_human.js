/* 人族事件：童年、入道、宗门、王朝、世家、凡人 */
(function () {
  const G = window.G, A = G.add, ev = (e) => G.EVENTS.push(e);
  const H = (s) => s.race === '人族';

  // ===== 童年 =====
  ev({ id: 'zhuazhou', pri: 5, cond: (s) => H(s) && s.age === 1,
    text: '周岁抓周。一张红布上摆满了物件，满屋子的人都看着你。',
    choices: [
      { t: '抓起木剑', do: (s) => '你攥着木剑不肯撒手，父亲大笑。' + A(s, { gen: 1 }) },
      { t: '抓起书卷', do: (s) => '你翻开书卷，咿咿呀呀地念。' + A(s, { wu: 1 }) },
      { t: '抓起一枚旧玉佩', do: (s) => '那是祖上传下的玉佩，据说是一位仙人留下的。' + A(s, { yun: 1 }) },
      { t: '抓起糖糕', do: (s) => '你把糖糕塞进嘴里，满屋哄堂大笑。' + A(s, { mei: 1 }) },
    ] });

  ev({ id: 'luoshui', cond: (s) => H(s) && s.age >= 3 && s.age <= 8, w: 1,
    text: '你在河边玩耍，失足落入湍急的河水中。',
    do: (s) => G.roll(s, 0.45) ? '一位白衣人凌空而过，袖子一卷将你捞起，留下一句「此子根骨尚可」便消失了。' + A(s, { gen: 1 }) + G.flag(s, 'baiyi')
      : '你在冰冷的河水里挣扎了很久，终于自己爬上了岸。此后你再也不怕水。' + A(s, { xin: 1 }) });

  ev({ id: 'sishu', cond: (s) => H(s) && s.age >= 5 && s.age <= 10 && !G.has(s, 'qier'),
    text: '你到了开蒙的年纪，被送进私塾。先生严厉，戒尺打得手心发红。',
    choices: [
      { t: '刻苦读书', do: (s) => '你把四书五经背得滚瓜烂熟，先生说你将来必有出息。' + A(s, { wu: 1 }) },
      { t: '逃学上山', do: (s) => '你在山里摸鱼掏鸟，晒得黝黑，跑得比谁都快。' + A(s, { gen: 1, yun: 1, wu: -1 }) },
    ] });

  ev({ id: 'qier_mantou', cond: (s) => H(s) && G.has(s, 'qier') && s.age >= 4 && s.age <= 10,
    text: '冬夜，城隍庙外有位妇人施舍了你一个热馒头。庙角缩着一个比你更小的孩子，饿得直哭。',
    choices: [
      { t: '掰一半给他', do: (s) => '那孩子吃完，靠着你睡着了。那一夜很冷，你却不觉得。' + A(s, { xin: 1, karma: 10 }) },
      { t: '自己吃掉', do: (s) => '你背过身，三口两口吃完。活下去，比什么都重要。' + A(s, { gen: 1 }) },
    ] });

  ev({ id: 'qier_laogai', cond: (s) => H(s) && G.has(s, 'qier') && s.age >= 9 && s.age <= 12,
    text: '收养你的瞎眼老乞丐病死了。临终前，他从破棉袄里摸出一本发黄的小册子塞给你：「我年轻时……也想过当神仙。」',
    do: (s) => '册子上写着《长春诀》，是一门粗浅的引气法门。' + A(s, { wu: 1, xin: 1 }) + G.flag(s, 'changchun') });

  ev({ id: 'jiangmen_xunbian', cond: (s) => H(s) && G.has(s, 'jiangmen') && s.age >= 11 && s.age <= 15,
    text: '你随父亲巡边。暮色中，雾里走出一个披甲的魔族斥候，双目赤红。父亲把你推到身后：「跑！」',
    choices: [
      { t: '拔刀站在父亲身边', do: (s) => G.roll(s, 0.5, 'gen') ? '你和父亲合力砍翻了那魔族。父亲看着你，第一次没有骂你莽撞。' + A(s, { gen: 1, xin: 1 })
        : '那魔族一爪撕开了你的肩膀。父亲拼死斩杀了它，自己也断了一臂。' + A(s, { gen: -1, xin: 2 }) + G.flag(s, 'fu_duanbi') },
      { t: '转身跑回关隘报信', do: (s) => '你跑断了气才喊来援兵。父亲活下来了，拍着你的头说：「好，知道轻重。」' + A(s, { wu: 1 }) },
    ] });

  ev({ id: 'yigu_meng', cond: (s) => H(s) && G.has(s, 'yigu') && s.age >= 8 && s.age <= 13,
    text: '你又梦见了那场大火。这一次，养父终于告诉了你身世：你是青阳宗的遗孤，灭你满门的，是血河宗。',
    choices: [
      { t: '发誓复仇', do: (s) => '你在青阳宗的废墟前磕了三个头。从此，你的心里多了一团火。' + A(s, { gen: 1, xin: -1 }) + G.flag(s, 'fuchou') },
      { t: '把仇恨埋在心底', do: (s) => '你没有说话。冤冤相报何时了——可你也知道，你不会忘。' + A(s, { xin: 2 }) },
    ] });

  ev({ id: 'qianshi_meng', cond: (s) => G.has(s, 'qianshi') && s.age >= 6 && s.age <= 30, w: 0.8,
    text: '你梦见自己站在一座白玉台上，台下万人跪拜。有人唤你「师尊」，可你看不清他们的脸。',
    do: (s) => '醒来时，你的手里多了一缕不属于这个年纪的剑意。' + A(s, { wu: 1 }) });

  // ===== 入道 =====
  ev({ id: 'laodao', cond: (s) => H(s) && !s.dao && s.age >= 6 && s.age <= 14, w: 2,
    text: (s) => `村口来了个邋遢老道，说要替孩童们看看仙缘。他枯瘦的手按在你的天灵盖上，沉吟良久——「${s.rootName}。」`,
    choices: [
      { t: '跪下拜师，随他而去', if: (s) => s.root > 0, do: (s) => '老道哈哈一笑，领着你走进了云雾深处。他教你的第一句话是：「修仙，先修命硬。」' + G.enterDao(s, '散修') + G.flag(s, 'shi_laodao') },
      { t: '舍不得爹娘，留在家中', if: (s) => s.root > 0, do: (s) => '老道摇摇头，留下一块木牌：「若改了主意，捏碎它。」' + G.flag(s, 'laodao_pai') },
      { t: '默然离开', if: (s) => s.root === 0, do: (s) => '老道叹了口气：「凡骨一副。安稳过一生，也是福分。」' + A(s, { xin: 1 }) },
    ] });

  ev({ id: 'taixuan_shoutu', cond: (s) => H(s) && !s.dao && s.root > 0 && s.age >= 8 && s.age <= 16, w: 3,
    text: '太玄道宗十年一度开山收徒。万余少年聚在山脚，仰望那条通入云端的三千级天梯。',
    choices: [
      { t: '咬紧牙关，一路登顶', do: (s) => G.roll(s, 0.35 + s.root * 0.15, 'gen')
        ? '你爬到最后一级时，膝盖已经血肉模糊。一位长老在登仙台上看着你：「入我太玄，外门弟子。」' + G.enterDao(s, '太玄道宗') + G.flag(s, 'waimen')
        : '你在第两千一百级力竭昏倒。醒来时已被送下山，手里攥着一块落选的木牌。' + A(s, { xin: 1 }) },
      { t: '半途扶起一个摔倒的孩子', do: (s) => G.roll(s, 0.4, 'xin')
        ? '你背着那孩子登上天梯时，已是最后一名。主考长老却点了你：「问道先问心。」' + G.enterDao(s, '太玄道宗') + G.flag(s, 'waimen') + A(s, { karma: 10 })
        : '你没能赶在日落前登顶。那孩子的家人塞给你一块碎银，连连道谢。' + A(s, { karma: 10, xin: 1 }) },
    ] });

  ev({ id: 'tianjian', cond: (s) => H(s) && !s.dao && G.has(s, 'jiangu') && s.age >= 10 && s.age <= 18, pri: 1,
    text: '你路过一座无名山时，背后忽然传来万剑齐鸣。一个背剑的青年从天而降，盯着你看了半晌：「天生剑骨……天剑阁百年没见过了。」',
    choices: [
      { t: '随他入天剑阁', do: (s) => '天剑阁只有一条规矩：剑在人在。' + G.enterDao(s, '天剑阁') + A(s, { gen: 1 }) },
      { t: '婉拒', do: (s) => '青年也不勉强，留给你一道剑气，没入你的眉心。' + A(s, { gen: 1 }) },
    ] });

  ev({ id: 'qintianjian', cond: (s) => H(s) && !s.dao && s.root > 0 && s.age >= 14 && s.age <= 22 && s.faction !== '云氏', w: 2,
    text: '大胤钦天监的告示贴满了州府：凡身具灵根者，可入监为官，兼修仙法，俸禄从优。',
    choices: [
      { t: '应募入监', do: (s) => '你换上了青色官袍。钦天监的修士，修的是朝廷给的法，守的是朝廷的规矩。' + G.enterDao(s, '大胤王朝') + A(s, { stones: 40 }) },
      { t: '不愿做朝廷鹰犬', do: (s) => '你撕下告示，转身离开。' + A(s, { xin: 1 }) },
    ] });

  ev({ id: 'yun_celing', pri: 4, cond: (s) => H(s) && G.has(s, 'yun') && s.age === 6,
    text: (s) => `云氏祠堂测灵。族老将你的手按在测灵石上，石中亮起微光——「${s.rootName}」。`,
    do: (s) => {
      if (s.root === 0) return '祠堂里一片寂静。从那天起，族中再也没人提起你的名字。' + A(s, { xin: 2 }) + G.flag(s, 'yun_qi');
      if (G.has(s, 'yun_di')) return '族老点头，赐你一枚筑基丹，留待日后。' + G.enterDao(s, '云氏') + A(s, { stones: 60 });
      return '你被分去偏院修行，月例只有嫡系的三成。' + G.enterDao(s, '云氏');
    } });

  ev({ id: 'huang_celing', pri: 4, cond: (s) => H(s) && G.has(s, 'huang') && s.age === 7,
    text: (s) => `钦天监来王府为宗室子弟测灵。测灵盘上的指针颤了颤——「${s.rootName}」。`,
    do: (s) => s.root > 0 ? '钦天监正亲自收你为记名弟子。' + G.enterDao(s, '大胤王朝') : '你的兄弟们去了钦天监，你被留在王府读书。' + A(s, { wu: 1 }) });

  ev({ id: 'changchun_dao', cond: (s) => H(s) && !s.dao && G.has(s, 'changchun') && s.root > 0 && s.age >= 12,
    text: '你照着老乞丐留下的《长春诀》，夜夜吐纳。某个清晨，你感到一丝凉意从丹田升起——你引气入体了。',
    do: (s) => G.enterDao(s, '散修') });

  ev({ id: 'laodao_pai', cond: (s) => H(s) && !s.dao && G.has(s, 'laodao_pai') && s.age >= 15,
    text: '你翻出了当年老道留下的木牌。家中日子过得艰难，你看着它，犹豫了很久。',
    choices: [
      { t: '捏碎木牌', do: (s) => '一阵风过，老道出现在院中：「想通了？走吧。」' + G.enterDao(s, '散修') + G.flag(s, 'shi_laodao') },
      { t: '把它收起来', do: (s) => '你把木牌埋在了院子里的老槐树下。' + A(s, { xin: 1 }) },
    ] });

  ev({ id: 'sanxiu_yinlu', pri: 1, cond: (s) => H(s) && !s.dao && s.root > 0 && s.age >= 17,
    text: '你在山中采药，误食了一枚赤红的野果。当夜浑身滚烫，体内有什么东西被点燃了。一个路过的散修替你压住了躁动的灵气，顺手教了你一套入门法诀。',
    do: (s) => G.enterDao(s, '散修') });

  // ===== 凡人之路 =====
  ev({ id: 'fan_keju', cond: (s) => H(s) && !s.dao && s.age >= 16 && s.age <= 30,
    text: '州府开科取士。你的同窗们都去了，你也收拾了行囊。',
    choices: [
      { t: '赴京赶考', do: (s) => G.roll(s, 0.3, 'wu') ? '金榜题名，你做了县令。' + A(s, { mei: 1, stones: 30 }) + G.flag(s, 'guan') : '名落孙山。你在京城的酒楼里喝得烂醉。' + A(s, { xin: 1 }) },
      { t: '弃文从商', do: (s) => '你跟着商队走南闯北，攒下了一份家业。' + A(s, { stones: 60 }) },
    ] });

  ev({ id: 'fan_hunshi', cond: (s) => H(s) && !s.dao && s.age >= 18 && s.age <= 30,
    text: '媒人上门，给你说了一门亲事。对方家世清白，人也周正。',
    choices: [
      { t: '应下婚事', do: (s) => '你成了亲。日子平淡，却也安稳。' + A(s, { xin: 1 }) + G.flag(s, 'fan_hun') },
      { t: '再等等', do: (s) => '你说不清自己在等什么。也许是在等一场不属于凡人的缘分。' + A(s, { yun: 1 }) },
    ] });

  ev({ id: 'fan_xianyuan', cond: (s) => H(s) && !s.dao && s.age >= 20 && s.age <= 55, w: 0.5,
    text: '暴雨夜，一个浑身是血的修士倒在你家门口。追兵的遁光就在天边。',
    choices: [
      { t: '把他藏进地窖', do: (s) => {
        if (G.roll(s, 0.55, 'yun')) {
          s.root = Math.max(s.root, 0.6); if (s.rootName === '无灵根') s.rootName = '洗髓灵根';
          return '追兵搜了一夜，走了。修士醒来，给了你一颗洗髓丹作报答。吞下的那一刻，你听见了天地间灵气流动的声音。' + G.enterDao(s, '散修') + A(s, { karma: 15 });
        }
        return '追兵还是找到了地窖。他们杀了修士，一把火烧了你的房子，你侥幸逃出。' + A(s, { stones: -50, xin: 2, karma: 15 });
      } },
      { t: '关上门', do: (s) => '第二天清晨，门口只剩一摊被雨冲淡的血迹。' + A(s, { karma: -5 }) },
    ] });

  ev({ id: 'fan_zhengbing', cond: (s) => H(s) && !s.dao && s.age >= 18 && s.age <= 40, w: 0.6,
    text: '北疆魔劫，朝廷征兵。里正敲着锣挨家挨户念名字，念到了你。',
    choices: [
      { t: '从军北上', do: (s) => G.roll(s, 0.6, 'gen') ? '你在北疆熬了五年，带着一身伤疤回到了故乡。' + A(s, { gen: 1, xin: 2 }) : '你没能回来。' + G.die(s, '北疆魔劫', 'zhan') },
      { t: '花钱免役', if: (s) => s.stones >= 30, do: (s) => '你交了银子。替你去的那个人，再也没回来。' + A(s, { stones: -30, karma: -5 }) },
    ] });

  ev({ id: 'fan_wannian', cond: (s) => H(s) && !s.dao && s.age >= 55,
    text: '你坐在院中的老槐树下，看孙辈们追逐嬉闹。天上有一道遁光划过，孩子们指着大喊「仙人！」',
    do: (s) => '你眯着眼看了很久，直到那道光消失在云里。' + A(s, { xin: 1 }) });

  // ===== 太玄道宗 =====
  ev({ id: 'tx_neimen', cond: (s) => s.faction === '太玄道宗' && G.has(s, 'waimen') && s.realm >= 2,
    text: '内门考核。你需在演武台上连胜三场，或在丹房交出一炉成丹。',
    choices: [
      { t: '登台斗法', do: (s) => G.roll(s, 0.5, 'gen') ? '三战三胜。你换上了内门弟子的青衫。' + G.flag(s, 'neimen') + A(s, { stones: 50 }) : '第三场你被一记掌心雷打下了台。明年再来。' + A(s, { xin: 1 }) },
      { t: '入丹房炼丹', do: (s) => G.roll(s, G.has(s, 'dan') ? 0.75 : 0.35, 'wu') ? '丹炉开时，满室丹香。长老捻须点头。' + G.flag(s, 'neimen') + A(s, { stones: 50 }) : '炸炉了。你被熏得满脸乌黑。' + A(s, { wu: 1 }) },
    ] });

  ev({ id: 'tx_zhenchuan', cond: (s) => s.faction === '太玄道宗' && G.has(s, 'neimen') && s.realm >= 3,
    text: '真传弟子只剩一个名额。与你相争的是执法长老的侄子陆沉，他放出话来：「这个位置，你配吗？」',
    choices: [
      { t: '光明正大，擂台见', do: (s) => G.roll(s, 0.45, 'gen') ? '你一剑斩断了陆沉的法器。满场寂静，然后是雷鸣般的喝彩。' + G.flag(s, 'zhenchuan') + A(s, { cult: G.cultPct(s, 0.2) }) + G.flag(s, 'chou_luchen')
        : '你败了，败得心服口服。陆沉经过你身边时，低声说：「下次。」' + A(s, { xin: 2 }) },
      { t: '在他的法器上动手脚', do: (s) => '陆沉的法器在擂台上崩碎，他重伤认输。没有人知道是你做的——除了你自己。' + G.flag(s, 'zhenchuan') + A(s, { karma: -20, xin: -1 }) },
      { t: '主动让出', do: (s) => '你把名额让了出去，转身去了后山闭关。' + A(s, { xin: 2, cult: G.cultPct(s, 0.1) }) },
    ] });

  ev({ id: 'tx_zhanyao', cond: (s) => s.faction === '太玄道宗' && s.race !== '器灵' && s.realm >= 2, w: 1.2,
    text: '宗门派你去南山斩一头伤人的狐妖。你循迹找到它时，它正挡在山洞口，身后是三只还没睁眼的幼狐。',
    choices: [
      { t: '依令斩杀', do: (s) => '你的剑很快。回宗复命时，执事长老赏了你一瓶丹药。' + A(s, { cult: G.cultPct(s, 0.15), karma: -15 }) },
      { t: '放它们走', do: (s) => '你割了一缕狐毛回去交差，被长老罚面壁三月。那只狐妖临走前，回头看了你一眼。' + A(s, { karma: 15, xin: 1 }) + G.flag(s, 'fang_hu') },
    ] });

  ev({ id: 'tx_zhangjiao', cond: (s) => s.faction === '太玄道宗' && G.has(s, 'zhenchuan') && s.realm >= 5,
    text: '老掌教寿元将尽，召你至问道峰顶，将掌教玉印放在你面前。「太玄需要一个人守着。你愿意吗？」',
    choices: [
      { t: '接下掌教之位', do: (s) => '从此你执掌太玄。宗务缠身，修行慢了下来，可门下万千弟子，都喊你一声掌教。' + G.flag(s, 'zhangjiao') + (s.gainMult *= 0.85, '') + A(s, { stones: 500 }) },
      { t: '推辞，继续求道', do: (s) => '老掌教看着你，良久笑了：「也好。总该有人去看看那条路的尽头。」' + A(s, { xin: 2 }) },
    ] });

  // ===== 大胤王朝 =====
  ev({ id: 'dy_anzi', cond: (s) => s.faction === '大胤王朝' && s.realm >= 1, w: 1.2,
    text: '京郊接连有孩童失踪。钦天监派你暗查，线索指向城西一座香火鼎盛的道观。',
    choices: [
      { t: '夜探道观', do: (s) => G.roll(s, 0.5, 'gen') ? '地下密室里，你找到了七个被抽干精血的孩子，和一个正在炼血丹的邪修。你斩了他。' + A(s, { karma: 20, cult: G.cultPct(s, 0.15), stones: 60 })
        : '你被邪修的血傀儡围住，拼死才逃出来。案子被上头压下了——那道观，是某位亲王供奉的。' + A(s, { xin: 2 }) + G.flag(s, 'dy_hei') },
      { t: '如实上报，等候调令', do: (s) => '你的折子石沉大海。半月后，那座道观翻修了大殿。' + A(s, { xin: -1 }) + G.flag(s, 'dy_hei') },
    ] });

  ev({ id: 'dy_guoshi', cond: (s) => s.faction === '大胤王朝' && s.realm >= 4,
    text: '天子下诏，册你为大胤国师，镇守京畿龙脉。',
    choices: [
      { t: '受封国师', do: (s) => '你立于太极殿前，百官跪拜。龙脉之气与你相连，你守着这个王朝，这个王朝也锁着你。' + G.flag(s, 'guoshi') + A(s, { stones: 400, life: 50 }) },
      { t: '辞官归隐', do: (s) => '你挂印而去。' + G.join(s, '散修') + A(s, { xin: 2 }) },
    ] });

  // ===== 云氏 =====
  ev({ id: 'yun_lianyin', cond: (s) => s.faction === '云氏' && s.dao && s.age >= 18 && s.age <= 60,
    text: '族中为你定下了一门亲事：与陆氏联姻，以换取陆家的护山大阵。你连对方的面都没见过。',
    choices: [
      { t: '顺从家族', do: (s) => '大婚那天，' + (s.gender === '男' ? '你掀开了盖头' : '对方掀开了你的盖头') + '，两个陌生人相对无言。家族赏下重礼。' + A(s, { stones: 200, xin: -1 }) + G.flag(s, 'lianyin') },
      { t: '当众抗婚', do: (s) => '你在祠堂里跪了三天三夜。婚事作罢，你的月例被停了。' + A(s, { xin: 2, stones: -100 }) },
    ] });

  ev({ id: 'yun_dishu', cond: (s) => G.has(s, 'yun_shu') && s.realm >= 2,
    text: '你在秘境中拼死夺得一株七叶灵芝。回到族中，嫡兄云照却当众要你「孝敬」出来。',
    choices: [
      { t: '忍了，交出去', do: (s) => '你把灵芝递过去，低着头。云照笑着拍了拍你的脸。' + A(s, { xin: 2 }) + G.flag(s, 'yun_ren') },
      { t: '拔剑', do: (s) => G.roll(s, 0.45, 'gen') ? '你一剑挑落了云照的发冠。族中长辈第一次正眼看你。' + A(s, { cult: G.cultPct(s, 0.2), mei: 1 }) : '你被云照的护卫打断了三根肋骨，灵芝也没保住。' + A(s, { gen: -1, xin: 1 }) },
    ] });

  ev({ id: 'yun_laozu', cond: (s) => s.faction === '云氏' && s.realm >= 3, w: 1.5,
    text: '你无意中闯入祖祠密室，看见了一卷族谱——上面有十七个名字被朱笔圈起，每一个都是当年族中最出色的天才，每一个都在三百岁那年「闭关不出」。最新圈上的，是你的名字。',
    choices: [
      { t: '连夜叛逃云氏', do: (s) => '你烧了那卷族谱，消失在夜色里。从此云氏多了一份追杀令。' + G.join(s, '散修') + G.flag(s, 'yun_hunted') + A(s, { stones: -100 }) },
      { t: '先下手为强，刺杀老祖', do: (s) => G.roll(s, 0.25, 'xin') ? '老祖闭关正值紧要关头，你一剑刺穿了他的丹田。云氏，从此是你的了。' + G.flag(s, 'jiazhu') + A(s, { stones: 1000, cult: G.cultPct(s, 0.4), karma: -10 })
        : '老祖睁开了眼睛。' + G.die(s, '被老祖夺舍', 'duoshe') },
      { t: '装作什么都没看见', do: (s) => '你悄悄退了出去。可你知道，那一天总会来。' + G.flag(s, 'yun_wait') },
    ] });

  ev({ id: 'yun_duoshe', pri: 2, cond: (s) => G.has(s, 'yun_wait') && s.faction === '云氏' && s.realm >= 4,
    text: '老祖召你入祖祠，说要传你云氏秘法。祠堂的门在你身后合上了。',
    choices: [
      { t: '拼死一搏', do: (s) => G.roll(s, 0.35, 'xin') ? '老祖的神魂冲入你的识海，却撞上了你千锤百炼的道心。你反手吞噬了他。' + G.flag(s, 'jiazhu') + A(s, { cult: G.cultPct(s, 0.5) }) : G.die(s, '被老祖夺舍', 'duoshe') },
      { t: '捏碎遁符', if: (s) => s.stones >= 200, do: (s) => '你耗尽积蓄换来的遁符救了你一命。你逃出云氏，再不回头。' + A(s, { stones: -200 }) + G.join(s, '散修') },
    ] });

  // ===== 复仇线 =====
  ev({ id: 'fuchou_xuehe', cond: (s) => G.has(s, 'fuchou') && s.realm >= 3,
    text: '你终于查到了：当年屠灭青阳宗的，是血河宗长老厉无锋。他如今就在百里外的血河分坛。',
    choices: [
      { t: '只身杀上分坛', do: (s) => G.roll(s, 0.4, 'gen') ? '血河分坛燃了一夜。你提着厉无锋的头颅，在青阳宗废墟前跪了很久。' + A(s, { xin: 3, karma: 10 }) + G.flag(s, 'baochou')
        : '厉无锋比你想象的更强。' + G.die(s, '复仇未果，死于血河宗', 'zhan') },
      { t: '再等等，等到有十成把握', do: (s) => '你压下了心头的火。修为越高，你越明白自己当年有多天真。' + A(s, { xin: 1 }) },
      { t: '放下仇恨', do: (s) => '你在废墟前烧了一炷香，然后转身离开。那团火熄了，你忽然觉得很轻。' + A(s, { xin: 3, cult: G.cultPct(s, 0.2) }) + G.flag(s, 'fangxia') },
    ] });
})();
