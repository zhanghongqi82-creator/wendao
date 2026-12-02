#!/usr/bin/env node
/* 无依赖、可复现：node tools/sim.js [局数=3000] [种子=20261202] */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const count=Number(process.argv[2]||3000); let seed=Number(process.argv[3]||20261202)>>>0;
const initialSeed=seed;
const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const math=Object.create(Math);math.random=random;
const nodes=new Map();
const node=()=>({classList:{toggle(){},add(){},remove(){}},style:{},querySelectorAll:()=>[],appendChild(){},focus(){},textContent:'',innerHTML:''});
const ctx=vm.createContext({Math:math,console,localStorage:{getItem:()=>null,setItem(){}},document:{querySelector:q=>{if(!nodes.has(q))nodes.set(q,node());return nodes.get(q);},querySelectorAll:()=>[],createElement:node},setTimeout(){}});
ctx.window=ctx;ctx.scrollTo=()=>{};
const files=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script\s+src="([^"]+)"/g)].map(m=>m[1]);
for(const file of files)vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
const G=ctx.G;
assert.equal(new Set(G.EVENTS.map(e=>e.id)).size,G.EVENTS.length,'事件编号重复');
assert.equal(new Set(G.ENDINGS.map(e=>e.id)).size,G.ENDINGS.length,'结局编号重复');
const checkText=(s,t)=>{const out=G.fmt(s,t);assert(!/undefined|NaN|\{(?:n:[^}]*|t|name|realm|blood|faction|shao)\}/.test(out),'文本错误：'+out);return out;};
const pick=a=>a[Math.floor(random()*a.length)];
function create(race){
 const r=G.RACES[race],blood=r.bloods?pick(Object.keys(r.bloods)):null;
 const origin=pick(G.ORIGINS.filter(o=>o.race===race && (!o.blood || o.blood===blood)));
 const attrs={...r.base};for(const bonus of [blood?r.bloods[blood].attrs:null,origin.attrs])for(const k in bonus)attrs[k]+=bonus[k];
 for(let n=0;n<10;n++){const ks=Object.keys(attrs).filter(k=>attrs[k]<10);if(ks.length)attrs[pick(ks)]++;}
 const talents=G.shuffle(G.drawTalents(race,10)).slice(0,3).map(t=>t.id);
 return G.newLife({name:'陆问道',gender:pick(['男','女']),race,blood,origin:origin.id,attrs,talents});
}
// 固定回归：不依赖随机覆盖。
function regress(){
 let s=create('人族');s.age=100;s.dao=true;s.realm=5;s.stones=1000;
 G.join(s,'太玄道宗');G.flag(s,'waimen');G.flag(s,'zhenchuan');G.flag(s,'tx_pan');G.join(s,'散修');
 assert(!s.flags.waimen && !s.flags.zhenchuan);assert(!G.available(s).some(e=>e.faction==='太玄道宗'));G.join(s,'太玄道宗');assert.equal(s.faction,'散修');
 G.love(s,'huang',100);G.flag(s,'huang_skip');assert(!G.available(s).some(e=>e.character==='huang'));
 G.marry(s,'hu');assert(!G.available(s).some(e=>e.character && e.character!=='hu'));G.loseP(s);assert(!G.topRel(s,0));assert(!G.available(s).some(e=>['g_zisi','g_shuangxiu','g_shang','g_qingjie'].includes(e.id)));
 s=create('人族');s.age=100;s.dao=true;s.realm=3;G.love(s,'huang',60);G.flag(s,'lianyin');assert(!G.available(s).some(e=>e.character||e.id.startsWith('g_')));
 s=create('妖族');s.age=100;s.realm=3;const clan=G.RACES.妖族.bloods[s.blood].faction;G.join(s,clan);G.join(s,'大胤王朝');assert(!G.available(s).some(e=>e.faction===clan));
 s=create('器灵');s.age=80;s.realm=3;assert(!G.available(s).some(e=>e.social));
 s=create('妖族');s.age=30;s.realm=1;assert(!G.available(s).some(e=>e.social));
 s=create('魔族');s.age=100;s.realm=4;G.flag(s,'renjian');assert(G.available(s).some(e=>e.id==='mo_exposure'));assert(!G.available(s).some(e=>e.id.startsWith('join_')));
 s=create('人族');s.age=50;s.dao=true;s.realm=3;G.markEvent(s,{id:'probe',major:true,story:true,group:'ambush',chain:'rel_jian'});
 assert(!G.eligible(s,{major:true}));assert(!G.eligible(s,{story:true}));assert(!G.eligible(s,{group:'ambush'}));assert(!G.eligible(s,{chain:'rel_jian'}));
 s=create('人族');s.dao=true;s.cult=100;const r=G.step(s);assert(r.ev);const age=s.age;assert.equal(G.step(s).ev,r.ev);assert.equal(s.age,age);const c=r.ev.choices[0];G.choose(s,r.ev,c);const cult=s.cult;G.choose(s,r.ev,c);assert.equal(s.cult,cult);
 s=create('人族');s.age=60;G.add(s,{life:-1000});assert(s.lifespan<s.age);assert(G.step(s).lines.length);assert(s.dead);
}
regress();
seed=initialSeed;
// 八角色 × 四种族 × 男女版本：逐幕验证顺序、资源、合籍与终幕。
const savedSeed=seed,oldRoll=G.roll;G.roll=()=>true;
let pathChecks=0;
for(const race of Object.keys(G.RACES)) for(const gender of ['男','女']) for(const id of ['danlv','hehuan','xue','hunter','yunlv','dragon','phoenix','sword']) {
 const s=create(race);s.gender=gender;s.age=100;s.dao=true;s.realm=4;s.stones=10000;s.cult=10000;s.lifeBonus=5000;G.recalcLife(s);
 if(race==='器灵' && id!=='sword')G.flag(s,'free');
 if(race==='魔族')G.flag(s,'renjian');
 // 模拟前世缘的好感，仍须从第一幕开始。
 G.love(s,id,40);
 for(let stage=0;stage<7;stage++){
  s.age+=stage===6?100:10;
  const e=G.EVENTS.find(e=>e.id===id+'_chapter_'+stage);
  assert(G.available(s).includes(e),race+gender+e.id+' 剧情不可达');
  checkText(s,e.text);const choices=e.choices.filter(c=>!c.if||c.if(s));for(const c of choices)checkText(s,c.t);
  G.markEvent(s,e);s.pending=e;
  checkText(s,G.choose(s,e,choices[0]));
  if(stage>=4)assert.equal(s.partner,id);
  pathChecks++;
 }
 G.loseP(s);assert(!G.available(s).some(e=>e.character===id));
}
G.roll=oldRoll;seed=savedSeed;
const die=G.die;G.die=(s,reason,id)=>{
 assert(id==='old'||id==='ascend'||G.ENDINGS.some(e=>e.id===id),'不存在的终局：'+id);
 return die(s,reason,id);
};
const hits={},ends={},causes={},byRace={},byBlood={},reasons={},races=Object.keys(G.RACES);let turns=0;
const mark=G.markEvent;G.markEvent=(s,e)=>{hits[e.id]=(hits[e.id]||0)+1;mark(s,e);};
for(let n=0;n<count;n++){
 const s=create(races[n%races.length]);checkText(s,G.ORIGINS.find(o=>o.id===s.origin).birth);
 while(!s.dead){
  assert(s.age<30000,'寿元循环：'+s.race);
  const r=G.step(s);turns++;
  for(const l of r.lines)checkText(s,l.text);
  if(r.ev){checkText(s,r.ev.text);for(const c of r.ev.choices)checkText(s,c.t);checkText(s,G.choose(s,r.ev,pick(r.ev.choices)));}
  for(const [k,v] of Object.entries(s))if(typeof v==='number')assert(Number.isFinite(v),k+' 非有限数');
  for(const v of Object.values(s.attrs))assert(Number.isFinite(v));
 }
 const end=G.resolveEnding(s);checkText(s,end.text);ends[end.id]=(ends[end.id]||0)+1;causes[s.endId]=(causes[s.endId]||0)+1;
 const record=(table,key)=>{
  const stat=table[key] ||= {局数:0,飞升:0,补天:0,寿终:0,横死:0,其他:0,结局分布:{}};
  stat.局数++;stat.结局分布[end.id]=(stat.结局分布[end.id]||0)+1;
  if(s.endId==='ascend')stat.飞升++;else if(s.endId==='butian')stat.补天++;
  else if(s.endId==='old')stat.寿终++;else if(['shoutian','lunhui','nextlife'].includes(s.endId))stat.其他++;else stat.横死++;
 };
 record(byRace,s.race);if(s.blood)record(byBlood,s.blood);
 const reasonKey=s.race+'：'+(s.deathReason||s.endId);reasons[reasonKey]=(reasons[reasonKey]||0)+1;
 G.meta.lastPartner=s.partner;G.meta.lives++;G.meta.guideMemory=(G.meta.guideMemory||0)+1;
 if((n+1)%250===0)console.error('已完成 '+(n+1)+' / '+count+' 局');
}
for(const table of [byRace,byBlood])for(const stat of Object.values(table)){stat.飞升比例=stat.飞升/stat.局数;stat.飞升类比例=(stat.飞升+stat.补天)/stat.局数;stat.寿终比例=stat.寿终/stat.局数;stat.横死比例=stat.横死/stat.局数;}
const unhit=G.EVENTS.filter(e=>!hits[e.id]).map(e=>e.id);
const report={种子:initialSeed,局数:count,事件数:G.EVENTS.length,角色数:Object.keys(G.CHARS).length,结局数:G.ENDINGS.length,年数:turns,飞升比例:(causes.ascend||0)/count,寿终比例:(causes.old||0)/count,飞升及补天比例:((causes.ascend||0)+(causes.butian||0))/count,结局分布:ends,死亡原因分布:causes,种族:byRace,妖族血脉:byBlood,死亡详情:reasons,覆盖事件数:Object.keys(hits).length,从未触发的事件:unhit,回归检查:'通过',角色路径检查数:pathChecks,异常数:0};
console.log(JSON.stringify(report,null,2));
if(process.env.SIM_REPORT)fs.writeFileSync(process.env.SIM_REPORT,JSON.stringify({...report,事件触发次数:hits},null,2)+'\n');
if(count>=3000){assert(report.飞升比例>=.05 && report.飞升比例<=.12,'飞升比例超出目标');assert(report.寿终比例>=.25,'寿终比例不足');}
