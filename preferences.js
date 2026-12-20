const favoriteFields=[
 ['works','Любимые произведения','Аниме, манга или манхва. Можно указать несколько, по одному на строку.'],
 ['characters','Любимые персонажи','Имя героя или героини. Если хочешь, впиши через тире, чем он или она тебе близки.'],
 ['stories','Любимые истории','Какие сюжеты, темы или сцены тебе хочется пересматривать или перечитывать?'],
 ['activities','Любимые занятия','Что ты охотно делаешь в свободное время? Этот ответ дополняет твой портрет.']
]
const fieldId=(key)=>'favorite:'+key
function favoritesComplete(){return favoriteFields.every(([key])=>typeof state.responses?.[fieldId(key)]==='string')}
function escapeText(value){
 return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch])
}
function favoriteInputs(){
 return favoriteFields.map(([key,label,help])=>`<div class="favoriteField"><label><b>${label}</b><small>${help}</small><textarea name="${fieldId(key)}" maxlength="500" rows="2">${escapeText(state.responses?.[fieldId(key)])}</textarea></label>${questionHelpMarkup(fieldId(key))}</div>`).join('')
}
function preferences(onReturn){
 index=-1
 show(`<section class="page"><div class="tag">Твои интересы</div><h2>Что тебе нравится?</h2><p>Указывай произведения и персонажей по одному на строку. Любое поле можно оставить пустым. Распознанные имена и названия помогают выбрать между близкими совпадениями.</p><form id="favoriteForm">${favoriteInputs()}<button class="primary">Продолжить</button></form><div class="row foot"><button id="favoriteBack" class="outline">Назад</button><button id="favoriteSkip">Пропустить</button></div><button id="favoriteExport" class="saveLink">Сохранить ответы</button></section>`)
 const finish=(form)=>{
  const data=form?new FormData(form):null
  for(const [key] of favoriteFields){
   const id=fieldId(key)
   state.responses[id]=String(data?.get(id)||'').trim().slice(0,500)
  }
  save();(typeof onReturn==='function'?onReturn:continueAfterAnime)()
 }
 $('favoriteForm').onsubmit=e=>{e.preventDefault();finish(e.currentTarget)}
 $('favoriteSkip').onclick=()=>finish(null)
 $('favoriteBack').onclick=()=>typeof onReturn==='function'?onReturn():ipipStep(ipipOrder.length-1)
 $('favoriteExport').onclick=exportAnswers
}
function favoriteNotes(favorites){
 const fields=favoriteFields.map(([key,label])=>[label,state.responses?.[fieldId(key)]]).filter(([,v])=>v)
 if(!fields.length)return ''
 const items=(label,values)=>values.length?'<p><b>'+label+'</b><br>'+values.map(escapeText).join(' · ')+'</p>':''
 return '<details class="favoriteNotes"><summary>Что тебе нравится</summary>'+
  items('Найденные произведения',[...favorites.works].map(key=>workNames.get(key)))+
  items('Найденные персонажи',[...new Set([...favorites.people].map(key=>charactersByKey.get(key).name))])+
  items('Не нашлось в базе',favorites.unmatched)+
  '<dl>'+fields.map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+escapeText(value)+'</dd></div>').join('')+'</dl></details>'
}
const normalizedName=(value)=>String(value??'').normalize('NFD').toLowerCase()
 .replace(/(\p{Script=Latin})\p{M}+/gu,'$1').normalize('NFC').replaceAll('ё','е')
 .replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const titleAliases=[
 ['Семья шпиона','Spy x Family','Spy Family'],
 ['Дандадан','Dandadan','Dan Da Dan'],['Игра друзей','Tomodachi Game','The Friend Game'],
 ['Быть героем Икс','Быть героем X','Быть героем Х','To Be Hero X','Tu Bian Yingxiong X'],
 ['Ветролом','Wind Breaker','Ветролом аниме','Ветролом Япония','Бофурин'],
 ['Ветролом · велогонки','Ветролом манхва','Ветролом велосипеды','Ветролом Корея','Wind Breaker manhwa','Wind Breaker webtoon','Wind Breaker cycling','Хаммингбёрд'],
 ['Величайший застройщик','The Greatest Estate Developer','Лучший в мире инженер','Величайший девелопер','Величайший в мире инженер'],
 ['Повторный брак императрицы','The Remarried Empress','Императрица, вышедшая замуж во второй раз','Второй брак императрицы'],
 ['Pick Me Up! Бесконечная гача','Pick Me Up','Бесконечная гача','Подними меня','Pick Me Up Infinite Gacha'],
 ['Сезоны цветения','Seasons of Blossom','Времена цветения','Сезоны расцвета'],
 ['Злодейка перевернула песочные часы','The Villainess Turns the Hourglass','Злодейка переворачивает песочные часы'],
 ['Магия вернувшегося должна быть особенной','A Returner’s Magic Should Be Special','Магия вернувшегося должна быть особой'],
 ['Бастард','Bastard','Ублюдок'],['Милый дом','Sweet Home'],['Как бороться','Viral Hit','How to Fight','Борьба в прямом эфире'],
 ['Возвращение секты горы Хуа','Return of the Mount Hua Sect','Возвращение Хуашань','Return of the Blossoming Blade'],
 ['Крутой учитель Онидзука','ГТО','GTO','Great Teacher Onizuka'],['Хеллсинг','Hellsing','Хельсинг'],
 ['Эксперименты Лэйн','Эксперименты Лейн','Serial Experiments Lain'],['Человек-дьявол: Плакса','Devilman Crybaby'],
 ['Эрго Прокси','Ergo Proxy'],['Райский поцелуй','Paradise Kiss'],['Нана','Nana'],['Триган','Trigun'],['Кланнад','Clannad'],
 ['Усопшие','Shiki'],['Пожиратель душ','Soul Eater'],['Эльфийская песнь','Elfen Lied'],['Когда плачут цикады','Higurashi no Naku Koro ni'],
 ['Синяя тюрьма','Блю Лок','Блюлок','Blue Lock','Синяя тюрьма: Блю Лок'],
 ['ТораДора','Toradora'],['Монолог фармацевта','Kusuriya no Hitorigoto','The Apothecary Diaries'],
 ['Гуррен-Лаганн','Гуррен-Лаганн, пронзающий небеса','Gurren Lagann'],['Ребёнок идола','Oshi no Ko'],
 ['Фрирен','Провожающая в последний путь Фрирен','Frieren'],['86','Восемьдесят шесть','Eighty Six'],
 ['Хантер × Хантер','Охотник × Охотник','Hunter x Hunter'],['Класс превосходства','Добро пожаловать в класс превосходства','Classroom of the Elite'],
 ['Летнее время','Summertime Render','Summer Time Rendering'],['Гатиакута','Gachiakuta'],
 ['Кизнайвер','Kiznaiver'],['Троецарствие Японии','Nippon Sangoku'],['Невеста чародея','The Ancient Magus Bride'],
 ['Код Гиас','Код Гиас: Восставший Лелуш','Code Geass'],['Без игры нет жизни','Нет игры — нет жизни','No Game No Life'],
 ['Во все тяжкие','Breaking Bad'],['Лучше звоните Солу','Better Call Saul'],['Игра престолов','Game of Thrones'],['Дюна','Dune'],
 ['Тетрадь смерти','Death Note','Дес нот'],['Дневник будущего','Mirai Nikki','The Future Diary','Future Diary'],
 ['Убийца Акаме','Akame ga Kill','Убийца Акамэ'],['Эхо террора','Terror in Resonance','Zankyou no Terror','Zankyo no Terror'],
 ['Иная','Another'],['Безумный азарт','Kakegurui','Compulsive Gambler'],
 ['Бездомный бог','Noragami','Noragami Aragoto','Бездомный бог Арагото'],
 ['Адский рай','Jigokuraku',"Hell's Paradise",'Hells Paradise'],
 ['Что-то не так с Кевином','С Кевином что-то не так','We Need to Talk About Kevin'],
 ['Ванпанчмен','One Punch Man','One-Punch Man'],['Геройская академия','Моя геройская академия','My Hero Academia','Boku no Hero Academia'],
 ['Клинок, рассекающий демонов','Demon Slayer','Kimetsu no Yaiba','Клинок рассекающий демонов'],
 ['Магическая битва','Jujutsu Kaisen','Дзюдзюцу Кайсэн'],['Атака титанов','Attack on Titan','Shingeki no Kyojin','СНК'],
 ['Блич','Bleach'],['Наруто','Naruto','Naruto Shippuden','Наруто Ураганные хроники'],
 ['Адзуманга Дайо','Адзума Дайо','Azumanga Daioh','Azumanga Daiou The Animation'],
 ['АККА: Инспекция по 13 округам','ACCA 13-Territory Inspection Dept.','ACCA: 13-ku Kansatsu-ka'],
 ['Акудама Драйв','Akudama Drive'],['Ангел кровопролития','Satsuriku no Tenshi','Angels of Death'],
 ['Баскетбол Куроко','Kuroko no Basket','Kuroko’s Basketball'],['Боец Баки','Баки','Baki','Grappler Baki','Baki Hanma'],
 ['Идеальная грусть','Perfect Blue','Истинная грусть'],['Вампир Ди','Vampire Hunter D','Vampire Hunter D Bloodlust','Вампир Д'],
 ['Кровь триединства','Trinity Blood'],['Кровь+','Blood+'],['Яйцо ангела','Angel’s Egg','Tenshi no Tamago'],
 ['Истории ран','Kizumonogatari'],['Рыцарь-вампир','Vampire Knight'],['Клеймор','Claymore'],
 ['Госпожа Кагуя','Кагуя-sama: В любви как на войне','Госпожа Кагуя: в любви как на войне','Kaguya-sama: Love Is War'],
 ['Розовая пора моей школьной жизни — сплошной обман','Как и ожидалось, моя школьная романтическая жизнь не удалась','Oregairu','My Teen Romantic Comedy SNAFU','Yahari Ore no Seishun Love Comedy wa Machigatteiru'],
 ['Эта фарфоровая кукла влюбилась','My Dress-Up Darling','Sono Bisque Doll wa Koi wo Suru'],
 ['Этот глупый свин не понимает мечту девочки-зайки','Rascal Does Not Dream of Bunny Girl Senpai','Seishun Buta Yarou wa Bunny Girl Senpai no Yume wo Minai'],
 ['Старшая школа DxD','High School DxD','Демоны старшей школы'],
 ['Больше, чем пара, меньше, чем любовники','More than a Married Couple, but Not Lovers','Fuufu Ijou, Koibito Miman'],
 ['Токийский гуль','Tokyo Ghoul','Tokyo Ghoul:re','Токийский гуль:re','Токийский гуль: Перерождение','Tokyo Ghoul √A'],
 ['Стальной алхимик','Fullmetal Alchemist','Fullmetal Alchemist Brotherhood','Стальной алхимик: Братство'],
 ['Сага о Винланде','Vinland Saga'],['Монстр','Monster']
]
const aliasesByTitle=new Map(titleAliases.flatMap(group=>group.map(alias=>[normalizedName(alias),normalizedName(group[0])])))
function titleKey(title){
 const normalized=normalizedName(title)
 return aliasesByTitle.get(normalized)||normalized
}
const characterAliases=new Map([
 ['Лин Лин',['Ling Lin','Lin Ling','Линь Лин']],
 ['Юно Гасай',['Гасай Юно','Юно Гасаи','Yuno Gasai']],['Юмэко Дзябами',['Юмэко Джабами','Юмеко Джабами','Yumeko Jabami']],
 ['Тэру Миками',['Теру Миками','Миками Тэру','Teru Mikami']],['Кацухира Агата',['Агата Кацухира','Katsuhira Agata']],
 ['Акаме',['Акамэ','Akame']],['Ято',['Yato','Ябоку','Yaboku']],['Габимару',['Gabimaru']],
 ['Кевин Хачадурян',['Кевин','Kevin Khatchadourian']],['Ева Хачадурян',['Eva Khatchadourian']],
 ['Лелуш Ламперуж',['Лелуш','Лелуш ви Британия','Lelouch Lamperouge']],
 ['С.С.',['Си Си','C.C.','C2']],['Фубуки',['Fubuki','Hellish Blizzard','Адская метель']],
 ['Лайт Ягами',['Light Yagami','Кира']],['L',['Эл','L Lawliet','Эл Лоулайт']],
 ['Миса Аманэ',['Misa Amane','Миса Амане']],['Маомао',['Maomao','Мао Мао']],
 ['Жэньши',['Jinshi','Рэньши']],['Фрирен',['Frieren']],['Кадзума Сато',['Kazuma Satou','Kazuma Sato']],
 ['Эрен Йегер',['Eren Yeager','Eren Jaeger','Эрен Егер']],['Тандзиро Камадо',['Tanjiro Kamado']],
 ['Наруто Узумаки',['Naruto Uzumaki','Наруто Удзумаки']],['Сатору Годзё',['Satoru Gojo','Годжо Сатору']],
 ['Минэнэ Урю',['Minene Uryuu','Minene Uryu','Минене Урю']],['Ару Акисэ',['Aru Akise']],
 ['Мэари Саотомэ',['Mary Saotome','Мэри Саотомэ','Мэари Саотоме']],['Кирари Момобами',['Kirari Momobami']],
 ['Нико Нияма',['Nico Niiyama','Niko Niiyama']],['Рёта Судзуи',['Ryota Suzui','Рёта Сузуи']],
 ['Юкино Юкиносита',['Юкино Юкиношита','Yukino Yukinoshita']],['Марин Китагава',['Marin Kitagawa']],
 ['Маи Сакурадзима',['Май Сакурадзима','Mai Sakurajima']],['Ичиго Куросаки',['Ichigo Kurosaki']],
 ['Орихимэ Иноуэ',['Orihime Inoue']]
])
const wordKey=value=>normalizedName(value).split(' ').sort().join(' ')
const characterKey=c=>c.isStage?[c.medium,c.show,c.id].join('|'):legacyCharacterKey(c)
const categoryLabels=new Map([['anime','Аниме'],['print','Манга и манхва']])
const allCharacters=[...cast,...mediaCast].filter(c=>categoryLabels.has(c.medium))
for(const c of allCharacters)c.characterGroup??=characterSlug(titleKey(c.show)+'|'+normalizedName(c.name))
// Keep the original save keys and title filters for adaptations of the same person.
const sharedProfiles=new Map([
 ['character-1c05615','character-iq2x9m'], // Арараги
 ['character-md8fjb','character-uq69hw'], // Ханэкава
 ['character-1xxolqz','character-eejdm2'], // Осино
 ['character-fk0ok5','character-c9a5mk'], // Киссшот
 ['character-1vyy8mj','character-mbet6o'], // Ширке
 ['character-12rlfds','character-hmilcb'], // Фарнезе
 ['character-13jl8bb','character-1ni2900'], // Серпико
 ['character-1knvodb','character-1l6lrfe'], // Исидро
 ['character-ioo3rz','character-i7hqeu'] // Чин Мори
])
for(const c of allCharacters){
 const original=sharedProfiles.get(c.id)
 if(!original)continue
 const primary=allCharacters.find(x=>x.id===original)
 c.characterGroup=primary.characterGroup
 c.v=primary.v.slice()
 c.f=primary.f
}
const legacyStageKeys=new Map([
 ['anime|Токийский гуль|Кэн Канэки',['ken-kaneki','sasaki-haise']],
 ...['kaneki-anteiku','kaneki-white','kaneki-king'].map(id=>['anime|Токийский гуль|'+id,['ken-kaneki']]),
 ...['guts-golden-age','guts-travelling'].map(id=>['anime|Берсерк|'+id,['Гатс']]),
 ...['thorfinn-prologue','thorfinn-farm'].map(id=>['anime|Сага о Винланде|'+id,['Торфинн']])
].map(([oldKey,targets])=>[oldKey,allCharacters.filter(c=>targets.includes(c.id)||targets.includes(c.name)&&c.show===oldKey.split('|')[1]).map(characterKey)]))
const charactersByKey=new Map(allCharacters.map(c=>[characterKey(c),c]))
const workNames=new Map(allCharacters.map(c=>[titleKey(c.show),c.show]))
const workTerms=new Map(), nameTerms=new Map()
function addTerm(index,term,key){
 const normalized=wordKey(term)
 if(!index.has(normalized))index.set(normalized,new Set())
 index.get(normalized).add(key)
}
for(const c of allCharacters){
 const title=titleKey(c.show)
 addTerm(workTerms,c.show,title)
 for(const name of [c.name,characterTitle(c),...(c.legacyNames||[]),...(characterAliases.get(c.name)||[])])addTerm(nameTerms,name,characterKey(c))
}
for(const [alias,key] of aliasesByTitle)if(workNames.has(key))addTerm(workTerms,alias,key)
function closeSpelling(a,b){
 if(Math.min(a.length,b.length)<4||Math.abs(a.length-b.length)>1)return false
 if(a.length>b.length)[a,b]=[b,a]
 let i=0
 while(i<a.length&&a[i]===b[i])i++
 if(a.length!==b.length)return a.slice(i)===b.slice(i+1)
 return a.slice(i+1)===b.slice(i+1)||
  (a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
}
function findFavorite(index,text){
 const key=wordKey(text)
 if(index.has(key))return index.get(key)
 const words=key.split(' '),matches=new Set()
 for(const [term,ids] of index){
  const other=term.split(' ')
  if(words.length!==other.length)continue
  const differences=words.map((word,i)=>[word,other[i]]).filter(([a,b])=>a!==b)
  if(differences.length===1&&closeSpelling(...differences[0])){
   for(const id of ids)matches.add(id)
   if(matches.size>1)return new Set()
  }
 }
 return matches
}
const favoriteWeight={work:2.5,character:4,limit:5}
function readFavorites(){
 const works=new Set(),people=new Set(),unmatched=[]
 function collect(field,index,dest,report){
  for(const entry of (state.responses?.[fieldId(field)]||'').split(/[\n;•]+/)){
   const line=entry.trim().replace(/^(?:[-*]\s+|\d+[.)]\s+)/,'')
   if(!line)continue
   const parts=index.has(wordKey(line))?[line]:line.split(/[,/]+/)
   for(const part of parts){
    const full=part.trim()
    const text=index.has(wordKey(full))?full:full.split(/\s+[—–-]\s+|:\s+/)[0].trim()
    if(!text)continue
    const found=findFavorite(index,text)
    if(found.size)for(const key of found)dest.add(key)
    else if(report)unmatched.push(text)
   }
  }
 }
 collect('works',workTerms,works,true)
 collect('characters',nameTerms,people,true)
 collect('stories',workTerms,works,false)
 return {works,people,unmatched:[...new Set(unmatched)]}
}
function favoriteBonus(c,favorites){
 const work=favorites.works.has(titleKey(c.show))?favoriteWeight.work:0
 const person=favorites.people.has(characterKey(c))?favoriteWeight.character:0
 return Math.min(favoriteWeight.limit,work+person)
}
