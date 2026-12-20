// Community labels, checked 2026-12-20. Kept separate from scoring.
const pdbProfiles=[
["Курапика","INTJ","profile/2128/kurapika-hunter-x-hunter-mbti-personality-type","Он сначала задаёт условия будущей схватки. Планирование хорошо видно, хотя месть порой оказывается сильнее расчёта."],
["Леорио Парадинайт","ESFJ","profile/2129/leorio-paradinight-hunter-x-hunter-mbti-personality-type","За громкой манерой спорить стоит конкретная цель — сделать лечение доступным для других."],
["Аня Форджер","ENFP","profile/55226/anya-forger-spy-family-mbti-personality-type","Одна услышанная мысль превращается у неё в десяток способов спасти семью. Сами телепатические способности здесь ничего не определяют."],
["Бекки Блэкбелл","ESFP","profile/79829/becky-blackbell-spy-family-mbti-personality-type","Ей легко увлечь подругу новой затеей и сразу перейти от разговора к действию."],
["Дэмиан Десмонд","ESTJ","profile/79820/damian-desmond-spy-family-mbti-personality-type","Он сверяет успех с понятными критериями. Стремление к лидерству отчасти объясняется желанием заслужить одобрение отца."],
["Фрэнки Франклин","ENTP","profile/79823/franky-franklin-spy-family-mbti-personality-type","Если обычный план не подходит, он комбинирует технические находки и неожиданные знакомства."],
["Юрий Брайар","ENTJ","profile/55227/yuri-briar-spy-family-mbti-personality-type","На службе он добивается цели через контроль разговора. Рядом с сестрой его обычная расчётливость заметно ослабевает."],
["Макото Сибэ","ESFP","profile/408666/makoto-shibe-tomodachi-game-mbti-personality-type","В игре его первая реакция часто определяет следующий ход раньше, чем он успеет обдумать последствия."],
["Сихо Савараги","ESFJ","profile?cid=8&pid=2&sub_cat_id=17199","Пытается восстановить справедливость для всей группы, даже когда ради этого приходится вступить в конфликт."],
["Тэндзи Микаса","ISTJ","profile/408664/tenji-mikasa-tomodachi-game-mbti-personality-type","Накопленные наблюдения для него важнее первого впечатления. Умение разговорить человека не обязательно означает общительность."],
["Ютори Кокороги","INFP","profile?cid=8&pid=2&sub_cat_id=17199","Её замкнутость заметна сразу. По внешней ранимости трудно судить о том, какие цели она преследует в игре."],
["Кэй Синомия","ENTP","profile?cid=8&pid=2&sub_cat_id=17199","Он проверяет гипотезы на соперниках и легко пересматривает отношение к тому, кто нашёл неожиданное решение."],
["Айра Сиратори","ENFJ","profile/362793/aira-shiratori-dandadan-mbti-personality-type","Ей важно повести людей за собой. Желание признания и готовность помочь в её случае часто действуют одновременно."],
["Дзин Эндзёдзи","ESFP","profile/433446/jin-enjoji-jiji-dandadan-mbti-personality-type","Шутки помогают ему быстро сблизиться с людьми, а сострадание проявляется в поступке здесь и сейчас."],
["Лойд Форджер","INTJ","profile/55224/loid-forger-twilight-spy-family-mbti-personality-type","Он заранее строит несколько планов. Рост привязанности к семье заметен по тому, когда он отступает от самого выгодного варианта."],
["Йор Форджер","ISFJ","profile/55225/yor-briar-forger-thorn-princess-spy-family-mbti-personality-type","Она замечает бытовые нужды близких и старается создать им спокойный дом. В опасности действует куда решительнее, чем в обычной беседе."],
["Гон Фрикс","ESFP","profile/2126/gon-freecss-hunter-x-hunter-mbti-personality-type","Полнее всего раскрывается через непосредственный опыт. Риск резко возрастает, если задета дружба."],
["Киллуа Золдик","INTP","profile?cid=8&pid=2&sub_cat_id=190","Быстро находит уязвимость чужой тактики. Осторожность также связана с воспитанием, поэтому её нельзя целиком объяснить типом."],
["Момо Аясэ","ESTP","profile/313349/momo-ayase-dandadan-mbti-personality-type","Сразу пробует использовать обстановку в свою пользу. Чуткость к друзьям при этом у неё высокая."],
["Кэн Такакура","INFP","profile/313350/ken-takakura-okarun-dandadan-mbti-personality-type","Ему проще раскрыться через личное увлечение. Сильная привязанность помогает действовать вопреки застенчивости."],
["L","INTP","profile/1530/l-death-note-mbti-personality-type","Оставляет конкурирующие версии открытыми и придумывает проверку для каждой. Аккуратная подготовка эксперимента вполне сочетается с гибкостью выводов."],
["Лелуш Ламперуж","INTJ","profile/2613/lelouch-vi-britannia-code-geass-mbti-personality-type","Публичные речи служат заранее выбранной цели. Способность вести толпу сама по себе мало говорит о том, где он восстанавливает силы."],
["Сёё Хината","ESFP","profile/2390/hinata-shoyo-haikyuu-mbti-personality-type","Корректирует игру прямо на площадке. Многократные тренировки дополняют его привычку учиться через действие."],
["Идзуку Мидория","INFJ","profile/6596/izuku-midoriya-deku-boku-no-hero-academia-mbti-personality-type","Представляет, как чужие способности можно применить в будущем. Решение вмешаться обычно начинается с переживания за другого."],
["Аратака Рэйгэн","ENTP","profile/8445/arataka-reigen-mob-psycho-100-mbti-personality-type","Меняет трактовку ситуации на ходу и замечает выход там, где остальные приняли условия задачи как данность."],
["Сатору Годзё","ENTP","profile/79817/satoru-gojo-jujutsu-kaisen-mbti-personality-type","Оспаривает устоявшиеся порядки и предлагает ученикам искать собственные решения. Шутливый тон сам по себе слабое основание для типировки."],
["Кёдзюро Рэнгоку","ENFJ","profile/47070/kyjur-rengoku-kimetsu-no-yaiba-mbti-personality-type","Поддерживает решимость окружающих личным примером и берёт на себя ответственность за тех, кто слабее."],
["Спайк Шпигель","ISTP","profile/2978/spike-spiegel-cowboy-bebop-mbti-personality-type","Быстро приспосабливается к движению противника. За внешней невозмутимостью остаётся сильная привязанность к прошлому."],
["Нана Осаки","ISFP","profile/6151/nana-osaki-nana-anime-mbti-personality-type","Защищает право выбирать свой путь в музыке. Потребность в верности друзей не отменяет её независимости."],
["Юити Катагири","INTJ","profile/274439/yuichi-katagiri-tomodachi-game-mbti-personality-type","Продумывает реакции других на несколько шагов вперёд. Готовность манипулировать людьми оценивается у нас отдельно от типа."]
].map(([name,code,path,note])=>({hero:allCharacters.find(c=>c.name===name),code,url:'https://www.personality-database.com/'+path,note}))
const pdbById=new Map(pdbProfiles.map(p=>[p.hero.id,p]))
function pdbNote(c){
 const p=pdbById.get(c.id)
 if(!p)return ''
 const same=personalityMethodResults(state.responses).flatMap((r,i)=>r?.code===p.code?[methodNames[i]]:[])
 return `<p><a href="${p.url}" target="_blank" rel="noopener noreferrer">${p.code} · Personality Database ↗</a>${same.length?'<br>Тот же код у тебя · '+same.join(', '):''}</p><p>${p.note}</p><small>Тип выбран сообществом. Наш комментарий поясняет поведение героя. Тип не добавляет баллов сходства.</small>`
}
function pdbGuide(results){
 const codes=allTypeCodes.slice().sort((a,b)=>Number(results.some(r=>r?.code===b))-Number(results.some(r=>r?.code===a))||a.localeCompare(b))
 const hidden=new Set(state.hiddenCharacters)
 return `<section class="pdbGuide"><h3>Персонажи 16 типов</h3>
 <p>Типы по голосованию Personality Database на 20.12.2026. Сначала идут твои полные коды. X оставляет букву открытой. Комментарии к поступкам составлены для этого теста, сам код на процент сходства не влияет.</p>
 ${codes.map(code=>{
  const methods=results.flatMap((r,i)=>r?.code===code?[methodNames[i]]:[])
  const group=pdbProfiles.filter(p=>p.code===code&&!hidden.has(characterKey(p.hero)))
  return `<details ${methods.length?'open':''}><summary>${code} · ${group.length} ${methods.length?' · '+methods.join(', '):''}</summary>
  ${group.map(({hero:c,url,note})=>`<article>${photo(c,false)}<div><b>${escapeText(c.name)}</b> · ${escapeText(c.show)}<p>${escapeText(c.bio)}</p><p><a href="${url}" target="_blank" rel="noopener noreferrer">${code} на PDB ↗</a> · ${note}</p></div></article>`).join('')||'<p>Примеры этого типа скрыты в твоём профиле.</p>'}</details>`
 }).join('')}</section>`
}
