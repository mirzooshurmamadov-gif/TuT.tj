import type { Faculty, GalleryPhoto, NewsArticle } from '../types/university';

export const ASSETS = {
  heroCampus: '/src/assets/images/tut_hero_campus_1796050864816.jpg',
  aboutLibrary: '/src/assets/images/tut_about_library_1796050865566.jpg',
  aiLab: '/src/assets/images/tut_faculty_ai_lab_1796050866039.jpg',
  designStudio: '/src/assets/images/tut_faculty_design_studio_1796050866630.jpg',
  conferenceHall: '/src/assets/images/tut_conference_hall_1796050867087.jpg',
};

export const OFFICIAL_CONTACTS = {
  website: 'https://tut.tj',
  email: 'rectorat-tut@mail.ru',
  phones: ['+992 (37) 234-79-87', '+992 (37) 234-79-88'],
  foundedDate: '20.09.1990',
  universityStatusYear: '1992',
  postalCode: '734061',
  mapUrl: 'https://www.openstreetmap.org/search?query=63%2F3+N.+Karabaev+Dushanbe',
};

export const FACULTIES: Faculty[] = [
  {
    id: 'ict-ai',
    category: 'ict',
    image: ASSETS.aiLab,
    svgMotif: 'ai',
    name: {
      ru: 'Факультет информационно-коммуникационных технологий и искусственного интеллекта',
      tj: 'Факултети технологияҳои иттилоотӣ-коммуникатсионӣ ва зеҳни сунъӣ',
      en: 'Faculty of Information & Communication Technologies and Artificial Intelligence',
    },
    shortName: {
      ru: 'ИКТ и искусственный интеллект',
      tj: 'ТИК ва зеҳни сунъӣ',
      en: 'ICT & Artificial Intelligence',
    },
    description: {
      ru: 'Подготовка специалистов в области программной инженерии, интеллектуального анализа данных, кибербезопасности и прикладного искусственного интеллекта.',
      tj: 'Тайёр намудани мутахассисон дар соҳаи муҳандисии нармафзор, таҳлили зеҳнии додаҳо, амнияти киберӣ ва зеҳни сунъии амалӣ.',
      en: 'Training specialists in software engineering, intelligent data analytics, cybersecurity, and applied artificial intelligence.',
    },
    deanPlaceholder: {
      ru: 'Деканат: [Имя декана уточняется] · Корпус №2',
      tj: 'Деканат: [Номи декан дақиқ карда мешавад] · Бинои №2',
      en: 'Dean Office: [Dean name placeholder] · Academic Building 2',
    },
    location: {
      ru: 'пр. Н. Карабаева, 63/3 · Главный кампус',
      tj: 'х. Н. Қарабоев, 63/3 · Шаҳраки марказӣ',
      en: '63/3 N. Karabaev Ave · Main Campus',
    },
    specialties: [
      {
        code: '1-40 01 01',
        name: {
          ru: 'Программное обеспечение информационных технологий',
          tj: 'Таъминоти барномавии технологияҳои иттилоотӣ',
          en: 'Information Technology Software Engineering',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная / Дистанционная', tj: 'Рӯзона / Фосилавӣ', en: 'Full-time / Distance' },
      },
      {
        code: '1-40 03 01',
        name: {
          ru: 'Искусственный интеллект и интеллектуальные системы',
          tj: 'Зеҳни сунъӣ ва системаҳои зеҳнӣ',
          en: 'Artificial Intelligence & Intelligent Systems',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная', tj: 'Рӯзона', en: 'Full-time' },
      },
      {
        code: '1-98 01 01',
        name: {
          ru: 'Информационная безопасность и защита данных',
          tj: 'Амнияти иттилоотӣ ва ҳифзи додаҳо',
          en: 'Information Security & Data Protection',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная', tj: 'Рӯзона', en: 'Full-time' },
      },
      {
        code: '7-06-0611',
        name: {
          ru: 'Компьютерные науки и анализ данных (Магистратура)',
          tj: 'Илмҳои компютерӣ ва таҳлили додаҳо (Магистратура)',
          en: 'Computer Science & Data Analytics (Master)',
        },
        degree: 'master',
        duration: { ru: '2 года', tj: '2 сол', en: '2 years' },
        format: { ru: 'Очная', tj: 'Рӯзона', en: 'Full-time' },
      },
    ],
  },
  {
    id: 'technology-design',
    category: 'design',
    image: ASSETS.designStudio,
    svgMotif: 'design',
    name: {
      ru: 'Факультет технологии и дизайна',
      tj: 'Факултети технология ва дизайн',
      en: 'Faculty of Technology and Design',
    },
    shortName: {
      ru: 'Технология и дизайн',
      tj: 'Технология ва дизайн',
      en: 'Technology & Design',
    },
    description: {
      ru: 'Интеграция инженерных знаний и художественного проектирования: дизайн костюма, текстильные технологии, промышленный и графический дизайн.',
      tj: 'Ҳамгироии донишҳои муҳандисӣ ва лоиҳакашии бадеӣ: дизайни либос, технологияи нассоҷӣ, дизайни саноатӣ ва графикӣ.',
      en: 'Integrating engineering science and creative design: apparel design, textile engineering, industrial aesthetics, and graphic communication.',
    },
    deanPlaceholder: {
      ru: 'Деканат: [Имя декана уточняется] · Учебные студии',
      tj: 'Деканат: [Номи декан дақиқ карда мешавад] · Студияҳои таълимӣ',
      en: 'Dean Office: [Dean name placeholder] · Design Studios',
    },
    location: {
      ru: 'пр. Н. Карабаева, 63/3 · Корпус дизайна',
      tj: 'х. Н. Қарабоев, 63/3 · Бинои дизайн',
      en: '63/3 N. Karabaev Ave · Design Wing',
    },
    specialties: [
      {
        code: '1-19 01 01',
        name: {
          ru: 'Дизайн (костюм, ткани и промышленная среда)',
          tj: 'Дизайн (либос, матоъ ва муҳити саноатӣ)',
          en: 'Design (Apparel, Textiles & Industrial Form)',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная', tj: 'Рӯзона', en: 'Full-time' },
      },
      {
        code: '1-50 01 02',
        name: {
          ru: 'Технология и конструирование швейных изделий',
          tj: 'Технология ва сохтмони маҳсулоти дӯзандагӣ',
          en: 'Garment Engineering & Construction Technology',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная / Заочная', tj: 'Рӯзона / Ғоибона', en: 'Full-time / Part-time' },
      },
      {
        code: '1-50 01 01',
        name: {
          ru: 'Технология пряжи, тканей, трикотажа и нетканых материалов',
          tj: 'Технологияи ришта, матоъ ва маҳсулоти трикотажӣ',
          en: 'Textile, Fiber & Knitwear Technology',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная', tj: 'Рӯзона', en: 'Full-time' },
      },
    ],
  },
  {
    id: 'engineering-tech',
    category: 'engineering',
    image: ASSETS.heroCampus,
    svgMotif: 'engineering',
    name: {
      ru: 'Инженерно-технологический факультет',
      tj: 'Факултети муҳандисӣ-технологӣ',
      en: 'Faculty of Engineering and Technology',
    },
    shortName: {
      ru: 'Инженерно-технологический',
      tj: 'Муҳандисӣ-технологӣ',
      en: 'Engineering & Technology',
    },
    description: {
      ru: 'Фундаментальная подготовка инженеров пищевой и химической промышленности, автоматизации технологических процессов и стандартизации качества.',
      tj: 'Тайёр намудани муҳандисони саноати хӯрокворӣ ва кимиёвӣ, автоматикунонии равандҳои технологӣ ва стандартизатсияи сифат.',
      en: 'Core engineering education in food & chemical processing, industrial process automation, metrology, and quality standardization.',
    },
    deanPlaceholder: {
      ru: 'Деканат: [Имя декана уточняется] · Главный корпус',
      tj: 'Деканат: [Номи декан дақиқ карда мешавад] · Бинои асосӣ',
      en: 'Dean Office: [Dean name placeholder] · Main Building',
    },
    location: {
      ru: 'пр. Н. Карабаева, 63/3 · Лабораторный блок',
      tj: 'х. Н. Қарабоев, 63/3 · Бахши лабораторӣ',
      en: '63/3 N. Karabaev Ave · Laboratory Block',
    },
    specialties: [
      {
        code: '1-49 01 01',
        name: {
          ru: 'Технология хранения и переработки пищевого сырья',
          tj: 'Технологияи нигоҳдорӣ ва коркарди ашёи хоми хӯрокворӣ',
          en: 'Food Processing & Preservation Technology',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная / Дистанционная', tj: 'Рӯзона / Фосилавӣ', en: 'Full-time / Distance' },
      },
      {
        code: '1-48 01 01',
        name: {
          ru: 'Химическая технология неорганических и органических веществ',
          tj: 'Технологияи кимиёвии моддаҳои ғайриорганикӣ ва органикӣ',
          en: 'Chemical Process Engineering',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная', tj: 'Рӯзона', en: 'Full-time' },
      },
      {
        code: '1-54 01 01',
        name: {
          ru: 'Метрология, стандартизация и сертификация',
          tj: 'Метрология, стандартизатсия ва сертификатсия',
          en: 'Metrology, Standardization & Certification',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная', tj: 'Рӯзона', en: 'Full-time' },
      },
    ],
  },
  {
    id: 'telecom-prof',
    category: 'ict',
    svgMotif: 'telecom',
    name: {
      ru: 'Факультет телекоммуникаций и профессионального обучения',
      tj: 'Факултети телекоммуникатсия ва таҳсилоти касбӣ',
      en: 'Faculty of Telecommunications and Professional Education',
    },
    shortName: {
      ru: 'Телекоммуникации и образование',
      tj: 'Телекоммуникатсия ва таҳсилот',
      en: 'Telecom & Vocational Ed.',
    },
    description: {
      ru: 'Инженерия современных сетей связи, телекоммуникационных систем и подготовка преподавателей инженерно-технологических дисциплин.',
      tj: 'Муҳандисии шабакаҳои муосири алоқа, системаҳои телекоммуникатсионӣ ва тайёр кардани омӯзгорони фанҳои муҳандисӣ-технологӣ.',
      en: 'Modern communications network engineering, telecommunications infrastructure, and technical-vocational pedagogy.',
    },
    deanPlaceholder: {
      ru: 'Деканат: [Имя декана уточняется] · Корпус №3',
      tj: 'Деканат: [Номи декан дақиқ карда мешавад] · Бинои №3',
      en: 'Dean Office: [Dean name placeholder] · Building 3',
    },
    location: {
      ru: 'пр. Н. Карабаева, 63/3 · Корпус связи',
      tj: 'х. Н. Қарабоев, 63/3 · Бинои алоқа',
      en: '63/3 N. Karabaev Ave · Telecom Block',
    },
    specialties: [
      {
        code: '1-45 01 01',
        name: {
          ru: 'Инфокоммуникационные системы и сети связи',
          tj: 'Системаҳо ва шабакаҳои иттилоотӣ-коммуникатсионӣ',
          en: 'Infocommunication Systems & Networks',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная', tj: 'Рӯзона', en: 'Full-time' },
      },
      {
        code: '1-08 01 01',
        name: {
          ru: 'Профессиональное обучение (информатика и техника)',
          tj: 'Таҳсилоти касбӣ (информатика ва техника)',
          en: 'Vocational Pedagogy (Informatics & Engineering)',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная / Дистанционная', tj: 'Рӯзона / Фосилавӣ', en: 'Full-time / Distance' },
      },
    ],
  },
  {
    id: 'economics-finance',
    category: 'economics',
    svgMotif: 'economics',
    name: {
      ru: 'Факультет экономики и финансов',
      tj: 'Факултети иқтисод ва молия',
      en: 'Faculty of Economics and Finance',
    },
    shortName: {
      ru: 'Экономика и финансы',
      tj: 'Иқтисод ва молия',
      en: 'Economics & Finance',
    },
    description: {
      ru: 'Экономика промышленных предприятий, корпоративные финансы, бухгалтерский учёт, аудит и цифровая трансформация финансового сектора.',
      tj: 'Иқтисодиёти корхонаҳои саноатӣ, молияи корпоративӣ, баҳисобгирии бухгалтерӣ, аудит ва трансформатсияи рақамии бахши молиявӣ.',
      en: 'Industrial enterprise economics, corporate finance, accounting & audit, and digital transformation in financial management.',
    },
    deanPlaceholder: {
      ru: 'Деканат: [Имя декана уточняется] · Экономический корпус',
      tj: 'Деканат: [Номи декан дақиқ карда мешавад] · Бинои иқтисод',
      en: 'Dean Office: [Dean name placeholder] · Economics Hall',
    },
    location: {
      ru: 'пр. Н. Карабаева, 63/3',
      tj: 'х. Н. Қарабоев, 63/3',
      en: '63/3 N. Karabaev Ave',
    },
    specialties: [
      {
        code: '1-25 01 04',
        name: {
          ru: 'Финансы и кредит',
          tj: 'Молия ва қарз',
          en: 'Finance and Credit',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная / Дистанционная', tj: 'Рӯзона / Фосилавӣ', en: 'Full-time / Distance' },
      },
      {
        code: '1-25 01 08',
        name: {
          ru: 'Бухгалтерский учёт, анализ и аудит',
          tj: 'Баҳисобгирии бухгалтерӣ, таҳлил ва аудит',
          en: 'Accounting, Financial Analysis & Audit',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная / Дистанционная', tj: 'Рӯзона / Ғоибона', en: 'Full-time / Distance' },
      },
      {
        code: '1-25 01 07',
        name: {
          ru: 'Экономика и управление на предприятии',
          tj: 'Иқтисодиёт ва идоракунӣ дар корхона',
          en: 'Enterprise Economics & Management',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная', tj: 'Рӯзона', en: 'Full-time' },
      },
    ],
  },
  {
    id: 'intl-management',
    category: 'economics',
    image: ASSETS.conferenceHall,
    svgMotif: 'management',
    name: {
      ru: 'Факультет международного менеджмента и маркетинга',
      tj: 'Факултети менеҷменти байналмилалӣ ва маркетинг',
      en: 'Faculty of International Management and Marketing',
    },
    shortName: {
      ru: 'Международный менеджмент',
      tj: 'Менеҷменти байналмилалӣ',
      en: 'International Management',
    },
    description: {
      ru: 'Подготовка управленческих кадров в сфере мировой экономики, международного маркетинга, логистики и инновационного менеджмента.',
      tj: 'Тайёр намудани кадрҳои идоракунӣ дар соҳаи иқтисоди ҷаҳонӣ, маркетинги байналмилалӣ, логистика ва менеҷменти инноватсионӣ.',
      en: 'Preparing management leaders in global trade, international marketing, supply chain logistics, and innovation strategy.',
    },
    deanPlaceholder: {
      ru: 'Деканат: [Имя декана уточняется] · Конференц-блок',
      tj: 'Деканат: [Номи декан дақиқ карда мешавад] · Бахши конфронсӣ',
      en: 'Dean Office: [Dean name placeholder] · Conference Wing',
    },
    location: {
      ru: 'пр. Н. Карабаева, 63/3',
      tj: 'х. Н. Қарабоев, 63/3',
      en: '63/3 N. Karabaev Ave',
    },
    specialties: [
      {
        code: '1-25 01 03',
        name: {
          ru: 'Мировая экономика и внешнеэкономическая деятельность',
          tj: 'Иқтисодиёти ҷаҳонӣ ва фаъолияти иқтисодии хориҷӣ',
          en: 'World Economy & International Trade',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная', tj: 'Рӯзона', en: 'Full-time' },
      },
      {
        code: '1-26 02 03',
        name: {
          ru: 'Маркетинг и цифровая коммерция',
          tj: 'Маркетинг ва тиҷорати рақамӣ',
          en: 'Marketing & Digital Commerce',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная', tj: 'Рӯзона', en: 'Full-time' },
      },
    ],
  },
  {
    id: 'joint-international',
    category: 'engineering',
    image: ASSETS.aboutLibrary,
    svgMotif: 'joint',
    name: {
      ru: 'Совместный инженерно-технологический факультет (международные программы)',
      tj: 'Факултети муштараки муҳандисӣ-технологӣ (барномаҳои байналмилалӣ)',
      en: 'Joint Engineering & Technology Faculty (International Programs)',
    },
    shortName: {
      ru: 'Совместный факультет',
      tj: 'Факултети муштарак',
      en: 'Joint International Faculty',
    },
    description: {
      ru: 'Совместные образовательные программы двойных дипломов с зарубежными университетами-партнёрами, включая академическую мобильность и совместные исследования.',
      tj: 'Барномаҳои муштараки таҳсилотии дудиплома бо донишгоҳҳои шарики хориҷӣ, аз ҷумла мубодилаи академӣ ва таҳқиқоти муштарак.',
      en: 'Dual-degree international programs in partnership with foreign technological universities, supporting student mobility and joint labs.',
    },
    deanPlaceholder: {
      ru: 'Координатор: [Имя координатора уточняется] · Центр международных программ',
      tj: 'Ҳамоҳангсоз: [Номи ҳамоҳангсоз дақиқ карда мешавад] · Маркази байналмилалӣ',
      en: 'Coordinator: [Name placeholder] · International Programs Center',
    },
    location: {
      ru: 'пр. Н. Карабаева, 63/3 · Международный блок',
      tj: 'х. Н. Қарабоев, 63/3 · Бахши байналмилалӣ',
      en: '63/3 N. Karabaev Ave · International Wing',
    },
    specialties: [
      {
        code: 'INT-ENG-01',
        name: {
          ru: 'Совместная программа по машиностроению и автоматизации',
          tj: 'Барномаи муштарак оид ба мошинсозӣ ва автоматизатсия',
          en: 'Joint Program in Mechanical Engineering & Automation',
        },
        degree: 'bachelor',
        duration: { ru: '4 года (2+2)', tj: '4 сол (2+2)', en: '4 years (2+2)' },
        format: { ru: 'Очная (РУ / EN)', tj: 'Рӯзона (РУ / EN)', en: 'Full-time (RU / EN)' },
      },
      {
        code: 'INT-IT-02',
        name: {
          ru: 'Совместная программа по нефтегазовым и химическим технологиям',
          tj: 'Барномаи муштарак оид ба технологияҳои нафту газ ва кимиё',
          en: 'Joint Program in Chemical & Energy Process Engineering',
        },
        degree: 'bachelor',
        duration: { ru: '4 года', tj: '4 сол', en: '4 years' },
        format: { ru: 'Очная', tj: 'Рӯзона', en: 'Full-time' },
      },
    ],
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'ai-symposium-2026',
    category: 'conference',
    date: '2026-11-18',
    isPlaceholderTemplate: true,
    image: ASSETS.conferenceHall,
    title: {
      ru: 'Международная научно-практическая конференция по искусственному интеллекту и цифровой трансформации промышленности',
      tj: 'Конфронси байналмилалии илмӣ-амалӣ оид ба зеҳни сунъӣ ва трансформатсияи рақамии саноат',
      en: 'International Scientific Conference on Artificial Intelligence and Industrial Digital Transformation',
    },
    summary: {
      ru: 'Анонс-шаблон: пленарные заседания исследователей, доклады молодых учёных и круглые столы с индустриальными партнёрами.',
      tj: 'Эълони намунавӣ: ҷаласаҳои умумии муҳаққиқон, маърӯзаҳои олимони ҷавон ва мизҳои мудаввар бо шарикони саноатӣ.',
      en: 'Editorial template: plenary sessions with visiting researchers, young scholars symposium, and industry roundtables.',
    },
    content: [
      {
        ru: 'В актовом зале Технологического университета Таджикистана планируется проведение международной конференции, посвящённой внедрению методов машинного обучения и автоматизации в промышленных предприятиях страны.',
        tj: 'Дар толори конфронсии Донишгоҳи технологии Тоҷикистон баргузории конфронси байналмилалӣ оид ба татбиқи усулҳои омӯзиши мошинӣ ва автоматикунонӣ дар корхонаҳои саноатӣ ба нақша гирифта шудааст.',
        en: 'The central auditorium of the Technological University of Tajikistan hosts thematic plenary sessions exploring machine learning deployment and industrial process automation.',
      },
      {
        ru: 'Примечание редакции: данный материал оформлен как шаблон для публикации актуальных итогов и программы конференции на официальном портале tut.tj.',
        tj: 'Тавзеҳи таҳририя: маводи мазкур ҳамчун намуна барои нашри барнома ва натиҷаҳои расмии конфронс дар сомонаи tut.tj омода шудааст.',
        en: 'Editorial note: this article is formatted as an editable institutional news slot ready for verified conference proceedings from tut.tj.',
      },
    ],
    author: {
      ru: 'Пресс-служба ТУТ (Шаблон)',
      tj: 'Хадамоти матбуоти ДТТ (Намуна)',
      en: 'TUT Press Office (Template)',
    },
    readTime: { ru: '3 мин чтения', tj: '3 дақ. мутолиа', en: '3 min read' },
  },
  {
    id: 'robotics-lab-upgrade',
    category: 'university',
    date: '2026-11-10',
    isPlaceholderTemplate: true,
    image: ASSETS.aiLab,
    title: {
      ru: 'Развитие учебной лабораторной базы факультета ИКТ и искусственного интеллекта',
      tj: 'Рушди заминаи озмоишгоҳҳои таълимии факултети ТИК ва зеҳни сунъӣ',
      en: 'Advancing Laboratory Infrastructure at the Faculty of ICT and Artificial Intelligence',
    },
    summary: {
      ru: 'Проектные практикумы по робототехнике, компьютерному зрению и промышленной автоматизации для студентов бакалавриата и магистратуры.',
      tj: 'Машғулиятҳои амалии лоиҳавӣ оид ба робототехника, биниши компютерӣ ва автоматикунонии саноатӣ барои донишҷӯён.',
      en: 'Project-based workshops in robotics, computer vision, and industrial automation for undergraduate and master students.',
    },
    content: [
      {
        ru: 'Студенческие исследовательские группы разрабатывают прикладные прототипы в области автоматизированного контроля качества, распознавания текстов на таджикском языке и умных энергосистем.',
        tj: 'Гурӯҳҳои таҳқиқотии донишҷӯён лоиҳаҳои амалиро дар самти назорати автоматикии сифат, шинохти матн ба забони тоҷикӣ ва шабакаҳои зеҳнии энергетикӣ таҳия мекунанд.',
        en: 'Student research teams build applied prototypes across automated quality inspection, Tajik natural language processing, and smart energy grids.',
      },
      {
        ru: 'Примечание: точные спецификации оборудования и даты открытых защит заполняются деканатом факультета.',
        tj: 'Тавзеҳ: рӯйхати дақиқи таҷҳизот ва санаи ҳимояи лоиҳаҳо аз ҷониби деканати факултет ворид карда мешавад.',
        en: 'Note: exact equipment inventory and open defense dates are maintained by the Faculty Dean Office.',
      },
    ],
    author: {
      ru: 'Учебный отдел (Шаблон)',
      tj: 'Раёсати таълим (Намуна)',
      en: 'Academic Affairs (Template)',
    },
    readTime: { ru: '2 мин чтения', tj: '2 дақ. мутолиа', en: '2 min read' },
  },
  {
    id: 'design-week-showcase',
    category: 'students',
    date: '2026-10-28',
    isPlaceholderTemplate: true,
    image: ASSETS.designStudio,
    title: {
      ru: 'Ежегодный смотр студенческих коллекций и проектов промышленного дизайна',
      tj: 'Намоиши солонаи маҷмӯаҳои донишҷӯён ва лоиҳаҳои дизайни саноатӣ',
      en: 'Annual Showcase of Student Textile Collections and Industrial Design Prototypes',
    },
    summary: {
      ru: 'Выпускники и студенты факультета технологии и дизайна представляют авторские работы на стыке национальных традиций и современного производства.',
      tj: 'Хатмкунандагон ва донишҷӯёни факултети технология ва дизайн корҳои муаллифиро дар пайванди анъанаҳои миллӣ ва истеҳсолоти муосир муаррифӣ мекунанд.',
      en: 'Students at the Faculty of Technology and Design present original collections bridging national craft heritage and modern manufacturing.',
    },
    content: [
      {
        ru: 'На подиуме и в выставочных мастерских университета представляются текстильные образцы, 3D-макеты и функциональная одежда, созданные в студенческих студиях.',
        tj: 'Дар устохонаҳои намоишии донишгоҳ намунаҳои матоъ, макетҳои 3D ва либосҳои муосире, ки дар студияҳои донишҷӯён омода шудаанд, ба намоиш гузошта мешаванд.',
        en: 'University studios exhibit textile prototypes, 3D industrial models, and contemporary apparel developed by student design teams.',
      },
    ],
    author: {
      ru: 'Студенческий совет (Шаблон)',
      tj: 'Шӯрои донишҷӯён (Намуна)',
      en: 'Student Council (Template)',
    },
    readTime: { ru: '3 мин чтения', tj: '3 дақ. мутолиа', en: '3 min read' },
  },
  {
    id: 'international-mobility-call',
    category: 'international',
    date: '2026-10-15',
    isPlaceholderTemplate: true,
    image: ASSETS.aboutLibrary,
    title: {
      ru: 'Академическая мобильность и совместные образовательные треки с зарубежными вузами',
      tj: 'Мубодилаи академӣ ва барномаҳои муштараки таълимӣ бо донишгоҳҳои хориҷӣ',
      en: 'Academic Mobility and Joint Degree Tracks with International Partner Universities',
    },
    summary: {
      ru: 'Информация о подаче заявок на семестровые обмены и программы двойных дипломов через Отдел международных связей.',
      tj: 'Маълумот оид ба пешниҳоди ҳуҷҷатҳо барои мубодилаи яксеместра ва барномаҳои дудиплома тавассути шуъбаи робитаҳои байналмилалӣ.',
      en: 'Guidance on applying for semester exchanges and dual-degree pathways through the International Relations Office.',
    },
    content: [
      {
        ru: 'Технологический университет Таджикистана развивает сотрудничество с профильными инженерными и технологическими университетами стран СНГ, Европы и Азии.',
        tj: 'Донишгоҳи технологии Тоҷикистон ҳамкориро бо донишгоҳҳои пешбари муҳандисӣ ва технологии кишварҳои ИДМ, Аврупо ва Осиё густариш медиҳад.',
        en: 'TUT expands academic partnerships with leading engineering and technological institutions across Central Asia, Europe, and Asia.',
      },
    ],
    author: {
      ru: 'Международный отдел (Шаблон)',
      tj: 'Шуъбаи байналмилалӣ (Намуна)',
      en: 'International Office (Template)',
    },
    readTime: { ru: '2 мин чтения', tj: '2 дақ. мутолиа', en: '2 min read' },
  },
  {
    id: 'admissions-bulletin-placeholder',
    category: 'announcement',
    date: '2026-11-22',
    isPlaceholderTemplate: true,
    title: {
      ru: 'Объявление: график консультаций и подготовительных курсов для абитуриентов',
      tj: 'Эълон: ҷадвали машваратҳо ва курсҳои омодагӣ барои довталабон',
      en: 'Announcement: Schedule of Preparatory Courses and Admissions Consultations',
    },
    summary: {
      ru: 'Открытые консультации по выбору направлений подготовки и сдаче вступительных испытаний (актуальное расписание уточняется в приёмной комиссии).',
      tj: 'Машваратҳои кушод оид ба интихоби ихтисосҳо ва супоридани имтиҳонҳои дохилшавӣ (ҷадвали дақиқ дар комиссияи қабул тасдиқ мегардад).',
      en: 'Open guidance sessions on choosing degree programs and preparing for entrance examinations (schedule confirmed by Admissions).',
    },
    content: [
      {
        ru: 'Приёмная комиссия университета проводит очные консультации по адресу: г. Душанбе, пр. Н. Карабаева, 63/3. Актуальные часы приёма уточняйте по официальным телефонам +992 (37) 234-79-87.',
        tj: 'Комиссияи қабули донишгоҳ машваратҳои ҳузуриро дар суроғаи ш. Душанбе, х. Н. Қарабоев, 63/3 баргузор менамояд. Вақти дақиқи қабулро тавассути телефони +992 (37) 234-79-87 мушаххас намоед.',
        en: 'The Admissions Committee hosts in-person consultations at 63/3 N. Karabaev Ave, Dushanbe. Confirm current consultation hours via +992 (37) 234-79-87.',
      },
    ],
    author: {
      ru: 'Приёмная комиссия (Шаблон)',
      tj: 'Комиссияи қабул (Намуна)',
      en: 'Admissions Office (Template)',
    },
    readTime: { ru: '2 мин чтения', tj: '2 дақ. мутолиа', en: '2 min read' },
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-campus-main',
    category: 'campus',
    src: ASSETS.heroCampus,
    title: {
      ru: 'Главный архитектурный комплекс университета',
      tj: 'Маҷмааи меъмории бинои асосии донишгоҳ',
      en: 'Main Academic Campus Complex',
    },
    caption: {
      ru: 'Панорамный вид на главный учебный корпус и центральную площадь кампуса в Душанбе.',
      tj: 'Намуди умумии бинои асосии таълимӣ ва майдони марказии шаҳраки донишгоҳ дар Душанбе.',
      en: 'Panoramic view of the central academic building and landscaped courtyard plaza in Dushanbe.',
    },
    location: {
      ru: 'Корпус №1 · пр. Н. Карабаева, 63/3',
      tj: 'Бинои №1 · х. Н. Қарабоев, 63/3',
      en: 'Building 1 · 63/3 N. Karabaev Ave',
    },
  },
  {
    id: 'gal-library-atrium',
    category: 'library',
    src: ASSETS.aboutLibrary,
    title: {
      ru: 'Научная библиотека и читальный атриум',
      tj: 'Китобхонаи илмӣ ва толори хониш',
      en: 'Scientific Library & Reading Atrium',
    },
    caption: {
      ru: 'Многоуровневое пространство для самостоятельной работы, доступа к научным базам данных и тихого чтения.',
      tj: 'Фазои бисёрсатҳа барои корҳои мустақилона, дастрасӣ ба манбаъҳои илмӣ ва мутолиаи ором.',
      en: 'Multi-level academic reading hall with study galleries and digital scientific repository access.',
    },
    location: {
      ru: 'Научная библиотека ТУТ',
      tj: 'Китобхонаи илмии ДТТ',
      en: 'TUT Research Library',
    },
  },
  {
    id: 'gal-ai-robotics',
    category: 'labs',
    src: ASSETS.aiLab,
    title: {
      ru: 'Лаборатория искусственного интеллекта и робототехники',
      tj: 'Озмоишгоҳи зеҳни сунъӣ ва робототехника',
      en: 'Artificial Intelligence & Robotics Laboratory',
    },
    caption: {
      ru: 'Практические занятия студентов по программированию манипуляторов, анализу данных и автоматизации.',
      tj: 'Машғулиятҳои амалии донишҷӯён оид ба барномарезии роботҳо, таҳлили додаҳо ва автоматикунонӣ.',
      en: 'Hands-on student sessions in robotic manipulation, algorithmic engineering, and automation.',
    },
    location: {
      ru: 'Факультет ИКТ и ИИ',
      tj: 'Факултети ТИК ва ЗС',
      en: 'Faculty of ICT & AI',
    },
  },
  {
    id: 'gal-design-studio',
    category: 'studios',
    src: ASSETS.designStudio,
    title: {
      ru: 'Мастерская промышленного и текстильного дизайна',
      tj: 'Коргоҳи дизайни саноатӣ ва нассоҷӣ',
      en: 'Industrial & Textile Design Workshop',
    },
    caption: {
      ru: 'Студия прототипирования, макетирования и работы с текстильными материалами.',
      tj: 'Студияи моделсозӣ, макетсозӣ ва кор бо маводи нассоҷӣ.',
      en: 'Prototyping studio dedicated to industrial modeling and contemporary textile design.',
    },
    location: {
      ru: 'Факультет технологии и дизайна',
      tj: 'Факултети технология ва дизайн',
      en: 'Faculty of Technology & Design',
    },
  },
  {
    id: 'gal-conference-auditorium',
    category: 'events',
    src: ASSETS.conferenceHall,
    title: {
      ru: 'Конференц-зал для научных симпозиумов',
      tj: 'Толори конфронсӣ барои симпозиумҳои илмӣ',
      en: 'Academic Symposium & Conference Auditorium',
    },
    caption: {
      ru: 'Площадка международных форумов, открытых лекций приглашённых профессоров и торжественных церемоний.',
      tj: 'Майдони форумҳои байналмилалӣ, лексияҳои кушоди профессорони меҳмон ва маросимҳои тантанавӣ.',
      en: 'Venue for international academic forums, visiting lectures, and university ceremonies.',
    },
    location: {
      ru: 'Конференц-зал ТУТ',
      tj: 'Толори конфронсии ДТТ',
      en: 'TUT Conference Auditorium',
    },
  },
];
