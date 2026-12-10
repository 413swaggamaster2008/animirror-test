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
const assessmentDefinitions=[
 {id:'personality-types',title:'16 профилей личности',ids:fullIpipIds,description:'Буквенный код в формате INTP или ENFP и расшифровка шкал по ответам IPIP.'},
 {id:'response-style',title:'Стиль самоописания · IPIP',ids:responseStyleIds,description:'Отдельная шкала склонности описывать себя социально одобряемым образом.'},
 {id:'archetypes',title:'12 архетипов',ids:axes.flatMap((_,i)=>[traitId(i,0),traitId(i,1)]),description:'Литературные роли по сочетаниям черт характера.'},
 {id:'dere-style',title:'Какой у тебя тип «дере»?',ids:dereDimensions.flatMap(i=>[traitId(i,0),traitId(i,1)]),description:'Как ты показываешь близость и реагируешь на дистанцию.'}
]
function responseStyleReport(bank){
 const answers=responseStyleIds.filter(id=>validQuestionAnswer(id,bank[id]))
 if(answers.length<responseStyleIds.length)return ''
 const sum=answers.reduce((score,id)=>score+(optionalQuestions.get(id).reverse?5-bank[id]:1+bank[id]),0)
 const direction=sum>65?'Чаще выбирались социально одобряемые формулировки.':
  sum<55?'Чаще отмечались слабости и поступки, которые обычно описывать труднее.':'В самоописании сочетаются одобряемые качества и признание слабостей.'
 return '<article class="factor"><h3>Социальная желательность</h3><b>'+sum+' / 100</b><p>'+direction+'</p><p>Это сумма по русской адаптации IPIP Impression Management. Границы используются для чтения результата. Нормы для этой адаптации не устанавливались. Балл показывает стиль самоописания и сам по себе не измеряет правдивость.</p><a href="https://www.ipip.ori.org/newSingleConstructsKey.htm" target="_blank" rel="noopener noreferrer">Ключ IPIP</a></article>'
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
 const answers=ipipOrder.map(i=>bank['ipip:'+i])
 if(answers.some(value=>!Number.isInteger(value)||value<0||value>4))return '<p>Заверши Большую пятёрку IPIP, чтобы открыть профиль.</p>'
 const scores=ipipScores(answers)
 const directions=typePairs.map(([factor,label,lowCode,highCode,low,high])=>({label,lowCode,highCode,low,high,value:scores[factor]}))
 const code=directions.map(({lowCode,highCode,value})=>value<30?lowCode:value>30?highCode:'X').join('')
 const mixed=directions.filter(({value})=>value>=27&&value<=33).map(({lowCode,highCode})=>lowCode+'/'+highCode)
 const poles=directions.map(({low,high,value})=>value<27?low:value>33?high:'смешанная ориентация')
 return `<div class="typeIdentity"><p>Ориентировочный тип по IPIP</p><h3>${code}</h3><p>${poles.join(' · ')}</p>
 ${mixed.length?`<p>Близко к середине — ${mixed.join(', ')}.${code.includes('X')?' X в коде означает ровно 30 баллов.':''}</p>`:''}</div><div class="factorGrid">`+
  directions.map(({label,lowCode,highCode,low,high,value})=>`<article class="factor"><h3>${label} · ${lowCode}/${highCode}</h3><b>${value} / 50</b><p>${lowCode} — ${low.toLowerCase()}<br>${highCode} — ${high.toLowerCase()}</p><meter min="10" max="50" value="${value}" aria-label="${label}"></meter></article>`).join('')+
  `<article class="factor"><h3>Эмоциональная устойчивость</h3><b>${scores[3]} / 50</b><p>Дополнительная шкала без буквы в коде.</p></article></div>
  <details><summary>Как получился код</summary><p>Код приблизительно сопоставляет четыре шкалы IPIP с обозначениями MBTI. Для каждой позиции берётся направление относительно 30 баллов. Диапазон 27–33 отмечает смешанный результат. T/F здесь оценивается косвенно, по шкале доброжелательности.</p><p><a href="https://doi.org/10.1111/j.1467-6494.1989.tb00759.x" target="_blank" rel="noopener noreferrer">Исследование связи шкал</a></p></details>`
}
function archetypeReport(profile){
 const scores=Object.entries(archetypes).map(([name,dimensions])=>{
  const values=dimensions.map(id=>id>=20?(profile[id-20].value===null?null:4-profile[id-20].value):profile[id].value)
  return [name,values.some(value=>value===null)?null:values.reduce((sum,value)=>sum+value,0)/values.length]
 }).filter(([,score])=>score!==null).sort((a,b)=>b[1]-a[1])
 return '<p>Литературные роли описывают разные сочетания черт. Они могут проявляться одновременно.</p><div class="factorGrid">'+scores.map(([name,score])=>
  '<article class="factor"><h3>'+name+'</h3><b>'+Math.round(score*25)+'%</b></article>').join('')+'</div>'
}
function dereStyleReport(profile){
 const compared=dereStyles.map(([,title,expected,description])=>{
  const pairs=dereDimensions.map((axis,i)=>[profile[axis].value,expected[i]]).filter(([observed])=>observed!==null)
  const score=pairs.length?Math.round(100-25*pairs.reduce((sum,[a,b])=>sum+Math.abs(a-b),0)/pairs.length):0
  return {title,description,score}
 }).sort((a,b)=>b.score-a.score)
 return '<p>Художественные архетипы показывают, как персонажи выражают чувства в аниме. Здесь сопоставляются черты из твоих ответов.</p><div class="factorGrid">'+compared.map(({title,description,score})=>
  '<article class="factor"><h3>'+title+'</h3><b>'+score+'%</b><p>'+description+'</p></article>').join('')+'</div>'
}
function assessmentReport(test,profile){
 if(test.id==='response-style')return responseStyleReport(state.responses)
 if(test.id==='personality-types')return personalityTypeReport(state.responses)
 if(test.id==='archetypes')return archetypeReport(profile)
 if(test.id==='dere-style')return dereStyleReport(profile)
 return null
}
