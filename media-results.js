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

function hasBlueTeams(catalog){
 return catalog.some(c=>c.u20)&&catalog.every(c=>c.show===blueLockTitle)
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
   ${hasBlueTeams(catalog)?'<label>Сборная U-20<select id="matchTeam"><option value="">Все персонажи</option>'+Object.keys(blueLockTeams).map(t=>'<option value="'+t+'">'+t+'</option>').join('')+'</select></label>':''}
   <label>Пол персонажей<select id="matchGender"><option value="">Все персонажи</option><option value="f">Женские</option><option value="m">Мужские</option></select></label>
   <label>Поиск<input type="search" id="search" placeholder="Имя или произведение" maxlength="160"></label>
  </div>
  <div class="matchTools"><b id="matchCount" role="status"></b><label class="check" id="hiddenControl" hidden><input type="checkbox" id="showHidden">Показать скрытых <span id="hiddenCount"></span></label></div>
  <div id="lists" class="matchList"></div>
  ${allowMore?'<div class="matchPagination"><button class="outline" id="matchMore" type="button" aria-controls="lists" hidden>Показать ещё</button><button class="outline" id="matchCollapse" type="button" aria-controls="lists" hidden>Свернуть до 10</button></div>':''}
 </section>`
}

function explainMatch(c,v){
 const {weights,coverage}=c.evidence
 const measured=range.filter(k=>c.delta[k]!=null)
 const order=measured.sort((a,b)=>c.delta[b]-c.delta[a]||weights[b]-weights[a])
 const close=order.filter(k=>c.delta[k]<=.5).sort((a,b)=>weights[b]-weights[a])
 const conflicts=order.filter(k=>c.delta[k]>2)
 const line=k=>axes[k][0]+' · '+Math.round(v[k]*25)+'% у тебя, '+25*c.v[k]+'% у героя'
 return '<p>Сравнили '+order.length+' из 20 черт. Близки по '+close.length+' из них (разница до 12,5 п. п.). Расхождений больше 50 п. п. — '+conflicts.length+'.</p>'+
 (close.length?'<b>Ближе всего по важным чертам</b><p>'+close.slice(0,3).map(line).join('<br>')+'</p>':'')+
 (c.delta[order[0]]>.5?'<b>Самые заметные различия</b><p>'+order.filter(k=>c.delta[k]>.5).slice(0,3).map(line).join('<br>')+'</p>':'')+
 (c.penalty?'<p>Самое сильное расхождение с учётом ответов снизило оценку характера на '+(c.penalty*100).toFixed(1)+'% от расчётной.</p>':'')+
 (coverage<1?'<p>Предварительный результат. Пока мало данных, оценка характера ограничена сверху ('+Math.round(coverage*100)+'%). Дополни профиль, чтобы уточнить её.</p>':'')+
 '<details class="gapReport"><summary>Все черты и их вес</summary><p>Сначала показаны наибольшие различия. Вес определяет вклад в средний квадрат разницы. Он выше у отличительных черт с несколькими согласованными ответами. Похожие шкалы получают меньше веса.</p>'+
 '<table><thead><tr><th>Черта</th><th>Ты</th><th>Герой</th><th>Вес</th></tr></thead><tbody>'+
 order.map(k=>'<tr><td>'+axes[k][0]+'</td><td>'+Math.round(v[k]*25)+'%</td><td>'+25*c.v[k]+'%</td><td>'+(weights[k]*100).toFixed(1)+'%</td></tr>').join('')+
 '</tbody></table><p>Сходство с авторским профилем героя не показывает вероятность. При среднем квадратическом отклонении в 1,35 деления из 4 исходная оценка равна 50%. Разрыв больше двух делений дополнительно снижает её максимум на 40%. Пропуски не считаются совпадениями.</p></details>'
}
function matchCard(c,i,v,hidden,related=[]){
 const info=credit(c)
 const reason=c.bonus?' · Учтено в порядке выдачи: любимое':''
 const canon=c.canonLabel?'<small>Первоисточник · '+escapeText(c.canonLabel)+'</small>':''
 const alternatives=related.length?'<p><b>Другой профиль личности</b><br>'+related.map(profile=>escapeText(characterTitle(profile))+' · '+Math.round(profile.score)+'%').join('<br>')+'</p>':''
 return `<details class="matchCard"><summary class="row"><span class="position">${i+1}</span>${photo(c,false)}<span class="person"><span class="personName">${escapeText(characterTitle(c))}</span><small>${escapeText(c.show)} · ${c.u20?c.u20+" U-20":categoryLabels.get(c.medium)}</small></span><strong>${Math.round(c.score)}%</strong></summary>
 ${canon}
 ${portraitGallery(c,i)}${info}<p>${c.bio}</p>${pdbNote(c)}${explainMatch(c,v)}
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
 const team=hasBlueTeams(catalog)?$('matchTeam'):null
 const catalogKeys=new Set(catalog.map(characterKey))
 const calculate=()=>profile?rankPartialProfile(profile,catalog,favorites):rank(v,state.use,catalog,favorites)
 let scores=calculate(),shown=[],limit=maxMatches
 function draw(append=false){
  const hidden=state.hiddenCharacters.filter(key=>catalogKeys.has(key))
  $('hiddenControl').hidden=!hidden.length
  $('hiddenCount').textContent='('+hidden.length+')'
  if(!hidden.length)showHidden.checked=false
  const matches=visibleMatches(team?.value?scores.filter(c=>c.u20===team.value):scores,{category:category.value,anime:anime.value,gender:gender.value,search:search.value,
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
 if(team)team.onchange=resetLimit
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
