// IPIP Big-Five Factor Markers, published Russian translation by Olga Hypponen.
const ipipItems=[[0,false,"Вы - душа любой вечеринки."],[0,false,"Вы чувствуете себя комфортно в кругу людей."],[0,false,"Вы часто начинаете разговор сами."],[0,false,"Говорите с большим количеством различных людей на вечеринках."],[0,false,"Не возражаете быть центром внимания."],[0,true,"Не говорите много."],[0,true,"Держитесь на заднем плане."],[0,true,"Вы немногословны."],[0,true,"Не любите привлекать к себе внимание."],[0,true,"Вы мало говорите в кругу незнакомых Вам людей."],[1,false,"Люди Вам интересны."],[1,false,"Сочувствуете чувствам других."],[1,false,"У вас мягкое сердце."],[1,false,"Вы уделяете время другим."],[1,false,"Чувствуете настроения/ эмоции окружающих."],[1,false,"С вами люди чувствуют себя непринужденно."],[1,true,"На самом деле люди вам не интересны."],[1,true,"Вы можете оскорбить."],[1,true,"Вам не интересны проблемы окружающих."],[1,true,"Вы редко беспокоитесь за других."],[2,false,"Жизнь редко застает Вас врасплох."],[2,false,"Обращаете внимание на детали."],[2,false,"Работаете эффективно."],[2,false,"Любите порядок."],[2,false,"Следуете распорядку/плану."],[2,false,"Вы аккуратны в работе."],[2,true,"Часто разбрасываете вещи."],[2,true,"Создаете беспорядок."],[2,true,"Часто забываете положить вещи на место."],[2,true,"Уклоняетесь от обязанностей."],[3,false,"Обычно спокойны."],[3,false,"Редко грустите."],[3,true,"Легко подвергаетесь стрессу."],[3,true,"Часто беспокоитесь."],[3,true,"Вас легко вывести из равновесия."],[3,true,"Легко расстраиваетесь."],[3,true,"Часто меняете настроение."],[3,true,"Подвержены частым колебаниям настроения."],[3,true,"Легко раздражаетесь."],[3,true,"Часто бываете грустны."],[4,false,"У вас богатый словарный запас."],[4,false,"У вас богатое воображение."],[4,false,"У вас часто возникают превосходные идеи."],[4,false,"Легко вникаете в суть вещей."],[4,false,"Используете сложные слова."],[4,false,"Останавливаетесь, чтобы обдумать происходящее."],[4,false,"Полны идей."],[4,true,"Вам сложно понимать абстрактные идеи."],[4,true,"Вы не интересуетесь абстрактными идеями."],[4,true,"У вас не очень хорошее воображение."]]
const ipipOrder=Array.from({length:50},(_,i)=>(i%5)*10+Math.floor(i/5))
const ipipLabels=['Совсем нет','Скорее нет, чем да','Ни да ни нет','Скорее да, чем нет','Да']
const ipipFactors=[
 ['Экстраверсия','Ты чаще предпочитаешь общение в небольшом кругу или спокойную обстановку.','Тяга к общению может меняться в зависимости от компании и ситуации.','Ты часто начинаешь разговор и комфортно чувствуешь себя среди людей.','Как тебе даётся общение и внимание группы.'],
 ['Доброжелательность','Ты реже описываешь себя как человека, который эмоционально включается в чужие дела.','Готовность вовлечься может зависеть от ситуации и человека.','Ты часто сочувствуешь людям, уделяешь им время и замечаешь их переживания.','Интерес к людям и отклик на их чувства.'],
 ['Добросовестность','Ты реже опираешься на распорядок и строгий порядок в делах.','Степень организованности может различаться от задачи к задаче.','Ты часто готовишься заранее, следишь за деталями и поддерживаешь порядок.','Организация дел, внимание к деталям и выполнение обязанностей.'],
 ['Эмоциональная устойчивость','В ответах чаще встречаются переживания, раздражение и перемены настроения.','В ответах есть и спокойные реакции, и чувствительность к напряжению.','В ответах чаще преобладает спокойствие, а сильные переживания встречаются реже.','Насколько легко тебя выводит из равновесия стресс.'],
 ['Интеллект и воображение','В ответах меньше интереса к абстрактным идеям и занятий, требующих воображения.','Интерес к идеям и воображению может зависеть от темы.','Тебе часто нравится размышлять над идеями и задействовать воображение.','Увлечённость идеями, воображение и отношение к абстракциям.']
]
function ipipScores(answers){
 const scores=[0,0,0,0,0]
 ipipOrder.forEach((id,i)=>{
  const [factor,reverse]=ipipItems[id]
  scores[factor]+=reverse?5-answers[i]:1+answers[i]
 })
 return scores
}
const portraitPhrases=[
 ['в новой компании тебе ближе спокойное общение','желание общаться у тебя зависит от ситуации','ты легко включаешься в общение и начинаешь разговор'],
 ['ты включаешься в чужие дела избирательно','в чужие дела ты включаешься в зависимости от обстоятельств','ты охотно откликаешься на чужие переживания'],
 ['в делах тебе ближе гибкий подход','ты опираешься на порядок там, где он нужен','ты готовишься заранее и следишь за деталями'],
 ['под напряжением ты остро реагируешь на перемены','в трудных ситуациях у тебя бывают и спокойные, и более острые реакции','под напряжением ты обычно сохраняешь спокойствие'],
 ['в рассуждениях тебе ближе конкретные примеры','интерес к отвлечённым идеям у тебя зависит от темы','тебе нравится размышлять над идеями и включать воображение']
]
function shortPortrait(){
 const scores=ipipScores(state.ipip)
 const phrase=(i)=>portraitPhrases[i][scores[i]<25?0:scores[i]>35?2:1]
 const sentence=(s)=>s[0].toUpperCase()+s.slice(1)+'.'
 const text=[
  sentence(phrase(0)+', а '+phrase(1)),
  sentence(phrase(2)+', при этом '+phrase(3)),
  sentence(phrase(4))
 ].join(' ')
 return `<section class="shortPortrait"><div class="tag">Большая пятёрка</div><h2>Твой портрет</h2><p>${text}</p><a href="#big-five">Посмотреть баллы и пояснения</a></section>`
}
function ipipReport(){
 const answers=state.ipip||[]
 const start='<section class="ipipPanel" id="big-five"><h2>Разбор характера · Большая пятёрка</h2>'
 if(answers.length<50)return start+'<p>Ответь на 50 коротких утверждений, чтобы увидеть профиль по пяти шкалам IPIP.</p><button class="outline" id="ipipStart">'+(answers.length?'Продолжить · '+answers.length+' / 50':'Пройти опросник IPIP')+'</button></section>'
 const scores=ipipScores(answers)
 const candidates=ipipMetricCandidates(scores)
 return start+`<p>В каждой шкале 10 утверждений. Баллы от 10 до 50 отражают твои ответы, без сравнения с нормами населения.</p><div class="factorGrid">${scores.map((score,i)=>{
  const [title,low,mixed,high]=ipipFactors[i]
  const interpretation=score<25?low:score>35?high:mixed
  return ipipMetricCard(i,title,score,interpretation,candidates)
 }).join('')}</div><details><summary>Методика и подсчёт</summary><p>IPIP Big-Five Factor Markers, 50 утверждений в русском переводе Ольги Хюппёнен. Для прямых пунктов сумма считается по шкале от 1 до 5, для обратных шкала переворачивается. Текст интерпретации описывает тенденции в ответах. Границы 25 и 35 используются для пояснения шкалы и не являются нормативными или клиническими порогами. Шкала «Интеллект и воображение» основана на самоотчёте и не измеряет IQ.</p><p><a href="https://ipip.ori.org/Russian50-itemBigFiveFactorMarkers.htm" target="_blank" rel="noopener">Русский перевод</a> · <a href="https://ipip.ori.org/newBigFive5broadKey.htm" target="_blank" rel="noopener">Ключ IPIP</a> · <a href="https://doi.org/10.1016/j.paid.2005.01.011" target="_blank" rel="noopener">Исследование 50-пунктовой шкалы</a></p></details><button class="outline" id="ipipStart">Пересмотреть ответы IPIP</button></section>`
}
function ipipStep(i){
 index=-1
 if(i===ipipOrder.length)return continueAfterAnime()
 const [, , questionText]=ipipItems[ipipOrder[i]]
 const answers=state.ipip??=[]
 show(`<section class="page"><div class="row"><span class="tag">Большая пятёрка · IPIP</span><b>${total+i+1} / ${fullLength}</b></div><div class="track"><div style="width:${(total+i+1)/fullLength*100}%"></div></div><h2>${questionText}</h2><p>Выбери, насколько точно утверждение описывает твоё обычное поведение.</p>${questionHelpMarkup(ipipId(i))}${ipipLabels.map((s,j)=>`<button class="answer ${answers[i]===j?'chosen':''}">${s}</button>`).join('')}<div class="row foot"><button id="ipipBack" class="outline">Назад</button>${state.done&&complete()&&favoritesComplete()?'<button id="ipipExit">К результатам</button>':''}</div><button id="ipipSave" class="saveLink">Сохранить ответы</button></section>`)
 document.querySelectorAll('.answer').forEach((el,j)=>el.onclick=()=>{
  const atFrontier=i===answers.length
  answers[i]=j
  refreshAnswers();save()
  ipipStep(atFrontier?state.ipip.length:i+1)
 })
 $('ipipBack').onclick=()=>i?ipipStep(i-1):state.done&&complete()?result():step(total-1)
 if(state.done&&complete()&&favoritesComplete())$('ipipExit').onclick=result
 $('ipipSave').onclick=exportAnswers
}
