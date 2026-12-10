const comparisonPrefix='#cmp='
const friendNameLimit=40
let friendInvitation=null

function validFriendName(value){
 const name=typeof value==='string'?value.trim():''
 return name.length>0&&name.length<=friendNameLimit&&!/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/u.test(name)?name:''
}

function parseFriendHash(hash){
 if(typeof hash!=='string'||!hash.startsWith(comparisonPrefix)||hash.length>1024)return null
 let payload
 try{payload=decodeURIComponent(hash.slice(comparisonPrefix.length))}catch{return null}
 const split=payload.lastIndexOf(':')
 if(split<=0)return null
 const name=validFriendName(payload.slice(0,split)),compact=payload.slice(split+1)
 return name&&/^[0-4]{20}$/.test(compact)?{name,vector:Array.from(compact,Number)}:null
}

function makeFriendLink(name,vector,site){
 const label=validFriendName(name)
 if(!label||vector.length!==20||vector.some(value=>!Number.isInteger(value)||value<0||value>4))return ''
 if(!site||!/^https?:$/.test(site.protocol))return ''
 return site.origin+site.pathname+comparisonPrefix+encodeURIComponent(label+':'+vector.join(''))
}

function comparisonStorageKey(){
 const pathname=window.location?.pathname||'/'
 return 'animirror:friend:'+pathname.replace(/\/index\.html$/i,'/')
}

function setFriendInvitation(invite){
 friendInvitation=invite
 try{
  const key=comparisonStorageKey()
  if(invite)sessionStorage.setItem(key,comparisonPrefix+encodeURIComponent(invite.name+':'+invite.vector.join('')))
  else sessionStorage.removeItem(key)
 }catch{}
}

function friendVector(){
 return computeProfileFromBank(state.responses).map(profile=>profile.value===null?null:Math.round(profile.value))
}

function compareFriendVectors(current,other){
 const axes=current.flatMap((own,k)=>own===null?[]:[{k,own,other:other[k],gap:Math.abs(own-other[k])}])
 if(!axes.length)return null
 const gap=axes.reduce((sum,axis)=>sum+axis.gap,0)
 const similarity=Math.round(100*(1-gap/(axes.length*4)))
 const common=[...axes].sort((a,b)=>a.gap-b.gap||Math.abs(b.own+b.other-4)-Math.abs(a.own+a.other-4)||a.k-b.k).slice(0,3)
 const differences=axes.filter(a=>a.gap>0).sort((a,b)=>b.gap-a.gap||a.k-b.k).slice(0,3)
 return {similarity,common,differences,coverage:axes.length}
}

function chooseHeroPair(own,other){
 const noFavorites={works:new Set(),people:new Set()}
 const first=rank(own,false,cast,noFavorites)
 const second=rank(other,false,cast,noFavorites)
 const scorePair=([a,b])=>a.score+b.score
 if(!first.length||!second.length)return null
 if(first[0].characterGroup!==second[0].characterGroup)return [first[0],second[0]]
 const firstAlternative=first.find(c=>c.characterGroup!==second[0].characterGroup)
 const secondAlternative=second.find(c=>c.characterGroup!==first[0].characterGroup)
 if(!firstAlternative||!secondAlternative)return null
 const pairs=[[firstAlternative,second[0]],[first[0],secondAlternative]]
 return pairs.sort((a,b)=>scorePair(b)-scorePair(a)||
  [a[0].id,a[1].id].sort().join('|').localeCompare([b[0].id,b[1].id].sort().join('|')))[0]
}

function friendComparisonMarkup(){
 if(!friendInvitation)return ''
 const name=escapeText(friendInvitation.name),vector=friendVector()
 const comparison=compareFriendVectors(vector,friendInvitation.vector)
 if(!comparison)return `<section class="friendComparison"><h2>Приглашение к сравнению</h2><p><bdi>${name}</bdi> поделился профилем. Пройди тест по характеру, чтобы сравнить ответы.</p><div class="actions"><button id="friendTakeTest" class="primary">Выбрать тест</button><button id="friendForget" class="saveLink">Убрать приглашение</button></div></section>`
 const items=rows=>rows.map(axis=>`<li><b>${escapeText(axes[axis.k][0])}</b> <span>У тебя ${axis.own}/4 · у <bdi>${name}</bdi> ${axis.other}/4</span></li>`).join('')
 const pair=chooseHeroPair(vector,friendInvitation.vector)
 const hero=(label,c)=>`<div><small>${label}</small><strong>${escapeText(characterTitle(c))}</strong><span>${escapeText(c.show)}</span></div>`
 return `<section class="friendComparison" id="friendComparison"><h2>Ты и <bdi>${name}</bdi></h2>
 <div class="friendScore"><strong>${comparison.similarity}%</strong> <span>совместимости по чертам</span></div>
 <p>Сравнено ${comparison.coverage} из 20 черт по шкале от 0 до 4.</p>
 <div class="friendGrid"><section><h3>Топ-3 общих черт</h3><ul>${items(comparison.common)}</ul></section>
 <section><h3>Главные различия</h3>${comparison.differences.length?'<ul>'+items(comparison.differences)+'</ul>':'<p>По сравниваемым чертам значения совпали.</p>'}</section></div>
 ${pair?'<h3>Ваш дуэт героев</h3><div class="friendGrid friendDuo">'+hero('Твой герой',pair[0])+hero('Герой друга',pair[1])+'</div>':''}
 <button id="friendForget" class="saveLink">Убрать приглашение</button></section>`
}

function friendShareButton(){
 return '<button class="outline" id="friendShare">Сравнить себя с другом</button>'
}

function openFriendShare(){
 const location=window.location,vector=friendVector()
 if(!location||!/^https?:$/.test(location.protocol)){
  modal('<h2>Сравнить себя с другом</h2><p>Открой сайт AniMirror в браузере по общему адресу, чтобы скопировать ссылку с профилем.</p>')
  return
 }
 if(vector.some(value=>value===null)){
  modal('<h2>Сравнить себя с другом</h2><p>Для ссылки нужны ответы по всем 20 чертам характера. Заполни оставшиеся шкалы в «Моём профиле».</p><button id="friendOpenProfile" class="outline">Мой профиль</button>')
  $('friendOpenProfile').onclick=()=>{$('close').click();showModularProfile()}
  return
 }
 modal(`<h2>Сравнить себя с другом</h2><p>В ссылке будут твоё имя и 20 значений шкал.</p>
 <form id="friendForm"><label for="friendName">Имя</label><input id="friendName" maxlength="${friendNameLimit}" autocomplete="off" required><button class="primary">Скопировать ссылку</button></form>
 <div id="friendManual" hidden><label for="friendUrl">Ссылка для друга</label><input id="friendUrl" type="url" readonly></div><p id="friendStatus" role="status"></p>`)
 $('friendForm').onsubmit=async e=>{
  e.preventDefault()
  const url=makeFriendLink($('friendName').value,vector,location)
  const manual=$('friendManual'),status=$('friendStatus')
  if(!url){manual.hidden=true;status.textContent='Введи имя без управляющих символов.';return}
  $('friendUrl').value=url
  manual.hidden=false
  try{
   await navigator.clipboard.writeText(url)
   status.textContent='Ссылка скопирована.'
  }catch{
   status.textContent='Выделенная ссылка готова к копированию.'
   $('friendUrl').focus();$('friendUrl').select()
  }
 }
}

function wireFriendComparison(redraw){
 const take=$('friendTakeTest'),forget=$('friendForget'),shareButton=$('friendShare')
 if(take)take.onclick=showTestCatalog
 if(shareButton)shareButton.onclick=openFriendShare
 if(forget)forget.onclick=()=>{
  setFriendInvitation(null)
  const location=window.location
  if(location?.hash?.startsWith(comparisonPrefix)){
   window.history?.replaceState(null,'',location.pathname+location.search)
  }
  redraw()
 }
}

function showFriendComparison(){
 index=-1
 show(`<section class="page wide">${friendComparisonMarkup()}<div class="actions">${friendShareButton()}<button id="friendBack" class="saveLink">Мой профиль</button></div></section>`)
 $('friendBack').onclick=showModularProfile
 wireFriendComparison(showModularProfile)
}

function startFriendComparison(){
 const location=window.location
 if(!location){home();return}
 function displayInvite(){
  if(friendInvitation&&friendVector().some(value=>value!==null))showFriendComparison()
  else home()
 }
 const incoming=parseFriendHash(location.hash)
 if(incoming)setFriendInvitation(incoming)
 else try{friendInvitation=parseFriendHash(sessionStorage.getItem(comparisonStorageKey()))}catch{}
 displayInvite()
 window.addEventListener('hashchange',()=>{
  const next=parseFriendHash(location.hash)
  if(next){setFriendInvitation(next);displayInvite()}
 })
}
