const animeTitles=new Map(cast.map(c=>[titleKey(c.show),c.show]))
const animeChoices=[...animeTitles].sort((a,b)=>a[1].localeCompare(b[1],'ru'))
const relatedTitles=new Map()
for(const [alias,key] of aliasesByTitle){
 if(!relatedTitles.has(key))relatedTitles.set(key,[])
 relatedTitles.get(key).push(alias)
}
const searchIndex=new Map(allCharacters.map(c=>[characterKey(c),{
 names:[c.name,characterTitle(c),...(c.legacyNames||[]),...(characterAliases.get(c.name)||[])].map(normalizedName),
 titles:[normalizedName(c.show),...(relatedTitles.get(titleKey(c.show))||[])]
}]))
const maxMatches=10

function searchRelevance(c,query,nameMatches,workMatches){
 if(!query)return 1
 const key=characterKey(c),{names,titles}=searchIndex.get(key)
 if(names.includes(query)||nameMatches.has(key))return 4
 if(titles.includes(query)||workMatches.has(titleKey(c.show)))return 3
 if(names.some(name=>name.startsWith(query)))return 2
 if([...names,...titles].some(text=>text.includes(query)))return 1
 const words=[...names,...titles].join(' ').split(' ')
 return query.split(' ').every(term=>words.some(word=>word.startsWith(term)))?1:0
}

function visibleMatches(scores,{category='',anime='',gender='',search='',showHidden=false,hidden=[],universe='',limit=maxMatches}={}){
 const exclusions=new Set(hidden)
 const query=normalizedName(search)
 const names=query?findFavorite(nameTerms,query):new Set()
 const works=query?findFavorite(workTerms,query):new Set()
 const groups=new Set()
 return scores
  .filter(c=>(showHidden?exclusions.has(characterKey(c)):!exclusions.has(characterKey(c)))&&
   (!category||c.medium===category||(category==='manhwa'&&c.canonSource==='manhwa'))&&(!anime||titleKey(c.show)===anime)&&(!gender||c.f===(gender==='f')))
  .map(c=>({c,relevance:searchRelevance(c,query,names,works)}))
  .filter(match=>match.relevance)
  .sort((a,b)=>b.relevance-a.relevance||(universe||anime?b.c.score-a.c.score:0))
  .filter(({c})=>{
   if((universe||anime)&&c.isStage)return true
   if(groups.has(c.characterGroup))return false
   groups.add(c.characterGroup)
   return true
  })
  .slice(0,limit).map(({c})=>c)
}

function matchFilters(universe,catalog=allCharacters,allowMore=false){
 const categoryOptions=[...categoryLabels,['manhwa','Только манхва']].map(([id,label])=>`<option value="${id}">${label}</option>`).join('')
 const titles=new Set(catalog.filter(c=>c.medium==='anime').map(c=>titleKey(c.show)))
 const animeOptions=animeChoices.filter(([key])=>titles.has(key)).map(([key,title])=>
  `<option value="${escapeText(key)}">${escapeText(title)}</option>`).join('')
 return `<section class="matchSection" id="matches"><h2>Совпадения с персонажами</h2>
  <div class="matchFilters matchResultFilters">
   <label ${universe?'hidden':''}>Категория<select id="matchCategory"><option value="">Все категории</option>${categoryOptions}</select></label>
   <label ${universe?'hidden':''}>Выбрать аниме<select id="matchAnime"><option value="">Любое аниме</option>${animeOptions}</select></label>
   <label>Пол персонажей<select id="matchGender"><option value="">Все персонажи</option><option value="f">Женские</option><option value="m">Мужские</option></select></label>
   <label>Поиск<input type="search" id="search" placeholder="Имя или произведение" maxlength="160"></label>
  </div>
  <div class="matchTools"><b id="matchCount" role="status"></b><label class="check" id="hiddenControl" hidden><input type="checkbox" id="showHidden">Показать скрытых <span id="hiddenCount"></span></label></div>
  <div id="lists" class="matchList"></div>
  ${allowMore?'<div class="matchPagination"><button class="outline" id="matchMore" type="button" aria-controls="lists" hidden>Показать ещё</button><button class="outline" id="matchCollapse" type="button" aria-controls="lists" hidden>Свернуть до 10</button></div>':''}
 </section>`
}

function matchCard(c,i,v,hidden,related=[]){
 const closest=sorted(k=>-c.delta[k]+.01*Math.abs(v[k]-2)).filter(k=>c.delta[k]!==null),different=closest.at(-1)
 const info=credit(c)
 const reason=c.bonus?' · Учтено в порядке выдачи: любимое':''
 const canon=c.canonLabel?'<small>Первоисточник · '+escapeText(c.canonLabel)+'</small>':''
 const alternatives=related.length?'<p><b>Другой профиль личности</b><br>'+related.map(profile=>escapeText(characterTitle(profile))+' · '+Math.round(profile.score)+'%').join('<br>')+'</p>':''
 return `<details class="matchCard"><summary class="row"><span class="position">${i+1}</span>${photo(c,false)}<span class="person"><span class="personName">${escapeText(characterTitle(c))}</span><small>${escapeText(c.show)} · ${categoryLabels.get(c.medium)}</small></span><strong>${Math.round(c.score)}%</strong></summary>
 ${canon}
 ${portraitGallery(c,i)}${info}<p>${c.bio}</p><b>Больше всего общего</b>
 <p>${closest.slice(0,3).map(k=>axes[k][0]+' ('+Math.round(v[k]*25)+'% у тебя, '+c.v[k]*25+'% у персонажа)').join(' · ')}</p>
 ${different===undefined?'':`<b>Главное различие</b><p>${axes[different][0]} — у тебя ${Math.round(v[different]*25)}%, у персонажа ${25*c.v[different]}%.</p>`}
 ${alternatives}
 <small>Характер ${Math.round(c.base)}%${c.appearanceWeight?' · Внешность ≈ '+Math.round(c.appearance)+'%':''}${reason}</small>
 <div class="matchCardActions"><button type="button" class="outline" data-visibility="${i}">${hidden?'Вернуть в подбор':'Не знаю · скрыть'}</button></div>
 </details>`
}

function bindMatches(v,favorites,{catalog=allCharacters,profile,universe='',allowMore=false}={}){
 const category=$('matchCategory'),anime=$('matchAnime'),gender=$('matchGender'),search=$('search')
 const showHidden=$('showHidden'),list=$('lists')
 const more=allowMore?$('matchMore'):null
 const collapse=allowMore?$('matchCollapse'):null
 const catalogKeys=new Set(catalog.map(characterKey))
 const calculate=()=>profile?rankPartialProfile(profile,catalog,favorites):rank(v,state.use,catalog,favorites)
 let scores=calculate(),shown=[],limit=maxMatches
 function draw(append=false){
  const hidden=state.hiddenCharacters.filter(key=>catalogKeys.has(key))
  $('hiddenControl').hidden=!hidden.length
  $('hiddenCount').textContent='('+hidden.length+')'
  if(!hidden.length)showHidden.checked=false
  const matches=visibleMatches(scores,{category:category.value,anime:anime.value,gender:gender.value,search:search.value,
   showHidden:showHidden.checked,hidden,universe,limit:allowMore?Infinity:maxMatches})
  const start=append?shown.length:0
  shown=matches.slice(0,limit)
  $('matchCount').textContent=shown.length?
   (showHidden.checked?'Скрытые совпадения · ':search.value.trim()?'Совпадения по поиску · ':'Лучшие совпадения · ')+
   shown.length+(more&&shown.length<matches.length?' из '+matches.length:''):''
  const cards=shown.slice(start).map((c,i)=>matchCard(c,start+i,v,showHidden.checked,universe||anime.value?[]:scores.filter(arc=>
   arc.id!==c.id&&arc.isStage&&arc.characterGroup===c.characterGroup&&!hidden.includes(characterKey(arc))))).join('')
  if(append){
   list.insertAdjacentHTML('beforeend',cards)
   list.children[start]?.querySelector('summary')?.focus()
  }else{
   list.innerHTML=cards||'<p class="muted">'+(showHidden.checked?'В этом разделе нет скрытых героев.':'Совпадений нет. Измени запрос или фильтр.')+'</p>'
  }
  if(more){
   const next=Math.min(maxMatches,matches.length-shown.length)
   more.hidden=!next
   if(next)more.textContent='Показать ещё · '+next
   collapse.hidden=shown.length<=maxMatches
  }
 }
 function resetLimit(){limit=maxMatches;draw()}
 category.onchange=()=>{
  if(category.value!=='anime')anime.value=''
  anime.disabled=Boolean(category.value&&category.value!=='anime')
  resetLimit()
 }
 anime.onchange=()=>{category.value=anime.value?'anime':category.value;resetLimit()}
 gender.onchange=search.oninput=showHidden.onchange=resetLimit
 if(more)more.onclick=()=>{limit+=maxMatches;draw(true)}
 if(collapse)collapse.onclick=()=>{resetLimit();more.focus()}
 list.onclick=e=>{
  const galleryButton=e.target.closest('[data-gallery-step]')
  if(galleryButton){movePortraitGallery(galleryButton,shown);return}
  const button=e.target.closest('[data-visibility]')
  const c=button&&shown[Number(button.dataset.visibility)]
  if(!c)return
  const key=characterKey(c),hidden=state.hiddenCharacters
  const restore=hidden.includes(key)
  state.hiddenCharacters=restore?hidden.filter(id=>id!==key):[...hidden,key]
  save();draw()
  toast(restore?'Персонаж возвращён в подбор':'Персонаж скрыт')
 }
 const appearanceSwitch=$('use')
 if(appearanceSwitch)appearanceSwitch.onchange=e=>{
  state.use=e.target.checked;save();scores=calculate();draw()
 }
 draw()
}
