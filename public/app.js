// =====================================================================
//  НАСТРОЙКИ САЙТА — всё, что меняется, собрано здесь.
// =====================================================================

// Имя или псевдоним (показывается в меню и внизу). Пусто — не показывается.
const SITE_NAME = '';

// Контакты. Пустые не показываются.
const CONTACTS = {
  telegram: '',   // например 'https://t.me/username'
  instagram: '',  // например 'https://instagram.com/username'
  email: '',      // например 'name@mail.ru'
};

// Работы. Порядок здесь = порядок на сайте.
const WORKS = [
  {
    type: "photo",
    title: "Кинематографичные фотосессии",
    category: "Реальная съёмка, без AI",
    albumTitle: "Кинематографичные офлайн-фотосессии",
    description: "Настоящие фотосессии, без искусственного интеллекта. Если хотите почувствовать себя героиней кино не только на экране, но и в жизни, проведём для вас красивую киношную съёмку: живые эмоции, движение, свет и атмосфера фильма.",
    cover: "/works/lilya/lilya-09.jpg",
    coverPosition: "center 35%",
    photos: [
      [
        "/works/liza/liza-02.jpg",
        "Лиза, чёрно-белый портрет на улице"
      ],
      [
        "/works/liza/liza-01.jpg",
        "Лиза в коричневом платье, вечерний кадр"
      ],
      [
        "/works/liza/liza-03.jpg",
        "Лиза в кожаном тренче на мощёной улице"
      ],
      [
        "/works/lilya/lilya-01.jpg",
        "Лиля в красном платье у старой двери"
      ],
      [
        "/works/lilya/lilya-02.jpg",
        "Лиля в белом платье вечером"
      ],
      [
        "/works/lilya/lilya-03.jpg",
        "Лиля в белом платье и тёмных очках на улице"
      ],
      [
        "/works/lilya/lilya-04.jpg",
        "Лиля в красном платье сидит у двери"
      ],
      [
        "/works/lilya/lilya-05.jpg",
        "Лиля в красном платье с открытой спиной"
      ],
      [
        "/works/lilya/lilya-06.jpg",
        "Лиля в красном платье у стены с плющом"
      ],
      [
        "/works/lilya/lilya-07.jpg",
        "Лиля в красном платье на деревянном настиле"
      ],
      [
        "/works/lilya/lilya-08.jpg",
        "Лиля оглядывается через плечо у фонаря"
      ],
      [
        "/works/lilya/lilya-09.jpg",
        "Лиля в профиль в зелёной оранжерее"
      ],
      [
        "/works/lilya/lilya-10.jpg",
        "Лиля в красном платье на фоне красного здания"
      ],
      [
        "/works/anastasia/anastasia-01.jpg",
        "Анастасия в тёмных очках на карусели"
      ],
      [
        "/works/anastasia/anastasia-02.jpg",
        "Анастасия у ограды карусели"
      ],
      [
        "/works/anastasia/anastasia-03.jpg",
        "Анастасия улыбается на ступенях в лучах солнца"
      ],
      [
        "/works/anastasia/anastasia-04.jpg",
        "Анастасия сидит на ступенях в высоких сапогах"
      ],
      [
        "/works/studio/studio-01.jpg",
        "Девушка с длинными волнистыми волосами в белом корсете улыбается у зеркала"
      ],
      [
        "/works/studio/studio-02.jpg",
        "Девушка в белом корсете смотрит в сторону, тёплый свет"
      ],
      [
        "/works/studio/studio-03.jpg",
        "Девушка в белом корсете у зеркала в гримёрке"
      ],
      [
        "/works/studio/studio-04.jpg",
        "Портрет девушки с пышными локонами в мягкой тени"
      ],
      [
        "/works/street/street-02.jpg",
        "Девушка в сером пальто и бордовых колготках переходит улицу в старом центре"
      ],
      [
        "/works/street/street-01.jpg",
        "Чёрно-белый кадр: девушка в тёмных очках с телефоном и карандашом для губ"
      ],
      [
        "/works/street/street-03.jpg",
        "Блондинка в пальто в полоску сидит на деревянном настиле, подперев голову рукой"
      ],
      [
        "/works/street/street-04.jpg",
        "Блондинка в профиль на фоне красного здания с колоннами, солнце в кадре"
      ],
      [
        "/works/street/street-05.jpg",
        "Блондинка в солнечных очках и пальто сидит на карусели"
      ],
      [
        "/works/studio/studio-05.jpg",
        "Брюнетка в белом топе с жемчугом в студии, дымчатый фон"
      ],
      [
        "/works/studio/studio-06.jpg",
        "Брюнетка в белом с жемчугом сидит на стуле между студийными светильниками"
      ],
      [
        "/works/studio/studio-07.jpg",
        "Брюнетка в белом с жемчугом у стены в синем свете"
      ]
    ]
  },
  {
    type: "photo",
    title: "Фотосессии 2021",
    category: "Реальная съёмка, без AI",
    albumTitle: "Фотосессии 2021 года",
    cover: "/works/old2021/old-04.jpg",
    coverPosition: "center 30%",
    photos: [
      [
        "/works/old2021/old-04.jpg",
        "Девушка в белом платье с жемчугом и белых крыльях в контровом свете в саду"
      ],
      [
        "/works/old2021/old-03.jpg",
        "Девушка с длинными волосами и белыми крыльями в солнечных бликах"
      ],
      [
        "/works/old2021/old-01.jpg",
        "Профиль девушки в тёплом свете на тёмном фоне, белые перья"
      ],
      [
        "/works/old2021/old-02.jpg",
        "Девушка в белой рубашке с рукой за головой, тёмный фон и перья"
      ],
      [
        "/works/old2021/old-15.jpg",
        "Блондинка с пучком в белых крыльях оглядывается через плечо"
      ],
      [
        "/works/old2021/old-16.jpg",
        "Блондинка в больших белых крыльях на траве в закатном свете"
      ],
      [
        "/works/old2021/old-17.jpg",
        "Блондинка в белых крыльях в профиль на зелёном фоне"
      ],
      [
        "/works/old2021/old-21.jpg",
        "Рыжая девушка с длинными волосами улыбается, белые крылья"
      ],
      [
        "/works/old2021/old-24.jpg",
        "Портрет рыжей девушки с рукой у виска в тёплом свете"
      ],
      [
        "/works/old2021/old-20.jpg",
        "Рыжая девушка в белых крыльях у дерева, кружевное бельё"
      ],
      [
        "/works/old2021/old-23.jpg",
        "Рыжая девушка в белых крыльях, волосы закрывают грудь"
      ],
      [
        "/works/old2021/old-18.jpg",
        "Рыжая девушка с закрытыми глазами прикрывает грудь руками"
      ],
      [
        "/works/old2021/old-22.jpg",
        "Крупный портрет с закрытыми глазами и блестящими тенями"
      ],
      [
        "/works/old2021/old-19.jpg",
        "Рыжая девушка рядом с белым крылом смотрит в камеру"
      ],
      [
        "/works/old2021/old-05.jpg",
        "Рыжая девушка в джинсовых шортах на мотоцикле у окна в тёплом свете"
      ],
      [
        "/works/old2021/old-06.jpg",
        "Чёрно-белый кадр: девушка на мотоцикле у окна улыбается"
      ],
      [
        "/works/old2021/old-07.jpg",
        "Чёрно-белый портрет девушки в кожаной куртке под рулём мотоцикла"
      ],
      [
        "/works/old2021/old-14.jpg",
        "Улыбающаяся брюнетка в чёрном топе в солнечном свете"
      ],
      [
        "/works/old2021/old-11.jpg",
        "Брюнетка в кожаной куртке сидит на корточках у воды, фиолетовый закат"
      ],
      [
        "/works/old2021/old-10.jpg",
        "Брюнетка в кожаной куртке смеётся на пляжном шезлонге"
      ],
      [
        "/works/old2021/old-08.jpg",
        "Девушка лежит на шезлонге, вид сверху, фиолетовый закат"
      ],
      [
        "/works/old2021/old-09.jpg",
        "Ноги в ботинках на фоне воды и песка, фиолетовый закат"
      ],
      [
        "/works/old2021/old-13.jpg",
        "Невеста в кружевном платье бежит по траве, жених позади"
      ],
      [
        "/works/old2021/old-12.jpg",
        "Жених обнимает невесту, фата развевается"
      ]
    ]
  },
  {
    type: "film",
    title: "AI-фильм",
    category: "AI-фильм",
    youtube: "Z5zKXZOUIFE",
    instagram: "https://www.instagram.com/reel/DdUmnLasJSD/"
  },
  {
    type: "neuro",
    title: "Оксимирон",
    category: "AI · Нейрофотосессия",
    albumTitle: "Оксимирон — нейрофотосессия",
    cover: "/works/neuro/neuro-30.jpg",
    coverPosition: "center 25%",
    photos: [
      [
        "/works/neuro/neuro-30.jpg",
        "Нейрофотосессия: мужчина в куртке ночью в дымке и бликах света"
      ],
      [
        "/works/neuro/neuro-29.jpg",
        "Нейрофотосессия: портрет через стекло у кирпичной стены"
      ],
      [
        "/works/neuro/neuro-28.jpg",
        "Нейрофотосессия: портрет через пыльное стекло с бликом"
      ],
      [
        "/works/neuro/neuro-32.jpg",
        "Нейрофотосессия: мужчина в серой куртке у ночного магазина"
      ],
      [
        "/works/neuro/neuro-31.jpg",
        "Нейрофотосессия: мужчина в чёрном костюме сидит на бордюре днём"
      ],
      [
        "/works/neuro/neuro-45.jpg",
        "Нейрофотосессия: мужчина в профиль у микрофона на сцене в лучах прожекторов"
      ],
      [
        "/works/neuro/neuro-44.jpg",
        "Нейрофотосессия: мужчина в пальто на сцене под прожектором после концерта"
      ],
      [
        "/works/neuro/neuro-43.jpg",
        "Нейрофотосессия: мужчина у микрофона, двойная экспозиция с пустым залом"
      ],
      [
        "/works/neuro/neuro-46.jpg",
        "Нейрофотосессия: мужчина в чёрном пальто с микрофоном на солнечной улице"
      ],
      [
        "/works/neuro/neuro-48.jpg",
        "Нейрофотосессия: чёрно-белый портрет, двойная экспозиция анфас и профиль в дыму"
      ],
      [
        "/works/neuro/neuro-50.jpg",
        "Нейрофотосессия: мужчина в пальто в мраморном зале под лучом света с люстры"
      ],
      [
        "/works/neuro/neuro-51.jpg",
        "Нейрофотосессия: мужчина в чёрном пальто у мраморного саркофага за ограждением"
      ],
      [
        "/works/neuro/neuro-49.jpg",
        "Нейрофотосессия: портрет на сером фоне и кадр в красном мраморном зале"
      ],
      [
        "/works/neuro/neuro-47.jpg",
        "Нейрофотосессия: мужчина с микрофоном под водой в лучах света"
      ]
    ]
  },
  {
    type: "neuro",
    title: "Миронова",
    category: "AI · Нейрофотосессия",
    albumTitle: "Миронова — нейрофотосессия",
    cover: "/works/neuro/neuro-39.jpg",
    coverPosition: "center 25%",
    photos: [
      [
        "/works/neuro/neuro-39.jpg",
        "Девушка верхом на белой корове, позади люди с фонарями, ночь"
      ],
      [
        "/works/neuro/neuro-38.jpg",
        "Девушка сидит на мокром асфальте перед белой коровой в лучах фонарей"
      ],
      [
        "/works/neuro/neuro-40.jpg",
        "Девушка в белой рубашке на белой корове под прожекторами"
      ],
      [
        "/works/neuro/neuro-41.jpg",
        "Девушка в белой рубашке рядом с белой лошадью ночью"
      ],
      [
        "/works/neuro/neuro-42.jpg",
        "Девушка в белом халате прислонилась к лежащей белой корове"
      ],
      [
        "/works/neuro/neuro-57.jpg",
        "Миронова с белой коровой ночью, рука на её голове, зелёный свет"
      ],
      [
        "/works/neuro/neuro-58.jpg",
        "Миронова в белом пальто у белой коровы, прожекторы"
      ],
      [
        "/works/neuro/neuro-59.jpg",
        "Миронова в белом пальто опирается на корову, туман и прожекторы"
      ],
      [
        "/works/neuro/neuro-60.jpg",
        "Миронова в белом халате у коровы, позади люди с телефонами"
      ],
      [
        "/works/neuro/neuro-61.jpg",
        "Миронова в белой шубе сидит у бока коровы, лучи прожекторов"
      ],
      [
        "/works/neuro/neuro-62.jpg",
        "Миронова в пятнистой накидке рядом с белой коровой ночью"
      ],
      [
        "/works/neuro/neuro-63.jpg",
        "Миронова в фактурном белом пальто, рука на голове коровы"
      ],
      [
        "/works/neuro/neuro-64.jpg",
        "Миронова в белом халате, портрет рядом с коровой"
      ],
      [
        "/works/neuro/neuro-65.jpg",
        "Миронова в белой шубе под коровой, позади люди и фонарь"
      ],
      [
        "/works/neuro/neuro-66.jpg",
        "Миронова в белой шубе сидит перед коровой"
      ],
      [
        "/works/neuro/neuro-67.jpg",
        "Миронова в белой шубе на мокром асфальте рядом с коровой"
      ],
      [
        "/works/neuro/neuro-68.jpg",
        "Миронова лежит на белом быке, позади стога сена"
      ],
      [
        "/works/neuro/neuro-69.jpg",
        "Миронова в белом халате сидит на быке, вспышки камер"
      ],
      [
        "/works/neuro/neuro-70.jpg",
        "Миронова в белом халате лежит на корове"
      ],
      [
        "/works/neuro/neuro-71.jpg",
        "Миронова в белом пальто сидит на пятнистой корове"
      ],
      [
        "/works/neuro/neuro-72.jpg",
        "Миронова портрет с белой коровой в зелёных лучах"
      ]
    ]
  },
  {
    type: "neuro",
    title: "Нейрофотосессия",
    category: "AI · Нейрофотосессия",
    albumTitle: "Нейрофотосессия",
    cover: "/works/neuro/neuro-55.jpg",
    coverPosition: "center 25%",
    photos: [
      [
        "/works/neuro/neuro-55.jpg",
        "Девушка с розовыми волосами замахивается ракеткой, мяч в воздухе"
      ],
      [
        "/works/neuro/neuro-52.jpg",
        "Девушка с розовыми волосами в кепке с ракеткой у сетки в контровом свете"
      ],
      [
        "/works/neuro/neuro-53.jpg",
        "Девушка с розовыми волосами красит губы на полу ванной комнаты, плёночный кадр"
      ],
      [
        "/works/neuro/neuro-56.jpg",
        "Девушка в белом пальто прислонилась к белому льву ночью"
      ],
      [
        "/works/neuro/neuro-54.jpg",
        "Портрет девушки, лицо наполовину скрыто теннисной ракеткой"
      ],
      [
        "/works/neuro/neuro-02.jpg",
        "Девушка в белом костюме спускается по трапу частного самолёта"
      ],
      [
        "/works/neuro/neuro-05.jpg",
        "Девушка с розовыми волосами в чёрной маске кошки"
      ],
      [
        "/works/neuro/neuro-09.jpg",
        "Девушка в образе женщины-кошки на крыше над Парижем"
      ],
      [
        "/works/neuro/neuro-08.jpg",
        "Девушка в маске кошки тянется вдоль парапета на крыше"
      ],
      [
        "/works/neuro/neuro-01.jpg",
        "Девушка с розовыми волосами в гримёрке со стилистами"
      ],
      [
        "/works/neuro/neuro-03.jpg",
        "Девушка с белыми крыльями ангела, плёночный кадр"
      ],
      [
        "/works/neuro/neuro-04.jpg",
        "Девушка пьёт чай за завтраком рядом с жирафом"
      ],
      [
        "/works/neuro/neuro-06.jpg",
        "Девушка в кожаном пиджаке и красных туфлях на улице Нью-Йорка"
      ],
      [
        "/works/neuro/neuro-07.jpg",
        "Девушка с украшениями прикуривает от спички, тёплый свет"
      ]
    ]
  },
  {
    type: "neuro",
    title: "Нейрофотосессия «Адам»",
    category: "AI · Нейрофотосессия",
    albumTitle: "Нейрофотосессия «Адам»",
    cover: "/works/neuro/neuro-15.jpg",
    coverPosition: "center 25%",
    photos: [
      [
        "/works/neuro/neuro-15.jpg",
        "Нейрофотосессия «Адам»: Мужчина в длинном коричневом пальто на улице в утреннем тумане"
      ],
      [
        "/works/neuro/neuro-12.jpg",
        "Нейрофотосессия «Адам»: Мужчина в коричневом пальто с дорожной сумкой на парижской улице"
      ],
      [
        "/works/neuro/neuro-14.jpg",
        "Нейрофотосессия «Адам»: Мужчина в пальто с сумкой в саванне, позади гепарды"
      ],
      [
        "/works/neuro/neuro-13.jpg",
        "Нейрофотосессия «Адам»: Мужчина в пальто с сумкой на тротуаре, съёмка сверху"
      ],
      [
        "/works/neuro/neuro-17.jpg",
        "Нейрофотосессия «Адам»: Баскетболист в белой форме висит на кольце на фоне небоскрёбов"
      ],
      [
        "/works/neuro/neuro-16.jpg",
        "Нейрофотосессия «Адам»: Баскетболист в красной форме оглядывается на уличной площадке"
      ]
    ]
  },
  {
    type: "neuro",
    title: "Юлия Волкова",
    category: "AI · Нейрофотосессия",
    albumTitle: "Юлия Волкова — нейрофотосессия",
    cover: "/works/neuro/neuro-22.jpg",
    coverPosition: "center 25%",
    photos: [
      [
        "/works/neuro/neuro-22.jpg",
        "Брюнетка в меховой накидке на барном стуле в тёплом ретро-баре"
      ],
      [
        "/works/neuro/neuro-21.jpg",
        "Брюнетка в шубе и длинном платье у барной стойки"
      ],
      [
        "/works/neuro/neuro-20.jpg",
        "Брюнетка в меховой накидке сидит на белом подиуме, студия"
      ],
      [
        "/works/neuro/neuro-19.jpg",
        "Брюнетка в меховой накидке на корточках, студийный кадр"
      ],
      [
        "/works/neuro/neuro-18.jpg",
        "Брюнетка в меховой куртке сидит на бордюре ночью, вспышка"
      ]
    ]
  },
  {
    type: "neuro",
    title: "Нейрофотосессия для беременных",
    category: "AI · Беременность",
    albumTitle: "Нейрофотосессия для беременных",
    description: "Нейрофотосессия порадует вас в самый уязвимый момент, когда нет ни сил, ни желания на съёмку. Она намного дешевле обычной фотосессии, а для неё не нужно даже вставать с кровати. Снимем в любом стиле: исполним любую вашу идею.",
    cover: "/works/neuro/neuro-27.jpg",
    coverPosition: "center 25%",
    photos: [
      [
        "/works/neuro/neuro-27.jpg",
        "Беременная девушка в кремовом платье в поле на закате"
      ],
      [
        "/works/neuro/neuro-26.jpg",
        "Силуэт беременной девушки в длинном платье против солнца"
      ],
      [
        "/works/neuro/neuro-25.jpg",
        "Беременная девушка в кроп-топе и юбке в высокой траве"
      ],
      [
        "/works/neuro/neuro-23.jpg",
        "Беременная девушка в кремовом костюме идёт по полю"
      ],
      [
        "/works/neuro/neuro-24.jpg",
        "Девушка в кремовом платье кружится в поле, волосы на ветру"
      ],
      [
        "/works/neuro/neuro-35.jpg",
        "Чёрно-белый кадр: беременная блондинка в джинсах с поднятой рукой в поле"
      ],
      [
        "/works/neuro/neuro-33.jpg",
        "Чёрно-белый кадр: беременная блондинка в кружевном платье, платке и очках"
      ],
      [
        "/works/neuro/neuro-34.jpg",
        "Чёрно-белый кадр: беременная блондинка в высокой траве на фоне облаков"
      ],
      [
        "/works/neuro/neuro-36.jpg",
        "Беременная шатенка в бежевом платье оглядывается в поле на закате"
      ],
      [
        "/works/neuro/neuro-37.jpg",
        "Беременная шатенка в профиль идёт по полю, волосы на ветру"
      ]
    ]
  },
  {
    type: "brand",
    title: "Бренд одежды Per mè",
    category: "Для брендов",
    albumTitle: "Фотосессия для бренда одежды Per mè",
    cover: "/works/brand-clothing/brand-03.jpg",
    coverPosition: "center 25%",
    photos: [
      [
        "/works/brand-clothing/brand-03.jpg",
        "Модель в полосатом льняном костюме в белой арке на фоне моря"
      ],
      [
        "/works/brand-clothing/brand-04.jpg",
        "Модель в полосатой рубашке на белой террасе у моря"
      ],
      [
        "/works/brand-clothing/brand-01.jpg",
        "Модель в полосатом костюме идёт по камням мимо старых лодок"
      ],
      [
        "/works/brand-clothing/brand-02.jpg",
        "Модель в полосатом костюме у лодок на каменистом берегу"
      ]
    ]
  },
  {
    type: "model",
    title: "Модель, созданная с нуля",
    category: "AI-модель",
    albumTitle: "AI-модель, созданная с нуля",
    cover: "/works/model/model-05.jpg",
    coverPosition: "center 30%",
    photos: [
      [
        "/works/model/model-05.jpg",
        "Модель рядом с белой лошадью на фоне голубого неба"
      ],
      [
        "/works/model/model-01.jpg",
        "Модель в белой футболке у белой лошади на пляже"
      ],
      [
        "/works/model/model-02.jpg",
        "Профиль модели рядом с мордой лошади"
      ],
      [
        "/works/model/model-03.jpg",
        "Белая лошадь у моря, на переднем плане волосы модели"
      ],
      [
        "/works/model/model-04.jpg",
        "Модель и лошадь со спины смотрят на море"
      ]
    ]
  },
  {
    type: "filmprep",
    filter: "film",
    title: "Подготовка сцен для коммерческого ролика",
    category: "Кадры для AI-ролика",
    albumTitle: "Создание коммерческого ролика — подготовка сцен",
    cover: "/works/commercial/commercial-05.jpg",
    coverPosition: "center 30%",
    photos: [
      [
        "/works/commercial/commercial-05.jpg",
        "Большая семья радуется у новогодней ёлки, подарки и красные куртки"
      ],
      [
        "/works/commercial/commercial-02.jpg",
        "Отец и сын смеются у наряженной ёлки"
      ],
      [
        "/works/commercial/commercial-01.jpg",
        "Пожилой мужчина укутывает жену шарфом у новогодней ёлки"
      ],
      [
        "/works/commercial/commercial-04.jpg",
        "Девушка помогает девочке надеть сапоги в яркой прихожей"
      ],
      [
        "/works/commercial/commercial-03.jpg",
        "Девушка с ноутбуком в такси, за окном новогодняя улица"
      ]
    ]
  },
  {
    type: "filmprep",
    filter: "film",
    title: "Подготовка к нейрофильму «Мистер и миссис Смит»",
    category: "Кадры для AI-фильма",
    albumTitle: "Подготовка к нейрофильму «Мистер и миссис Смит» — Кодион и Анастасия Аникина",
    description: "Кодион и Анастасия Аникина",
    cover: "/works/film-prep/film-prep-05.jpg",
    coverPosition: "center 40%",
    photos: [
      [
        "/works/film-prep/film-prep-05.jpg",
        "Мужчина в белой рубашке целится в дымной кухне, кинокадр"
      ],
      [
        "/works/film-prep/film-prep-01.jpg",
        "Девушка в чёрном платье целится из пистолета в коридоре"
      ],
      [
        "/works/film-prep/film-prep-03.jpg",
        "Девушка в чёрном платье с широким ремнём целится у окна"
      ],
      [
        "/works/film-prep/film-prep-02.jpg",
        "Девушка в кожаной куртке целится в полутёмной комнате"
      ],
      [
        "/works/film-prep/film-prep-04.jpg",
        "Девушка в металлическом топе целится у входа ночью"
      ]
    ]
  },
  {
    type: "filmprep",
    filter: "film",
    title: "Подготовка к нейрофильму №2",
    category: "Кадры для AI-фильма",
    albumTitle: "Подготовка к нейрофильму №2",
    cover: "/works/film-prep/film-prep-18.jpg",
    coverPosition: "center 30%",
    photos: [
      [
        "/works/film-prep/film-prep-18.jpg",
        "Блондинка в очках и юбке-карандаш на заводской площадке в сумерках"
      ],
      [
        "/works/film-prep/film-prep-16.jpg",
        "Блондинка в очках в профиль, ночной кинокадр"
      ],
      [
        "/works/film-prep/film-prep-17.jpg",
        "Блондинка в очках и чёрной куртке смотрит вверх, ночь"
      ],
      [
        "/works/film-prep/film-prep-19.jpg",
        "Блондинка в очках у перил на фоне резервуара с водой"
      ]
    ]
  },
  {
    type: "filmprep",
    filter: "film",
    title: "Подготовка к клипу",
    category: "Кадры для AI-клипа",
    albumTitle: "Подготовка к нейроклипу",
    cover: "/works/film-prep/film-prep-06.jpg",
    coverPosition: "center 55%",
    photos: [
      [
        "/works/film-prep/film-prep-06.jpg",
        "Пара в белой лодке среди лебедей в затопленном лесу"
      ],
      [
        "/works/film-prep/film-prep-11.jpg",
        "Мужчина гребёт в лодке среди лебедей и высоких деревьев"
      ],
      [
        "/works/film-prep/film-prep-07.jpg",
        "Девушка в белом платье с чемоданами у ретро-машины, вид с балкона"
      ],
      [
        "/works/film-prep/film-prep-08.jpg",
        "Блондинка в сером платье идёт под дождём по деревянному мосту"
      ],
      [
        "/works/film-prep/film-prep-12.jpg",
        "Девушка в красном купальнике бежит к волнам среди чаек"
      ],
      [
        "/works/film-prep/film-prep-13.jpg",
        "Блондинка в коричневом пальто на ночной улице"
      ],
      [
        "/works/film-prep/film-prep-14.jpg",
        "Блондинка в красном платье на колесе обозрения ночью"
      ],
      [
        "/works/film-prep/film-prep-15.jpg",
        "Мужчина в кепке и куртке стоит посреди ночной улицы"
      ],
      [
        "/works/film-prep/film-prep-09.jpg",
        "Пожилая дама с локонами в кресле у окна"
      ],
      [
        "/works/film-prep/film-prep-10.jpg",
        "Седой мужчина читает книгу в кресле в старинной гостиной"
      ]
    ]
  },
  {
    type: "prep",
    title: "Подготовка к нейровидео",
    category: "AI-генерации",
    albumTitle: "Подготовка к нейровидео",
    cover: "/works/prep/prep-03.jpg",
    coverPosition: "center 30%",
    photos: [
      [
        "/works/prep/prep-03.jpg",
        "Мужчина с четырёх ракурсов: анфас, вполоборота, профиль, взгляд вниз"
      ],
      [
        "/works/prep/prep-01.jpg",
        "Портрет улыбающегося мужчины на светлом фоне"
      ],
      [
        "/works/prep/prep-02.jpg",
        "Портрет улыбающейся девушки-блондинки на светлом фоне"
      ],
      [
        "/works/prep/prep-07.jpg",
        "Портрет девушки с розовыми волосами на светлом фоне"
      ],
      [
        "/works/prep/prep-09.jpg",
        "Девушка с восьми ракурсов: портреты и в полный рост в чёрном образе"
      ],
      [
        "/works/prep/prep-10.jpg",
        "Девушка без макияжа с трёх ракурсов: анфас, 3/4, профиль"
      ],
      [
        "/works/prep/prep-04.jpg",
        "Девочка с пяти ракурсов: портрет, в полный рост, профиль, 3/4, вид сбоку"
      ],
      [
        "/works/prep/prep-06.jpg",
        "Портрет девочки в бежевой рубашке"
      ],
      [
        "/works/prep/prep-05.jpg",
        "Профиль девочки в бежевой рубашке"
      ],
      [
        "/works/prep/prep-08.jpg",
        "Девочка в бежевой рубашке в полный рост"
      ]
    ]
  },
  {
    type: "multiverse",
    title: "Мультивселенная",
    category: "AI · Мультивселенная",
    albumTitle: "Мультивселенная",
    cover: "/works/multiverse/multiverse-02.jpg",
    coverPosition: "center 35%",
    photos: [
      [
        "/works/multiverse/multiverse-02.jpg",
        "Пара с собакой убегает от лесных чудищ, мультяшный стиль"
      ],
      [
        "/works/multiverse/multiverse-11.jpg",
        "Пара с собакой в готическом особняке"
      ],
      [
        "/works/multiverse/multiverse-13.jpg",
        "Пара гуляет по тропической улице, собака в образе инопланетного зверька"
      ],
      [
        "/works/multiverse/multiverse-10.jpg",
        "Пара с собакой готовит на кухне, стиль компьютерной игры"
      ],
      [
        "/works/multiverse/multiverse-12.jpg",
        "Пара в школьной форме волшебников с собакой на руках"
      ],
      [
        "/works/multiverse/multiverse-01.jpg",
        "Пара и собака в образе мультяшных машин на дороге в пустыне"
      ],
      [
        "/works/multiverse/multiverse-03.jpg",
        "Пара с собакой читает книгу на волшебной поляне"
      ],
      [
        "/works/multiverse/multiverse-04.jpg",
        "Пара с собакой в баре, жёлтый мультяшный стиль"
      ],
      [
        "/works/multiverse/multiverse-09.jpg",
        "Пара в походной одежде убегает от лесных чудищ"
      ],
      [
        "/works/multiverse/multiverse-05.jpg",
        "Пара читает книгу на сказочной поляне с радугой"
      ],
      [
        "/works/multiverse/multiverse-06.jpg",
        "Пара в заснеженном мультяшном городке"
      ],
      [
        "/works/multiverse/multiverse-07.jpg",
        "Пара синих сказочных человечков гуляет по цветочной тропинке"
      ],
      [
        "/works/multiverse/multiverse-14.jpg",
        "Пара в образе фиолетовых монстров на фабрике дверей"
      ],
      [
        "/works/multiverse/multiverse-15.jpg",
        "Пара целуется в бальном зале замка среди монстров"
      ],
      [
        "/works/multiverse/multiverse-08.jpg",
        "Принц примеряет хрустальную туфельку во дворце"
      ],
      [
        "/works/multiverse/multiverse-19.jpg",
        "Пара в образе русалки и парня в очках на закате у замка"
      ],
      [
        "/works/multiverse/multiverse-16.jpg",
        "Пара в образе кукол в розовом кукольном доме"
      ],
      [
        "/works/multiverse/multiverse-18.jpg",
        "Пара в образе красавицы и чудовища в бальном зале"
      ],
      [
        "/works/multiverse/multiverse-17.jpg",
        "Пара в образе розового и синего пришельцев, мультяшный стиль"
      ],
      [
        "/works/multiverse/multiverse-20.jpg",
        "Пара в образе монстров на свидании в суши-баре"
      ],
      [
        "/works/multiverse/multiverse-24.jpg",
        "Пара с тату и пирсингом в образе миньонов с энергетиком"
      ],
      [
        "/works/multiverse/multiverse-23.jpg",
        "Пара в ретро-образах у фургона возле дома с привидениями"
      ],
      [
        "/works/multiverse/multiverse-22.jpg",
        "Пара с тату и пирсингом в стиле мультсериала на фоне снежного городка"
      ],
      [
        "/works/multiverse/multiverse-25.jpg",
        "Пара в шапках с ушками читает книгу на волшебной поляне"
      ],
      [
        "/works/multiverse/multiverse-21.jpg",
        "Пара в образе мультяшных машин с цепью и тату на дороге в пустыне"
      ]
    ]
  }
];

// =====================================================================
//  Дальше — код сайта. Менять не нужно.
// =====================================================================

const PLAY_ICON = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>';

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const c of [].concat(children)) if (c) node.append(c);
  return node;
}

function photoCount(n) {
  return `${n} фото`;
}

// ---------- Site name & contacts ----------
document.querySelectorAll('[data-site-name]').forEach((n) => { n.textContent = SITE_NAME; });
document.getElementById('year').textContent = new Date().getFullYear();

(function renderContacts() {
  const box = document.getElementById('contact-links');
  const links = [];
  if (CONTACTS.telegram) links.push(['Telegram', CONTACTS.telegram]);
  if (CONTACTS.instagram) links.push(['Instagram', CONTACTS.instagram]);
  if (CONTACTS.email) links.push([CONTACTS.email, 'mailto:' + CONTACTS.email]);
  for (const [label, href] of links) {
    box.append(el('a', { href, target: href.startsWith('mailto:') ? '_self' : '_blank', rel: 'noopener', text: label }));
  }
  const cta = document.getElementById('contact-cta');
  if (links.length) {
    cta.href = links[0][1];
    if (!links[0][1].startsWith('mailto:')) { cta.target = '_blank'; cta.rel = 'noopener'; }
    cta.hidden = false;
  }
})();

// ---------- Works grid ----------
const grid = document.getElementById('works-grid');

WORKS.forEach((w, i) => {
  const media = el('div', { class: 'work__media' });
  if (w.type === 'film') {
    const img = el('img', {
      src: `https://i.ytimg.com/vi/${w.youtube}/maxresdefault.jpg`,
      alt: '', loading: 'lazy',
    });
    img.addEventListener('error', () => {
      if (!img.dataset.fallback) { img.dataset.fallback = '1'; img.src = `https://i.ytimg.com/vi/${w.youtube}/hqdefault.jpg`; }
    }, { once: false });
    if (w.cover) img.src = w.cover;
    media.append(img, el('span', { class: 'work__play', html: PLAY_ICON }));
  } else {
    const img = el('img', { src: w.cover, alt: '', loading: i < 2 ? 'eager' : 'lazy' });
    if (w.coverPosition) img.style.objectPosition = w.coverPosition;
    media.append(img, el('span', { class: 'work__badge', text: photoCount(w.photos.length) }));
  }

  const card = el('button', {
    type: 'button',
    class: 'work',
    'data-type': w.filter || w.type,
    'aria-label': (w.type === 'film' ? 'Смотреть: ' : 'Открыть альбом: ') + w.title,
    onclick: () => (w.type === 'film' ? openVideo(w) : openAlbum(w, 0)),
  }, [
    media,
    el('div', { class: 'work__meta' }, [
      el('span', { class: 'work__title', text: w.title }),
      el('span', { class: 'work__cat', text: w.category }),
    ]),
    w.description ? el('p', { class: 'work__desc', text: w.description }) : null,
  ]);
  grid.append(card);
});

// ---------- Filters ----------
document.querySelectorAll('[data-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    grid.querySelectorAll('.work').forEach((c) => {
      c.classList.toggle('is-hidden', f !== 'all' && c.dataset.type !== f);
    });
  });
});

// ---------- Viewer (albums & video) ----------
const viewer = document.getElementById('viewer');
const stage = document.getElementById('viewer-stage');
const titleEl = document.getElementById('viewer-title');
const countEl = document.getElementById('viewer-count');
const prevBtn = document.getElementById('viewer-prev');
const nextBtn = document.getElementById('viewer-next');
let current = null;
let index = 0;
let lastFocus = null;

function show() {
  lastFocus = document.activeElement;
  viewer.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('viewer-close').focus();
}

function close() {
  viewer.hidden = true;
  stage.innerHTML = '';
  document.body.style.overflow = '';
  current = null;
  if (lastFocus) lastFocus.focus();
}

function renderPhoto() {
  const [src, alt] = current.photos[index];
  stage.innerHTML = '';
  stage.append(el('img', { src, alt }));
  countEl.textContent = `${index + 1} / ${current.photos.length}`;
  // preload neighbours
  [index - 1, index + 1].forEach((j) => {
    const p = current.photos[(j + current.photos.length) % current.photos.length];
    if (p) new Image().src = p[0];
  });
}

function openAlbum(work, start) {
  current = work;
  index = start;
  titleEl.textContent = work.albumTitle || 'Фотосессия «' + work.title + '»';
  titleEl.title = work.description || '';
  prevBtn.hidden = nextBtn.hidden = work.photos.length < 2;
  renderPhoto();
  show();
}

function openVideo(work) {
  current = null;
  titleEl.textContent = work.title;
  countEl.textContent = '';
  prevBtn.hidden = nextBtn.hidden = true;
  stage.innerHTML = '';
  const box = el('div', { class: 'viewer__video' });
  box.append(el('iframe', {
    src: `https://www.youtube-nocookie.com/embed/${work.youtube}?autoplay=1&rel=0&playsinline=1`,
    title: work.title,
    allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen',
    allowfullscreen: '',
  }));
  stage.append(box);
  show();
}

function step(d) {
  if (!current) return;
  index = (index + d + current.photos.length) % current.photos.length;
  renderPhoto();
}

prevBtn.addEventListener('click', () => step(-1));
nextBtn.addEventListener('click', () => step(1));
document.getElementById('viewer-close').addEventListener('click', close);
viewer.addEventListener('click', (e) => { if (e.target === viewer || e.target === stage) close(); });
document.addEventListener('keydown', (e) => {
  if (viewer.hidden) return;
  if (e.key === 'Escape') close();
  else if (e.key === 'ArrowLeft') step(-1);
  else if (e.key === 'ArrowRight') step(1);
});

// swipe on phones
let touchX = null;
stage.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
stage.addEventListener('touchend', (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  touchX = null;
});
