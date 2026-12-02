/* 仙路之谜：承接天机阁与守天人的两枚旧标记。 */
(function () {
  const G=window.G;
  const add=e=>G.EVENTS.push(Object.assign({authored:true,story:true,major:true,chain:'xianlu',chainGap:8,cultivator:true,w:3},e));
  add({id:'xianlu_archive',requires:['xianlu1'],cond:s=>s.realm>=3 && G.social(s),
    text:'天机阁书吏闻素在雨中交给你一页残历：三千七百年前，所有飞升者的姓名在同一天被刮掉。原卷存于轮回殿，借阅要付一段寿元。',
    choices:[{t:'付十年寿元，抄下残历',do:s=>'空白处浮出一道门的形状。闻素留下通往幽冥渡口的符。'+G.add(s,{life:-10})+G.flag(s,'xianlu_archive')},
      {t:'先保存残页，不借原卷',do:s=>'闻素教你从星历校对旧日。路慢一些，仍可追查。'+G.add(s,{cult:-G.cultPct(s,.5)})+G.flag(s,'xianlu_archive')}]});
  add({id:'xianlu_ferry',requires:['xianlu_archive'],cond:s=>s.realm>=4,
    text:'幽冥渡口，轮回使谢灯递来两册魂账。一册写飞升，一册写献祭，姓名竟逐一对应。谢灯问你是否还要继续查下去。',
    choices:[{t:'以灵力换取证词',do:s=>'谢灯烧掉渡牒，带你看见天外天向玄黄界索取灵魂的账目。'+G.add(s,{cult:-G.cultPct(s,1)})+G.flag(s,'xianlu3')},
      {t:'封存所见，仍沿自己的仙路走',do:s=>'你没有签借魂契，谢灯也没有再追问。'+G.flag(s,'xianlu_closed')}]});
  add({id:'xianlu_guard',requires:['xianlu2','xianlu3'],requiresNot:['xianlu_closed'],cond:s=>s.realm>=5,
    text:'断天柱下，守天人陆无昼承认封门者也是飞升者。门外的索魂阵仍活着，守天人以血脉维持封印，姜氏的长眠便是代价。',
    choices:[{t:'替守天人承担一段封印',do:s=>'你看见封印深处未曾合拢的裂缝，也看见足以绕开牢笼的虚空潮。'+G.add(s,{life:-20})+G.flag(s,'xianlu4')},
      {t:'以修为推算另一条路',do:s=>'闻素和谢灯各留下一道印记，你以修为将两图叠合，找到了牢笼之外的缺口。'+G.add(s,{cult:-G.cultPct(s,2)})+G.flag(s,'xianlu4')}]});
  add({id:'xianlu_jiang',requires:['xianlu4'],cond:s=>s.realm>=5,
    text:'姜氏长眠者在同一夜醒来，陆无昼只剩最后一息。若众人同时停止供养，封印就会崩裂；若继续沉睡，他们永远不能自由。',
    choices:[{t:'以二十年寿元换阵，解除姜氏血契',do:s=>'血契化作无字的纸，姜迟第一次自行决定何时入睡。'+G.add(s,{life:-20})+G.flag(s,'jiang_free')},
      {t:'守住封印，请长眠者再等一程',do:s=>'你留下一道本命印记作保，没有把他们的等待称为天命。'+G.add(s,{cult:-G.cultPct(s,1)})+G.flag(s,'guard_oath')}]});
  add({id:'xianlu_gate',requires:['xianlu4'],cond:s=>s.realm>=6,
    text:'仙门在断天柱上显形。谢灯要焚掉魂账，闻素要公布真相，陆无昼把最后一道封门印交给你。门后的光里没有任何人的承诺。',
    choices:[{t:'记录牢笼真相，等待自己的渡劫',do:s=>'你将证词送往各地，决定在渡劫时循虚空缺口离开。'+G.flag(s,'truth_path')+G.add(s,{cult:-G.cultPct(s,.8)})},
      {t:'留下成为守天人',do:s=>'你接过封门印，余生将守在天柱之下。'+G.die(s,'接替守天之责','shoutian')},
      {t:'以身补全天柱，让后人不必再守',do:s=>'你的身影融入断柱。天地间的裂声渐渐停了。'+G.die(s,'以身补天','butian')}]});
  add({id:'xianlu_reincarnation',requires:['xianlu3'],cond:s=>s.realm>=4 && s.lifespan-s.age<80,
    text:'谢灯在你的洞府外点起引魂灯。他说能替你保留一页记忆，但此生修为须全部归还天地，不能再等下一场突破。',
    choices:[{t:'交还修为，携一页记忆入轮回',do:s=>'你写下最不愿忘记的名字，踏进灯中。'+G.die(s,'携忆入轮回','lunhui')},
      {t:'把这一生走完',do:s=>'谢灯熄灭引魂灯，答应在路尽头等你。'+G.flag(s,'refuse_lamp')}]});
})();
