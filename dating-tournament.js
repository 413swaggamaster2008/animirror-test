const datingStorageKey='youknowitsme:dating-tournament:v1'
const datingPlayers=new Map()
const datingGroups=new Set()
for(const character of allCharacters){
 if(character.medium!=='anime'||datingGroups.has(character.characterGroup))continue
 datingGroups.add(character.characterGroup)
 datingPlayers.set(character.id,character)
}

function createDatingDraw(ids){
 const shuffled=[...ids]
 for(let i=shuffled.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]]
 }
 let seeds=[1,2]
 while(seeds.length<shuffled.length){
  const nextSize=seeds.length*2
  seeds=seeds.flatMap(seed=>[seed,nextSize+1-seed])
 }
 return {seats:seeds.map(seed=>shuffled[seed-1]??null),picks:{}}
}

function buildDatingRounds(draw){
 let players=draw.seats
 const rounds=[]
 while(players.length>1){
  const round=[]
  for(let i=0;i<players.length;i+=2){
   const left=players[i],right=players[i+1],id=`${rounds.length}:${i/2}`
   const chosen=draw.picks[id]
   let winner
   if(left!==undefined&&right!==undefined){
    if(left===null||right===null)winner=left??right
    else if(chosen===left||chosen===right)winner=chosen
   }
   round.push({id,left,right,winner})
  }
  rounds.push(round)
  players=round.map(match=>match.winner)
 }
 return rounds
}

function loadDatingDraw(){
 try{
  const saved=JSON.parse(localStorage.getItem(datingStorageKey))
  if(!Array.isArray(saved?.seats))return null
  const size=saved.seats.length
  if(size<2||size>2048||(size&(size-1))!==0)return null
  const ids=new Set()
  const seats=saved.seats.map(id=>{
   if(!datingPlayers.has(id)||ids.has(id))return null
   ids.add(id)
   return id
  })
  const picks=saved.picks&&typeof saved.picks==='object'&&!Array.isArray(saved.picks)?saved.picks:{}
  return ids.size>=2?{seats,picks}:null
 }catch{return null}
}

let datingDraw=loadDatingDraw()
function saveDatingDraw(){
 try{localStorage.setItem(datingStorageKey,JSON.stringify(datingDraw))}catch{}
}

function openDatingTournament(){
 if(datingDraw)showDatingBracket()
 else showDatingSetup()
}

function showDatingSetup(){
 index=-1
 const previous=(datingDraw?.seats||[]).filter(Boolean).map(id=>datingPlayers.get(id))
 const chosen=new Set(previous.map(character=>titleKey(character.show)))
 const gender=previous.length&&previous.every(character=>character.f)?'f':
  previous.length&&previous.every(character=>!character.f)?'m':'all'
 show(`<section class="page wide datingPage"><h2>С кем бы ты встречался?</h2>
 <p>Выбери тайтлы и кого включить. В каждой паре один персонаж проходит дальше, пока не останется победитель.</p>
 <div class="matchFilters"><label>Кого включить<select id="datingGender"><option value="all">Парней и девушек</option><option value="m">Парней</option><option value="f">Девушек</option></select></label>
 <label>Поиск тайтлов<input type="search" id="datingSearch" placeholder="Название аниме"></label></div>
 <div id="datingChosen" class="datingChosen" aria-label="Выбранные тайтлы"></div>
 <div id="datingTitles" class="datingTitleList" aria-label="Выбрать тайтлы"></div>
 <p id="datingSetupStatus" role="status"></p><div class="actions"><button class="primary" id="datingStart">Начать турнир</button>
 ${datingDraw?'<button class="outline" id="datingResume">Вернуться к сетке</button>':''}<button class="outline" id="datingExit">К тестам</button></div></section>`)
 const matchGender=()=>$('datingGender').value
 const chosenPanel=$('datingChosen'),titleList=$('datingTitles'),start=$('datingStart')
 $('datingGender').value=gender
 const eligible=()=>[...datingPlayers.values()].filter(character=>matchGender()==='all'||character.f===(matchGender()==='f'))
 const countsByTitle=characters=>{
  const counts=new Map()
  for(const character of characters){
   const key=titleKey(character.show)
   counts.set(key,(counts.get(key)||0)+1)
  }
  return counts
 }
 const updateSelected=()=>{
  const counts=countsByTitle(eligible()),count=[...chosen].reduce((sum,key)=>sum+(counts.get(key)||0),0)
  chosenPanel.innerHTML=[...chosen].map(key=>`<button type="button" class="outline" data-dating-remove="${escapeText(key)}" aria-label="Убрать ${escapeText(animeTitles.get(key))}">${escapeText(animeTitles.get(key))} ×</button>`).join('')
  $('datingSetupStatus').textContent=count>=2?`Тайтлов выбрано ${chosen.size} · персонажей ${count}`:
   `Персонажей в выбранных тайтлах ${count}. Для турнира нужно хотя бы двое.`
  start.disabled=count<2
 }
 const paintTitles=()=>{
  const counts=countsByTitle(eligible()),query=normalizedName($('datingSearch').value)
  const available=animeChoices.filter(([key,title])=>counts.has(key)&&
   (!query||normalizedName(title).includes(query)||(relatedTitles.get(key)||[]).some(alias=>alias.includes(query))))
  titleList.innerHTML=available.map(([key,title])=>`<label class="datingTitle"><input type="checkbox" value="${escapeText(key)}" ${chosen.has(key)?'checked':''}>
   <span>${escapeText(title)}</span><small>${counts.get(key)}</small></label>`).join('')||'<p class="muted">Тайтлы с такими участниками не найдены.</p>'
 }
 titleList.onchange=event=>{
  const input=event.target
  if(input.type!=='checkbox')return
  if(input.checked)chosen.add(input.value)
  else chosen.delete(input.value)
  updateSelected()
 }
 chosenPanel.onclick=event=>{
  const button=event.target.closest('[data-dating-remove]')
  if(!button)return
  chosen.delete(button.dataset.datingRemove)
  paintTitles()
  updateSelected()
  $('datingSearch').focus()
 }
 $('datingSearch').oninput=paintTitles
 $('datingGender').onchange=()=>{paintTitles();updateSelected()}
 start.onclick=()=>{
  const ids=eligible().filter(character=>chosen.has(titleKey(character.show))).map(character=>character.id)
  if(ids.length<2)return
  datingDraw=createDatingDraw(ids)
  saveDatingDraw()
  showDatingBracket()
 }
 if(datingDraw)$('datingResume').onclick=showDatingBracket
 $('datingExit').onclick=showTestCatalog
 paintTitles()
 updateSelected()
}

function datingRoundTitle(roundCount,index){
 const stagesLeft=roundCount-index-1
 if(stagesLeft===0)return 'Финал'
 if(stagesLeft===1)return 'Полуфинал'
 if(stagesLeft===2)return 'Четвертьфинал'
 return `1/${2**stagesLeft} финала`
}

function datingBracketMarkup(rounds,currentId){
 const slot=(id,winner)=>{
  const character=datingPlayers.get(id)
  const title=character?`${character.name} · ${character.show}`:id===null?'Свободный проход':'Ожидает победителя'
  return `<span class="datingSlot${id&&id===winner?' datingSlotWinner':''}">${escapeText(title)}</span>`
 }
 return `<section aria-label="Сетка турнира"><h3>Сетка турнира</h3><div class="datingBracket" tabindex="0" role="region" aria-label="Раунды турнира">
  ${rounds.map((round,i)=>`<section class="datingRound"><h4>${datingRoundTitle(rounds.length,i)}</h4><ol>${round.map(match=>
   `<li${match.id===currentId?' aria-current="step"':''}>${slot(match.left,match.winner)}${slot(match.right,match.winner)}</li>`).join('')}</ol></section>`).join('')}</div></section>`
}

function datingTiers(rounds){
 const names=ids=>ids.map(id=>{
  const {name,show}=datingPlayers.get(id)
  return `<li>${escapeText(name)} <small>· ${escapeText(show)}</small></li>`
 }).join('')
 return `<section class="datingTiers"><h3>Итоговый тирлист</h3><div class="factorGrid">${rounds.map((round,i)=>{
  const eliminated=round.filter(match=>match.left&&match.right).map(match=>match.left===match.winner?match.right:match.left)
  const title=i===rounds.length-1?'Финалист':`Выбыли · ${datingRoundTitle(rounds.length,i).toLowerCase()}`
  return eliminated.length?`<article class="factor"><h3>${title}</h3><ul>${names(eliminated)}</ul></article>`:''
 }).reverse().join('')}</div></section>`
}

function showDatingBracket(focusHeading=false){
 index=-1
 const rounds=buildDatingRounds(datingDraw)
 const current=rounds.flat().find(match=>match.winner===undefined&&match.left&&match.right)
 const winner=datingPlayers.get(rounds.at(-1)[0].winner)
 const completed=rounds.flat().filter(match=>match.winner&&match.left&&match.right).length
 const total=datingDraw.seats.filter(Boolean).length-1
 const card=character=>`${photo(character,true)}<strong>${escapeText(character.name)}</strong><small>${escapeText(character.show)}</small>`
 const roundIndex=current?Number(current.id.split(':')[0]):0
 show(`<section class="page wide datingPage"><h2>С кем бы ты встречался?</h2>
 ${current?`<section class="datingDecision"><h3 id="datingCurrent" tabindex="-1">${datingRoundTitle(rounds.length,roundIndex)}</h3><p>Выбрано пар ${completed} из ${total}</p>
  <div class="datingPair">${[current.left,current.right].map((id,i)=>`<button type="button" class="datingCandidate" id="datingPick-${i}">${card(datingPlayers.get(id))}</button>`).join('')}</div></section>`:
  `<section class="datingDecision"><h3 id="datingCurrent" tabindex="-1">Победитель</h3><div class="datingCandidate datingWinner">${card(winner)}</div></section>${datingTiers(rounds)}`}
 ${datingBracketMarkup(rounds,current?.id)}<div class="actions"><button class="outline" id="datingNew">Новый тирлист</button><button class="outline" id="datingExit">К тестам</button></div></section>`)
 if(current)[current.left,current.right].forEach((id,i)=>{
  $('datingPick-'+i).onclick=()=>{
   if(datingDraw.picks[current.id]===current.left||datingDraw.picks[current.id]===current.right)return
   datingDraw.picks[current.id]=id
   saveDatingDraw()
   showDatingBracket(true)
  }
 })
 if(focusHeading)$('datingCurrent').focus()
 $('datingNew').onclick=showDatingSetup
 $('datingExit').onclick=showTestCatalog
}
