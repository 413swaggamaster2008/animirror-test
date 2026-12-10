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
const rosterByTitle=new Map()
for(const c of allCharacters){
 const key=titleKey(c.show),name=normalizedName(c.name)
 if(!rosterByTitle.has(key))rosterByTitle.set(key,[])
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
 {id:'theme:cult-manga',kind:'theme',title:'Культовая манга и манхва',questionCount:20,allowMultipleStagesInTop:false,
  filter:c=>c.canonSource==='manga'||c.medium==='print'},
 {id:'theme:growth',kind:'theme',title:'Сильное развитие характера',questionCount:18,allowMultipleStagesInTop:false,
  filter:c=>c.characterTags.includes('growth'),source:contestSources.growth},
 {id:'theme:mentors',kind:'theme',title:'Наставники и учителя',questionCount:16,allowMultipleStagesInTop:false,
  filter:c=>c.characterTags.includes('mentor'),source:contestSources.mentor}
]
function titlePreset(universe){
 return {
  id:'title:'+universe,kind:'title',universe,title:workNames.get(universe),questionCount:16,
  allowMultipleStagesInTop:true,filter:(_c,meta)=>meta.titleKey===universe
 }
}
function getCollectionCharacters(preset,includeManga=true){
 const catalog=preset.kind==='title'?(rosterByTitle.get(preset.universe)||[]):allCharacters
 return catalog.filter(c=>(includeManga||c.medium!=='print')&&preset.filter(c,UNIVERSE_META.get(titleKey(c.show))))
}
function prepareCollectionTest(preset,includeManga=true){
 const catalog=getCollectionCharacters(preset,includeManga)
 if(catalog.length<(preset.kind==='title'?4:10))return null
 return {...preset,catalog,ids:selectUniverseQuestionPool(catalog,preset.questionCount),topAxes:universeAxes(catalog)}
}
