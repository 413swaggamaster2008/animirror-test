// Selected entries from Shikimori contests and the catalog. An empty eras
// array means the work has not been dated in this collection index.
const contestSources={
 '1990s':'https://shikimori.io/contests/134-luchshee-anime-90-h-godov',
 '2000s':'https://shikimori.io/contests/150-lyubimyy-muzhskoy-personazh-iz-anime-2000-2010-gg',
 '2010s':'https://shikimori.io/contests/165-luchshee-anime-2010-2019-godov',
 '2020s':'https://shikimori.io/contests/178-luchshee-anime-2024-goda',
 growth:'https://shikimori.io/contests/148-samoe-vpechatlyayuschee-razvitie-personazha',
 mentor:'https://shikimori.io/contests/163-luchshiy-uchitel-nastavnik'
}
const cultTitles={
 '1990s':[
  'Ковбой Бибоп','Евангелион','Берсерк','Триган','Бродяга Кэнсин','Принцесса Мононоке',
  'Сейлор Мун','Slam Dunk','Крутой учитель Онидзука','Призрак в доспехах','Эксперименты Лэйн',
  'Ю Ю Хакушо','Невероятное приключение ДжоДжо OVA','Инициал Ди','Ван-Пис'
 ],
 '2000s':[
  'Тетрадь смерти','Код Гиас','Стальной алхимик','Наруто','Блич','Ван-Пис','Монстр','Гуррен-Лаганн',
  'Кланнад','ТораДора!','Меланхолия Харухи Судзумии','Тетрадь дружбы Нацумэ','Мастер муси','Унесённые призраками',
  'Ходячий замок','Хеллсинг','Темнее чёрного','Нана','Кэйон!','Кайдзи','Эрго Прокси','Пираты «Чёрной лагуны»',
  'Гинтама','Когда плачут цикады','Клуб свиданий старшей школы Оран','Шумиха!','Волчица и пряности','Сага о Винланде','Врата Штейна'
 ],
 '2010s':[
  'Атака титанов','Врата Штейна','Токийский гуль','Охотник × Охотник','Моя геройская академия','Волейбол!!',
  'Клинок, рассекающий демонов','Моб Психо 100','Ванпанчмен','Психопаспорт','Сага о Винланде','Бездомный бог',
  'Дюрарара!!','Паразит: Учение о жизни','Убей или умри','Re:Zero','Твоя апрельская ложь','Твоё имя','Форма голоса',
  'Хёка','Розовая пора моей школьной жизни — сплошной обман','Госпожа Кагуя','Великий из бродячих псов',
  'Вайолет Эвергарден','Дороро','Созданный в Бездне','Невеста чародея','Золотое божество','Страна самоцветов',
  'Мастера Меча Онлайн','Эхо террора','Корзинка фруктов','Баскетбол Куроко','Класс убийц','Класс превосходства',
  'О моём перерождении в слизь','Этот замечательный мир!','Обещанный Неверленд','Ангельские ритмы','Человек-бензопила'
 ],
 '2020s':[
  'Магическая битва','Человек-бензопила','Фрирен','86','Семья шпиона','Киберпанк: Бегущие по краю',
  'Монолог фармацевта','Ребёнок идола','Поднятие уровня в одиночку','Синяя тюрьма','Одинокий рокер!',
  'Подземелье вкусностей','Дандадан','Гатиакута','Кайдзю номер восемь','Адский рай','Летнее время','Песнь ночных сов',
  'О движении Земли','Магия и мускулы','Эта фарфоровая кукла влюбилась','Хоримия','У Коми проблемы с общением',
  'Дни Сакамото','Ветролом','Дорохедоро','Сага о Винланде'
 ]
}
const adaptationFlag=new Set(['Берсерк','Токийский гуль','Обещанный Неверленд'].map(titleKey))
const themeByTitle=new Map([
 ['Токийский гуль',['psychology','dark_fantasy']],['Берсерк',['dark_fantasy','drama']],
 ['Врата Штейна',['psychology','science_fiction']],['Психопаспорт',['psychology','mystery']],
 ['Сага о Винланде',['drama','historical']],['Человек-бензопила',['dark_fantasy','action']]
].map(([title,tags])=>[titleKey(title),tags]))
const genreCollections=[
 ['action','Экшен',['Ветролом','Как бороться','Возвращение секты горы Хуа','Магическая битва','Блич','Гуррен-Лаганн','Стальной алхимик','Наруто','Акудама Драйв','Человек-бензопила','Атака титанов','Клинок, рассекающий демонов','Боец Баки','Кайдзю номер восемь']],
 ['romance','Романтика',['Повторный брак императрицы','Сезоны цветения','Злодейка перевернула песочные часы','ТораДора!','Хоримия','Кланнад','Нана','Райский поцелуй','Эта фарфоровая кукла влюбилась','Твоя апрельская ложь','Больше, чем пара, меньше, чем любовники','Этот глупый свин не понимает мечту девочки-зайки']],
 ['fantasy','Фэнтези',['Магия вернувшегося должна быть особенной','Величайший застройщик','Pick Me Up! Бесконечная гача','Берсерк','Фрирен','Подземелье вкусностей','Клеймор','Без игры нет жизни','Сейлор Мун','Принцесса Мононоке','Бездомный бог','О моём перерождении в слизь']],
 ['science_fiction','Научная фантастика',['Врата Штейна','Ковбой Бибоп','Эрго Прокси','Эксперименты Лэйн','Евангелион','Психопаспорт','Киберпанк: Бегущие по краю','86','Код Гиас']],
 ['horror','Хоррор и мистика',['Бастард','Милый дом','Усопшие','Когда плачут цикады','Ангел кровопролития','Вампир Ди','Эльфийская песнь','Иная','Яйцо ангела','Идеальная грусть','Токийский гуль']],
 ['sports','Спорт',['Ветролом · велогонки','Баскетбол Куроко','Волейбол!!','Синяя тюрьма','Боец Баки','Slam Dunk','Кэнган Асура']],
 ['slice_of_life','Повседневность',['Адзуманга Дайо','Кэйон!','Хёка','Одинокий рокер!','У Коми проблемы с общением','Тетрадь дружбы Нацумэ','Крутой учитель Онидзука']]
]
for(const [id,,titles] of genreCollections){
 for(const title of titles){
  const key=titleKey(title)
  themeByTitle.set(key,[...new Set([...(themeByTitle.get(key)||[]),id])])
 }
}
const UNIVERSE_META=new Map([...workNames].map(([key,title])=>[key,{
 titleKey:key,displayTitle:title,eras:[],isCult:false,hasBadAnimeAdaptation:adaptationFlag.has(key),
 tags:themeByTitle.get(key)||[],contestSources:[]
}]))
for(const [era,titles] of Object.entries(cultTitles)){
 for(const key of new Set(titles.map(titleKey))){
  const meta=UNIVERSE_META.get(key)
  if(!meta)continue
  meta.eras.push(era)
  meta.contestSources.push(contestSources[era])
  meta.isCult=true
 }
}
const growthNames=new Set([
 'Гатс','Эрен Йегер','Лелуш Ламперуж','Лайт Ягами','Наруто Узумаки','Эдвард Элрик','Торфинн',
 'Саскэ Учиха','Хяккимару','Симон','Киллуа Золдик','Рой Мустанг','Наофуми Иватани','Юкино Юкиношита',
 'Ятора Ягути','Рудеус Грейрат'
].map(normalizedName))
const mentorNames=new Set([
 'Эйкити Онидзука','Какаши Хатакэ','Джирайя','Сатору Годзё','Фрирен','Коро-сэнсэй','Сёта Айдзава',
 'Шизука Хирацука','Рэйли Сильверс','Кэйсин Укай','Мафую Кирису','Кисибэ','Майто Гай','Кискэ Урахара',
 'Кэнто Нанами','Аскеладд','Рэйгэн Аратака','Идзуми Кёртис','Арима','Хайсэ Сасаки','Бисквит Крюгер'
].map(normalizedName))
const manhwaTitles=new Set(['Точка зрения всеведущего читателя','Возвращение секты горы Хуа','Бастард','Милый дом','Башня Бога','Бог старшей школы','Как бороться','Поднятие уровня с богами','Злодейке суждено умереть','Твоя корона','Поднятие уровня в одиночку','Лукизм','Элисид','Дворянство','Слабый герой','Боксёр','Охотник SSS-класса','Легенда о Северном клинке','Крушитель','Однажды я стала принцессой',...roster23.filter(row=>row[1]==='manhwa').map(row=>row[0])])
const rosterByTitle=new Map()
for(const c of allCharacters){
 const key=titleKey(c.show),name=normalizedName(c.name)
 if(!rosterByTitle.has(key))rosterByTitle.set(key,[])
 if(manhwaTitles.has(c.show))c.canonSource='manhwa'
 rosterByTitle.get(key).push(c)
 c.eras=c.medium==='anime'||c.medium==='print'?[...UNIVERSE_META.get(key).eras]:[]
 c.characterTags??=[]
 if(growthNames.has(name)||c.characterGroup==='ken-kaneki')c.characterTags.push('growth')
 if(mentorNames.has(name))c.characterTags.push('mentor')
}

const collectionPresets=[
 ...[
  ['1990s','Культовые аниме 90-х',18],['2000s','Культовые аниме 2000-х',18],
  ['2010s','Топ-аниме 2010-х',20],['2020s','Хиты 2020-х',18]
 ].map(([era,title,questionCount])=>({
  id:'era:'+era,kind:'era',title,questionCount,allowMultipleStagesInTop:false,
  filter:(c,meta)=>meta.isCult&&c.eras.includes(era),source:contestSources[era]
 })),
 {id:'theme:manhwa',kind:'theme',title:'Кто ты из манхв?',questionCount:20,allowMultipleStagesInTop:false,
  description:'Сравнение с героями корейских манхв. Для одного произведения выбери его в поиске по тайтлам.',
  filter:c=>c.canonSource==='manhwa'&&(c.medium==='print'||!mediaCast.some(other=>other.characterGroup===c.characterGroup&&other.medium==='print'))},
 {id:'theme:cult-manga',kind:'theme',title:'Культовая манга и манхва',questionCount:20,allowMultipleStagesInTop:false,
  filter:c=>c.canonSource==='manga'||c.medium==='print'},
 {id:'theme:growth',kind:'theme',title:'Сильное развитие характера',questionCount:18,allowMultipleStagesInTop:false,
  filter:c=>c.characterTags.includes('growth'),source:contestSources.growth},
 {id:'theme:mentors',kind:'theme',title:'Наставники и учителя',questionCount:16,allowMultipleStagesInTop:false,
  filter:c=>c.characterTags.includes('mentor'),source:contestSources.mentor},
 {id:'theme:aura-farmers',kind:'theme',title:'Кто ты из аура-фармеров?',questionCount:22,
  dimensions:[0,3,5,6,7,8,9,13,14],scenarios:[2,5,8,12],
  description:'Посмотри, с кем из тир-листа у тебя схожи самообладание, манера держаться и отношение к вниманию.',
  filter:c=>auraCharacterIds.has(c.id),source:'https://shikimori.io/tierlists/1281-tir-list-aura-farmerov',sourceLabel:'Тир-лист на Shikimori'},
 {id:'theme:akatsuki',kind:'theme',title:'Кто ты из Акацуки?',questionCount:20,universe:titleKey('Наруто'),
  dimensions:[3,5,6,8,10,13,15,19],scenarios:[5,9,11,15],
  description:'Сравнение с участниками, основателями и бывшими членами Акацуки. Дзюдзо Бива включён по аниме.',
  filter:(c,meta)=>meta.titleKey===titleKey('Наруто')&&akatsukiNames.has(c.name),
  source:'https://shikimori.io/animes/z1735-naruto-shippuuden/characters',sourceLabel:'Персонажи «Наруто» на Shikimori'},
 {id:'theme:aogiri',kind:'theme',title:'Кто ты из Древа Аогири?',questionCount:22,universe:titleKey('Токийский гуль'),
  dimensions:[3,5,6,8,9,10,15,17,19],scenarios:[0,5,6,11],
  description:'Подбор среди членов и бывших участников Аогири по сюжету манги «Токийский гуль».',
  filter:(c,meta)=>meta.titleKey===titleKey('Токийский гуль')&&aogiriNames.has(c.name),
  source:'https://tokyoghoul.fandom.com/wiki/Aogiri_Tree',sourceLabel:'Состав Древа Аогири'},
 {id:'theme:blue-lock',kind:'theme',title:'Кто ты из Блю Лока?',questionCount:32,universe:titleKey(blueLockTitle),
  dimensions:[0,1,2,3,4,5,6,7,8,10,14,19],scenarios:[],extraScenes:blueLockSituationIds,
  description:'53 персонажа. В результатах можно выбрать Англию, Нигерию или Францию U-20. В общем списке также есть игроки Японии, Лига неоэгоистов, Эго и Анри. В описаниях есть спойлеры манги.',
  filter:c=>blueLockCharacterIds.has(c.id),source:'https://shikimori.io/mangas/114745-blue-lock/characters',sourceLabel:'Персонажи манги Blue Lock'}
]
const genrePresets=genreCollections.map(([id,title])=>({id:'genre:'+id,kind:'genre',title,questionCount:16,
 filter:(c,meta)=>(c.medium==='anime'||c.canonSource==='manhwa')&&meta.tags.includes(id)}))
const fighterWorks=new Set(['Боец Баки','Кэнган Асура','Драгонболл','Магическая битва','Клинок, рассекающий демонов','Блич','Клеймор','Ю Ю Хакушо'].map(titleKey))
const dereCollection='https://shikimori.io/collections/3256-interaktiv-lyubimye-personazhi-po-arhetipam'
const dereSources={
 tsun:'https://shikimori.io/tierlists/1273-luchshaya-devushka-tsundere',
 kuu:'https://shikimori.io/collections/1755-kuudere-kudere-2',
 dan:'https://shikimori.io/collections/1655-dandere-dandere',
 hime:'https://shikimori.io/collections/6382-himedere-himedere',
 genki:'https://shikimori.io/collections/2665-genki-genki-2'
}
const dereRosters=[
 ['tsun','цундере',['Аска Лэнгли','Тайга Айсака','Курису Макисэ','Рин Тосака','Кагуя Синомия','Рирука Докугаминэ']],
 ['dere','дередере',['Тору Хонда','Юи Юигахама','Марин Китагава','Орихимэ Иноуэ','Кофуку','Мицури Канродзи']],
 ['kuu','куудере',['Рей Аянами','Юки Нагато','Канадэ Татибана','Юкино Юкиносита','Фрирен','Акаме']],
 ['dan','дандере',['Сёко Коми','Савако Куронума','Хината Хюга','Футаба Сакура','Хитори Гото','Синдзю Инуи']],
 ['yan','яндере',['Юно Гасай','Сато Мацузака','Котоноха Кацура','Убийца']],
 ['hime','химэдэрэ',['Эрина Накири','Риас Гремори','Луиза Валльер','Сэна Касивадзаки','Кагуя Синомия']],
 ['genki','гэнкидэрэ',['Томо Такино','Кофуку','Марин Китагава','Тика Фудзивара','Наруто Узумаки','Юи Хирасава']]
]
const derePresets=dereRosters.map(([id,label,names])=>{
 const allowed=new Set(names.map(normalizedName))
 const expanded=dereRosterExpansions.get(id)
 return {id:'dere:'+id,kind:'dere',title:'Кто ты из '+label+'?',questionCount:14,source:dereSources[id]||dereCollection,
  filter:c=>expanded.has(c.id)||c.medium==='anime'&&allowed.has(normalizedName(c.name))}
})
const fightersPreset={id:'theme:fighters',kind:'theme',title:'Кто ты из бойцов?',questionCount:18,
 filter:c=>c.medium==='anime'&&fighterWorks.has(titleKey(c.show))}
function titlePreset(universe){
 return {
  id:'title:'+universe,kind:'title',universe,title:workNames.get(universe),questionCount:16,
  allowMultipleStagesInTop:true,filter:(_c,meta)=>meta.titleKey===universe
 }
}
function getCollectionCharacters(preset,includeManga=true){
 const catalog=preset.kind==='title'?(rosterByTitle.get(preset.universe)||[]):allCharacters
 const matches=catalog.filter(c=>(includeManga||c.medium!=='print')&&preset.filter(c,UNIVERSE_META.get(titleKey(c.show))))
 if(preset.kind!=='title')return matches
 const seen=new Set()
 return matches.filter(c=>{
  const id=c.isStage?c.id:c.characterGroup
  if(seen.has(id))return false
  seen.add(id)
  return true
 })
}
function prepareCollectionTest(preset,includeManga=true){
 const catalog=getCollectionCharacters(preset,includeManga)
 if(!catalog.length)return null
 const ids=preset.scenarios?
  [...preset.dimensions.flatMap(axis=>[traitId(axis,0),traitId(axis,1)]),...preset.scenarios.map(sceneId),...(preset.extraScenes||[])]:
  selectUniverseQuestionPool(catalog,preset.questionCount)
 return {...preset,catalog,ids,topAxes:preset.dimensions||universeAxes(catalog)}
}
