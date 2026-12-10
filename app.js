const $=id=>document.getElementById(id), app=$('app'), key='animirror-v1', total=102
let state={},index=-1,canSave=true,timer
try{state=JSON.parse(localStorage.getItem(key))||{}}catch{canSave=false}
state.answers??=[]
const save=()=>{state=snapshotProgress(state);try{localStorage.setItem(key,JSON.stringify(state))}catch{canSave=false}}
function show(html){app.innerHTML=html;window.scrollTo(0,0)}
function modal(html){$('info').innerHTML=html;document.querySelector('dialog').showModal()}
$('close').onclick=()=>document.querySelector('dialog').close()
$('logo').onclick=()=>home()
$('about').onclick=()=>modal(`<h2>Как это работает</h2><p>Вспомни, как ты обычно поступаешь за последние полгода. Выбирай вариант, который ближе к твоим обычным реакциям. Можно вернуться и поменять ответ.</p><h3>166 вопросов в общем банке</h3><p>80 утверждений с семибалльной шкалой, 16 ситуаций с шестью реакциями и возможностью пропуска, 6 уточняющих утверждений. Затем 50 вопросов IPIP формируют профиль по «Большой пятёрке». В конце можно рассказать своими словами о любимых историях, героях и занятиях.</p><h3>Откуда берётся процент?</h3><p>Все 20 черт оцениваются от 0 до 4. Каждый ответ на утверждение даёт одну оценку. Выбранная реакция в сценарии даёт меньший вес, чем прямое утверждение. Вариант «Ни один вариант не подходит» пропускает сценарий. Для каждой шкалы берём среднее.</p><p>Сходство учитывает разницу по всем 20 шкалам. Больший вес получают черты, которые выделяются по сравнению с базой героев. Дополнительно мы сравниваем общее направление этих отклонений. Если добавишь внешность, она даст 5% итоговой оценки. Рост и цвета героев приблизительны и могут меняться между арками.</p><p>Это развлекательный тест с авторскими портретами персонажей. Процент показывает близость внутри модели. Он не означает вероятность, точность измерения или диагноз.</p><h3>Приватность</h3><p>Ответы хранятся в этом браузере. Кнопка в шапке делится только ссылкой. «Сохранить ответы» скачивает личный файл JSON. Он включает прогресс, параметры внешности и список скрытых персонажей. Новый старт удалит предыдущие ответы в браузере.</p>`)
function toast(s){$('toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2800)}
async function share(msg=''){let url=location.origin+location.pathname;try{if(navigator.share)return await navigator.share({title:'AniMirror',text:msg||'Кто ты из аниме?',url});await navigator.clipboard.writeText((msg?msg+' ':'')+url);toast(msg?'Итог и ссылка скопированы':'Ссылка скопирована')}catch(e){if(e.name!=='AbortError')prompt('Скопируй текст',msg+' '+url)}}
$('share').onclick=()=>share()
function reset(){modal('<h3>Начать заново?</h3><p>Ответы и результат в этом браузере будут удалены.</p><button class="primary" id="yes">Начать заново</button>');$('yes').onclick=()=>{$('close').click();state={format:'AniMirror/2',answers:[],hiddenCharacters:state.hiddenCharacters||[]};save();step(0)}}
const fullLength=total+ipipOrder.length
function complete(){return state.answers.length===total&&state.ipip?.length===ipipOrder.length}
function resumeQuiz(){return state.answers.length<total?step(state.answers.length):continueAfterAnime()}
function continueAfterAnime(){
 if(!complete())return ipipStep(state.ipip?.length||0)
 if(!favoritesComplete())return preferences()
 return state.done?openResult():appearance()
}
function home(){index=-1;let n=answeredIds().length;show(`<div class="hero"><img src="./duo.webp" alt="Черноволосая героиня и беловолосый герой на фоне алого солнца"><div class="copy"><div class="tag">Тест на характер</div><h1>Кто ты<br><em>из аниме?</em></h1><p>Узнай, кто из героев и героинь аниме похож на тебя по характеру, поступкам и отношению к людям.</p><div class="actions"><button class="primary" id="moduleHome">Выбрать тест</button><button class="outline" id="start">${state.done&&complete()&&favoritesComplete()?'Мой результат':complete()?'Любимое и результаты':n?'Продолжить · '+n+' / '+questions.size:'Полный тест'}</button>${n?'<button class="outline" id="profileHome">Мой профиль</button>':''}</div>${n?'<button id="reset" class="muted">Начать заново</button>':''}<div class="transfer"><button id="load">Загрузить ответы</button>${n?'<button id="export">Сохранить ответы</button>':''}</div><div class="stats"><div><b>${cast.length}</b>персонажей</div><div><b>${questions.size}</b>вопросов</div><div><b>6</b>модулей</div></div></div></div>${friendComparisonMarkup()}`);wireFriendComparison(home);$('start').onclick=resumeQuiz;$('moduleHome').onclick=showTestCatalog;$('load').onclick=loadAnswers;if(n){$('profileHome').onclick=showModularProfile;$('reset').onclick=reset;$('export').onclick=exportAnswers}}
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
const castStats=range.map(k=>{
 const mean=cast.reduce((sum,c)=>sum+c.v[k],0)/cast.length
 const sd=Math.sqrt(cast.reduce((sum,c)=>sum+(c.v[k]-mean)**2,0)/cast.length)
 return {mean,sd:Math.max(.7,sd)}
})
function matchWeights(v,profile){
 return castStats.map(({mean,sd},k)=>{
  if(v[k]==null)return 0
  const distinctiveness=Math.min(2.5,Math.abs(v[k]-mean)/sd)
  const confidence=profile?.[k]?Math.min(1,.4+.6*profile[k].confidence):1
  return confidence*(1+.9*distinctiveness)/(sd**.65)
 })
}
const matchWeight={distance:.83,direction:.17,appearance:.05}
function rank(v,look=false,catalog=cast,favorites=readFavorites(),profile){
 let a=state.look||{}
 const weights=matchWeights(v,profile), totalWeight=weights.reduce((sum,w)=>sum+w,0)
 if(!totalWeight)return []
 const tendency=v.map((x,k)=>x==null?0:(x-castStats[k].mean)/castStats[k].sd)
 const userLength=Math.hypot(...tendency)
 return catalog.map(c=>{
 const delta=v.map((x,i)=>x==null?null:Math.abs(x-c.v[i]))
 const distance=Math.sqrt(delta.reduce((s,x,k)=>s+weights[k]*x*x,0)/totalWeight)/4
 const style=c.v.map((x,k)=>v[k]==null?0:(x-castStats[k].mean)/castStats[k].sd)
 const length=Math.hypot(...style)
 const direction=userLength&&length?Math.min(1,Math.max(-1,style.reduce((sum,x,k)=>sum+x*tendency[k],0)/(userLength*length))):1
 const reliability=Math.min(1,userLength/3,length/3)
 const base=100*(1-matchWeight.distance*distance-matchWeight.direction*reliability*(1-direction)/2)
 let parts=[];if(a.h&&c.h)parts.push(Math.max(0,1-Math.abs(c.h-a.h)/40));for(let k of ['hair','eyes'])if(a[k]&&c[k])parts.push(+(c[k]===a[k]))
 let appearance=parts.length?100*parts.reduce((a,b)=>a+b)/parts.length:null
 const appearanceWeight=look&&c.medium==='anime'?matchWeight.appearance*(parts.length/3):0
 const score=base+appearanceWeight*((appearance??base)-base)
 const bonus=favoriteBonus(c,favorites)
 const priority=score+bonus
 return {...c,base,score,priority,appearance,appearanceWeight,bonus,delta}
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
 show(`<section class="page"><div class="row"><div class="tag">${i>=96?'Уточнение':t.opts?'Ситуация':'О себе'}</div><b>${i+1} / ${fullLength}</b></div><div class="track"><div style="width:${(i+1)/fullLength*100}%"></div></div><h2>${t.q}</h2><p>${t.opts?'Выбери реакцию, которая ближе всего к твоей обычной. Последний вариант пропускает ситуацию.':'Насколько это похоже на тебя?'}</p>${options.map((s,j)=>`<button class="answer ${selected===j?'chosen':''}"><b>${j+1}</b>${s}</button>`).join('')}<div class="row foot"><button id="back" class="outline">Назад</button><small>${canSave?'Прогресс сохраняется в браузере':'Сохранение недоступно'}</small></div>${state.answers.length?'<button id="export" class="saveLink">Сохранить ответы</button>':''}</section>`)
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
const archetypes={'Стратег':[6,2,5],'Исследователь':[1,8,7],'Защитник':[10,19,11],'Наставник':[5,11,18],'Бунтарь':[8,7,24],'Дипломат':[4,16,18],'Искатель приключений':[0,7,1],'Хранитель':[10,2,3],'Индивидуалист':[20,8,29],'Трикстер':[13,1,7],'Идеалист':[17,19,12],'Наблюдатель':[20,6,3]}
function portrait(v,spread){
 let val=k=>k>=20?4-v[k-20]:v[k],avg=ks=>ks.reduce((s,k)=>s+val(k),0)/ks.length
 let types=Object.keys(archetypes).sort((a,b)=>avg(archetypes[b])-avg(archetypes[a]))
 let combo=(a,b,c,d)=>a>2.45?b:a<1.55?c:d
 let bars=ks=>ks.map(k=>`<div class="row"><span>${axes[k][0]}</span><b>${Math.round(v[k]*25)}%</b></div><div class="track"><div style="width:${v[k]*25}%"></div></div>`).join('')
 return `<div class="tag">Аниме-профиль</div><h2>${types[0]} · ${types[1].toLowerCase()}</h2><p>${combo(v[0],'Общительный','Интровертный','Амбивертный')} тип, ${combo(v[3],'спокойный','эмоционально подвижный','умеренно реактивный')} темперамент. ${combo(v[6],'Ты предпочитаешь просчитывать шаги заранее.','Ты чаще импровизируешь.','Ты совмещаешь планирование с импровизацией.')}</p><details class="profile"><summary>Шкалы аниме-подбора · 20 черт</summary><p>Это выраженность черт в твоих ответах. Два архетипа выше отражают самые сильные сочетания черт. У каждой шкалы свои плюсы и ограничения.</p>${[['Характер и темперамент',[0,1,2,3,4,5,6,7,8,9]],['Отношения',[10,11,12]],['Тёмные черты',[13,14,15]],['Светлые черты и ценности',[16,17,18,19]]].map(([title,ks])=>'<h3>'+title+'</h3>'+bars(ks)).join('')}<p>Тёмные шкалы затрагивают манипуляцию, тягу к признанию и эмоциональную холодность. Они лишь частично отражают темы тёмной триады. Светлые шкалы описывают отношение к чужой свободе, доверию и чувствам.</p><p>Чаще всего твои ответы менялись в зависимости от ситуации по шкалам «${sorted(k=>spread[k]).slice(0,2).map(k=>axes[k][0]).join('» и «')}». Эти оценки стоит трактовать осторожно.</p></details>`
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
 <div class="resultJumps"><a href="#matches">Поиск персонажей</a><a href="#big-five">Большая пятёрка</a></div>
 ${portrait(v,spread)}
 ${friendComparisonMarkup()}
 <div class="actions"><button class="outline" id="modCatalog">Выбор тестов</button><button class="outline" id="export">Сохранить ответы</button><button class="outline" id="review">Изменить ответы</button><button id="load">Загрузить ответы</button><button class="muted" id="reset">Пройти заново</button></div>
 <div class="matchAppearance">${friendShareButton()}${hasLook?'<label class="check"><input id="use" type="checkbox" '+(state.use?'checked':'')+'>Учитывать внешность</label>':''}<button id="edit">Изменить внешность</button></div>
 ${matchFilters()}
 <details class="reason"><summary>Как считается сходство?</summary><p>Характер сравнивается по 20 чертам. Внешность даёт до 5% оценки для героев аниме. Её вес зависит от числа общих известных параметров. Любимые произведения и персонажи добавляют до 5 баллов к порядку выдачи. Показанный процент отражает сходство по характеру и выбранной внешности. Это развлекательное сравнение с авторскими профилями.</p></details>
 ${ipipReport()}</section>`)
 $('export').onclick=exportAnswers;$('load').onclick=loadAnswers;$('review').onclick=reviewAnswers
 $('ipipStart').onclick=()=>ipipStep(0)
 $('modCatalog').onclick=showTestCatalog
 $('edit').onclick=appearance;$('reset').onclick=reset
 bindMatches(v,favorites)
 wireFriendComparison(result)
}
try{state=validateProgress(state)}catch{state={format:'AniMirror/2',answers:[],hiddenCharacters:[]};toast('Не удалось прочитать старые ответы. Можно загрузить файл JSON.')}
startFriendComparison()
