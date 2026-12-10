const akatsukiPortrayed=[
 ['2672-kisame-hoshigaki','Кисамэ Хошигаки','edff2b7dbd5c986aef2b051ddc3ebbcb','22340 23342 41110 30224','Высоко ценит надёжность напарника и держит слово даже в тяжёлых обстоятельствах. Мрачный юмор помогает ему сохранять дистанцию.',['Кисаме Хошигаки','Kisame Hoshigaki']],
 ['1902-deidara','Дэйдара','629e53234ebe2d6632aecea3308a8497','43300 11443 22023 21022','Любит самовыражение и яркие, короткие эффекты. Готов идти на риск, чтобы доказать ценность своей идеи.',['Дейдара','Deidara']],
 ['1900-sasori','Сасори','0754a648104eb48196343c4d50689543','03430 23410 21010 40013','Прячет уязвимость за точной, доведённой до мелочей работой. Плохо переносит ожидание и предпочитает способы, позволяющие всё контролировать.',['Sasori']],
 ['2792-hidan','Хидан','7a499202056a53194f03b6e678fb8354','42200 10443 11012 40002','Открыто настаивает на своих убеждениях и любит провоцировать. С трудом уступает, даже если спор мешает общему делу.',['Hidan']],
 ['3178-kakuzu','Какудзу','3d7e0c7324ca37f9ccc6ec82a24e3585','12430 33420 10021 31012','Заранее оценивает цену риска и соблюдает обязательства, пока они выгодны. Теряет терпение, когда чужие эмоции мешают работе.',['Какузу','Kakuzu']],
 ['3150-zetsu','Зэцу','41ec7aa4a6e410d40229e973518fcb6b','23442 34421 10030 40000','Собирает сведения, наблюдая за людьми со стороны. Может подстраивать тон под собеседника и долго скрывать, кому на самом деле помогает.',['Зецу','Zetsu']],
 ['23050-yahiko','Яхико','63c601d8d006e91014c6bc40e77593d2','43332 43343 44400 04444','Легко заражает друзей общей целью. Предпочитает защитить близкого собственным решением, даже если остальные считают риск чрезмерным.',['Yahiko']],
 ['139847-juuzou-biwa','Дзюдзо Бива','29bf84f4c24f46f56f220847a8a14535','22441 33341 32010 20123','В общении прямолинеен и ценит, когда партнёр понимает задачу с полуслова. Способен рискнуть собой ради напарника, даже если обычно держит дистанцию.',['Джузо Бива','Juuzou Biwa']],
 ['3179-konan','Конан','46c4dc09fdeda35d89fa7e61a1bef2ce','','',['Konan']]
]

for(const [slug,name,hash,profile,bio,aliases] of akatsukiPortrayed){
 const shikiId=slug.split('-')[0]
 const image='https://shikimori.io/uploads/poster/characters/'+shikiId+'/preview_alt-'+hash+'.jpeg'
 const source='https://shikimori.io/characters/'+slug
 const existing=cast.find(c=>c.show==='Наруто'&&c.name===name)
 if(existing){
  if(!existing.image){existing.image=image;existing.portraitSource=source}
  continue
 }
 if(!profile)continue
 const role={name,show:'Наруто',f:false,bio,legacyNames:aliases,medium:'anime',canonSource:'anime',image,source,
  v:[...profile.replaceAll(' ','')].map(Number)}
 role.id=characterSlug(legacyCharacterKey(role))
 cast.push(role)
}

const akatsukiNames=new Set([
 'Нагато (Пейн)','Обито Учиха','Итачи Учиха','Орочимару',...akatsukiPortrayed.map(([,name])=>name)
])
