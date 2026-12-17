const $=id=>document.getElementById(id), app=$('app'), key='animirror-v1', total=102
let state={},index=-1,canSave=true,timer
try{state=JSON.parse(localStorage.getItem(key))||{}}catch{canSave=false}
state.answers??=[]
const save=()=>{state=snapshotProgress(state);try{localStorage.setItem(key,JSON.stringify(state))}catch{canSave=false}}
function show(html,screen=''){app.innerHTML=html;document.documentElement.setAttribute?.('data-screen',screen);paintTree(screen==='home');window.scrollTo(0,0)}
function modal(html){$('info').innerHTML=html;document.querySelector('dialog').showModal()}
$('close').onclick=()=>document.querySelector('dialog').close()
$('logo').onclick=home
$('profileHome').onclick=showModularProfile
const showAbout=()=>modal(`<h2>Как это работает</h2>
<p>Вспомни, как ты обычно поступаешь за последние полгода. Выбирай вариант, который ближе к твоим обычным реакциям. Ответ можно изменить.</p>
<h3>166 вопросов в общем банке</h3><p>В общем профиле 80 утверждений, 16 ситуаций, 20 уточнений и 50 вопросов «Большой пятёрки» IPIP. Глубокий тест выбирает шесть уточнений. Остальные можно открыть через «Продолжить отвечать» в профиле. «Любимое» и шкала самоописания заполняются отдельно.</p>
<h3>Откуда берётся процент?</h3><p>Каждый ответ уточняет одну или несколько из 20 черт. Больше весят устойчивые, отличительные черты. Связанные между собой шкалы получают меньший вес. Процент показывает сходство с авторским описанием персонажа. Если добавишь внешность, она даст до 5% итоговой оценки.</p>
<h3>Приватность</h3><p>Ответы хранятся в этом браузере. В профиле можно сохранить JSON с прогрессом, внешностью и списком скрытых персонажей. «Поделиться сайтом» копирует адрес теста, а ссылка для сравнения включает имя и округлённые оценки 20 черт.</p>`)
function toast(s){$('toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2800)}
async function share(msg=''){let url=location.origin+location.pathname;try{if(navigator.share)return await navigator.share({title:'youknowitsme',text:msg||'Тесты о характере',url});await navigator.clipboard.writeText((msg?msg+' ':'')+url);toast(msg?'Итог и ссылка скопированы':'Ссылка скопирована')}catch(e){if(e.name!=='AbortError')prompt('Скопируй текст',msg+' '+url)}}
function reset(){modal('<h3>Начать заново?</h3><p>Ответы и результат в этом браузере будут удалены.</p><button class="primary" id="yes">Начать заново</button>');$('yes').onclick=()=>{$('close').click();state={format:'AniMirror/2',answers:[],hiddenCharacters:state.hiddenCharacters||[]};save();step(0)}}
const fullLength=total+ipipOrder.length
function complete(){return state.answers.length===total&&state.ipip?.length===ipipOrder.length}
function resumeQuiz(){return state.answers.length<total?step(state.answers.length):continueAfterAnime()}
function continueAfterAnime(){
 if(!complete())return ipipStep(state.ipip?.length||0)
 if(!favoritesComplete())return preferences()
 return state.done?openResult():appearance()
}
function home(){
 index=-1
 const n=answeredIds().length
 const label=state.done&&complete()&&favoritesComplete()?'Мой результат':complete()?'Любимое и результаты':n?'Продолжить основной тест':'Полный тест'
 show(`<section class="landingGlass"><div class="landingCopy"><h1>Тесты <em>о характере</em></h1>
 <p>Разбери свои черты, найди свой архетип и сравни себя с героями любимых историй.</p>
 <div class="actions"><button class="primary" id="moduleHome">К списку тестов</button><button class="outline" id="start">${label}</button></div></div></section>
 ${friendComparisonMarkup()}<section class="page wide" id="testCatalog">${testCatalogMarkup()}</section>`,'home')
 wireTestCatalog()
 wireFriendComparison(home)
 $('moduleHome').onclick=()=>{
  $('testCatalog').scrollIntoView?.({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
 }
 $('start').onclick=resumeQuiz
}
const qs=[]
for(let r=0;r<4;r++)for(let j=0;j<20;j++){
 let k=(j*7+r*3)%20,m=(r+k)%4
 qs.push({id:'anime:trait:'+k+'-'+m,q:axes[k][m+1],k,rev:m%2})
 if(j%5===4)qs.push({...scenes[r*4+Math.floor(j/5)],id:'anime:scene:'+(r*4+Math.floor(j/5)),scene:r*4+Math.floor(j/5)})
}
function values(){
 const profile=computeProfileFromBank(snapshotProgress(state).responses)
 return {v:profile.map(p=>p.value),spread:profile.map(p=>p.spread)}
}
function question(i){if(i<96)return qs[i];let k=state.extra[i-96];return {k,q:axes[k][5]}}
const range=axes.map((_,i)=>i)
const sorted=fn=>range.slice().sort((a,b)=>fn(b)-fn(a))
// One reference distribution for all filters. Each identity contributes once.
const referenceCast=[...new Map(allCharacters.map(c=>[c.characterGroup,c])).values()]
const castStats=range.map(k=>{
 const mean=referenceCast.reduce((sum,c)=>sum+c.v[k],0)/referenceCast.length
 const sd=Math.sqrt(referenceCast.reduce((sum,c)=>sum+(c.v[k]-mean)**2,0)/referenceCast.length)
 return {mean,sd:sd||1}
})
const redundancy=castStats.map((a,k)=>{
 let overlap=0
 castStats.forEach((b,j)=>{
  if(k===j)return
  const r=referenceCast.reduce((sum,c)=>sum+(c.v[k]-a.mean)*(c.v[j]-b.mean),0)/(referenceCast.length*a.sd*b.sd)
  overlap+=r*r
 })
 return 1/Math.sqrt(1+overlap)
})
const matchWeight={halfDistance:1.35,conflict:.4,appearance:.05}
function matchEvidence(v,profile){
 const support=v.map((x,k)=>{
  if(x==null)return 0
  const p=profile?.[k]
  return p?p.confidence/(1+.25*p.spread):1
 })
 const weights=castStats.map(({mean,sd},k)=>{
  if(!support[k])return 0
  const distinctiveness=Math.min(2,Math.abs(v[k]-mean)/sd)
  return support[k]*redundancy[k]*(1+.35*distinctiveness)
 })
 const total=weights.reduce((a,b)=>a+b,0)
 if(!total)return null
 const effective=support.reduce((a,b)=>a+b,0)
 return {weights:weights.map(w=>w/total),support,effective,coverage:.45+.55*Math.min(1,effective/12)}
}
function scoreGaps(delta,evidence){
 let mse=0,conflict=0
 for(let k=0;k<delta.length;k++){
  const d=delta[k]
  if(d==null)continue
  mse+=evidence.weights[k]*d*d
  if(d>2)conflict=Math.max(conflict,evidence.support[k]*((d-2)/2)**2)
 }
 const penalty=matchWeight.conflict*conflict
 const base=100*2**(-mse/matchWeight.halfDistance**2)*(1-penalty)*evidence.coverage
 return {base,penalty}
}
function rank(v,look=false,catalog=cast,favorites=readFavorites(),profile){
 const a=state.look||{},evidence=matchEvidence(v,profile)
 if(!evidence)return []
 return catalog.map(c=>{
 const delta=v.map((x,i)=>x==null?null:Math.abs(x-c.v[i]))
 const {base,penalty}=scoreGaps(delta,evidence)
 let parts=[];if(a.h&&c.h)parts.push(Math.max(0,1-Math.abs(c.h-a.h)/40));for(let k of ['hair','eyes'])if(a[k]&&c[k])parts.push(+(c[k]===a[k]))
 let appearance=parts.length?100*parts.reduce((a,b)=>a+b)/parts.length:null
 const appearanceWeight=look&&c.medium==='anime'?matchWeight.appearance*(parts.length/3):0
 const score=base+appearanceWeight*((appearance??base)-base)
 const bonus=favoriteBonus(c,favorites)
 const priority=score+bonus
 return {...c,base,score,priority,appearance,appearanceWeight,bonus,delta,evidence,penalty}
 }).sort((a,b)=>b.priority-a.priority||b.score-a.score)
}
function rankPartialProfile(profile,catalog=cast,favorites=readFavorites()){
 return rank(profile.map(p=>p.value),state.use,catalog,favorites,profile)
}
function adapt(){let {v,spread}=values(),r=rank(v),top=[true,false].flatMap(f=>r.filter(c=>c.f===f).slice(0,4))
 state.extra=sorted(k=>spread[k]+(top.length?Math.max(...top.map(c=>c.v[k]))-Math.min(...top.map(c=>c.v[k])):0)).slice(0,6)}
const labels=['Совсем не похоже на меня','Почти не похоже','Скорее не похоже','И да, и нет','Скорее похоже','Очень похоже','Полностью похоже на меня']
function step(i){
 if(i===total)return continueAfterAnime()
 index=i;let t=question(i),options=t.opts?[...t.opts.map(x=>x[0]),'Ни один вариант не подходит']:labels
 const saved=state.answers[i],selected=saved>=10?(t.opts?saved-10:[0,1,3,5,6][saved-10]):saved
 show(`<section class="page"><div class="row"><div class="tag">${i>=96?'Уточнение':t.opts?'Ситуация':'О себе'}</div><b>${i+1} / ${fullLength}</b></div><div class="track"><div style="width:${(i+1)/fullLength*100}%"></div></div><h2>${t.q}</h2><p>${t.opts?'Выбери реакцию, которая ближе всего к твоей обычной. Последний вариант пропускает ситуацию.':'Насколько это похоже на тебя?'}</p>${questionHelpMarkup(animeId(i,state.extra))}${options.map((s,j)=>`<button class="answer ${selected===j?'chosen':''}"><b>${j+1}</b>${s}</button>`).join('')}<div class="row foot"><button id="back" class="outline">Назад</button><small>${canSave?'Прогресс сохраняется в браузере':'Сохранение недоступно'}</small></div>${state.answers.length?'<button id="export" class="saveLink">Сохранить ответы</button>':''}</section>`)
 if(state.answers.length)$('export').onclick=exportAnswers
 $('back').onclick=()=>i?step(i-1):home()
 document.querySelectorAll('.answer').forEach((el,j)=>el.onclick=e=>{
 if(e.detail>1)return
 const atFrontier=i===state.answers.length
 state.answers[i]=j
 if(state.answers.length>=96&&!state.extra)adapt()
 refreshAnswers();save();step(atFrontier?state.answers.length:i+1)
 })
}
document.addEventListener('keydown',e=>{if(index<0||index>=total||e.repeat||document.querySelector('dialog').open||e.ctrlKey||e.altKey||e.metaKey)return;if(/^[1-7]$/.test(e.key))document.querySelectorAll('.answer')[+e.key-1]?.click();if(e.key==='ArrowLeft')$('back').click()})
const colors={ч:'Чёрный',к:'Коричневый',л:'Светлый / блонд',с:'Серый',б:'Белый / серебристый',г:'Голубой / синий',з:'Зелёный',р:'Розовый / бордовый',я:'Красный',о:'Рыжий',ж:'Золотой',ф:'Фиолетовый',н:'Нет волос'}
function appearance(){
 index=total;let a=state.look||{}
 function field(k,title){return `<label>${title}<select id="${k}"><option value="">Пропустить</option>${Object.entries(colors).filter(([x])=>k==='hair'||!'нло'.includes(x)).map(([x,s])=>`<option value="${x}" ${a[k]===x?'selected':''}>${s}</option>`).join('')}</select></label>`}
 show(`<section class="page"><div class="tag">По желанию</div><h2>Добавим внешность?</h2><p>Внешность учитывается для аниме и даёт до 5% оценки в зависимости от заполненных параметров. В результатах можно отключить её влияние.</p><form><label>Рост, см<input type="number" min="50" max="260" id="height" value="${a.h||''}" placeholder="Пропустить"></label>${field('hair','Цвет волос')}${field('eyes','Цвет глаз')}<button class="primary">Узнать результат</button></form><div class="row foot"><button id="back">Назад</button><button id="skip">Пропустить внешность</button></div><button class="saveLink" id="export">Сохранить ответы</button></section>`)
 $('export').onclick=exportAnswers
 $('back').onclick=()=>state.done?result():preferences()
 function finish(look){state.look=look;state.use=!!(look.h||look.hair||look.eyes);state.done=true;save();openResult()}
 document.querySelector('form').onsubmit=e=>{e.preventDefault();finish({h:+$('height').value,hair:$('hair').value,eyes:$('eyes').value})}
 $('skip').onclick=()=>finish({})
}
function portrait(v,spread){
 const types=Object.keys(archetypes).sort((a,b)=>meanArchetype(v,archetypes[b].dimensions)-meanArchetype(v,archetypes[a].dimensions))
 let combo=(a,b,c,d)=>a>2.45?b:a<1.55?c:d
 const candidates=metricCandidates(allCharacters,v)
 return `<div class="tag">Аниме-профиль</div><h2>${types[0]} · ${types[1].toLowerCase()}</h2><p>${combo(v[0],'Общительный','Интровертный','Амбивертный')} тип, ${combo(v[3],'спокойный','эмоционально подвижный','умеренно реактивный')} темперамент. ${combo(v[6],'Ты предпочитаешь просчитывать шаги заранее.','Ты чаще импровизируешь.','Ты совмещаешь планирование с импровизацией.')}</p><details class="profile"><summary>Шкалы аниме-подбора · 20 черт</summary><p>Это выраженность черт в твоих ответах. Два архетипа выше отражают самые сильные сочетания черт. У каждой шкалы свои плюсы и ограничения.</p>${[['Характер и темперамент',[0,1,2,3,4,5,6,7,8,9]],['Отношения',[10,11,12]],['Тёмные черты',[13,14,15]],['Светлые черты и ценности',[16,17,18,19]]].map(([title,ks])=>'<h3>'+title+'</h3>'+traitCards(v,candidates,ks)).join('')}<p>Тёмные шкалы затрагивают манипуляцию, тягу к признанию и эмоциональную холодность. Они лишь частично отражают темы тёмной триады. Светлые шкалы описывают отношение к чужой свободе, доверию и чувствам.</p><p>Чаще всего твои ответы менялись в зависимости от ситуации по шкалам «${sorted(k=>spread[k]).slice(0,2).map(k=>axes[k][0]).join('» и «')}». Эти оценки стоит трактовать осторожно.</p></details>`
}
function openResult(){
 if(!complete()||!favoritesComplete())return resumeQuiz()
 return result()
}
function result(){
 if(!complete()||!favoritesComplete())return resumeQuiz()
 index=-1
 const {v,spread}=values(),favorites=readFavorites()
 const look=state.look||{},hasLook=Boolean(look.h||look.hair||look.eyes)
 show(`<section class="page wide results">${shortPortrait()}${favoriteNotes(favorites)}
 ${personalityTestLinks()}
 <div class="resultJumps"><a href="#matches">Поиск персонажей</a><a href="#big-five">Большая пятёрка</a></div>
 ${portrait(v,spread)}
 ${friendComparisonMarkup()}
 <div class="actions"><button class="outline" id="modCatalog">Выбор тестов</button><button class="outline" id="export">Сохранить ответы</button><button class="outline" id="review">Изменить ответы</button><button id="load">Загрузить ответы</button><button class="muted" id="reset">Пройти заново</button></div>
 <div class="matchAppearance">${friendShareButton()}${hasLook?'<label class="check"><input id="use" type="checkbox" '+(state.use?'checked':'')+'>Учитывать внешность</label>':''}<button id="edit">Изменить внешность</button></div>
 <button id="decisionTest" class="outline">Уточнить сходство · Как ты поступишь? (${moduleCounts(testDefinitions.get("decisions"))}/12)</button>
 ${matchFilters()}
 <details class="reason"><summary>Как считается сходство?</summary><p>Характер сравнивается по 20 чертам. Большие расхождения учитываются в квадрате. Самая сильная противоположность дополнительно снижает оценку. При малом числе ответов результат предварительный. Внешность даёт до 5% оценки для героев аниме. Её вес зависит от числа общих известных параметров. Любимые произведения и персонажи добавляют до 5 баллов к порядку выдачи. Показанный процент отражает сходство по характеру и выбранной внешности. Это развлекательное сравнение с авторскими профилями.</p></details>
 ${ipipReport()}</section>`)
 $('export').onclick=exportAnswers;$('load').onclick=loadAnswers;$('review').onclick=reviewAnswers
 $('ipipStart').onclick=()=>ipipStep(0)
 $('modCatalog').onclick=showTestCatalog
 $('edit').onclick=appearance;$('reset').onclick=reset
 $('decisionTest').onclick=()=>openModularTest(testDefinitions.get('decisions'))
 bindMatches(v,favorites,{profile:computeProfileFromBank(snapshotProgress(state).responses)})
 wireFriendComparison(result)
 wirePersonalityTestLinks()
}
try{state=validateProgress(state)}catch{state={format:'AniMirror/2',answers:[],hiddenCharacters:[]};toast('Не удалось прочитать старые ответы. Можно загрузить файл JSON.')}
setTheme(currentTheme,false)
startFriendComparison()
