const tokyoGhoul='Токийский гуль'
const tokyoVolumes='https://www.viz.com/manga-books/manga/tokyo-ghoul/all'
const tokyoReVolumes='https://www.viz.com/manga-books/manga/tokyo-ghoul-re/all'
const kanekiArcs=[
 ['kaneki-anteiku','Кэн Канэки','Антейку','Tokyo Ghoul, тома 1–6','13214 11322 43300 03343',
  'Застенчивый студент пытается сохранить прежнюю жизнь. Привязан к Хидэ, постепенно учится доверять Антейку и вступается за Хинами.',
  'https://www.viz.com/manga-books/manga/tokyo-ghoul-volume-1-0/product/3689',['Антейку','Ken Kaneki Anteiku']],
 ['kaneki-white','Кэн Канэки','После Ямори','Tokyo Ghoul, тома 7–14','13310 33440 42110 22123',
  'Уходит из Антейку и собирает собственную группу. Пытается защитить близких самостоятельно, держится отстранённо и под давлением принимает рискованные решения.',
  tokyoVolumes,['Беловолосый Канэки','White-haired Kaneki','Shironeki']],
 ['sasaki-haise','Хайсэ Сасаки','Наставник Куинксов','Tokyo Ghoul:re, тома 1–5','23433 33322 44300 04343',
  'Наставляет Куинксов, поддерживает их в быту и ищет способы сохранить команду. Ставит отношения с подопечными выше желания разобраться со своим прошлым.',
  'https://www.viz.com/manga-books/manga/tokyo-ghoul-re-volume-1/product/5300',['Haise Sasaki','Сасаки Хайсе']],
 ['kaneki-king','Кэн Канэки','После Хайсэ · Одноглазый король','Tokyo Ghoul:re, тома 6–16','13431 44341 42120 22133',
  'Поначалу скрывает намерения как Чёрный Жнец. Позже возглавляет «Козу», ищет возможность сосуществования людей и гулей и постепенно начинает опираться на близких.',
  'https://www.viz.com/manga-books/manga/tokyo-ghoul-re-volume-10-0/product/5869',['Одноглазый король','Чёрный Жнец','One-Eyed King','Black Reaper']]
].map(([id,name,arcLabel,canonLabel,profile,bio,source,aliases])=>({
 id,name,arcLabel,canonLabel,characterGroup:'ken-kaneki',isStage:true,legacyNames:['Кэн Канэки','Кен Канеки','Канеки','Ken Kaneki',...aliases],
 show:tokyoGhoul,canonSource:'manga',medium:'anime',v:[...profile.replaceAll(' ','')].map(Number),bio,source,f:false,image:''
}))
const legacyKaneki=cast.findIndex(c=>c.show===tokyoGhoul&&c.name==='Кэн Канэки')
if(legacyKaneki!==-1){
 const [anteiku,afterYamori,haise,king]=kanekiArcs
 const kaneki={...king,id:'ken-kaneki',arcLabel:'',canonLabel:'Tokyo Ghoul и Tokyo Ghoul:re',source:tokyoVolumes,
  v:king.v.map((value,i)=>Math.round((anteiku.v[i]+afterYamori.v[i]+value)/3)),
  bio:'Внимателен к близким и часто берёт их безопасность на себя. Под давлением замыкается и принимает рискованные решения, но со временем учится доверять друзьям и разделять ответственность.',
  legacyNames:[...new Set([...anteiku.legacyNames,...afterYamori.legacyNames,...king.legacyNames])]}
 cast.splice(legacyKaneki,1,kaneki,haise)
}

const tokyoNewCharacters=[
 ['koutarou-amon','Котаро Амон',false,'Следователь CCG','14421 33330 42100 02144',
  'Держится правил и осторожен в личных разговорах. Встречи с Канэки заставляют его искать объяснение тому, что расходится с прежними убеждениями.',
  ['Амон Котаро','Koutarou Amon','Kotaro Amon']],
 ['hideyoshi-nagachika','Хидэёси Нагатика',false,'До рейда на Антейку','34333 24233 44300 04343',
  'Легко заводит разговор, замечает изменения в поведении Канэки и собирает сведения о гулях. Сам решает, когда поделиться тем, что знает.',
  ['Хидэ','Хиде','Хидеёси Нагачика','Hideyoshi Nagachika','Hide']],
 ['hinami-fueguchi','Хинами Фуэгути',true,'Антейку и группа Канэки','13224 11223 44300 04443',
  'Учится у Канэки и поддерживает его после ухода из Антейку. Даже в тяжёлый момент задаётся вопросом, как помочь близким, вместо того чтобы искать возмездия.',
  ['Хинами','Хинами Фуегути','Hinami Fueguchi']]
].map(([id,name,f,arcLabel,profile,bio,legacyNames])=>({
 id,name,f,arcLabel,legacyNames,bio,show:tokyoGhoul,source:tokyoVolumes,canonSource:'manga',
 canonLabel:'Tokyo Ghoul, первая часть',image:'',medium:'anime',v:[...profile.replaceAll(' ','')].map(Number)
}))
cast.push(...tokyoNewCharacters)

const tokyoCanonUpdates=new Map([
 ['Тоука Кирисима',{arcLabel:'Антейку',canonLabel:'Tokyo Ghoul, первая часть',source:tokyoVolumes,
  bio:'В Антейку держит дистанцию с новичками, защищает Хинами и болезненно реагирует, когда Канэки отталкивает близких.'}],
 ['Сю Цукияма',{arcLabel:'Гурман',canonLabel:'Tokyo Ghoul, первая часть',source:tokyoVolumes,
  bio:'Подчёркнуто обходителен, когда добивается своего. В первой части любопытство к Канэки перерастает в одержимость его исключительностью.'}],
 ['Это Ёсимура',{arcLabel:'«Дерево Аогири»',canonLabel:'Tokyo Ghoul и Tokyo Ghoul:re до событий Кокурии',source:tokyoReVolumes,
  bio:'Действует через «Аогири» и публичный образ писательницы. Провокациями и скрытыми союзами подталкивает людей к собственному замыслу.'}]
])
for(const c of cast){
 if(c.show===tokyoGhoul&&tokyoCanonUpdates.has(c.name))Object.assign(c,{canonSource:'manga'},tokyoCanonUpdates.get(c.name))
}

function legacyCharacterKey(c){
 return [c.medium||'anime',c.show,c.name].join('|')
}
function characterSlug(key){
 let hash=2166136261
 for(const char of key)hash=Math.imul(hash^char.codePointAt(0),16777619)
 return 'character-'+(hash>>>0).toString(36)
}
for(const c of [...cast,...mediaCast]){
 c.medium??='anime'
 c.id??=characterSlug(legacyCharacterKey(c))
 c.canonSource??=({print:'manga',tv:'tv',film:'film',game:'game',anime:'anime'})[c.medium]
 c.image??=''
 c.source??=''
}
function characterTitle(c){
 return c.name
}
