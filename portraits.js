const portraits=new Map([
["Лелуш Ламперуж",["https://shikimori.io/uploads/poster/characters/417/main_alt-f9d0393473920ecda707002d9d040637.jpeg","https://shikimori.io/characters/417-lelouch-lamperouge"]],
["Лайт Ягами",["https://shikimori.io/uploads/poster/characters/80/main_alt-0a6f2973ff73e0136152ce24ff21982d.jpeg","https://shikimori.io/characters/80-light-yagami"]],
["L",["https://shikimori.io/uploads/poster/characters/71/main_alt-1c5ef9e1002553554a8d225fcc7a4256.jpeg","https://shikimori.io/characters/71-l-lawliet"]],
["Эрен Йегер",["https://shikimori.io/uploads/poster/characters/40882/main_alt-73fccb074ce4f5d6297bc1bd89841f0b.jpeg","https://shikimori.io/characters/40882-eren-yeager"]],
["Леви Аккерман",["https://shikimori.io/uploads/poster/characters/45627/main_alt-17f27ded5d7b21093fed492125b3d73d.jpeg","https://shikimori.io/characters/45627-levi"]],
["Армин Арлерт",["https://shikimori.io/uploads/poster/characters/46494/main_alt-9054b69b60785eb6f2b5e077a4e86aef.jpeg","https://shikimori.io/characters/46494-armin-arlert"]],
["Наруто Узумаки",["https://shikimori.io/uploads/poster/characters/17/main_alt-7e2478d632225cdb1804913761d9a4d6.jpeg","https://shikimori.io/characters/z17-naruto-uzumaki"]],
["Саске Учиха",["https://shikimori.io/uploads/poster/characters/13/main_alt-49a1cf720870e927cb554e1aaf4f0e3c.jpeg","https://shikimori.io/characters/13-sasuke-uchiha"]],
["Какаши Хатакэ",["https://shikimori.io/uploads/poster/characters/85/main_alt-f2357955df6678fca448edf92367718b.jpeg","https://shikimori.io/characters/85-kakashi-hatake"]],
["Итачи Учиха",["https://shikimori.io/uploads/poster/characters/14/main_alt-83a8eed5d1494b79f5c24b382f55c879.jpeg","https://shikimori.io/characters/14-itachi-uchiha"]],
["Сатору Годзё",["https://shikimori.io/uploads/poster/characters/164471/main_alt-95e03f145ccc90b917cf2658cbe05239.jpeg","https://shikimori.io/characters/164471-satoru-gojou"]],
["Юдзи Итадори",["https://shikimori.io/uploads/poster/characters/163847/main_alt-a55257ecb6d9950a0adb2a7d31bb0acb.jpeg","https://shikimori.io/characters/163847-yuuji-itadori"]],
["Мэгуми Фусигуро",["https://shikimori.io/uploads/poster/characters/164470/main_alt-8a9738d660eff3da637cd6ffc3669e19.jpeg","https://shikimori.io/characters/164470-megumi-fushiguro"]],
["Дэндзи",["https://shikimori.io/uploads/poster/characters/170732/main_alt-4fc209e218e17e5aa134d2e18894c733.jpeg","https://shikimori.io/characters/170732-denji"]],
["Аки Хаякава",["https://shikimori.io/uploads/poster/characters/170735/main_alt-acb1a89b182e3ea077a712d245fea73e.jpeg","https://shikimori.io/characters/170735-aki-hayakawa"]],
["Эдвард Элрик",["https://shikimori.io/uploads/poster/characters/11/main_alt-2d464961c1b2669cea108c659f04cfce.jpeg","https://shikimori.io/characters/11-edward-elric"]],
["Тандзиро Камадо",["https://shikimori.io/uploads/poster/characters/146156/main_alt-e72671d5aabf879c36b16ef388624623.jpeg","https://shikimori.io/characters/146156-tanjirou-kamado"]],
["Ичиго Куросаки",["https://shikimori.io/uploads/poster/characters/5/main_alt-a141fac22c6a41e6e8b48900c451624a.jpeg","https://shikimori.io/characters/z5-ichigo-kurosaki"]],
["Монки Д. Луффи",["https://shikimori.io/uploads/poster/characters/40/main_alt-92a3a3bf2d58bd8e4486df50491aad0c.jpeg","https://shikimori.io/characters/40-luffy-monkey-d"]],
["Ророноа Зоро",["https://shikimori.io/uploads/poster/characters/62/main_alt-6ed13d51b0975070b9e3136052868996.jpeg","https://shikimori.io/characters/62-zoro-roronoa"]],
["Идзуку Мидория",["https://shikimori.io/uploads/poster/characters/117909/main_alt-d59b0924869e203857502895d4b307ed.jpeg","https://shikimori.io/characters/117909-izuku-midoriya"]],
["Кацуки Бакуго",["https://shikimori.io/uploads/poster/characters/117911/main_alt-89efed780b7acdddf2a7eda169d1193a.jpeg","https://shikimori.io/characters/117911-katsuki-bakugou"]],
["Лойд Форджер",["https://shikimori.io/uploads/poster/characters/170258/main_alt-0392ffb9254d146ed6e86b587e519fbf.jpeg","https://shikimori.io/characters/170258-loid-forger"]],
["Синдзи Икари",["https://shikimori.io/uploads/poster/characters/89/main_alt-0c35abb3d9390b06c55f5a4f77934434.jpeg","https://shikimori.io/characters/89-shinji-ikari"]],
["Ринтаро Окабэ",["https://shikimori.io/uploads/poster/characters/35252/main_alt-9439721aa1dd52f55ac462ca34983e9a.jpeg","https://shikimori.io/characters/35252-rintarou-okabe"]],
["Кэн Канэки",["https://shikimori.io/uploads/poster/characters/87275/main_alt-43a73d953b9cd56be70377d560bb7acf.jpeg","https://shikimori.io/characters/87275-ken-kaneki"]],
["Киллуа Золдик",["https://shikimori.io/uploads/poster/characters/27/main_alt-f9d9a6f2cb270ed9942a61d9ea0bf3b5.jpeg","https://shikimori.io/characters/27-killua-zoldyck"]],
["Спайк Шпигель",["https://shikimori.io/uploads/poster/characters/1/main_alt-c2b7eed1e37c695e2358728289f121e1.jpeg","https://shikimori.io/characters/1-spike-spiegel"]],
["Гатс",["https://shikimori.io/uploads/poster/characters/422/main_alt-1b0bc0cae55d7814337c5c435e9b8857.jpeg","https://shikimori.io/characters/422-guts"]],
["Сигэо Кагэяма",["https://shikimori.io/uploads/poster/characters/109929/main_alt-e99d2464bd8529556322c9bb65e44e73.jpeg","https://shikimori.io/characters/109929-shigeo-kageyama"]],
["Йохан Либерт",["https://shikimori.io/uploads/poster/characters/719/main_alt-006bf1b9af0fd1c22ff61e734b757fcf.png","https://shikimori.io/characters/719-johan-liebert"]],
["Осаму Дадзай",["https://shikimori.io/uploads/poster/characters/111063/main_alt-b2055d1eb9f2d608ca193a4e78e3510a.jpeg","https://shikimori.io/characters/111063-osamu-dazai"]],
["Миса Аманэ",["https://shikimori.io/uploads/poster/characters/835/main_alt-37e6decf1ffacdd7ca36e40ad68a44d7.jpeg","https://shikimori.io/characters/835-misa-amane"]],
["С.С.",["https://shikimori.io/uploads/poster/characters/1111/main_alt-fb436eef4b259103d76c778d7e5542e9.jpeg","https://shikimori.io/characters/1111-c-c"]],
["Каллен Кодзуки",["https://shikimori.io/uploads/poster/characters/558/main_alt-b7467d11452504d18c67e6b7e540c31d.jpeg","https://shikimori.io/characters/558-kallen-stadtfeld"]],
["Микаса Аккерман",["https://shikimori.io/uploads/poster/characters/40881/main_alt-f3dec1a81a4950820223359bb46572c8.jpeg","https://shikimori.io/characters/40881-mikasa-ackerman"]],
["Энни Леонхарт",["https://shikimori.io/uploads/poster/characters/46490/main_alt-139c637198f6c8fdce7a50f1d2941ed1.jpeg","https://shikimori.io/characters/46490-annie-leonhart"]],
["Хистория Рейсс",["https://shikimori.io/uploads/poster/characters/62481/main_alt-321db0242f1b13cb34dd3ca1e4fb2b44.jpeg","https://shikimori.io/characters/62481-krista-lenz"]],
["Сакура Харуно",["https://shikimori.io/uploads/poster/characters/145/main_alt-c1177b99431fa4342e6e9680094e4c14.jpeg","https://shikimori.io/characters/145-sakura-haruno"]],
["Хината Хьюга",["https://shikimori.io/uploads/poster/characters/1555/main_alt-0d850c12ff6aee0d75f98068f8c27f07.jpeg","https://shikimori.io/characters/1555-hinata-hyuuga"]],
["Цунаде",["https://shikimori.io/uploads/poster/characters/2767/main_alt-de1e257c764b0ae59c128d7e2e5c9fff.jpeg","https://shikimori.io/characters/2767-tsunade"]],
["Нобара Кугисаки",["https://shikimori.io/uploads/poster/characters/164472/main_alt-4a8f23c52c8ce598bc40b671443a4793.jpeg","https://shikimori.io/characters/164472-nobara-kugisaki"]],
["Маки Дзэнин",["https://shikimori.io/uploads/poster/characters/164482/main_alt-a6d0035df231d7cbb3b2ec44ff72ba61.jpeg","https://shikimori.io/characters/164482-maki-zenin"]],
["Макима",["https://shikimori.io/uploads/poster/characters/170734/main_alt-b471b30aa73a8f66addc2383f0899b5d.jpeg","https://shikimori.io/characters/170734-makima"]],
["Пауэр",["https://shikimori.io/uploads/poster/characters/170733/main_alt-358290beda84f397540efd878f6ef3a2.jpeg","https://shikimori.io/characters/170733-power"]],
["Риза Хоукай",["https://shikimori.io/uploads/poster/characters/70/main_alt-bf326bd16717d615143542b2dd42a9e0.jpeg","https://shikimori.io/characters/70-riza-hawkeye"]],
["Уинри Рокбелл",["https://shikimori.io/uploads/poster/characters/63/main_alt-496d68fa9f2ed9b47d2e3fd2a4a95764.jpeg","https://shikimori.io/characters/63-winry-rockbell"]],
["Синобу Котё",["https://shikimori.io/uploads/poster/characters/146736/main_alt-b97e4969ae27d3a6bd1ea33035efbbbc.jpeg","https://shikimori.io/characters/146736-shinobu-kochou"]],
["Мицури Канродзи",["https://shikimori.io/uploads/poster/characters/151145/main_alt-c25b885ca6b9a2a1a054280e5e0194de.jpeg","https://shikimori.io/characters/151145-mitsuri-kanroji"]],
["Рукия Кучики",["https://shikimori.io/uploads/poster/characters/6/main_alt-b7f49223f6adf47bd6b59a811f0ebce3.jpeg","https://shikimori.io/characters/6-rukia-kuchiki"]],
["Нами",["https://shikimori.io/uploads/poster/characters/723/main_alt-1bbac0126c46f9c97c7a64ee4adceaa3.jpeg","https://shikimori.io/characters/723-nami"]],
["Нико Робин",["https://shikimori.io/uploads/poster/characters/61/main_alt-38b4bb94ddd6f62408804553dc3c876e.jpeg","https://shikimori.io/characters/61-robin-nico"]],
["Очако Урарака",["https://shikimori.io/uploads/poster/characters/117917/main_alt-d3db95eb706b04cfbf9203a3d921575d.jpeg","https://shikimori.io/characters/117917-ochako-uraraka"]],
["Йор Форджер",["https://shikimori.io/uploads/poster/characters/170329/main_alt-100367bb11c8f990f3346171fa9c8df4.jpeg","https://shikimori.io/characters/170329-yor-forger"]],
["Аска Лэнгли",["https://shikimori.io/uploads/poster/characters/94/main_alt-26df377db1dbb42c2a7af07adbfcb010.jpeg","https://shikimori.io/characters/94-asuka-langley-souryuu"]],
["Рей Аянами",["https://shikimori.io/uploads/poster/characters/86/main_alt-038f85c614f1f7b3783f3bf10d008da7.jpeg","https://shikimori.io/characters/86-rei-ayanami"]],
["Курису Макисэ",["https://shikimori.io/uploads/poster/characters/34470/main_alt-84a4ce0e6af54424a7320f8f016f2714.png","https://shikimori.io/characters/34470-kurisu-makise"]],
["Это Ёсимура",["https://shikimori.io/uploads/poster/characters/112997/main_alt-1448048b8faf76eb445bf203c11be3e3.jpeg","https://shikimori.io/characters/112997-eto"]],
["Фрирен",["https://shikimori.io/uploads/poster/characters/184947/main_alt-71356bf6c82ee2d4a4739dda830d747b.jpeg","https://shikimori.io/characters/184947-frieren"]],
["Ферн",["https://shikimori.io/uploads/poster/characters/188176/main_alt-b83f25530ee29168d7bdfaed85b3b14d.jpeg","https://shikimori.io/characters/188176-fern"]],
["Фэй Валентайн",["https://shikimori.io/uploads/poster/characters/2/main_alt-2e03023e7b3dd13b3a0160b604929d15.jpeg","https://shikimori.io/characters/2-faye-valentine"]],
["Софи Хаттер",["https://shikimori.io/uploads/poster/characters/508/main_alt-47067cf2a9126da91726f86a838092b0.jpeg","https://shikimori.io/characters/508-sophie-hatter"]],
["Кагуя Синомия",["https://shikimori.io/uploads/poster/characters/136359/main_alt-71cee17158eac4095f114c00048a1c13.jpeg","https://shikimori.io/characters/136359-kaguya-shinomiya"]],
["Вайолет Эвергарден",["https://shikimori.io/uploads/poster/characters/141354/main_alt-1e35dbe61a1812cd7001f5fd14d9dda4.jpeg","https://shikimori.io/characters/141354-violet-evergarden"]],
["Ниа",["https://shikimori.io/uploads/poster/characters/464/main_alt-b9da7059523e473a6736216d3f68ed31.jpeg","https://shikimori.io/characters/464-nate-river"]],
["Наоми Мисора",["https://m.media-amazon.com/images/M/MV5BODJjNWU2NGItNWI4NS00MWNjLTk1YzEtYWU4NjQ4NGI5MTcxXkEyXkFqcGc%40._V1_.jpg","https://www.imdb.com/title/tt0919367/"]],
["Судзаку Куруруги",["https://shikimori.io/uploads/poster/characters/559/main_alt-7ac9ef2e8f7bdf31f3e19ca88f7e35ab.jpeg","https://shikimori.io/characters/559-suzaku-kururugi"]],
["Ширли Фенетт",["https://shikimori.io/uploads/poster/characters/1120/main_alt-bf4384465706a6e4e4ce2c80f4503a55.jpeg","https://shikimori.io/characters/1120-shirley-fenette"]],
["Эрвин Смит",["https://shikimori.io/uploads/poster/characters/46496/main_alt-210d1a77555ed9d633e436bb213dcc58.jpeg","https://shikimori.io/characters/46496-erwin-smith"]],
["Саша Браус",["https://shikimori.io/uploads/poster/characters/45887/main_alt-1e1a11c80e1973952a951da6be4128dc.jpeg","https://shikimori.io/characters/45887-sasha-blouse"]],
["Райнер Браун",["https://shikimori.io/uploads/poster/characters/46484/main_alt-8ea155d0c1b6790d2d79654f7b01a625.jpeg","https://shikimori.io/characters/46484-reiner-braun"]],
["Имир",["https://shikimori.io/uploads/poster/characters/71479/main_alt-cb248684c43f5b4a81aecbe2649d907d.jpeg","https://shikimori.io/characters/71479-ymir"]],
["Шикамару Нара",["https://shikimori.io/uploads/poster/characters/2007/main_alt-dba5e611728c22d9fc9bdd68dc6023e0.jpeg","https://shikimori.io/characters/2007-shikamaru-nara"]],
["Темари",["https://shikimori.io/uploads/poster/characters/2174/main_alt-5ed564f7e405502fb16f9c19b18148d0.jpeg","https://shikimori.io/characters/2174-temari"]],
["Гаара",["https://shikimori.io/uploads/poster/characters/1662/main_alt-577b5c502ffbf6405610d0e81538b302.jpeg","https://shikimori.io/characters/1662-gaara"]],
["Ино Яманака",["https://shikimori.io/uploads/poster/characters/2009/main_alt-d12db0e3e60408aff3fbe09667821de7.jpeg","https://shikimori.io/characters/2009-ino-yamanaka"]],
["Мадара Учиха",["https://shikimori.io/uploads/poster/characters/53901/main_alt-b32e97a736a4e283951442cebc1e0e87.jpeg","https://shikimori.io/characters/53901-madara-uchiha"]],
["Конан",["https://shikimori.io/uploads/poster/characters/3179/main_alt-a3cc5e1c4d91064d87326f2f1a943a2d.jpeg","https://shikimori.io/characters/3179-konan"]],
["Кэнто Нанами",["https://shikimori.io/uploads/poster/characters/164473/main_alt-d99efc4f507f5e789253f9b98129c08f.jpeg","https://shikimori.io/characters/164473-kento-nanami"]],
["Сёко Иэири",["https://shikimori.io/uploads/poster/characters/164477/main_alt-67a9174da3b9049b1213eda1c88799a5.jpeg","https://shikimori.io/characters/164477-shouko-ieiri"]],
["Рёмэн Сукуна",["https://shikimori.io/uploads/poster/characters/175198/main_alt-a372e201a0b350310e68043f5550b791.jpeg","https://shikimori.io/characters/175198-sukuna-ryoumen"]],
["Мэй Мэй",["https://shikimori.io/uploads/poster/characters/180766/main_alt-732a90d98a6ac096b47d23c4ab4db298.jpeg","https://shikimori.io/characters/180766-mei-mei"]],
["Кисибэ",["https://shikimori.io/uploads/poster/characters/174748/main_alt-4d44b49e852f6d8df55c9f756d865c6f.jpeg","https://shikimori.io/characters/174748-kishibe"]],
["Кобэни Хигасияма",["https://shikimori.io/uploads/poster/characters/174749/main_alt-7cd2bf189afed0f58e75edb0ad83ec5c.jpeg","https://shikimori.io/characters/174749-kobeni-higashiyama"]],
["Рой Мустанг",["https://shikimori.io/uploads/poster/characters/68/main_alt-ff66c392727501d9f9136b5cca1b7be1.jpeg","https://shikimori.io/characters/68-roy-mustang"]],
["Оливия Армстронг",["https://shikimori.io/uploads/poster/characters/3934/main_alt-349614105654471d7d81bc185c687e7d.jpeg","https://shikimori.io/characters/3934-olivier-mira-armstrong"]],
["Гию Томиока",["https://shikimori.io/uploads/poster/characters/146735/main_alt-5cbc0bdc881d7a913c7f4963c7f6ece3.jpeg","https://shikimori.io/characters/146735-giyuu-tomioka"]],
["Канао Цуюри",["https://shikimori.io/uploads/poster/characters/151142/main_alt-fcb1f4601702829cbccc1676e78352f7.jpeg","https://shikimori.io/characters/151142-kanao-tsuyuri"]],
["Кёдзюро Рэнгоку",["https://shikimori.io/uploads/poster/characters/151143/main_alt-2c32473544def9875516a360feff92b6.jpeg","https://shikimori.io/characters/151143-kyoujurou-rengoku"]],
["Нэдзуко Камадо",["https://shikimori.io/uploads/poster/characters/146157/main_alt-f40c097b826c3448dd99767e5b24527b.jpeg","https://shikimori.io/characters/146157-nezuko-kamado"]],
["Соскэ Айдзэн",["https://shikimori.io/uploads/poster/characters/1086/main_alt-15435fea23a0397184b0f483f24af326.jpeg","https://shikimori.io/characters/1086-sousuke-aizen"]],
["Орихимэ Иноуэ",["https://shikimori.io/uploads/poster/characters/7/main_alt-8d6bb4ef997a2b3890cedb2cf6f8ff5a.jpeg","https://shikimori.io/characters/7-orihime-inoue"]],
["Санджи",["https://shikimori.io/uploads/poster/characters/305/main_alt-384de1eda645a8de481c7a8619fdeac6.jpeg","https://shikimori.io/characters/305-sanji"]],
["Боа Хэнкок",["https://shikimori.io/uploads/poster/characters/16342/main_alt-94874411e15d8b214fdc5e0ba47d5500.jpeg","https://shikimori.io/characters/16342-hancock-boa"]],
["Трафальгар Ло",["https://shikimori.io/uploads/poster/characters/13767/main_alt-af4ecc5d20ada598619cb63e64eab45a.jpeg","https://shikimori.io/characters/13767-trafalgar-d-water-law"]],
["Нефертари Виви",["https://shikimori.io/uploads/poster/characters/726/main_alt-3381ab0d891733e3b509db6e02485134.jpeg","https://shikimori.io/characters/726-vivi-nefertari"]],
["Сёто Тодороки",["https://shikimori.io/uploads/poster/characters/118489/main_alt-293fb4836c8cb0c2dc0a389fafa3f21d.jpeg","https://shikimori.io/characters/118489-shouto-todoroki"]],
["Химико Тога",["https://shikimori.io/uploads/poster/characters/135879/main_alt-8d2ca1e74598b8ece39fb5bcb033f8da.jpeg","https://shikimori.io/characters/135879-himiko-toga"]],
["Каору Нагиса",["https://shikimori.io/uploads/poster/characters/1261/main_alt-11182929bc5e7d300e520efc9f9afc55.jpeg","https://shikimori.io/characters/1261-kaworu-nagisa"]],
["Мисато Кацураги",["https://shikimori.io/uploads/poster/characters/1259/main_alt-294888bfcf4cd720573154e323033ad0.jpeg","https://shikimori.io/characters/1259-misato-katsuragi"]],
["Сю Цукияма",["https://shikimori.io/uploads/poster/characters/104059/main_alt-4e54b7712faa893f30abf728bee99b38.jpeg","https://shikimori.io/characters/104059-shuu-tsukiyama"]],
["Тоука Кирисима",["https://shikimori.io/uploads/poster/characters/87277/main_alt-68d7a2509469aa498288e9db48c9cb1c.jpeg","https://shikimori.io/characters/87277-touka-kirishima"]],
["Штарк",["https://shikimori.io/uploads/poster/characters/188177/main_alt-75c44d9ead68ffaf90a44be805e61505.jpeg","https://shikimori.io/characters/188177-stark"]],
["Аура",["https://shikimori.io/uploads/poster/characters/206722/main_alt-61769fa953adb6f08bd15862d68a53d7.jpeg","https://shikimori.io/characters/206722-aura"]],
["Гон Фрикс",["https://shikimori.io/uploads/poster/characters/30/main_alt-33fc3d67f8d490f5450b7340fec18917.jpeg","https://shikimori.io/characters/30-gon-freecss"]],
["Бисквит Крюгер",["https://shikimori.io/uploads/poster/characters/13898/main_alt-29fe49bc3efbda98b38031873dfd2354.jpeg","https://shikimori.io/characters/13898-biscuit-krueger"]],
["Гриффит",["https://shikimori.io/uploads/poster/characters/424/main_alt-395e8380e6cb65717d0131f18a8f9b93.jpeg","https://shikimori.io/characters/424-griffith"]],
["Каска",["https://shikimori.io/uploads/poster/characters/423/main_alt-db406590000ef64e6172f45e934155f1.jpeg","https://shikimori.io/characters/423-casca"]],
["Хаул",["https://shikimori.io/uploads/poster/characters/507/main_alt-bbd80c26c95741a2d169d35ffb06771f.jpeg","https://shikimori.io/characters/507-howl"]],
["Ведьма Пустоши",["https://shikimori.io/uploads/poster/characters/510/main_alt-1462b7c1cd9bfed2a470087af0cf3c5a.jpeg","https://shikimori.io/characters/510-witch-of-the-waste"]],
["Миюки Сироганэ",["https://shikimori.io/uploads/poster/characters/136685/main_alt-b6c3265aa893afd5fdd1e79e7cccfd25.jpeg","https://shikimori.io/characters/136685-miyuki-shirogane"]],
["Тика Фудзивара",["https://shikimori.io/uploads/poster/characters/140810/main_alt-e5dd408c2428975667710d8c54b3b0b9.jpeg","https://shikimori.io/characters/140810-chika-fujiwara"]],
["Юкитэру Амано",["https://shikimori.io/uploads/poster/characters/4962/main_alt-ce00968696feaa0c828d6ed1846d7b5e.jpeg","https://shikimori.io/characters/4962-yukiteru-amano"]],
["Юно Гасай",["https://shikimori.io/uploads/poster/characters/4963/main_alt-d435da16ab7f42ec4bd1cc289c448f38.jpeg","https://shikimori.io/characters/4963-yuno-gasai"]],
["Ято",["https://shikimori.io/uploads/poster/characters/84677/main_alt-e56bf7cf534dd80f3adedaed2a54974d.jpeg","https://shikimori.io/characters/84677-yato"]],
["Хиёри Ики",["https://shikimori.io/uploads/poster/characters/84679/main_alt-f22b42eb70ee55bfc28bdabd492af933.jpeg","https://shikimori.io/characters/84679-hiyori-iki"]],
["Синъя Когами",["https://shikimori.io/uploads/poster/characters/68315/main_alt-d2c93f85fc59a0692fe6acefa0696042.jpeg","https://shikimori.io/characters/68315-shinya-kougami"]],
["Аканэ Цунэмори",["https://shikimori.io/uploads/poster/characters/68583/main_alt-a5bc6449092c94c7ffec31747670231c.jpeg","https://shikimori.io/characters/68583-akane-tsunemori"]],
["Мамору Тиба",["https://shikimori.io/uploads/poster/characters/4013/main_alt-91b8b3d7d0a88f9951ec50b9e5c1d985.jpeg","https://shikimori.io/characters/4013-mamoru-chiba"]],
["Усаги Цукино",["https://shikimori.io/uploads/poster/characters/2030/main_alt-19527d56708794c7ca2ad3b60987f7dc.jpeg","https://shikimori.io/characters/2030-usagi-tsukino"]],
["Сон Гоку",["https://shikimori.io/uploads/poster/characters/246/main_alt-00335f0ffdbb611fd684c54ad6d2dc6e.jpeg","https://shikimori.io/characters/246-gokuu-son"]],
["Булма",["https://shikimori.io/uploads/poster/characters/678/main_alt-e7dbd0f52b0cdba34e2ebe44b2ff3028.jpeg","https://shikimori.io/characters/678-bulma"]],
["Сора",["https://ngnl.jp/tv/images/img-story-three-03-light.jpg","https://ngnl.jp/tv/story/story3.html"]],
["Сиро",["https://shikimori.io/uploads/poster/characters/91433/main_alt-e86eef98dd629b5f814826cb81d0af8e.jpeg","https://shikimori.io/characters/91433-shiro"]],
["Тюя Накахара",["https://shikimori.io/uploads/poster/characters/132959/main_alt-e7dad149db8d88b8442444e5606836eb.jpeg","https://shikimori.io/characters/132959-chuuya-nakahara"]],
["Акико Ёсано",["https://shikimori.io/uploads/poster/characters/132505/main_alt-b40eef2ccef02d41faec92c1adf85256.jpeg","https://shikimori.io/characters/132505-akiko-yosano"]],
["Аладдин",["https://shikimori.io/uploads/poster/characters/41949/main_alt-662c27e147deedf51bf7abbd99d29a9f.jpeg","https://shikimori.io/characters/41949-aladdin"]],
["Моржана",["https://www.animeclick.it/prove/img_tmp/201810/Morgiana-magi-the-labyrinth-of-magic-40825668-1280-720.jpg","https://www.animeclick.it/news/77207-i-rossi-e-le-rosse-piu-attraenti-degli-anime"]],
["Кирито",["https://shikimori.io/uploads/poster/characters/36765/main_alt-5f5c1abe4d5f9ca10ff519db76a05d2c.jpeg","https://shikimori.io/characters/36765-kazuto-kirigaya"]],
["Асуна Юки",["https://shikimori.io/uploads/poster/characters/36828/main_alt-805f64037dfe58fc0c2b32a65acaaf66.jpeg","https://shikimori.io/characters/36828-asuna-yuuki"]],
["Субару Нацуки",["https://shikimori.io/uploads/poster/characters/118735/main_alt-40cd6329a488d56399b40ec28d3c0434.png","https://shikimori.io/characters/118735-subaru-natsuki"]],
["Рем",["https://shikimori.io/uploads/poster/characters/118763/main_alt-e09641607652ace65d6b585c655df9ce.png","https://shikimori.io/characters/118763-rem"]],
["Розваль Мейзерс",["https://shikimori.io/uploads/poster/characters/118769/main_alt-c1a5c11ce83a44a248d68383830a5674.jpeg","https://shikimori.io/characters/118769-roswaal-l-mathers"]],
["Эмилия",["https://shikimori.io/uploads/poster/characters/118737/main_alt-c50dca68bb3f283bfc7e58c1550fe4bc.jpeg","https://shikimori.io/characters/118737-emilia"]],
["Итару Хасида",["https://shikimori.io/uploads/poster/characters/35258/main_alt-b85be58176b10b8c0f42c8dd5d36bf31.jpeg","https://shikimori.io/characters/35258-itaru-hashida"]],
["Маюри Сиина",["https://shikimori.io/uploads/poster/characters/35253/main_alt-a144710823ed686925012456711ce01e.jpeg","https://shikimori.io/characters/35253-mayuri-shiina"]],
["Таки Татибана",["https://shikimori.io/uploads/poster/characters/136805/main_alt-cacf21021f210b3fcc56852de9a76d63.jpeg","https://shikimori.io/characters/136805-taki-tachibana"]],
["Мицуха Миямидзу",["https://shikimori.io/uploads/poster/characters/137467/main_alt-ec637063d8d52c8da243521637d1b473.jpeg","https://shikimori.io/characters/137467-mitsuha-miyamizu"]],
["Рюдзи Такасу",["https://shikimori.io/uploads/poster/characters/12295/main_alt-888a0ca53240102c9b8c86f8ebc9882d.jpeg","https://shikimori.io/characters/12295-ryuuji-takasu"]],
["Тайга Айсака",["https://shikimori.io/uploads/poster/characters/12064/main_alt-dcd2a414466b4f5ce3f34b2c20ba401b.jpeg","https://shikimori.io/characters/12064-taiga-aisaka"]],
["Джет Блэк",["https://shikimori.io/uploads/poster/characters/3/main_alt-b11327bda358fc6a03fef870a5edf67a.jpeg","https://shikimori.io/characters/3-jet-black"]],
["Эдвард Вонг",["https://shikimori.io/uploads/poster/characters/16/main_alt-08bc8e1c70187ab9ee02be8fbcb83642.jpeg","https://shikimori.io/characters/16-edward-wong-hau-pepelu-tivrusky-iv"]],
["Дэвид Мартинес",["https://shikimori.io/uploads/poster/characters/213390/main_alt-118863b3afc44659dd3548f01b8cfaf3.jpeg","https://shikimori.io/characters/213390-david-martinez"]],
["Люси Кусинада",["https://shikimori.io/uploads/poster/characters/213159/main_alt-f19bf9e07a37a61d9f480c329c576150.jpeg","https://shikimori.io/characters/213159-lucyna-kushinada"]],
["Сайтама",["https://shikimori.io/uploads/poster/characters/73935/main_alt-b79256c27464752d528380becec6aa05.jpeg","https://shikimori.io/characters/73935-saitama"]],
["Тацумаки",["https://shikimori.io/uploads/poster/characters/81929/main_alt-54377bf131015f2138fe72b3a56dff8c.jpeg","https://shikimori.io/characters/81929-tatsumaki"]],
["Генос",["https://shikimori.io/uploads/poster/characters/73979/main_alt-4e6bfb782db931130242cd55d0f78f28.jpeg","https://shikimori.io/characters/73979-genos"]],
["Хаку",["https://shikimori.io/uploads/poster/characters/385/main_alt-e548e5dfc05a8b3bcd1920d7973005f5.jpeg","https://shikimori.io/characters/385-haku"]],
["Тихиро Огино",["https://shikimori.io/uploads/poster/characters/384/main_alt-1a7456bb2f7e58fc5912bb707b90ce3c.jpeg","https://shikimori.io/characters/384-chihiro-ogino"]],
["Аситака",["https://shikimori.io/uploads/poster/characters/2802/main_alt-8c28ceeddba5aec10990614ab10b7b69.jpeg","https://shikimori.io/characters/2802-ashitaka"]],
["Сан",["https://shikimori.io/uploads/poster/characters/2727/main_alt-0514b3c091691af6e8e674f77c9c8290.jpeg","https://shikimori.io/characters/2727-san"]],
["Сугуру Гэто",["https://shikimori.io/uploads/poster/characters/175542/main_alt-f9dc82c5c80e6c1323f9674f6b37d91e.jpeg","https://shikimori.io/characters/175542-suguru-getou"]],
["Касуми Мива",["https://shikimori.io/uploads/poster/characters/164485/main_alt-a4f12fd987502f6287e8c44ea01cd0f8.jpeg","https://shikimori.io/characters/164485-kasumi-miwa"]],
["Сёта Айдзава",["https://shikimori.io/uploads/poster/characters/117915/main_alt-40538d99f111bf850a6dccfb26aec3e6.jpeg","https://shikimori.io/characters/117915-shouta-aizawa"]],
["Момо Яоёродзу",["https://shikimori.io/uploads/poster/characters/119321/main_alt-1f7e704d879bc2bb54bc16a9d102459a.jpeg","https://shikimori.io/characters/119321-momo-yaoyorozu"]],
["Сёё Хината",["https://shikimori.io/uploads/poster/characters/64769/main_alt-c0d64b359f9b1592cece7aa0534f5a29.jpeg","https://shikimori.io/characters/64769-shouyou-hinata"]],
["Киёко Симидзу",["https://shikimori.io/uploads/poster/characters/67689/main_alt-855c754c8ccee40158c053fc18ec441d.jpeg","https://shikimori.io/characters/67689-kiyoko-shimizu"]],
["Тобио Кагэяма",["https://shikimori.io/uploads/poster/characters/64771/main_alt-8764ffa7bb5a3099d5a5f1216a018199.jpeg","https://shikimori.io/characters/64771-tobio-kageyama"]],
["Хитока Яти",["https://shikimori.io/uploads/poster/characters/94295/main_alt-3531fe99a35789d5ea1faa0ededae442.jpeg","https://shikimori.io/characters/94295-hitoka-yachi"]]
])
for(const c of cast){
 const [image='',source='']=portraits.get(c.id)||portraits.get(c.name)||[]
 Object.assign(c,{image,source})
}

const verifiedShikimoriPortraits=new Map([
 ['rias-gremory',[50389,'50389-rias-gremory','11b5611d7c4731611dbbebcf405806d8']],
 ['akari-watanabe',[180599,'180599-akari-watanabe','be2eb2083b5925e68b681b3bce50e25e']],
 ['yoruichi-shihoin',[908,'908-yoruichi-shihouin','186353568ad3ecb67717bbf3bfab7a49']],
 ['riruka-dokugamine',[39609,'39609-riruka-dokugamine','0a6b5af8a6d53799428d7536017670da']],
 ['ken-kaneki',[87275,'87275-ken-kaneki','43a73d953b9cd56be70377d560bb7acf']],
 ['sasaki-haise',[115167,'z115167-haise-sasaki','d0d80c997098d968886b29c69f6eb689']],
 ['character-19df1mc',[81931,'81931-fubuki','58053e53748d93b4b76d8c5ade1f719f']],
 ['character-8ke6dr',[84681,'84681-yukine','c8f505e28dd33cd441f7dcd8d7970ee1']],
 ['character-mxw4nn',[93711,'93711-bishamon','f7f1b5e46a300662b4f1c5821f0a1ce9']],
 ['character-17ec1l5',[92855,'92855-daikoku','20afaa8d78e1f01f397f4756bcff1212']],
 ['character-1od9ndp',[92851,'92851-kofuku','a1e09a9fa61d55bf054676e473714a5f']],
 ['character-jellhx',[82525,'82525-shiro','9f7f8f3d66d670d7cd30461bf083f6fe']],
 ['character-nsslug',[18770,'18770-taiga-kagami','6c928fd65813ab5953db4a7b719f7c62']],
 ['character-47hga2',[36976,'z36976-atsushi-murasakibara','880046c0b298a34622d9907d10b9baae']],
 ['character-jqt8ps',[36820,'36820-daiki-aomine','d166f031b4bb671238504cf29e09e8f3']],
 ['character-9mafwt',[22252,'22252-rinnosuke-mitobe','b45a707ca922c6e2ee6a4b2eae37d399']],
 ['character-4a1xwa',[21332,'21332-ryouta-kise','10b38e0184f574a08c1e4c68aeccdf6c']],
 ['character-1i64lqc',[42038,'42038-seijuurou-akashi','d7a5d7b525c83834826918d1ea973592']],
 ['character-tkvm0d',[22253,'22253-shintarou-midorima','36ee00a8f355f74a84d4f7ff3b8cca09']],
 ['character-qb4opx',[42809,'42809-shoichi-imayoshi','cf81904f1ae3e7cd577bf7bd18e66db2']],
 ['character-mkzz6d',[22251,'22251-shun-izuki','1650e92b9e92276d739177ad11d798d9']],
 ['character-1z0ue3e',[45975,'45975-teppei-kiyoshi','01732d4fceba9260b8a9e6799dd43941']],
 ['character-vle1pv',[42804,'42804-yukio-kasamatsu','b8dbc1fbdc993f70ed26e0fd98419046']],
 ['character-1nsr330',[183,'183-ayumu-kasuga','57c2040f1984fd256e6c652effd52096']],
 ['character-d36gsx',[2376,'2376-leeron-littner','3f4d4c998bbaff636a24f1dda207f0af']],
 ['character-1pkz61h',[3434,'3434-kittan-bachika','aad5ed1aa4ca95c503c61639d13db52d']],
 ['character-1v0ck27',[179400,'179400-courier','07cb59738d9f46cc783bf092ed348b78']],
 ['character-zul42b',[143759,'143759-niino','3e7e11b7ffc3bbdea27408375a07b948']],
])

function applyPortraits(characters,localPortraits){
 for(const c of characters){
  const confirmed=verifiedShikimoriPortraits.get(c.id)
  if(confirmed){
   const [id,slug,poster]=confirmed
   c.image='https://shikimori.io/uploads/poster/characters/'+id+'/main_alt-'+poster+'.jpeg'
   c.portraitSource='https://shikimori.io/characters/'+slug
  }
  const reviewed=reviewedPortraits.get(c.id)
  if(reviewed&&(!c.image||c.id==='character-1ps8idy')){
   const [slug,asset]=reviewed
   c.image='https://shikimori.io/uploads/poster/characters/'+asset
   c.portraitSource='https://shikimori.io/characters/'+slug
  }
  if(Object.hasOwn(localPortraits,c.id)){
   c.gallery=localPortraits[c.id]
   c.image=c.gallery[0].image
  }else if(Object.hasOwn(mirroredPortraits,c.image)){
   c.image=mirroredPortraits[c.image]
   const alternate=extraPortraits[c.id]
   if(alternate){
    const [slug,url]=alternate
    c.gallery=[{image:mirroredPortraits[url],source:'https://shikimori.io/characters/'+slug},{image:c.image,source:c.portraitSource||c.source}]
    c.image=c.gallery[0].image
    c.portraitSource=c.gallery[0].source
   }
  }
 }
 for(const c of characters){
  if(c.image||!sharedProfiles.has(c.id))continue
  const primary=characters.find(x=>x.id===sharedProfiles.get(c.id))
  if(primary?.image){
   c.image=primary.image
   if(primary.gallery)c.gallery=primary.gallery
   c.portraitSource=primary.portraitSource||primary.source
  }
 }
}

function photo(c,first){
 const name=escapeText(c.name),initial=escapeText(c.name[0])
 if(!c.image)return `<span class="portrait" aria-hidden="true"><span class="initial">${initial}</span></span>`
 return `<span class="portrait"><img alt="Портрет — ${name}" loading="${first?'eager':'lazy'}" decoding="async" referrerpolicy="no-referrer" src="${escapeText(c.image)}" onerror="backupPortrait(this)"><span hidden class="initial">${initial}</span></span>`
}
const backupCache=new Map()
let queue=Promise.resolve()
async function backupPortrait(img){
 img.onerror=null
 img.hidden=true
 img.nextElementSibling.hidden=false
 const id=img.src.match(/poster\/characters\/(\d+)\//)?.[1]
 if(!id||!navigator.onLine)return
 if(!backupCache.has(id)){
  const task=queue.then(async()=>{
   if(!img.isConnected){backupCache.delete(id);return}
   const r=await fetch('https://api.jikan.moe/v4/characters/'+id,{referrerPolicy:'no-referrer',signal:AbortSignal.timeout(6000)})
   if(!r.ok)return
   const {data}=await r.json(),url=data?.images?.jpg?.image_url
   if(String(data?.mal_id)===id&&url?.startsWith('https://cdn.myanimelist.net/images/characters/'))return url
  }).catch(()=>null)
  backupCache.set(id,task)
  queue=task.then(()=>new Promise(resolve=>setTimeout(resolve,1050)))
 }
 const src=await backupCache.get(id)
 if(!src||!img.isConnected)return
 img.onload=()=>{
  img.hidden=false
  img.nextElementSibling.hidden=true
  const creditBlock=img.closest('details')?.querySelector('.credit')
  const imageLink=creditBlock?.querySelector('[data-portrait-link]')
  const sourceLink=creditBlock?.querySelector('[data-portrait-source]')
  if(imageLink)imageLink.href=src
  if(sourceLink){
   sourceLink.href='https://myanimelist.net/character/'+id
   sourceLink.textContent='MyAnimeList'
  }
 }
 img.src=src
}
function credit(c){
 const source=c.gallery?.[0]?.source||c.portraitSource||c.source
 if(!source&&!c.image)return '<small class="credit">Источник уточняется</small>'
 const site=source?new URL(source).hostname.replace(/^www\./,''):''
 const label=({'shikimori.io':'Shikimori','imdb.com':'IMDb','ngnl.jp':'No Game No Life','animeclick.it':'AnimeClick'})[site]||site
 const link=(url,text,data='')=>`<a ${data} href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${escapeText(text)}</a>`
 const links=[]
 if(c.image)links.push(link(c.image,'Открыть портрет','data-portrait-link'))
 if(source)links.push(link(source,c.image?label:'Найти портрет и описание','data-portrait-source'))
 if(c.canonLabel&&c.source&&c.source!==source)links.push(link(c.source,'Первоисточник'))
 return `<div class="credit">${links.join(' · ')}</div>`
}

function portraitGallery(c,index){
 const images=c.gallery||[]
 if(!images.length)return ''
 const first=images[0]
 const controls=images.length>1?`<div class="portraitNav">
  <button type="button" class="outline" data-gallery-step="-1" aria-label="Предыдущий кадр">‹</button>
  <span data-gallery-position aria-live="polite">1 из ${images.length}</span>
  <button type="button" class="outline" data-gallery-step="1" aria-label="Следующий кадр">›</button>
 </div>`:''
 return `<figure class="portraitGallery" data-gallery="${index}" data-frame="0">
  <img src="${escapeText(first.image)}" alt="${escapeText(c.name)}" loading="lazy" decoding="async">
  ${controls}
  <figcaption><a data-gallery-source${first.source?' href="'+escapeText(first.source)+'"':' hidden'} target="_blank" rel="noopener noreferrer">Источник кадра</a></figcaption>
 </figure>`
}

function movePortraitGallery(button,shown){
 const gallery=button.closest('[data-gallery]')
 const c=shown[Number(gallery.dataset.gallery)]
 const frames=c.gallery
 const index=(Number(gallery.dataset.frame)+Number(button.dataset.galleryStep)+frames.length)%frames.length
 const frame=frames[index],link=gallery.querySelector('[data-gallery-source]')
 gallery.dataset.frame=index
 gallery.querySelector('img').src=frame.image
 gallery.querySelector('[data-gallery-position]').textContent=(index+1)+' из '+frames.length
 link.hidden=!frame.source
 if(frame.source)link.href=frame.source
 else link.removeAttribute('href')
}
