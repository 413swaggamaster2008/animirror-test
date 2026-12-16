function animeId(i,extra){
 if(i<96)return qs[i].id
 const axis=extra?.[i-96]
 return axis===undefined?undefined:'anime:followup:'+axis
}
const ipipId=i=>'ipip:'+ipipOrder[i]
function validAnimeAnswer(n,i){
 const scenario=Boolean(qs[i]?.opts)
 return Number.isInteger(n)&&((n>=0&&n<=6)||(n>=10&&n<10+(scenario?4:5)))
}
function responseBank(input={}){
 return Object.fromEntries(Object.entries(input||{}).filter(([id,value])=>
  /^[a-z][a-z0-9:-]{0,80}$/i.test(id)&&
  (Number.isSafeInteger(value)&&Math.abs(value)<10000||typeof value==='string'&&value.length<=500||typeof value==='boolean')
 ).slice(0,1200))
}
function snapshotProgress(progress){
 const responses=responseBank(progress.responses)
 progress.answers.forEach((value,i)=>{
  const id=animeId(i,progress.extra)
  if(id&&validAnimeAnswer(value,i))responses[id]=value
 })
 ;(progress.ipip||[]).forEach((value,i)=>{responses[ipipId(i)]=value})
 return {...progress,format:'AniMirror/3',responses}
}
function restoreKnown(bank,ids,valid){
 const values=[]
 for(const [i,id] of ids.entries()){
  if(!id||!valid(bank[id],i))break
  values.push(bank[id])
 }
 return values
}
function refreshAnswers(){
 state.responses=snapshotProgress(state).responses
 syncModularProgress()
}
function syncModularProgress(){
 const core=restoreKnown(state.responses,qs.map(q=>q.id),validAnimeAnswer)
 state.answers=core
 if(core.length===qs.length&&!state.extra)adapt()
 state.answers=restoreKnown(state.responses,Array.from({length:total},(_,i)=>animeId(i,state.extra)),validAnimeAnswer)
 state.ipip=restoreKnown(state.responses,ipipOrder.map((_,i)=>ipipId(i)),(n)=>Number.isInteger(n)&&n>=0&&n<=4)
}
function reviewAnswers(){
 index=-1
 if(!complete())return resumeQuiz()
 const fields=(rows)=>rows.map(({id,q,options,selected},i)=>
  `<div class="reviewQuestion"><label><span>${i+1}. ${escapeText(q)}</span><select name="${id}">${options.map(([value,label])=>`<option value="${value}" ${value===selected?'selected':''}>${escapeText(label)}</option>`).join('')}</select></label>${questionHelpMarkup(id)}</div>`
 ).join('')
 const questions=state.answers.map((selected,i)=>{
  const q=question(i),options=(q.opts?[...q.opts.map(([text])=>text),'Ни один вариант не подходит']:labels).map((text,j)=>[j,text])
  if(selected>=10){
   const j=selected-10,legacy=q.opts?(q.opts[j]?.[0]||'Выбранная реакция'):['Совсем не про меня','Скорее не про меня','По-разному','Скорее про меня','Точно про меня'][j]
   options.unshift([selected,'Из прежней версии · '+legacy])
  }
  return {id:animeId(i,state.extra),q:q.q,options,selected}
 })
 const ipip=ipipOrder.map((id,i)=>({
  id:ipipId(i),q:ipipItems[id][2],options:ipipLabels.map((s,j)=>[j,s]),selected:state.ipip[i]
 }))
 show(`<section class="page"><h2>Изменить ответы</h2><p>Раскрой нужный блок. После сохранения портрет и рейтинги пересчитаются по новым ответам.</p><form id="reviewForm"><details><summary>Аниме-подбор · ${questions.length}</summary>${fields(questions)}</details><details><summary>Большая пятёрка · ${ipip.length}</summary>${fields(ipip)}</details><details><summary>Любимое</summary>${favoriteInputs()}</details><button class="primary">Сохранить и пересчитать</button></form><button id="reviewBack" class="saveLink">Назад к результатам</button></section>`)
 $('reviewForm').onsubmit=e=>{
  e.preventDefault()
  const data=new FormData(e.currentTarget)
  state.answers=questions.map(({id})=>Number(data.get(id)))
  state.ipip=ipip.map(({id})=>Number(data.get(id)))
  for(const [key] of favoriteFields)state.responses[fieldId(key)]=String(data.get(fieldId(key))||'').trim().slice(0,500)
  save();result()
 }
 $('reviewBack').onclick=result
}
