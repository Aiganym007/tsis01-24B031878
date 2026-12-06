/* translations.js — all translatable content for kk / ru / en.
   Data only: no DOM access here, so presentation stays separate from logic. */

"use strict";

const TRANSLATIONS = {
  en: {
        aria: {
      mainNavigation: "Main navigation",
      languageSelection: "Language selection",
      technicalSkills: "Technical skills",
      personalInterests: "Personal interests",
    },
    meta: {
      title: "Aiganym Marat — Personal Portfolio",
      description:
        "Personal portfolio of Aiganym Marat, third-year Information Systems student at KBTU.",
      htmlLang: "en",
    },
    skipLink: "Skip to main content",
    menuOpen: "Menu",
    menuClose: "Close",
    nav: {
      intro: "Introduction",
      education: "Education",
      subjects: "Subjects",
      activities: "Activities",
      projects: "Projects",
      plans: "Future Plans",
      contact: "Contact",
    },
    intro: {
      eyebrow: "Information Systems · KBTU",
      greeting: "Hi, I'm Aiganym Marat!",
      lead: "I am a third-year Information Systems student at Kazakh-British Technical University. I am interested in software development, modern technologies, and creating practical digital solutions. My technical skills include Python, Flutter, and JavaScript.",
      ctaProjects: "View my projects",
      ctaContact: "Get in touch",
      photoAlt: "Portrait of Aiganym Marat",
    },
    education: {
      title: "Education",
      subtitle: "My academic path.",
      kbtu: {
        degree: "Bachelor's degree in progress — Information Systems",
        school:
          "Kazakh-British Technical University (KBTU) — School of Information Technology and Engineering (SITE)",
        year: "Third-year undergraduate student",
      },
    },
    subjects: {
      title: "Academic Subjects",
      subtitle: "Academic subjects I am studying during my degree.",
      list: {
        s1: {
          title: "Software Engineering",
          desc: "Software requirements, design, development, testing, and AI-assisted engineering.",
        },
        s2: {
          title: "Basics of Information Systems",
          desc: "Information systems and their role in organizations and business processes.",
        },
        s3: {
          title: "Cybersecurity",
          desc: "Security principles, digital risks, threats, and protection mechanisms.",
        },
        s4: {
          title: "Fundamentals of Business for IS",
          desc: "Business processes, management, and the role of IT in business.",
        },
        s5: {
          title: "Mobile Application Development",
          desc: "Mobile application development using Flutter and Dart.",
        },
        s6: {
          title: "Traditional Kazakh Language",
          desc: "Development of Kazakh language and communication skills.",
        },
      },
    },
    activities: {
      title: "Activities and Achievements",
      subtitle: "Achievements and activities outside of coursework.",
      list: {
        a1: {
          title: "Dance Achievements",
          desc: "Received certificates and awards for dancing activities.",
        },
        a2: {
          title: "Mathematics Achievements",
          desc: "Received certificates for achievements in mathematics.",
        },
        a3: {
          title: "Academic Team Projects",
          desc: "Participated in various academic group projects and received certificates of recognition.",
        },
      },
      hobbies: {
        title: "Personal Interests",
        lead: "In my free time, I enjoy dancing, drawing, cooking, and reading books.",
        h1: "Dancing",
        h2: "Drawing",
        h3: "Cooking",
        h4: "Reading books",
      },
    },
    projects: {
      title: "Academic Projects",
      subtitle: "Team and individual projects completed as part of my studies.",
      stackLabel: "Technologies:",
      p1: {
        tag: "Software Engineering Project",
        desc: "A web application that allows students to check campus room availability based on time intervals, existing bookings, and room restrictions. The project demonstrates requirements engineering, automated testing, refactoring, and AI-assisted software development.",
      },
      p2: {
        tag: "Mobile Application — Team Project",
        desc: "A Flutter-based digital library application developed as an academic team project. My contributions focused on authentication, session management, user account functionality, and library management features.",
      },
      p3: {
        tag: "Academic Web Development Project",
        title: "Web Development Project",
        desc: "An academic web development project demonstrating practical web programming skills.",
        cta: "View on GitHub",
      },
    },
    plans: {
      title: "Future Plans",
      subtitle: "My career direction and professional development goals.",
      goal: "I want to become a successful IT professional.",
      list: {
        p1: {
          title: "Improve my skills",
          desc: "Improve my programming and software development skills.",
        },
        p2: {
          title: "Gain practical experience",
          desc: "Gain practical experience in the IT industry.",
        },
        p3: {
          title: "Contribute to projects",
          desc: "Contribute to meaningful technology projects.",
        },
      },
    },
    contact: {
      title: "Contact",
      subtitle: "Professional profiles and projects.",
      github: "GitHub",
      linkedin: "LinkedIn",
      linkedinValue: "Open LinkedIn profile",
      webdev: "Web Development project",
    },
    privacy: {
      title: "Privacy",
      body: "This website is a personal academic portfolio. It does not request visitor registration or collect personal information through forms. Browser LocalStorage is used only to remember the selected language. External links are subject to the privacy policies of their respective platforms.",
    },
    footer: {
      line: "Multilingual Personal Portfolio — Aiganym Marat.",
      year: "2026",
    },
  },

  ru: {
        aria: {
      mainNavigation: "Основная навигация",
      languageSelection: "Выбор языка",
      technicalSkills: "Технические навыки",
      personalInterests: "Личные интересы",
    },
    meta: {
      title: "Айганым Марат — Личное портфолио",
      description:
        "Личное портфолио Айганым Марат, студентки третьего курса направления «Информационные системы» КБТУ.",
      htmlLang: "ru",
    },
    skipLink: "Перейти к основному содержанию",
    menuOpen: "Меню",
    menuClose: "Закрыть",
    nav: {
      intro: "О себе",
      education: "Образование",
      subjects: "Предметы",
      activities: "Активность",
      projects: "Проекты",
      plans: "Планы",
      contact: "Контакты",
    },
    intro: {
      eyebrow: "Информационные системы · КБТУ",
      greeting: "Привет, я Айганым Марат!",
      lead: "Я студентка третьего курса направления «Информационные системы» в Казахстанско-Британском техническом университете. Мне интересна разработка программного обеспечения, современные технологии и создание практичных цифровых решений. Мои технические навыки: Python, Flutter и JavaScript.",
      ctaProjects: "Мои проекты",
      ctaContact: "Связаться со мной",
      photoAlt: "Портрет Айганым Марат",
    },
    education: {
      title: "Образование",
      subtitle: "Мой учебный путь.",
      kbtu: {
        degree: "Бакалавриат (обучаюсь) — Информационные системы",
        school:
          "Казахстанско-Британский технический университет (КБТУ) — Школа информационных технологий и инженерии (SITE)",
        year: "Студентка третьего курса бакалавриата",
      },
    },
    subjects: {
      title: "Учебные дисциплины",
      subtitle: "Предметы, которые я изучаю в рамках программы бакалавриата.",
      list: {
        s1: {
          title: "Программная инженерия",
          desc: "Требования к ПО, проектирование, разработка, тестирование и инженерия с помощью ИИ.",
        },
        s2: {
          title: "Основы информационных систем",
          desc: "Информационные системы и их роль в организациях и бизнес-процессах.",
        },
        s3: {
          title: "Кибербезопасность",
          desc: "Принципы безопасности, цифровые риски, угрозы и механизмы защиты.",
        },
        s4: {
          title: "Основы бизнеса для ИС",
          desc: "Бизнес-процессы, управление и роль ИТ в бизнесе.",
        },
        s5: {
          title: "Разработка мобильных приложений",
          desc: "Разработка мобильных приложений на Flutter и Dart.",
        },
        s6: {
          title: "Традиционный казахский язык",
          desc: "Развитие навыков казахского языка и общения.",
        },
      },
    },
    activities: {
      title: "Активность и достижения",
      subtitle: "Достижения и занятия вне учебной программы.",
      list: {
        a1: {
          title: "Достижения в танцах",
          desc: "Получала сертификаты и награды за занятия танцами.",
        },
        a2: {
          title: "Достижения по математике",
          desc: "Получала сертификаты за успехи в математике.",
        },
        a3: {
          title: "Учебные командные проекты",
          desc: "Участвовала в различных учебных групповых проектах и получала сертификаты признания.",
        },
      },
      hobbies: {
        title: "Личные интересы",
        lead: "В свободное время я занимаюсь танцами, рисую, готовлю и читаю книги.",
        h1: "Танцы",
        h2: "Рисование",
        h3: "Кулинария",
        h4: "Чтение книг",
      },
    },
    projects: {
      title: "Учебные проекты",
      subtitle: "Командные и индивидуальные проекты, выполненные в ходе учёбы.",
      stackLabel: "Технологии:",
      p1: {
        tag: "Проект по программной инженерии",
        desc: "Веб-приложение, позволяющее студентам проверять доступность аудиторий кампуса по временным интервалам, существующим бронированиям и ограничениям аудиторий. Проект демонстрирует работу с требованиями, автоматизированное тестирование, рефакторинг и разработку с помощью ИИ.",
      },
      p2: {
        tag: "Мобильное приложение — командный проект",
        desc: "Приложение электронной библиотеки на Flutter, разработанное в рамках учебного командного проекта. Мой вклад был сосредоточен на аутентификации, управлении сессиями, функциях аккаунта пользователя и возможностях управления библиотекой.",
      },
      p3: {
        tag: "Учебный проект по веб-разработке",
        title: "Проект по веб-разработке",
        desc: "Учебный проект по веб-разработке, демонстрирующий практические навыки веб-программирования.",
        cta: "Открыть на GitHub",
      },
    },
    plans: {
      title: "Планы на будущее",
      subtitle: "Моё карьерное направление и цели профессионального развития.",
      goal: "Я хочу стать успешным ИТ-специалистом.",
      list: {
        p1: {
          title: "Развивать навыки",
          desc: "Совершенствовать навыки программирования и разработки ПО.",
        },
        p2: {
          title: "Получить практический опыт",
          desc: "Получить практический опыт в ИТ-индустрии.",
        },
        p3: {
          title: "Участвовать в проектах",
          desc: "Вносить вклад в значимые технологические проекты.",
        },
      },
    },
    contact: {
      title: "Контакты",
      subtitle: "Профессиональные профили и проекты.",
      github: "GitHub",
      linkedin: "LinkedIn",
      linkedinValue: "Открыть профиль LinkedIn",
      webdev: "Проект по веб-разработке",
    },
    privacy: {
      title: "Конфиденциальность",
      body: "Этот сайт — личное учебное портфолио. Он не требует регистрации посетителей и не собирает личные данные через формы. Локальное хранилище браузера используется только для запоминания выбранного языка. Внешние ссылки подчиняются политикам конфиденциальности соответствующих платформ.",
    },
    footer: {
      line: "Многоязычное личное портфолио — Айганым Марат.",
      year: "2026",
    },
  },

  kk: {
        aria: {
      mainNavigation: "Негізгі навигация",
      languageSelection: "Тіл таңдау",
      technicalSkills: "Техникалық дағдылар",
      personalInterests: "Жеке қызығушылықтар",
    },
    meta: {
      title: "Айғаным Марат — Жеке портфолио",
      description:
        "ҚБТУ-дағы «Ақпараттық жүйелер» мамандығының үшінші курс студенті Айғаным Мараттың көптілді жеке портфолиосы.",
      htmlLang: "kk",
    },
    skipLink: "Негізгі мазмұнға өту",
    menuOpen: "Мәзір",
    menuClose: "Жабу",
    nav: {
      intro: "Таныстыру",
      education: "Білім",
      subjects: "Пәндер",
      activities: "Жетістіктер",
      projects: "Жобалар",
      plans: "Жоспарлар",
      contact: "Байланыс",
    },
    intro: {
      eyebrow: "Ақпараттық жүйелер · ҚБТУ",
      greeting: "Сәлеметсіз бе, мен Айғаным Марат!",
      lead: "Мен Қазақ-Британ техникалық университетінің «Ақпараттық жүйелер» мамандығының үшінші курс студентімін. Бағдарламалық қамтамасыз етуді әзірлеу, заманауи технологиялар және іс жүзінде қолданылатын цифрлық шешімдер жасау маған қызық. Техникалық дағдыларым: Python, Flutter және JavaScript.",
      ctaProjects: "Жобаларымды көру",
      ctaContact: "Байланысу",
      photoAlt: "Айғаным Мараттың портреті",
    },
    education: {
      title: "Білім",
      subtitle: "Менің оқу жолым.",
      kbtu: {
        degree: "Бакалавриат (оқып жүрмін) — Ақпараттық жүйелер",
        school:
          "Қазақ-Британ техникалық университеті (ҚБТУ) — Ақпараттық технологиялар және инженерия мектебі (SITE)",
        year: "Бакалавриаттың үшінші курс студенті",
      },
    },
    subjects: {
      title: "Оқу пәндері",
      subtitle: "Бакалавриат бағдарламасында оқитын пәндерім.",
      list: {
        s1: {
          title: "Бағдарламалық инженерия",
          desc: "БҚ талаптары, жобалау, әзірлеу, тестілеу және ЖИ көмегімен инженерия.",
        },
        s2: {
          title: "Ақпараттық жүйелер негіздері",
          desc: "Ақпараттық жүйелер және олардың ұйымдар мен бизнес-процестердегі рөлі.",
        },
        s3: {
          title: "Киберқауіпсіздік",
          desc: "Қауіпсіздік қағидаттары, цифрлық тәуекелдер, қауіптер және қорғау механизмдері.",
        },
        s4: {
          title: "АҚ үшін бизнес негіздері",
          desc: "Бизнес-процестер, басқару және бизнеске ИТ-нің рөлі.",
        },
        s5: {
          title: "Мобильді қосымшаларды әзірлеу",
          desc: "Flutter және Dart тілдерінде мобильді қосымшаларды әзірлеу.",
        },
        s6: {
          title: "Дәстүрлі қазақ тілі",
          desc: "Қазақ тілі мен қарым-қатынас дағдыларын дамыту.",
        },
      },
    },
    activities: {
      title: "Жетістіктер мен белсенділік",
      subtitle: "Оқу бағдарламасынан тыс жетістіктер мен айналысатын істерім.",
      list: {
        a1: {
          title: "Биге қатысты жетістіктер",
          desc: "Би билерім үшін сертификаттар мен марапаттар алдым.",
        },
        a2: {
          title: "Математика бойынша жетістіктер",
          desc: "Математикадағы табыстарым үшін сертификаттар алдым.",
        },
        a3: {
          title: "Оқу топтық жобалары",
          desc: "Түрлі оқу топтық жобаларына қатысып, мойындау сертификаттарын алдым.",
        },
      },
      hobbies: {
        title: "Жеке қызығушылықтар",
        lead: "Бос уақытымда билеймін, сурет саламын, тамақ пісіремін және кітап оқимын.",
        h1: "Билеу",
        h2: "Сурет салу",
        h3: "Тамақ пісіру",
        h4: "Кітап оқу",
      },
    },
    projects: {
      title: "Оқу жобалары",
      subtitle: "Оқу кезінде орындаған жеке және топтық жобалар.",
      stackLabel: "Технологиялар:",
      p1: {
        tag: "Бағдарламалық инженерия жобасы",
        desc: "Студенттерге кампус аудиторияларының бос уақытын уақыт аралықтары, бар броньдар және аудитория шектеулері негізінде тексеруге мүмкіндік беретін веб-қосымша. Жоба талаптармен жұмысты, автоматтандырылған тестілеуді, рефакторингті және ЖИ көмегімен әзірлеуді көрсетеді.",
      },
      p2: {
        tag: "Мобильді қосымша — топтық жоба",
        desc: "Оқу топтық жобасы ретінде әзірленген Flutter негізіндегі электрондық кітапхана қосымшасы. Менің үлесім аутентификацияға, сессияларды басқаруға, пайдаланушы аккаунтының функцияларына және кітапхананы басқару мүмкіндіктеріне бағытталды.",
      },
      p3: {
        tag: "Веб-әзірлеу бойынша оқу жобасы",
        title: "Веб-әзірлеу жобасы",
        desc: "Веб-бағдарламалаудың іс жүзіндегі дағдыларын көрсететін оқу веб-жобасы.",
        cta: "GitHub-та ашу",
      },
    },
    plans: {
      title: "Болашақ жоспарлар",
      subtitle: "Менің мансаптық бағытым мен кәсіби даму мақсаттарым.",
      goal: "Мен сәтті ИТ-маман болғым келеді.",
      list: {
        p1: {
          title: "Дағдыларымды жетілдіру",
          desc: "Бағдарламалау және БҚ әзірлеу дағдыларымды жетілдіру.",
        },
        p2: {
          title: "Іс жүзіндегі тәжірибе алу",
          desc: "ИТ-индустриясында іс жүзіндегі тәжірибе алу.",
        },
        p3: {
          title: "Жобаларға үлес қосу",
          desc: "Маңызды технологиялық жобаларға үлес қосу.",
        },
      },
    },
    contact: {
      title: "Байланыс",
      subtitle: "Кәсіби профильдер мен жобалар.",
      github: "GitHub",
      linkedin: "LinkedIn",
      linkedinValue: "LinkedIn профилін ашу",
      webdev: "Веб-әзірлеу жобасы",
    },
    privacy: {
      title: "Құпиялық",
      body: "Бұл сайт — жеке оқу портфолиосы. Ол келушілерден тіркелуді талап етпейді және формалар арқылы жеке деректерді жинамайды. Браузердің жергілікті қоймасы тек таңдалған тілді есте сақтау үшін қолданылады. Сыртқы сілтемелер тиісті платформалардың құпиялық саясаттарына бағынады.",
    },
    footer: {
      line: "Көптілді жеке портфолио — Айғаным Марат.",
      year: "2026",
    },
  },
};
