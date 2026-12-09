/* A deliberately bounded grammar for the structures taught in lessons 2–3.
   This is a classroom checker, not a general Chinese-language parser. */
(function(root){
const people=['我','你','他','她','我们','谁','老师','学生','同学','朋友','女朋友','姐姐','妈妈','李文','白家月','陈天中','王老师','中文老师'];
const nationalities=['中国人','法国人','西班牙人','泰国人'];
const countries=['中国','法国','西班牙','泰国'];
const names=['李文','白家月','陈天中'];
const possessors=['我','你','他','她','我们',...names,'谁'];
const nounHeads=['老师','中文老师','学生','同学','朋友','女朋友','姐姐','妈妈','猫','名字','工作'];
const persons=new Set([...people,...nationalities]);
const nouns=new Map([...people,...nationalities].map(s=>[s,'person']));
for(const s of ['这'])nouns.set(s,'demonstrative');
for(const s of ['名字','中文','工作','猫'])nouns.set(s,s);
for(const p of possessors)for(const h of nounHeads){const type=['名字','工作','猫'].includes(h)?h:'person';nouns.set(p+'的'+h,type);if(type==='person')nouns.set(p+h,type);if(type==='person'){persons.add(p+'的'+h);persons.add(p+h);}}
nouns.set('他中文','中文');nouns.set('她中文','中文');nouns.set('我中文','中文');nouns.set('你中文','中文');nouns.set('我们中文','中文');
let subjects=[...nouns.keys()].sort((a,b)=>b.length-a.length);
const baseNouns=new Map(nouns),basePersons=new Set(persons);
let extraVerbs=[],extraAdjectives=new Set(),extraNames=new Set(),extraCountries=new Set();
function registerVocabulary(items=[]){
 nouns.clear();for(const [k,v]of baseNouns)nouns.set(k,v);persons.clear();for(const p of basePersons)persons.add(p);
 extraVerbs=[];extraAdjectives=new Set();extraNames=new Set();extraCountries=new Set();
 const extraHeads=[];
 for(const w of items){
  if(!w||typeof w.zh!=='string')continue;
  if(w.group==='adjective'){extraAdjectives.add(w.zh);continue;}
  if(w.group==='verb'){extraVerbs.push(w);continue;}
  let type=w.usage==='person'||w.usage==='name'?'person':'thing';
  nouns.set(w.zh,type);extraHeads.push(w.zh);if(type==='person')persons.add(w.zh);
  if(w.usage==='name')extraNames.add(w.zh);if(w.usage==='country')extraCountries.add(w.zh);
 }
 const owners=[...possessors,...items.filter(w=>w.group==='subject'&&w.usage==='person').map(w=>w.zh)];
 const heads=[...nounHeads,...extraHeads];
 for(const owner of owners)for(const head of heads){let type=nouns.get(head)||(['名字','工作','猫'].includes(head)?head:'person');nouns.set(owner+'的'+head,type);if(type==='person')persons.add(owner+'的'+head);}
 subjects=[...nouns.keys()].sort((a,b)=>b.length-a.length);
}
function escapeRegExp(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}

const normalize=s=>s.replace(/[\s，。！？,.!?]/g,'');
function fail(zh,es){return{ok:false,zh,es}}
function pass(zh,es,kind,extra={}){return{ok:true,zh,es,kind,...extra}}
function check(input){
const text=normalize(Array.isArray(input)?input.map(x=>typeof x==='string'?x:x.zh).join(''):input);
if(!text)return fail('先拖几张词卡，试着拼一句话。','Arrastra unas tarjetas para empezar.');
if(text.includes('不有'))return fail('“有”的否定是“没有”，不用“不有”。','Para negar 有, usa 没有, no 不有.');
if(text.includes('是很')||text.includes('是太')||/是(?:不)?(好|高兴|忙|漂亮)/.test(text))return fail('形容词可以直接作谓语：用“很＋形容词”，不用“是”。','El adjetivo ya es el predicado: usa 很 + adjetivo, sin 是.');
if(text.includes('吗')&&!text.endsWith('吗'))return fail('“吗”放在整句话的最后。','Coloca 吗 al final de toda la frase.');
if(text.endsWith('吗')&&/谁|哪|什么/.test(text))return fail('有“谁、哪、什么”的直接问句，不再加“吗”。','Con 谁, 哪 o 什么, no añadas 吗 en estas preguntas directas.');
if(/吗.*吗|的的|很很|不不|也也|还还/.test(text))return fail('有小词重复了，取走多余的词卡再试试。','Hay una partícula repetida. Quita la tarjeta sobrante.');
const isQuestion=text.endsWith('吗');let core=isQuestion?text.slice(0,-1):text;
let failures=[];
for(const subject of subjects){
 if(!core.startsWith(subject))continue;
 const type=nouns.get(subject);let tail=core.slice(subject.length);if(!tail)continue;
 // 也 precedes the predicate; 还 may follow 也.
 tail=tail.replace(/^也/,'').replace(/^还/,'');
 const hasLe=tail.endsWith('了');if(hasLe)tail=tail.slice(0,-1);
 let m=tail.match(new RegExp('^(很|不|太)?('+['好','高兴','忙','漂亮','对',...extraAdjectives].map(escapeRegExp).join('|')+')$'));
 if(m){let [,degree,adj]=m;
  if(degree==='太'&&!hasLe){failures.push(fail('“太……了”是一组：在句末补上“了”。','Completa 太…了: añade 了 al final.'));continue;}
  if(hasLe&&degree!=='太'){failures.push(fail('这次先练“很＋形容词”或“太＋形容词＋了”。','En este juego, practica 很 + adjetivo o 太 + adjetivo + 了.'));continue;}
  const suitable=extraAdjectives.has(adj)?true:type==='thing'?['好','漂亮'].includes(adj):type==='person'||type==='猫'?adj!=='对':type==='名字'||type==='中文'?adj==='好'||(type==='名字'&&adj==='漂亮'):type==='工作'?['好','忙'].includes(adj):['好','对'].includes(adj);
  if(!suitable){failures.push(fail('句子结构接近正确，再选一个更适合这个主语的形容词。','Elige un adjetivo adecuado para este sujeto.'));continue;}
  return pass(degree==='太'?'“太……了”用对了！':'形容词直接作谓语，拼得好！',degree==='太'?'¡Muy bien: 太…了!':'¡Bien! El adjetivo funciona como predicado.','adjective',{sentence:text,question:isQuestion,tip:!degree&&!isQuestion?'单独描述时，通常加“很”更自然。 En una descripción neutra, suele usarse 很.':null});
 }
 for(const custom of extraVerbs){
  let rest=tail,negative=false;
  if(rest.startsWith('不')){negative=true;rest=rest.slice(1);}
  if(rest.startsWith('很')&&['喜欢','爱'].includes(custom.zh))rest=rest.slice(1);
  if(!rest.startsWith(custom.zh)||hasLe)continue;
  const object=rest.slice(custom.zh.length),objectType=nouns.get(object);
  const accepts=custom.usage==='intransitive'?!object:custom.usage==='person'?persons.has(object):custom.usage==='thing'?!!objectType&&objectType!=='person'&&objectType!=='demonstrative':!!objectType||countries.includes(object)||extraCountries.has(object);
  if(accepts&&type==='person')return pass('新词也能搭出新句子！','¡Bien! Has construido una frase con vocabulario nuevo.','custom-verb',{sentence:text,question:isQuestion});
 }
 const v=tail.match(/^(很)?(不|没)?(是|叫|认识|想|有|工作)(.*)$/);
 if(!v)continue;
 const [,degree,neg,verb,obj]=v;
 if(degree&&verb!=='想'){failures.push(fail('这几个动词前不加“很”；描述状态可以用“很＋形容词”。','No uses 很 delante de este verbo. Para describir, usa 很 + adjetivo.'));continue;}
 if(degree&&neg){failures.push(fail('先练“很想”或“不想”，不要把它们叠在一起。','Practica 很想 o 不想 por separado.'));continue;}
 if(neg==='没'&&verb!=='有'&&!(verb==='工作'&&!obj)){failures.push(fail('这类句子的否定用“不”；“有”用“没有”。','Aquí se niega con 不; 有 se niega con 没有.'));continue;}
 if(verb==='是'){
  if(hasLe)continue;
  const allowed=persons.has(obj)||nationalities.includes(obj)||obj==='哪国人'||obj==='谁'||(type==='demonstrative'&&([...countries,'名字','中文','工作','猫'].includes(obj)||nouns.get(obj)==='thing'||extraCountries.has(obj)));
  const subjectOK=type==='person'||type==='demonstrative'||(type==='名字'&&names.includes(obj));
  if(allowed&&subjectOK)return pass('身份、关系或国籍的句型，正确！','¡Correcto! Una frase de identidad, relación o nacionalidad.','identity',{sentence:text,question:isQuestion||/谁|哪/.test(text)});
  if(!obj)failures.push(fail('“是”后面还需要身份、姓名或国籍。','Después de 是 falta una identidad, un nombre o una nacionalidad.'));
 }else if(verb==='叫'){
  if(!neg&&!hasLe&&['person','demonstrative','名字','猫'].includes(type)&&(names.includes(obj)||extraNames.has(obj)||obj==='什么名字'))return pass('姓名句拼对了！','¡Correcto! Una frase para decir o preguntar el nombre.','name',{sentence:text,question:obj==='什么名字'||isQuestion});
  failures.push(fail('介绍姓名时，“叫”后面放名字，或“什么名字”。','Con 叫, coloca un nombre o 什么名字 después.'));
 }else if(verb==='认识'||verb==='想'){
  if((type==='person'||type==='猫')&&persons.has(obj)&&(!hasLe||verb==='想'))return pass(verb==='想'?'想念的句子拼好了！':'“认识＋人”的句型用对了！',verb==='想'?'¡Bien! Has expresado que echas de menos a alguien.':'¡Bien! 认识 va seguido de una persona.',verb,{sentence:text,question:isQuestion});
  failures.push(fail('本课的“认识／想”后面，需要放一个人。','En esta lección, 认识 y 想 van seguidos de una persona.'));
 }else if(verb==='有'){
  if(!hasLe&&(type==='person'||type==='猫')&&(['工作','名字','猫','朋友','女朋友','姐姐','妈妈','同学','老师'].includes(obj)||persons.has(obj)||nouns.get(obj)==='thing'))return pass(neg==='没'?'“没有”的否定用对了！':'“有＋宾语”的句子拼好了！','¡Correcto! Has usado 有 / 没有.','possession',{sentence:text,question:isQuestion});
 }else if(verb==='工作'&&!obj&&!hasLe&&type==='person')return pass('主语＋动词，也可以是完整的句子！','Sujeto + verbo también puede ser una frase completa.','work',{sentence:text,question:isQuestion});
}
return failures[0]||fail('再调整一下顺序，或换一个搭配。可以先选一句句型提示。','Revisa el orden o la combinación. Usa una pista de estructura.');
}
const api={check,normalize,registerVocabulary};root.SentenceGrammar=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
