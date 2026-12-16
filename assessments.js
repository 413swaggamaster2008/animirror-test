// Optional questionnaires share saved answers, while the main profile keeps its 166-question bank.
const responseStyleItems=[
 [false,'Я бы никогда не взял(а) чужую вещь без разрешения.'],
 [false,'Я бы никогда не предоставил(а) ложные сведения о налогах.'],
 [false,'Считаю, что лжи нельзя найти оправдания.'],
 [false,'Я всегда признаю собственную ошибку.'],
 [false,'Я редко обсуждаю секс.'],
 [false,'Если кассир ошибся и дал лишнюю сдачу, я её возвращаю.'],
 [false,'Я стараюсь соблюдать правила.'],
 [false,'Мне легко противостоять соблазнам.'],
 [false,'Я говорю правду.'],
 [false,'Я редко позволяю себе излишества.'],
 [true,'Мне иногда приходилось лгать.'],
 [true,'Я употребляю бранные слова.'],
 [true,'Я могу льстить, чтобы продвинуться вперёд.'],
 [true,'Я бываю не таким человеком, каким кажусь.'],
 [true,'Я нарушаю правила.'],
 [true,'Я могу схитрить, чтобы получить преимущество.'],
 [true,'Я не всегда поступаю так, как советую другим.'],
 [true,'Я злоупотребляю властью, если она у меня есть.'],
 [true,'Я отплачиваю людям за обиду.'],
 [true,'Если представится возможность, я могу похвастаться.']
]
const responseStyleIds=responseStyleItems.map(([reverse,text],i)=>{
 const id='ipip-im:'+i
 optionalQuestions.set(id,{kind:'response-style',reverse,text})
 return id
})
const dereDimensions=[0,3,4,8,9,10,11,17]
const dereStyles=[
 ['tsun','Цундере',[2,1,1,3,2,4,1,2],'Сначала держит дистанцию и прячет заботу за резкостью. При доверии поддерживает делами.'],
 ['dere','Дередере',[4,3,3,2,4,4,4,4],'Открыто выражает тепло и легко даёт понять, что другой человек ему важен.'],
 ['kuu','Куудере',[1,4,2,3,1,4,1,2],'Сдерживает внешнюю реакцию и раскрывает привязанность через последовательность и поступки.'],
 ['dan','Дандере',[0,1,3,2,1,3,1,1],'Молчит, пока обстановка кажется непривычной. С близкими постепенно становится разговорчивее.'],
 ['yan','Яндере',[2,0,0,1,3,4,2,0],'В художественных сюжетах сильная привязанность сочетается с ревностью и стремлением контролировать отношения.'],
 ['hime','Химэдэрэ',[3,2,0,3,3,3,2,1],'Открыто ждёт признания, предпочитает задавать тон и болезненно воспринимает пренебрежение.'],
 ['genki','Гэнкидэрэ',[4,1,3,3,4,3,4,3],'Сближается через энергию, юмор и совместные занятия, легко увлекается обстановкой.']
]
const dereExamples={
 tsun:[['Тайга Айсака','ТораДора!','сначала держит окружающих на расстоянии, затем проявляет заботу делами'],['Курису Макисэ','Врата Штейна','отвечает колко и помогает, когда это важно']],
 dere:[['Тору Хонда','Корзинка фруктов','открыто выражает поддержку'],['Марин Китагава','Эта фарфоровая кукла влюбилась','прямо показывает, что ей важен близкий человек']],
 kuu:[['Рей Аянами','Евангелион','сдержанна и говорит о близости через поступки'],['Фрирен','Провожающая в последний путь Фрирен','выражает привязанность вниманием к конкретным мелочам']],
 dan:[['Сёко Коми','У Коми проблемы с общением','с трудом начинает разговор и постепенно раскрывается с друзьями'],['Савако Куронума','Достучаться до тебя','стесняется в незнакомой обстановке и становится открытее по мере доверия']],
 yan:[['Юно Гасай','Дневник будущего','привязанность превращается в контроль'],['Котоноха Кацура','Школьные дни','привязанность и ревность обостряют конфликт']],
 hime:[['Эрина Накири','Повар-боец Сома','ожидает признания и привыкла задавать высокую планку'],['Луиза Валльер','Подручный Луизы-Нулизы','болезненно реагирует, когда окружающие ставят под сомнение её статус']],
 genki:[['Тика Фудзивара','Госпожа Кагуя','вовлекает друзей в игры и оживляет встречи'],['Юи Хирасава','Кэйон!','сближается через общий интерес и энтузиазм']]
}
const assessmentDefinitions=[
 {id:'personality-types',title:'16 профилей личности · IPIP',ids:fullIpipIds,description:'Буквенный код в формате INTP или ENFP из ответов Большой пятёрки.'},
 {id:'type-preferences',title:'16 типов · Четыре предпочтения',ids:preferenceIds,description:'Авторские ситуации с прямым выбором между двумя стратегиями.'},
 {id:'type-processes',title:'16 типов · Восемь процессов',ids:processIds,description:'Авторский опросник о способах воспринимать информацию и принимать решения.'},
 {id:'response-style',title:'Стиль самоописания · IPIP',ids:responseStyleIds,description:'Отдельная шкала склонности описывать себя социально одобряемым образом.'},
 {id:'archetypes',title:'12 архетипов',ids:axes.flatMap((_,i)=>[traitId(i,0),traitId(i,1)]),description:'Литературные роли по сочетаниям черт характера.'},
 {id:'dere-style',title:'Кто ты из «дере»?',ids:dereDimensions.flatMap(i=>[traitId(i,0),traitId(i,1)]),description:'Один тест на все семь типов. Узнай, как ты выражаешь симпатию. После теста на личность сможешь сравнить себя с персонажами любого типа.'}
]
function responseStyleReport(bank){
 const answers=responseStyleIds.filter(id=>validQuestionAnswer(id,bank[id]))
 if(answers.length<responseStyleIds.length)return ''
 const sum=answers.reduce((score,id)=>score+(optionalQuestions.get(id).reverse?5-bank[id]:1+bank[id]),0)
 const direction=sum>65?'Чаще выбирались социально одобряемые формулировки.':
  sum<55?'Чаще отмечались слабости и поступки, которые обычно описывать труднее.':'В самоописании сочетаются одобряемые качества и признание слабостей.'
 return metricCard({title:'Социальная желательность',value:sum,min:20,max:100,hint:direction,notes:[
  'Шкала IPIP показывает, насколько в ответах преобладают социально одобряемые формулировки. Балл описывает стиль самоотчёта.',
  'Внимание к тому, какое впечатление оставляет твой рассказ о себе, помогает в официальном общении. Открытость о слабостях помогает точнее назвать проблемы.',
  'Привычка показывать себя с лучшей стороны может скрывать полезные для разбора детали. Жёсткая самокритика иногда преувеличивает их значимость.'
 ],comparison:'<p class="metricComparison"><b>Пример из сюжета</b><br>Лайт Ягами · Тетрадь смерти. Умеет производить впечатление образцового ученика, когда это помогает его целям.</p><a href="https://www.ipip.ori.org/newSingleConstructsKey.htm" target="_blank" rel="noopener noreferrer">Ключ IPIP</a>'})
}
function profileCoverage(profile){
 const measured=profile.filter(p=>p.value!==null)
 const repeated=measured.filter(p=>p.weight>=2)
 const variable=repeated.filter(p=>p.spread>=1.15).map(p=>axes[profile.indexOf(p)][0])
 return '<article class="factor"><h3>Опора для интерпретации</h3><p>Есть ответы по '+measured.length+' из 20 черт. По '+repeated.length+' чертам есть данные как минимум от двух прямых ответов или их эквивалента в ситуациях.</p>'+
  (variable.length?'<p>Сильнее расходятся реакции по шкалам «'+variable.slice(0,4).join('», «')+'». Оценки этих черт зависят от ситуации.</p>':'')+'</article>'
}
const interpretationAreas=[
 ['Общение',[
  [0,'В новой компании ты чаще включаешься первым.','В новой компании тебе проще сначала освоиться.','Твой темп знакомства зависит от компании.'],
  [9,'В личных разговорах ты склонен(на) говорить прямо.','Личными переживаниями ты делишься избирательно.','Откровенность у тебя зависит от близости и обстановки.']]],
 ['Решения под давлением',[
  [3,'В сложный момент ты часто успеваешь остановиться и обдумать реакцию.','Напряжение может быстро стать заметным в твоей реакции.','Ты по-разному реагируешь на напряжение в зависимости от ситуации.'],
  [6,'Если решение важно, тебе привычно просчитывать последствия.','Ты часто уточняешь путь уже после первого шага.','Ты совмещаешь подготовку с импровизацией.']]],
 ['Близкие и границы',[
  [10,'Когда человек становится близким, ты стараешься оставаться рядом.','Ты сохраняешь больше дистанции даже в близких отношениях.','Тебе важно подбирать степень вовлечённости под человека.'],
  [16,'В споре тебе важно сохранить чужое право решать за себя.','В споре тебе проще сосредоточиться на собственном решении.','Ты меняешь степень участия в зависимости от того, кого касается решение.']]],
 ['Что помогает действовать',[
  [1,'Новые идеи сами по себе поддерживают твой интерес.','Тебе проще двигаться от знакомого опыта и конкретных примеров.','Тебе легче изучать новое, когда понятна связь с твоей задачей.'],
  [2,'Ты чаще опираешься на план и заранее готовишь детали.','Тебе проще подстраивать порядок работы по ходу дела.','Одни задачи ты планируешь подробно, другие решаешь по обстоятельствам.']]]
]
function detailedPersonality(profile){
 const content=interpretationAreas.map(([label,scales])=>{
  const evidence=scales.filter(([i])=>profile[i].value!==null&&profile[i].weight>=1)
  if(!evidence.length)return ''
  const summary=evidence.map(([i,high,low,mid])=>profile[i].value>2.65?high:profile[i].value<1.35?low:mid).join(' ')
  return '<article class="factor"><h3>'+label+'</h3><p>'+summary+'</p><small>'+evidence.map(([i])=>axes[i][0]).join(' · ')+'</small></article>'
 }).join('')
 return content?'<section class="profileAnalysis"><h2>Разбор личности</h2><div class="factorGrid">'+content+'</div></section>':''
}
const typePairs=[
 [0,'Энергия','I','E','Спокойный круг','Активное общение'],
 [4,'Интерес','S','N','Конкретика','Исследование идей'],
 [1,'Взаимодействие','T','F','Дистанция','Сотрудничество'],
 [2,'Организация','P','J','Гибкость','Структура']
]
function personalityTypeReport(bank){
 const result=ipipPersonalityResult(bank)
 if(!result)return '<p>Заверши Большую пятёрку IPIP, чтобы открыть профиль.</p>'
 const {scores,code}=result
 const directions=typePairs.map(([factor,label,lowCode,highCode,low,high])=>({label,lowCode,highCode,low,high,value:scores[factor]}))
 const mixed=directions.filter(({value})=>value>=27&&value<=33).map(({lowCode,highCode})=>lowCode+'/'+highCode)
 const poles=directions.map(({low,high,value})=>value<27?low:value>33?high:'смешанная ориентация')
 const candidates=ipipMetricCandidates(scores)
 const typeScores=scores.map((value,i)=>i===3?null:value)
 const typeMatch=nearestMetric(candidates,0,c=>ipipMetricDistance(c,typeScores))
 return `<div class="typeIdentity"><p>Ориентировочный тип по IPIP</p><h3>${code}</h3><p>${poles.join(' · ')}</p>
 <p>Код получен из четырёх шкал Большой пятёрки IPIP. Середина каждой шкалы — 30 из 50. 16Personalities рассчитывает тип по своему опроснику NERIS.</p>
 ${mixed.length?`<p>Близко к середине — ${mixed.join(', ')}.${code.includes('X')?' X в коде означает ровно 30 баллов.':''}</p>`:''}
 ${typeMatch?`<p>Близкий по сочетанию четырёх черт · <b>${escapeText(characterTitle(typeMatch.character))}</b> · ${escapeText(typeMatch.character.show)}</p>`:''}</div><div class="factorGrid">`+
  directions.map(({label,lowCode,highCode,low,high,value},i)=>{
   const offset=value===30?'Ровно посередине':`В сторону ${value<30?lowCode:highCode} · ${Math.abs(value-30)} из 20 от середины`
   const hint=`${offset}\n${lowCode} — ${low.toLowerCase()}\n${highCode} — ${high.toLowerCase()}`
   return ipipMetricCard(typePairs[i][0],`${label} · ${lowCode}/${highCode}`,value,hint,candidates)
  }).join('')+
  ipipMetricCard(3,'Эмоциональная устойчивость',scores[3],'Дополнительная шкала без буквы в коде.',candidates)+`</div>
  <details><summary>Как получился код</summary><p>Код приблизительно сопоставляет четыре шкалы IPIP с обозначениями MBTI. Для каждой позиции берётся направление относительно 30 баллов. Диапазон 27–33 отмечает смешанный результат. T/F здесь оценивается косвенно, по шкале доброжелательности.</p><p><a href="https://doi.org/10.1111/j.1467-6494.1989.tb00759.x" target="_blank" rel="noopener noreferrer">Исследование связи шкал</a></p></details>`
}
function archetypeReport(profile){
 const values=profile.map(p=>p.value)
 const candidates=metricCandidates(allCharacters,values)
 const scored=Object.entries(archetypes).map(([title,role])=>({title,...role,value:meanArchetype(values,role.dimensions)}))
  .filter(role=>role.value!==null).sort((a,b)=>b.value-a.value)
 return '<p>Литературные роли описывают разные сочетания черт. Они могут проявляться одновременно. Раскрой карточку, чтобы прочитать описание и сравнить результат с персонажем.</p><div class="factorGrid">'+scored.map(({title,dimensions,value,notes,examples})=>{
  const closest=nearestMetric(candidates,value,c=>meanArchetype(c.v,dimensions))
  return metricCard({title,value,notes,comparison:roleExamples('Примеры архетипа',examples)+(closest?metricComparison(closest,metricPercent(closest.value)):'')})
 }).join('')+'</div>'
}
function roleExamples(label,examples){
 return `<p><b>${label}</b></p><ul>${examples.map(([name,work,reason])=>`<li><b>${name}</b> · ${work} — ${reason}.</li>`).join('')}</ul>`
}
function assessmentGuide(id){
 let label='',cards=''
 if(id==='archetypes'){
  label='Описания всех 12 архетипов'
  cards=Object.entries(archetypes).map(([title,{notes,examples}])=>metricCard({title,notes,comparison:roleExamples('Примеры архетипа',examples)})).join('')
 }
 if(id==='dere-style'){
  label='Описания всех 7 типов «дере»'
  cards=dereStyles.map(([key,title,,description])=>metricCard({title,notes:[description,...dereMetricNotes[key]],comparison:roleExamples('Примеры типа',dereExamples[key])})).join('')
 }
 return label?`<details class="guidePanel"><summary>${label}</summary><div class="factorGrid">${cards}</div></details>`:''
}
function hasPersonalityResult(bank){
 return [fullIpipIds,preferenceIds,processIds,traitQuestions(axes.map((_,i)=>i))].some(
  ids=>ids.every(id=>validQuestionAnswer(id,bank[id])))
}
function scoreDere(profile){
 const values=profile.map(p=>p.value)
 const measured=dereDimensions.map((axis,i)=>({axis,i})).filter(({axis})=>values[axis]!==null)
 const likeness=(vector,expected)=>measured.length?4-measured.reduce((sum,{axis,i})=>sum+Math.abs(vector[axis]-expected[i]),0)/measured.length:0
 const compared=dereStyles.map(([id,title,expected,description])=>({id,title,expected,description,value:likeness(values,expected)}))
  .sort((a,b)=>Math.round(b.value*25)-Math.round(a.value*25))
 const winners=measured.length?compared.filter(type=>metricPercent(type.value)===metricPercent(compared[0].value)):[]
 return {compared,likeness,winners}
}
function dereMatchCatalog({winners}){
 const ids=new Set(winners.map(type=>'dere:'+type.id))
 return [...new Set(derePresets.filter(preset=>ids.has(preset.id)).flatMap(preset=>getCollectionCharacters(preset)))]
}
function dereStyleReport(profile,{compared,likeness,winners}=scoreDere(profile),canMatch=false){
 const values=profile.map(p=>p.value)
 const lead=winners.length?`<div class="typeIdentity"><p>${winners.length===1?'Ближайший тип':'Ближайшие типы с одинаковым баллом'}</p><h3>${winners.map(type=>type.title).join(' · ')}</h3><p><b>${metricPercent(winners[0].value)}</b> · ${winners.length===1?winners[0].description:'Подробности каждого типа — в карточках ниже.'}</p></div>`:''
 return lead+'<p>Типы «дере» описывают, как герои выражают близость. Балл показывает сходство с образом типа по восьми чертам.</p><div class="factorGrid">'+compared.map(({id,title,expected,description,value})=>{
  const preset=derePresets.find(p=>p.id==='dere:'+id)
  const candidates=canMatch?metricCandidates(getCollectionCharacters(preset),values):[]
  const closest=nearestMetric(candidates,value,c=>likeness(c.v,expected))
  return metricCard({title,value,notes:[description,...dereMetricNotes[id]],comparison:roleExamples('Примеры типа',dereExamples[id])+(closest?metricComparison(closest,metricPercent(closest.value)):'')})
 }).join('')+'</div>'
}
function assessmentReport(test,profile){
 if(test.id==='response-style')return responseStyleReport(state.responses)
 if(test.id==='personality-types')return personalityTypeReport(state.responses)
 if(test.id==='type-preferences')return preferencePersonalityReport(state.responses)
 if(test.id==='type-processes')return processPersonalityReport(state.responses)
 if(test.id==='archetypes')return archetypeReport(profile)
 return null
}
