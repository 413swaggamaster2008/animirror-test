const questions=new Map()
const optionalQuestions=new Map()
const traitId=(axis,item)=>'anime:trait:'+axis+'-'+item
const sceneId=i=>'anime:scene:'+i
const followupId=i=>'anime:followup:'+i

for(const [axis,scale] of axes.entries()){
 for(let item=0;item<4;item++)questions.set(traitId(axis,item),{
  kind:'trait',axis,reverse:item%2===1,text:scale[item+1]
 })
 questions.set(followupId(axis),{kind:'followup',axis,text:scale[5]})
}
for(const [i,scene] of scenes.entries()){
 const touched=new Set(scene.opts.flatMap(([,codes])=>codes.split(' ').map(code=>parseInt(code,10))))
 questions.set(sceneId(i),{kind:'scene',scene:i,text:scene.q,options:scene.opts,axisHints:[...touched]})
}
for(const [i,[factor,reverse,text]] of ipipItems.entries())questions.set('ipip:'+i,{kind:'ipip',factor,reverse,text})
for(const [i,situation] of blueLockSituations.entries()){
 optionalQuestions.set(blueLockSituationIds[i],{...situation,kind:'scene'})
}
const traitQuestions=terms=>terms.flatMap(axis=>Array.from({length:4},(_,i)=>traitId(axis,i)))
const thematicDefinitions=[
 ['core-temperament','Энергия, ум и самообладание',[0,1,2,3],[3,8,12,14]],
 ['leadership-strategy','Воля, лидерство и стратегия',[4,5,6,7,8],[2,5,9,13]],
 ['social-bonds','Близость, доверие и участие',[9,10,11,12,17],[0,1,4,10]],
 ['dark-traits','Тёмная сторона',[13,14,15],[6,11]],
 ['light-values','Светлый кодекс',[16,18,19],[7,15]]
]
const testDefinitions=new Map(thematicDefinitions.map(([id,title,dimensions,scenarios])=>
 [id,{id,title,dimensions,ids:[...traitQuestions(dimensions),...scenarios.map(sceneId)]}]))
registerDecisions()
const fullIpipIds=ipipOrder.map(i=>'ipip:'+i)
const expressIndices=new Set([0,1,2,5,6,10,11,12,16,17,20,21,22,26,27,30,31,32,33,34,40,41,42,47,48])
const expressIpipIds=ipipOrder.filter(i=>expressIndices.has(i)).map(i=>'ipip:'+i)
testDefinitions.set('ipip-full',{id:'ipip-full',title:'Большая пятёрка IPIP',ids:fullIpipIds})
testDefinitions.set('ipip-express',{id:'ipip-express',title:'Большая пятёрка IPIP · Экспресс',ids:expressIpipIds})

function validQuestionAnswer(id,n){
 const q=questions.get(id)||optionalQuestions.get(id)
 if(!q||!Number.isInteger(n)||n<0)return false
 if(q.kind==='type-choice')return n<=2
 if(q.kind==='ipip'||q.kind==='response-style'||q.kind==='type-process')return n<=4
 if(q.kind==='scene'&&q.scene===undefined)return n<=q.options.length
 return n<=6||n>=10&&n<(q.kind==='scene'?14:15)
}
function answeredIds(bank=state.responses){
 return [...questions.keys()].filter(id=>validQuestionAnswer(id,bank?.[id]))
}
function optionalAnsweredCount(bank=state.responses){
 return [...optionalQuestions.keys()].filter(id=>validQuestionAnswer(id,bank?.[id])).length
}
function computeProfileFromBank(bank,extraScenes=[]){
 const buckets=axes.map(()=>[])
 const extraIds=new Set([...decisionIds,...extraScenes])
 for(const [id,n] of Object.entries(bank||{})){
  if(!validQuestionAnswer(id,n))continue
  const isExtra=extraIds.has(id)
  const q=isExtra?optionalQuestions.get(id):questions.get(id)
  if(!q||q.kind==='ipip')continue
  const legacy=n>=10,answer=legacy?n-10:n
  if(q.kind==='scene'){
   const codes=legacy?legacySceneKeys[q.scene][answer]:q.options[answer]?.[1]
   if(!codes)continue
   for(const code of codes.split(' ')){
    const positive=code.endsWith('+')
    buckets[parseInt(code,10)].push([legacy?(positive?4:0):(positive?3.5:.5),isExtra?1:.5])
   }
  }else{
   const value=legacy?answer:answer*4/6
   buckets[q.axis].push([q.reverse?4-value:value,1])
  }
 }
 return buckets.map(items=>{
  const weight=items.reduce((sum,[,w])=>sum+w,0)
  if(!weight)return {value:null,weight:0,spread:0,confidence:0}
  const value=items.reduce((sum,[n,w])=>sum+n*w,0)/weight
  const spread=items.reduce((sum,[n,w])=>sum+(n-value)**2*w,0)/weight
  return {value,weight,spread,confidence:Math.min(1,weight/4)}
 })
}

function getUniverseCharacters(universeKey,includeManga=true){
 return getCollectionCharacters(titlePreset(universeKey),includeManga)
}
function universeAxes(catalog){
 return axes.map((_,k)=>{
  const values=catalog.map(c=>c.v[k])
  const mean=values.reduce((sum,n)=>sum+n,0)/(values.length||1)
  const variance=values.reduce((sum,n)=>sum+(n-mean)**2,0)/(values.length||1)
  const span=values.length?Math.max(...values)-Math.min(...values):0
  return {k,score:variance*2+span*.5}
 }).sort((a,b)=>b.score-a.score).map(({k})=>k)
}
function selectUniverseQuestionPool(catalog,targetLength=16){
 const top=universeAxes(catalog).slice(0,10)
 const utility=q=>q.axisHints.reduce((sum,k)=>sum+Math.max(0,top.includes(k)?10-top.indexOf(k):0),0)
 const scenarioCount=Math.min(4,Math.floor(targetLength/4))
 const sceneIds=[...questions].filter(([,q])=>q.kind==='scene')
  .sort((a,b)=>utility(b[1])-utility(a[1])).slice(0,scenarioCount).map(([id])=>id)
 const traitIds=top.flatMap(k=>[traitId(k,0),traitId(k,1)]).slice(0,targetLength-sceneIds.length)
 const pool=[]
 for(const [i,id] of traitIds.entries()){
  pool.push(id)
  if(i%3===2&&sceneIds.length)pool.push(sceneIds.shift())
 }
 return pool.concat(sceneIds)
}
function buildTestSession(ids,bank={},topAxes=[]){
 const allIds=[...new Set(ids)]
 const alreadyAnswered=allIds.filter(id=>validQuestionAnswer(id,bank[id]))
 const remainingIds=allIds.filter(id=>!validQuestionAnswer(id,bank[id]))
 const reserveIds=remainingIds.length?[]:topAxes.slice(0,6)
  .flatMap(k=>[traitId(k,2),traitId(k,3),followupId(k)])
  .filter(id=>!validQuestionAnswer(id,bank[id])).slice(0,6)
 return {allIds,alreadyAnswered,remainingIds,reserveIds}
}
function deepDefinition(){
 const core=[...testDefinitions.values()].filter(test=>test.dimensions).flatMap(test=>test.ids)
 const profile=computeProfileFromBank(state.responses)
 const axesBySpread=profile.map((p,k)=>({k,spread:p.spread})).sort((a,b)=>b.spread-a.spread).map(p=>p.k)
 const followups=core.every(id=>validQuestionAnswer(id,state.responses[id]))?(state.extra||axesBySpread.slice(0,6)):[]
 return {id:'deep',title:'Глубокий тест по всем историям',ids:[...core,...followups.map(followupId)]}
}
function moduleCounts(test){
 return buildTestSession(test.ids,state.responses).alreadyAnswered.length
}
function personalityTestLinks(){
 return `<section class="personalityTests" aria-label="Личностные тесты"><div class="actions">
 <button class="outline" id="openPersonalityTypes">16 профилей личности</button><button class="outline" id="openTypeMethods">Сравнить методики</button>
 <button class="outline" id="openArchetypes">12 архетипов</button><button class="outline" id="openDereStyle">Кто ты из «дере»?</button></div></section>`
}
function openAssessment(id){
 const test=assessmentDefinitions.find(candidate=>candidate.id===id)
 return moduleCounts(test)===test.ids.length?showModuleResult(test):openModularTest(test)
}
function wirePersonalityTestLinks(){
 $('openPersonalityTypes').onclick=()=>openAssessment('personality-types')
 $('openTypeMethods').onclick=showPersonalityMethods
 $('openArchetypes').onclick=()=>openAssessment('archetypes')
 $('openDereStyle').onclick=()=>openAssessment('dere-style')
}
function showPersonalityMethods(){
 index=-1
 show(`<section class="page wide"><h2>Как определить 16 типов</h2>${personalityMethodComparison(state.responses)}${assessmentTools()}</section>`)
 wirePersonalityMethodComparison()
 wireAssessmentTools()
}
function assessmentTools(){
 return '<div class="actions"><button id="modCatalog" class="outline">Выбор тестов</button><button id="modProfile" class="outline">Мой профиль</button><button id="export" class="saveLink">Сохранить ответы</button></div>'
}
function wireAssessmentTools(){
 $('modCatalog').onclick=showTestCatalog
 $('modProfile').onclick=showModularProfile
 $('export').onclick=exportAnswers
}
const defaultUniverses=['Токийский гуль','Наруто','Магическая битва','Атака титанов','Стальной алхимик','Ван-Пис','Человек-бензопила','Тетрадь смерти']
function testCatalogMarkup(heading='Выбери тест'){
 const renderCard=test=>{
  const n=moduleCounts(test)
  return `<article class="moduleCard"><h3>${test.title}</h3>${test.description?'<p>'+test.description+'</p>':''}<span>${n} / ${test.ids.length}</span><progress max="${test.ids.length}" value="${n}" aria-label="Прогресс"></progress><button id="module-${test.id}" class="outline">${n===test.ids.length?'Открыть':'Выбрать'}</button>${test.id==='ipip-full'?'<button id="module-ipip-express" class="saveLink">Экспресс · 25</button>':''}</article>`
 }
 const cards=[...testDefinitions.values(),...assessmentDefinitions].filter(test=>!['ipip-express','dere-style'].includes(test.id)).map(renderCard).join('')
 const buttons=presets=>presets.map(preset=>`<button class="outline" id="preset-${preset.id}">${preset.title}</button>`).join('')
 const collectionCards=collectionPresets.map((preset,i)=>`<button class="outline" id="modPreset-${i}">${preset.title}</button>`).join('')
 return `<h2>${heading}</h2><p>Общий профиль · ${answeredIds().length} / ${questions.size} вопросов</p>
 <button class="outline" id="openDatingTournament">Тирлист · С кем бы ты встречался?</button>
 <h3>Личностные и психологические тесты</h3>
 <div class="moduleGrid">${cards}</div>
 <button class="outline" id="startDeep">Глубокий тест</button>
 <section class="matchSection"><h2>Тесты по тайтлам</h2>
 <div class="matchFilters"><label>Поиск по названию<input id="universeSearch" type="search" maxlength="160" placeholder="Токийский гуль"></label>
 <label>Тайтл<select id="universeChoice"></select></label></div>
 <label class="check"><input id="universeManga" type="checkbox" checked>Включать персонажей манги и манхвы</label>
 <p id="universeStatus" role="status"></p><button id="startUniverse" class="primary">Открыть тест по тайтлу</button></section>
 <section class="catalogSection"><h2>Жанры и бойцы</h2><div class="actions collectionButtons">${buttons([fightersPreset,...genrePresets])}</div></section>
 <section class="catalogSection"><div class="moduleGrid">${renderCard(assessmentDefinitions.find(t=>t.id==='dere-style'))}</div></section>
 <section class="catalogSection"><h2>Подборки</h2><div class="actions collectionButtons">${collectionCards}</div></section>`
}
function showTestCatalog(){
 index=-1
 show('<section class="page wide">'+testCatalogMarkup()+'</section>')
 wireTestCatalog()
}
function wireTestCatalog(){
 $('openDatingTournament').onclick=openDatingTournament
 for(const test of [...testDefinitions.values(),...assessmentDefinitions])$('module-'+test.id).onclick=()=>openModularTest(test)
 $('startDeep').onclick=()=>openModularTest(deepDefinition())
 collectionPresets.forEach((preset,i)=>{$('modPreset-'+i).onclick=()=>openModularTest(prepareCollectionTest(preset))})
 for(const preset of [fightersPreset,...genrePresets])$('preset-'+preset.id).onclick=()=>openModularTest(prepareCollectionTest(preset))
 const choice=$('universeChoice'),search=$('universeSearch'),include=$('universeManga')
 const defaultKeys=new Map(defaultUniverses.map((title,i)=>[titleKey(title),i]))
 const choices=[...workNames].sort(([keyA,titleA],[keyB,titleB])=>
  (defaultKeys.get(keyA)??100)-(defaultKeys.get(keyB)??100)||titleA.localeCompare(titleB,'ru'))
 const animeTitles=new Set(choices.filter(([key])=>rosterByTitle.get(key)?.some(c=>c.medium==='anime')).map(([key])=>key))
 const chosenTest=()=>choice.value?prepareCollectionTest(titlePreset(choice.value),include.checked):null
 function updateSummary(){
  const test=chosenTest()
  $('startUniverse').disabled=!test
  if(!test){$('universeStatus').textContent='По этому запросу нет тайтлов.';return}
  const remaining=buildTestSession(test.ids,state.responses).remainingIds.length
  const count=test.catalog.length
  const noun={one:'профиль',few:'профиля',many:'профилей'}[new Intl.PluralRules('ru').select(count)]
  const scope=count+' '+noun+' в базе'
  $('universeStatus').textContent=scope+' · '+(remaining?'Осталось вопросов: '+remaining:'Готов результат')
 }
 function updateTitles(){
  const query=normalizedName(search.value),previous=choice.value
  const filtered=choices.filter(([key,title])=>
   (!query||normalizedName(title).includes(query)||(relatedTitles.get(key)||[]).some(alias=>alias.includes(query)))&&
   getUniverseCharacters(key,include.checked).length>0)
  const anime=filtered.filter(([key])=>animeTitles.has(key))
  const other=filtered.filter(([key])=>!animeTitles.has(key))
  const group=(label,titles)=>titles.length?`<optgroup label="${label}">${titles.map(([key,title])=>`<option value="${escapeText(key)}">${escapeText(title)}</option>`).join('')}</optgroup>`:''
  const korean=other.filter(([,title])=>manhwaTitles.has(title))
  const manga=other.filter(([,title])=>!manhwaTitles.has(title))
  choice.innerHTML=group('Аниме',anime)+group('Манхва',korean)+group('Манга',manga)
  choice.value=filtered.some(([key])=>key===previous)?previous:(anime[0]||other[0])?.[0]||''
  updateSummary()
 }
 search.oninput=include.onchange=updateTitles
 choice.onchange=updateSummary
 $('startUniverse').onclick=()=>{const test=chosenTest();if(test)openModularTest(test)}
 updateTitles()
}

function openModularTest(test){
 if(!test)return toast('Пока мало персонажей для этого теста')
 index=-1
 const plan=buildTestSession(test.ids,state.responses,test.topAxes)
 const pending=plan.remainingIds.length
 const questionWord={one:'вопрос',few:'вопроса',many:'вопросов'}[new Intl.PluralRules('ru').select(plan.allIds.length)]
 show(`<section class="page"><h2>${escapeText(test.title)}</h2><p>В тесте ${plan.allIds.length} ${questionWord}. Учтено из прошлых тестов: ${plan.alreadyAnswered.length}.</p>
 ${test.description?`<p>${escapeText(test.description)}</p>`:''}
 ${assessmentGuide(test.id)}
 ${test.source?`<p><a href="${escapeText(test.source)}" target="_blank" rel="noopener noreferrer">${escapeText(test.sourceLabel||'Источник подборки Shikimori')}</a></p>`:''}
 <div class="actions"><button id="modContinue" class="primary">${pending?'Ответить на оставшиеся · '+pending:'Показать результат'}</button>
 ${plan.alreadyAnswered.length?'<button id="modReplay" class="outline">Перепроверить все вопросы</button>':''}
 ${plan.reserveIds.length?'<button id="modReserve" class="outline">Уточнить · '+plan.reserveIds.length+'</button>':''}</div>
 <button id="modBack" class="saveLink">К выбору тестов</button></section>`)
 $('modContinue').onclick=()=>pending?walkModule(test,plan.remainingIds,0):showModuleResult(test)
 if(plan.alreadyAnswered.length)$('modReplay').onclick=()=>walkModule(test,plan.allIds,0)
 if(plan.reserveIds.length)$('modReserve').onclick=()=>walkModule(test,plan.reserveIds,0)
 $('modBack').onclick=showTestCatalog
}
function walkModule(test,queue,i){
 const completingProfile=test.id==='profile-completion'
 if(i===queue.length){
  if(completingProfile)return showModularProfile()
  if(test.id==='deep'){
   const next=deepDefinition(),pending=buildTestSession(next.ids,state.responses).remainingIds
   if(pending.length)return walkModule(next,pending,0)
  }
  return showModuleResult(test)
 }
 const id=queue[i],q=questions.get(id)||optionalQuestions.get(id),saved=state.responses[id]
 const options=q.kind==='scene'?[...q.options.map(([label])=>label),'Ни один вариант не подходит']:
  q.kind==='type-choice'?q.options:q.kind==='ipip'||q.kind==='response-style'||q.kind==='type-process'?ipipLabels:labels
 const selected=saved>=10?(q.kind==='scene'?saved-10:[0,1,3,5,6][saved-10]):saved
 show(`<section class="page"><div class="row"><small>${escapeText(test.title)}</small><b>${i+1} / ${queue.length}</b></div>
 <progress max="${queue.length}" value="${i}" aria-label="Прогресс"></progress><h2>${escapeText(q.text)}</h2>
 ${questionHelpMarkup(id)}
 ${options.map((label,j)=>`<button class="answer ${selected===j?'chosen':''}"><b>${j+1}</b>${escapeText(label)}</button>`).join('')}
 <div class="actions"><button id="modPrev" class="outline">Назад</button><button id="modLeave" class="saveLink">${completingProfile?'К профилю':'К выбору тестов'}</button><button id="export" class="saveLink">Сохранить ответы</button></div></section>`)
 document.querySelectorAll('.answer').forEach((el,j)=>el.onclick=e=>{
  if(e?.detail>1)return
  state.responses[id]=j
  syncModularProgress()
  save();walkModule(test,queue,i+1)
 })
 $('modPrev').onclick=()=>{
  if(i)return walkModule(test,queue,i-1)
  if(completingProfile)return showModularProfile()
  openModularTest(test)
 }
 $('modLeave').onclick=completingProfile?showModularProfile:showTestCatalog
 $('export').onclick=exportAnswers
}
function ipipModuleResult(test){
 const buckets=ipipFactors.map(()=>[])
 for(const id of test.ids){
  const answer=state.responses[id],q=questions.get(id)
  if(validQuestionAnswer(id,answer))buckets[q.factor].push(q.reverse?5-answer:1+answer)
 }
 const express=test.id==='ipip-express'
 const scores=buckets.map(items=>items.length?Math.round(items.reduce((sum,n)=>sum+n,0)/items.length*10):null)
 const candidates=ipipMetricCandidates(scores)
 return `<p>${express?'Предварительный профиль по 25 ответам. Баллы приведены к шкале 10–50.':'Сумма десяти ответов на каждую шкалу. Баллы от 10 до 50.'}</p><div class="factorGrid">${scores.map((score,i)=>{
  const [title,low,mixed,high]=ipipFactors[i]
  if(score===null)return `<article class="factor"><h3>${title}</h3><p>Пока нет ответов.</p></article>`
  return ipipMetricCard(i,title,score,score<25?low:score>35?high:mixed,candidates)
 }).join('')}</div>`
}
function moduleTraitSummary(profile,catalog=allCharacters){
 const values=profile.map(p=>p.value)
 if(values.every(value=>value===null))return '<p>Пройди модуль по характеру, чтобы увидеть сравнение с персонажами.</p>'
 return traitCards(values,metricCandidates(catalog,values))
}
function showModuleResult(test){
 const profile=computeProfileFromBank(state.responses,test.extraScenes)
 const dereGeneral=test.id==='dere-style',dereRelated=dereGeneral||test.kind==='dere'
 const dereUnlocked=dereRelated&&hasPersonalityResult(state.responses)
 const dereOutcome=dereGeneral?scoreDere(profile):null
 const special=dereGeneral?dereStyleReport(profile,dereOutcome,dereUnlocked):assessmentReport(test,profile)
 const ipip=test.id.startsWith('ipip-'),typeMethod=typeMethodIds.includes(test.id)
 const derePools=dereGeneral&&dereUnlocked?new Map(dereStyles.map(([id,title])=>{
  const preset=derePresets.find(p=>p.id==='dere:'+id)
  return [id,{title,characters:getCollectionCharacters(preset)}]
 })):null
 const catalog=derePools?[...new Set([...derePools.values()].flatMap(pool=>pool.characters))]:test.catalog
 const dereFilter=derePools?'<label class="dereFilter">Тип персонажей<select id="dereFilter"><option value="best">Ближайший тип · '+dereOutcome.winners.map(t=>t.title).join(' / ')+'</option><option value="all">Все 7 типов</option>'+[...derePools].map(([id,pool])=>'<option value="'+id+'">'+pool.title+'</option>').join('')+'</select></label>':''
 const showsMatches=dereRelated?dereUnlocked&&(!dereGeneral||Boolean(catalog.length)):!ipip&&special===null
 const local=test.dimensions?profile.map((p,k)=>test.dimensions.includes(k)?p:{value:null,confidence:0}):profile
 const known=local.filter(p=>p.value!==null).length
 show(`<section class="page wide"><h2>${escapeText(test.title)}</h2>
 ${ipip?personalityTestLinks():''}
 ${special!==null?special:ipip?ipipModuleResult(test):moduleTraitSummary(local,test.catalog)}
 ${typeMethod?personalityMethodComparison(state.responses):''}
 ${dereRelated&&!dereUnlocked?'<p>Подбор персонажей откроется после полного IPIP, одного из двух других тестов на 16 типов или заполнения основных черт «Моего профиля».</p><button id="derePersonality" class="outline">К тестам на личность</button>':''}
 ${showsMatches&&known?'<p>'+ (dereGeneral?'':known<12?'Предварительное совпадение. ':'')+'Сравнение по '+known+' из '+axes.length+' черт характера.</p>'+dereFilter+matchFilters(test.universe,catalog,true):''}
 ${typeMethod?'<button id="typeOpenDere" class="outline">Кто ты из «дере»?</button>':''}
 ${friendComparisonMarkup()}${friendShareButton()}${assessmentTools()}${test.id==='ipip-express'?'<button id="modFullIpip" class="outline">Продолжить полный IPIP</button>':''}</section>`)
 wireAssessmentTools()
 if(ipip)wirePersonalityTestLinks()
 if(typeMethod){wirePersonalityMethodComparison();$('typeOpenDere').onclick=()=>openAssessment('dere-style')}
 if(dereRelated&&!dereUnlocked)$('derePersonality').onclick=showPersonalityMethods
 wireFriendComparison(()=>showModuleResult(test))
 if(showsMatches&&known){
  const renderMatches=characters=>bindMatches(local.map(p=>p.value),readFavorites(),{profile:local,catalog:characters,universe:test.allowMultipleStagesInTop?test.universe:'',allowMore:true})
  if(derePools){
   const filter=$('dereFilter')
   filter.value='best'
   filter.onchange=()=>{
    const subset=filter.value==='best'?dereMatchCatalog(dereOutcome):derePools.get(filter.value)?.characters||catalog
    $('matchAnime').value=''
    const titles=new Set(subset.map(c=>titleKey(c.show)))
    for(const option of $('matchAnime').options||[])option.hidden=!!option.value&&!titles.has(option.value)
    renderMatches(subset)
   }
   filter.onchange()
  }else renderMatches(catalog)
 }
 if(test.id==='ipip-express')$('modFullIpip').onclick=()=>openModularTest(testDefinitions.get('ipip-full'))
}
function showModularProfile(){
 index=-1
 const completionTest={id:'profile-completion',title:'Оставшиеся вопросы профиля',ids:[...questions.keys()]}
 const {alreadyAnswered,remainingIds}=buildTestSession(completionTest.ids,state.responses)
 const profile=computeProfileFromBank(state.responses),answerCount=alreadyAnswered.length
 const known=profile.filter(p=>p.value!==null).length
 const responseAnswered=responseStyleIds.filter(id=>validQuestionAnswer(id,state.responses[id])).length
 const ipip=[...testDefinitions.values()].find(test=>test.id==='ipip-full'&&moduleCounts(test)===50)||
  [...testDefinitions.values()].find(test=>test.id==='ipip-express'&&moduleCounts(test)===25)
 const unfinished=[...testDefinitions.values()].filter(test=>test.id!=='ipip-express'&&moduleCounts(test)<test.ids.length)
 const modules=unfinished.map(test=>`<button class="outline" id="profile-${test.id}">${test.title} · ${moduleCounts(test)} / ${test.ids.length}</button>`).join('')
 show(`<section class="page wide"><h2>Мой профиль</h2><p>${answerCount} / ${questions.size} вопросов · ${Math.round(answerCount/questions.size*100)}%</p>
 <progress max="${questions.size}" value="${answerCount}" aria-label="Заполненность профиля"></progress>
 ${remainingIds.length?`<div class="actions"><button id="profileContinue" class="primary">Продолжить отвечать · ${remainingIds.length}</button></div>`:''}
 ${personalityTestLinks()}
 ${detailedPersonality(profile)}
 ${known?'<details><summary>Все черты характера</summary>'+moduleTraitSummary(profile)+'</details>':''}
 ${ipip?'<h2>Большая пятёрка IPIP</h2>'+ipipModuleResult(ipip):'<p>Пройди «Большую пятёрку IPIP» для разбора по пяти факторам.</p>'}
 <section><h2>Качество ответов</h2><div class="factorGrid">${profileCoverage(profile)}${responseStyleReport(state.responses)}</div>
 <button class="outline" id="openResponseStyle">${responseAnswered===responseStyleIds.length?'Открыть шкалу самоописания':'Пройти шкалу самоописания · '+(responseStyleIds.length-responseAnswered)}</button></section>
 ${known?'<p>'+ (known<12?'Предварительное совпадение. ':'')+'Сравнение по '+known+' из 20 черт.</p>'+matchFilters():''}
 ${modules?'<h2>Дополни профиль</h2><div class="actions">'+modules+'</div>':''}
 ${friendComparisonMarkup()}<section class="profileControls"><h2>Настройки и данные</h2><div class="actions"><button class="outline" id="profileFavorites">Любимое</button>${friendShareButton()}
 <button class="outline" id="themeToggle">${currentTheme==='dark'?'Светлая тема':'Тёмная тема'}</button><button class="outline" id="load">Загрузить ответы</button>
 <button class="outline" id="share">Поделиться сайтом</button><button class="outline" id="about">Как это работает</button>
 ${answerCount||optionalAnsweredCount()?'<button id="reset" class="muted">Начать заново</button>':''}</div>${assessmentTools()}</section></section>`)
 wireAssessmentTools()
 wirePersonalityTestLinks()
 wireFriendComparison(showModularProfile)
 if(remainingIds.length)$('profileContinue').onclick=()=>walkModule(completionTest,remainingIds,0)
 for(const test of unfinished)$('profile-'+test.id).onclick=()=>openModularTest(test)
 $('profileFavorites').onclick=()=>preferences(showModularProfile)
 $('openResponseStyle').onclick=()=>openModularTest(assessmentDefinitions.find(test=>test.id==='response-style'))
 $('themeToggle').onclick=()=>{
  setTheme(currentTheme==='dark'?'light':'dark')
  $('themeToggle').textContent=currentTheme==='dark'?'Светлая тема':'Тёмная тема'
 }
 $('load').onclick=loadAnswers
 $('share').onclick=()=>share()
 $('about').onclick=showAbout
 if(answerCount||optionalAnsweredCount())$('reset').onclick=reset
 if(known)bindMatches(profile.map(p=>p.value),readFavorites(),{profile})
}
