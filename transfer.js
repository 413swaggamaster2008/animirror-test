function validateProgress(raw){
 const data=typeof raw==='string'?JSON.parse(raw):raw
 if(!data||data.format!==undefined&&!['AniMirror/1','AniMirror/2','AniMirror/3'].includes(data.format))throw Error()
 const {answers,extra,done,use,look={},ipip=[],gender}=data
 const modern=['AniMirror/2','AniMirror/3'].includes(data.format)
 const stable=data.format==='AniMirror/3'
 if(!Array.isArray(answers)||answers.length>total||answers.some((n,i)=>!Number.isInteger(n)||n<0||(modern?n>=7&&(n<10||n>=10+(qs[i]?.opts?4:5)):n>=(qs[i]?.opts?4:5))))throw Error()
 if(done&&!stable&&answers.length!==total)throw Error()
 if(answers.length>=96&&(!Array.isArray(extra)||extra.length!==6||new Set(extra).size!==6||extra.some(k=>!range.includes(k))))throw Error()
 const {h=0,hair='',eyes=''}=look
 if(!Number.isInteger(h)||h!==0&&(h<50||h>260)||[hair,eyes].some(x=>typeof x!=='string'||x!==''&&!Object.hasOwn(colors,x))||eyes&&'нло'.includes(eyes))throw Error()
 if(!Array.isArray(ipip)||ipip.length>50||ipip.some(n=>!Number.isInteger(n)||n<0||n>4))throw Error()
 const progress=snapshotProgress({format:'AniMirror/3',responses:responseBank(data.responses),answers:modern?answers.slice():answers.map(n=>10+n),gender:['m','f','skip'].includes(gender)?gender:undefined,ipip:ipip.slice(),extra:answers.length>=96?extra.slice():undefined,done:done===true,look:{h,hair,eyes},use:use===true})
 progress.hiddenCharacters=Array.isArray(data.hiddenCharacters)?
  [...new Set(data.hiddenCharacters.filter(key=>typeof key==='string'&&key.length<=180&&key.split('|').length===3))].slice(0,2000):[]
 for(const [oldKey,stages] of legacyStageKeys){
  if(progress.hiddenCharacters.includes(oldKey))progress.hiddenCharacters=[...new Set(
   progress.hiddenCharacters.filter(key=>key!==oldKey).concat(stages))]
 }
 if(stable){
  progress.responses=responseBank(data.responses)
  progress.answers=restoreKnown(progress.responses,Array.from({length:total},(_,i)=>animeId(i,progress.extra)),validAnimeAnswer)
  progress.ipip=restoreKnown(progress.responses,ipipOrder.map((_,i)=>ipipId(i)),(n)=>Number.isInteger(n)&&n>=0&&n<=4)
 }
 return progress
}
function exportAnswers(){
 const count=answeredIds().length+optionalAnsweredCount()
 if(!count)return toast('Сначала ответь хотя бы на один вопрос')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify({...validateProgress(state)})],{type:'application/json'}))
 a.download='youknowitsme-'+count+'-'+new Date().toISOString().slice(0,10)+'.json'
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 toast('Ответы скачаны. Сохрани этот JSON, чтобы продолжить по новой ссылке.')
}
function loadAnswers(){
 modal(`<h3>Загрузить ответы</h3><p>Выбери файл JSON, который сохранил в AniMirror. Можно продолжить с места остановки или открыть готовый результат.</p><input type="file" accept=".json,application/json" id="fileIn" aria-label="Файл ответов"><details><summary>Перенос из старой версии</summary><p>Сначала попробуй открыть обновлённый файл под прежним именем в той же папке и в том же браузере. Если появилась кнопка «Мой результат» или «Продолжить», ответы уже на месте.</p><p>Если старая версия с ответами ещё открывается, в Chrome или Edge на компьютере открой её, нажми F12, выбери Console и введи команду ниже. Она копирует только сохранение теста.</p><code>copy(localStorage.getItem('animirror-v1'))</code><p>Вставь скопированный текст сюда. Если скопировалось null, в этой вкладке сохранения нет.</p><textarea id="rawIn" aria-label="Текст сохранения" placeholder="Вставь ответы" rows="3"></textarea><button id="readIn" class="outline">Проверить ответы</button></details><p role="status" id="importStatus"></p><button class="primary" hidden id="applyIn">Загрузить</button>`)
 const submit=$('applyIn'),status=$('importStatus')
 function inspect(raw){
  submit.hidden=true
  try{
   const next=validateProgress(raw)
   const count=answeredIds(next.responses).length
   const optional=optionalAnsweredCount(next.responses)
   if(!count&&!optional)throw Error()
   status.textContent='Ответов в основном профиле — '+count+' из '+questions.size+'. '+(optional?'Дополнительных — '+optional+'. ':'')+
    (answeredIds().length||optionalAnsweredCount()?'Загрузка заменит текущее прохождение.':'')
   submit.hidden=false;submit.textContent='Открыть профиль'
   submit.onclick=()=>{state=next;syncModularProgress();save();$('close').click();showModularProfile();if(!canSave)toast('Браузер не сохраняет ответы. Сохрани файл вручную.')}
  }catch{status.textContent='Не удалось прочитать ответы. Выбери сохранение AniMirror в формате JSON. Текущие ответы не изменились.'}
 }
 $('fileIn').onchange=async e=>{submit.hidden=true;const f=e.target.files[0];try{inspect(f&&f.size<1024*1024?await f.text():'')}catch{inspect('')}}
 $('readIn').onclick=()=>inspect($('rawIn').value.trim())
 $('rawIn').oninput=()=>{submit.hidden=true;status.textContent=''}
}
