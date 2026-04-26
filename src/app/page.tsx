'use client'

import { useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  ArrowLeft,
  BookOpen,
  Layers,
  Lock,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Trophy,
  Home as HomeIcon,
  Sparkles,
  Brain,
  GraduationCap,
  BookMarked,
} from 'lucide-react'

// ─── Types ───────────────────────────────────────────────────────
type Screen =
  | { type: 'home' }
  | { type: 'section'; id: number }
  | { type: 'subsection'; sectionId: number; subId: string }
  | { type: 'lecture'; sectionId: number; subId: string }
  | { type: 'flashcards'; sectionId: number; subId: string }
  | { type: 'quiz'; sectionId: number; subId: string }

interface Flashcard {
  term: string
  definition: string
}

interface QuizQuestion {
  question: string
  answer: string
}

interface SubSection {
  id: string
  number: string
  title: string
  flashcards: Flashcard[]
  quizQuestions: QuizQuestion[]
  lecture: string
}

interface Section {
  id: number
  number: string
  title: string
  fullTitle: string
  locked: boolean
  subSections: SubSection[]
}

// ─── Data ────────────────────────────────────────────────────────
const sections: Section[] = [
  {
    id: 1,
    number: '1',
    title: 'Древняя история',
    fullTitle: 'Раздел 1: Древняя история Казахстана',
    locked: false,
    subSections: [
      {
        id: '1.1',
        number: '1.1',
        title: 'Каменный век',
        flashcards: [
          { term: 'Палеолит', definition: 'Древнекаменный век, 2,5 млн — 12 тыс. лет до н.э.' },
          { term: 'Мезолит', definition: 'Среднекаменный век, 12 — 5 тыс. лет до н.э.' },
          { term: 'Неолит', definition: 'Новокаменный век, 5 — 3 тыс. лет до н.э.' },
          { term: 'Энеолит', definition: 'Медно-каменный век, 3000 — 2800 лет до н.э.' },
          { term: 'Олдувай, Ашель, Мустье', definition: 'Три эпохи Нижнего палеолита' },
          { term: 'Шакпаката и Арыстанды', definition: 'Древнейшие стоянки Раннего палеолита на юге Казахстана' },
          { term: 'Homo Sapiens', definition: '«Человек разумный», появился в Верхнем палеолите' },
          { term: 'Лук и стрелы', definition: 'Ключевое изобретение Мезолита, повысившее мобильность' },
          { term: 'Микролиты', definition: 'Мелкие каменные пластины в Мезолите, вкладыши для орудий' },
          { term: 'Неолитическая революция', definition: 'Переход от присваивающего хозяйства к производящему' },
          { term: 'Эпоха «глиняных горшков»', definition: 'Неофициальное название Неолита' },
          { term: 'Ботай', definition: 'Уникальное поселение Энеолита, Северный Казахстан' },
          { term: 'Виктор Зайберт', definition: 'Учёный, доказавший одомашнивание лошади в Ботае' },
          { term: 'Саксаульская стоянка', definition: 'Приаралье, кости домашних животных — доказательство скотоводства' },
        ],
        quizQuestions: [
          { question: 'Как называется период в истории Казахстана, охватывающий 2,5 млн — 12 тыс. лет до н.э.?', answer: 'Палеолит (Древнекаменный век).' },
          { question: 'Какой хронологический период соответствует Мезолиту (Среднекаменному веку) в Казахстане?', answer: '12 — 5 тыс. лет до н.э.' },
          { question: 'В какие временные рамки входил Неолит (Новокаменный век)?', answer: '5 — 3 тыс. лет до н.э.' },
          { question: 'Какой период называют «Медно-каменным веком» (Энеолитом)?', answer: '3000 — 2800 лет до н.э.' },
          { question: 'Что является главной логикой развития человека в Каменном веке на территории Казахстана?', answer: 'Адаптация к окружающей среде и переход к производящему хозяйству.' },
          { question: 'В какой период Каменного века произошло появление «человека разумного» (Homo Sapiens)?', answer: 'Верхний (Поздний) палеолит.' },
          { question: 'Назовите три эпохи, на которые делится Нижний (Ранний) палеолит.', answer: 'Олдувай, Ашель и Мустье.' },
          { question: 'Какое ключевое изобретение Мезолита сделало человека более мобильным?', answer: 'Лук и стрелы.' },
          { question: 'Что такое «микролиты», появившиеся в эпоху Мезолита?', answer: 'Мелкие каменные пластины, использовавшиеся как вкладыши для орудий.' },
          { question: 'В чем заключается суть «Неолитической революции»?', answer: 'Переход от присваивающего хозяйства (охота, собирательство) к производящему (скотоводство, земледелие).' },
          { question: 'Какое неофициальное название получил Неолит из-за массового появления глиняной посуды?', answer: 'Эпоха «глиняных горшков».' },
          { question: 'Какая технологическая особенность отличает Энеолит от предыдущих периодов?', answer: 'Первое использование металла (медь) при сохранении каменных орудий.' },
          { question: 'Что является предметом изучения истории Казахстана?', answer: 'Закономерности развития общества на территории страны с древнейших времён до наших дней.' },
          { question: 'Какая задача курса истории Казахстана связана с процессом формирования народа?', answer: 'Восстановление объективной картины этногенеза.' },
          { question: 'Назовите самые древние стоянки Раннего палеолита, найденные на юге Казахстана.', answer: 'Шакпаката (Мангыстау) и Арыстанды (Каратау).' },
          { question: 'В какую эпоху древние люди научились добывать огонь трением?', answer: 'Средний палеолит (Мустье).' },
          { question: 'На какой стоянке были найдены кости домашних животных, доказывающие начало скотоводства в неолите?', answer: 'Саксаульская (Приаралье).' },
          { question: 'Где расположено уникальное поселение Энеолита под названием Ботай?', answer: 'Северный Казахстан.' },
          { question: 'Какой учёный доказал, что лошадь была впервые одомашнена в Ботайской культуре?', answer: 'Виктор Зайберт.' },
          { question: 'Какое животное, согласно данным археологии Ботая, стало основой кочевой цивилизации в Энеолите?', answer: 'Лошадь.' },
        ],
        lecture: `Каменный век охватывает период от 2,5 млн до 2800 лет до н.э. и делится на:

• Палеолит (2,5 млн — 12 тыс. лет до н.э.)
• Мезолит (12 — 5 тыс. лет до н.э.)
• Неолит (5 — 3 тыс. лет до н.э.)
• Энеолит (3000 — 2800 лет до н.э.)

Главная логика — адаптация к окружающей среде и переход к производящему хозяйству.

── Палеолит ──

Палеолит делится на:

Нижний (2,5 млн — 140 тыс. лет до н.э.): Олдувай, Ашель, Мустье. Древнейшие стоянки — Шакпаката (Мангыстау) и Арыстанды (Каратау).

Средний (Мустье): Неандертальцы, добывание огня трением.

Верхний (40 — 12 тыс. лет до н.э.): Появление Homo Sapiens, родовые общины, зарождение искусства.

── Мезолит ──

Изобретение лука и стрел, микролитов, бумеранга. Человек стал более мобильным.

── Неолит ──

Неолитическая революция — переход от присваивающего к производящему хозяйству. Появление глиняной посуды. Стоянка Саксаульская (Приаралье) — найдены кости домашних животных.

── Энеолит ──

Ботай (Северный Казахстан) — впервые одомашнена лошадь (Виктор Зайберт). Первое использование меди.`,
      },
      {
        id: '1.2',
        number: '1.2',
        title: 'Бронзовый век',
        flashcards: [
          { term: 'Эпоха бронзы', definition: 'XVIII — VIII вв. до н.э.' },
          { term: 'Бронза', definition: 'Сплав меди и олова' },
          { term: 'Центральный Казахстан', definition: 'Крупнейший горнорудный центр эпохи бронзы (Жезказган)' },
          { term: 'Патриархат', definition: 'Социальная форма правления, сменившая матриархат в бронзовом веке' },
          { term: 'Андроновская культура', definition: 'Крупнейшая культура Евразии эпохи бронзы' },
          { term: 'Европеоидный тип', definition: 'Антропологический тип андроновцев' },
          { term: 'Тамгалы', definition: 'Место петроглифов с «солнцеголовыми» божествами, Семиречье' },
          { term: 'Бегазы-Дандыбаевская культура', definition: 'Сменила андроновцев в Поздней бронзе, Центральный Казахстан' },
          { term: 'Алькей Маргулан', definition: 'Археолог, открывший Бегазы-Дандыбаевскую культуру' },
          { term: 'Мавзолеи из гранитных плит', definition: 'Характерная архитектура Бегазы-Дандыбаевской культуры' },
          { term: 'Боевые колесницы', definition: '«Танки» древности, боевое средство андроновцев' },
          { term: 'Нуринский период', definition: 'Первый период Андроновского этапа бронзового века' },
        ],
        quizQuestions: [
          { question: 'Какой хронологический период охватывает Эпоха бронзы в Казахстане?', answer: 'XVIII — VIII вв. до н.э.' },
          { question: 'Сплав каких металлов позволил людям создать бронзу?', answer: 'Медь и олово.' },
          { question: 'Какой регион Казахстана стал крупнейшим горнорудным центром в Эпоху бронзы?', answer: 'Центральный Казахстан (медь Жезказгана).' },
          { question: 'Какая социальная форма правления сменила матриархат в Эпоху бронзы?', answer: 'Патриархат.' },
          { question: 'Назовите крупнейшую культуру Евразии Эпохи бронзы, основные памятники которой находятся в Казахстане.', answer: 'Андроновская культура.' },
          { question: 'К какому антропологическому типу относились представители Андроновской культуры?', answer: 'Европеоидный.' },
          { question: 'Где находятся знаменитые петроглифы Эпохи бронзы с изображением «солнцеголовых» божеств?', answer: 'Тамгалы (Семиречье).' },
          { question: 'Как называлась культура Центрального Казахстана, сменившая андроновцев в период Поздней бронзы?', answer: 'Бегазы-Дандыбаевская культура.' },
          { question: 'Какой археолог открыл и исследовал Бегазы-Дандыбаевскую культуру?', answer: 'Алькей Маргулан.' },
          { question: 'Какая характерная архитектурная особенность присуща Бегазы-Дандыбаевской культуре?', answer: 'Огромные мавзолеи и гробницы из гранитных плит для вождей.' },
          { question: 'Как назывались боевые средства передвижения андроновцев, которые историки сравнивают с танками того времени?', answer: 'Боевые колесницы.' },
          { question: 'Назовите первый период Андроновского этапа бронзового века.', answer: 'Нуринский.' },
        ],
        lecture: `Эпоха бронзы (XVIII — VIII вв. до н.э.) — время технологического скачка. Люди научились смешивать медь и олово, получив бронзу. Казахстан стал крупнейшим горнорудным центром (Жезказган). Произошла смена матриархата на патриархат.

── Андроновская культура (XVIII — XII вв. до н.э.) ──

• Одна из крупнейших культур Евразии
• Антропология: европеоидный тип
• Религия: культ огня и солнца
• Петроглифы Тамгалы (Семиречье) — солнцеголовые божества
• Боевые колесницы — «танки» того времени
• Три периода: Нуринский, Атасуский, Замараевский

── Бегазы-Дандыбаевская культура (XII — VIII вв. до н.э.) ──

• Центральный Казахстан
• Открыта археологом Алькеем Маргуланом
• Огромные мавзолеи из гранитных плит для вождей
• Переход к основам кочевого скотоводства`,
      },
      {
        id: '1.3',
        number: '1.3',
        title: 'Ранний железный век',
        flashcards: [
          { term: 'Ранний железный век', definition: 'Начался с освоения технологии получения и обработки железа' },
          { term: 'Саки-тиграхауда', definition: 'Группа саков в остроконечных шапках, проживавшая в Семиречье' },
          { term: 'Саки-хаумаварга', definition: '«Варящие напиток хаома» — группа саков (по персидским источникам)' },
          { term: 'Звериный стиль', definition: 'Изображение животных в динамике как символов борьбы и движения' },
          { term: 'Курган Иссык', definition: 'Место находки «Золотого человека» в 1969 году' },
          { term: 'Кемаль Акишев', definition: 'Первооткрыватель иссыкского «Золотого человека»' },
          { term: 'Чигучен', definition: 'Столица государства усуней (Город Красной долины)' },
          { term: 'Гунмо', definition: 'Титул верховного правителя государства усуней' },
          { term: 'Канглы', definition: 'Государство с центром в долине Сырдарьи' },
          { term: 'Модэ каган', definition: 'Основатель империи гуннов (хунну) в 209 г. до н.э.' },
          { term: 'Аттила', definition: '«Бич Божий», легендарный вождь гуннов' },
          { term: 'Томирис', definition: 'Царица саков-массагетов, победившая персидского царя Кира II' },
          { term: 'Акинак', definition: 'Короткий железный меч сакских воинов' },
          { term: 'Красная одежда', definition: 'Цвет одежды сакских воинов' },
          { term: 'Общинники', definition: 'Сословие саков, носившее жёлтую или синюю одежду' },
        ],
        quizQuestions: [
          { question: 'Какой триггер ознаменовал начало Раннего железного века?', answer: 'Освоение технологии получения и обработки железа.' },
          { question: 'Назовите три основные группы сакских племён.', answer: 'Тиграхауда, Парадарайя и Хаумаварга.' },
          { question: 'Какая группа саков носила остроконечные шапки и проживала в Семиречье?', answer: 'Саки-тиграхауда.' },
          { question: 'Что характеризует «звериный стиль» в искусстве ранних кочевников?', answer: 'Изображение животных в динамике как символов борьбы и движения.' },
          { question: 'В каком кургане был найден «Золотой человек» (Алтын адам) в 1969 году?', answer: 'Курган Иссык.' },
          { question: 'Кто является первооткрывателем иссыкского «Золотого человека»?', answer: 'Кемаль Акишев.' },
          { question: 'Как называлась столица государства усуней в Семиречье?', answer: 'Чигучен (Город Красной долины).' },
          { question: 'Какой титул носил верховный правитель государства усуней?', answer: 'Гунмо.' },
          { question: 'В долине какой реки располагался центр государства Канглы?', answer: 'Сырдарья.' },
          { question: 'Кто был основателем империи гуннов (хунну) в 209 г. до н.э.?', answer: 'Модэ каган.' },
          { question: 'Какое имя носил легендарный вождь гуннов, прозванный в Европе «Бичом Божьим»?', answer: 'Аттила.' },
          { question: 'Согласно сакской сословной системе, люди какой профессии носили одежду красного цвета?', answer: 'Воины.' },
          { question: 'Кто такая Томирис и против какого царя она сражалась?', answer: 'Царица саков-массагетов, победившая персидского царя Кира II.' },
          { question: 'Как назывался короткий железный меч, характерный для сакских воинов?', answer: 'Акинак.' },
          { question: 'В чём заключалось историческое значение Великого переселения народов, начатого гуннами?', answer: 'Глобальное смешение племён и начало тюркизации кочевников Центральной Азии.' },
          { question: 'Какую группу саков персидские источники называли «варящими напиток хаома»?', answer: 'Саки-хаумаварга.' },
          { question: 'В каком веке произошло разделение гуннов на южных и северных?', answer: 'В середине I века до н.э.' },
          { question: 'Как изменился облик кочевников Центральной Азии после смешения с гуннами?', answer: 'Начался процесс тюркизации внешнего облика.' },
          { question: 'Как называлось сословие общинников у саков, и какие цвета одежды им соответствовали?', answer: 'Общинники (жёлтый или синий цвета).' },
        ],
        lecture: `Главный триггер — освоение железа. Период VIII — III вв. до н.э. для саков, III в. до н.э. — IV в. н.э. для усуней и канглов.

── Саки (VIII — III вв. до н.э.) ──

Три группы:
• Тиграхауда (остроконечные шапки, Семиречье)
• Парадарайя (заморские, Приаралье)
• Хаумаварга (варящие хаома, Мургаб)

• Звериный стиль — животные в динамике
• Золотой человек — курган Иссык (1969 г., К. Акишев)
• Сословия: воины (красная одежда), жрецы (белая), общинники (жёлтая/синяя)
• Томирис — царица саков-массагетов, победила Кира II
• Акинак — короткий железный меч

── Усуни ──

Столица Чигучен, правитель Гунмо.

── Канглы ──

Центр в долине Сырдарьи.

── Гунны ──

Модэ каган (209 г. до н.э.), Аттила «Бич Божий».

Великое переселение народов — начало тюркизации кочевников.`,
      },
      {
        id: '1.4',
        number: '1.4',
        title: 'Тюркские каганаты и ВШП',
        flashcards: [
          { term: 'Тюркский каганат', definition: '552 — 603 гг.' },
          { term: 'Бумын каган', definition: 'Основатель единого Тюркского каганата' },
          { term: 'Каган', definition: 'Высший титул правителя в тюркских государствах' },
          { term: 'Западно-Тюркский каганат', definition: '603 — 704 гг., центр в Семиречье (Жетысу)' },
          { term: 'Суяб', definition: 'Столица Западно-Тюркского каганата' },
          { term: 'Атлахская битва', definition: '751 г. — остановила экспансию Китая в Центральную Азию' },
          { term: 'Арабы', definition: 'Союзники тюргешей в Атлахской битве против китайской армии' },
          { term: 'Тараз', definition: 'Город, где началась чеканка собственной монеты Тюргешского каганата' },
          { term: 'Древнетюркская руническая письменность', definition: 'Первая евразийская письменность, созданная тюрками (Орхоно-Енисейская)' },
          { term: 'Великий Шёлковый путь', definition: 'Канал культурного обмена, распространения религий и технологий' },
          { term: 'Отрар, Тараз, Испиджаб, Туркестан', definition: 'Основные города-центры торговли на трассах Шёлкового пути' },
          { term: '«Он ок будун»', definition: 'Система племенного деления в Западно-Тюркском каганате (десять племён)' },
        ],
        quizQuestions: [
          { question: 'Какое государство существовало на территории Казахстана в 552 — 603 гг.?', answer: 'Тюркский каганат.' },
          { question: 'Кто был основателем единого Тюркского каганата?', answer: 'Бумын каган.' },
          { question: 'Как назывался высший титул правителя в тюркских государствах?', answer: 'Каган.' },
          { question: 'В какой части Казахстана находился центр Западно-Тюркского каганата?', answer: 'Семиречье (Жетысу).' },
          { question: 'Назовите столицу Западно-Тюркского каганата.', answer: 'Суяб.' },
          { question: 'Какая битва в 751 году остановила экспансию Китая в Центральную Азию?', answer: 'Атлахская битва.' },
          { question: 'Кто был союзником тюргешей в Атлахской битве против китайской армии?', answer: 'Арабы.' },
          { question: 'В каком городе Тюргешского каганата началась чеканка собственной монеты?', answer: 'Тараз.' },
          { question: 'Как называлась первая евразийская письменность, созданная тюрками?', answer: 'Древнетюркская руническая письменность (Орхоно-Енисейская).' },
          { question: 'Какую роль играл Великий Шёлковый путь помимо торгового обмена?', answer: 'Канал культурного обмена, распространения религий и технологий.' },
          { question: 'Назовите основные города-центры торговли на трассах Шёлкового пути в Казахстане.', answer: 'Отрар, Тараз, Испиджаб, Туркестан.' },
          { question: 'Как называлась столица Тюргешского каганата при Ушлик кагане?', answer: 'Суяб.' },
          { question: 'Как называлась система племенного деления в Западно-Тюркском каганате?', answer: '«Он ок будун» (десять племён).' },
        ],
        lecture: `── Тюркский каганат (552—603 гг.) ──

Основатель Бумын каган.

── Западно-Тюркский каганат (603—704 гг.) ──

Центр в Семиречье, столица Суяб, «Он ок будун».

── Тюргешский каганат (704—756 гг.) ──

Ушлик каган, чеканка монеты в Таразе.

── Атлахская битва (751 г.) ──

Тюрки и арабы против Китая. Тюргеши и арабы победили.

── Великий Шёлковый путь ──

Города Тараз, Испиджаб, Отрар, Туркестан. Распространение религий и технологий.

── Письменность ──

Древнетюркская руническая письменность (Орхоно-Енисейская).`,
      },
      {
        id: '1.5',
        number: '1.5',
        title: 'Развитое средневековье',
        flashcards: [
          { term: 'Карлукский каганат', definition: '756 — 940 гг.' },
          { term: 'Принятие ислама', definition: '960 г., радикально изменило культуру и письменность в государстве Караханидов' },
          { term: 'Икта', definition: 'Система сбора налогов в государстве Караханидов' },
          { term: 'Дешт-и-Кипчак', definition: 'Обширная степная территория, где доминировали кипчаки' },
          { term: 'Сыгнак', definition: 'Центр восточного крыла Кипчакского ханства' },
          { term: 'Аль-Фараби', definition: 'Учёный из Отрара, «Второй учитель» (после Аристотеля)' },
          { term: 'Махмуд Кашгари', definition: 'Автор первого словаря тюркских наречий «Диван лугат ат-тюрк»' },
          { term: 'Юсуф Баласагуни', definition: 'Автор «Кутадгу билик» (Благодатное знание)' },
          { term: 'Ходжа Ахмет Яссауи', definition: 'Основатель суфийского ордена в степи' },
          { term: 'Шахристан', definition: 'Центральная часть средневекового города внутри стен, где жила знать' },
          { term: 'Рабад', definition: 'Торгово-промышленное предместье средневекового города' },
          { term: 'Цитадель', definition: 'Самая укреплённая часть города с дворцом правителя' },
          { term: 'Несторианство', definition: 'Ветвь христианства, которую исповедовали найманы и кереи' },
          { term: 'Кипчаки', definition: 'Основное этническое ядро будущего казахского этноса в XI–XIII вв.' },
          { term: 'Сатук Богра-хан', definition: 'Первый правитель Караханидов, принявший ислам' },
        ],
        quizQuestions: [
          { question: 'Какое государство сменило Тюргешский каганат и существовало в 756 — 940 гг.?', answer: 'Карлукский каганат.' },
          { question: 'Какое событие 960 года радикально изменило культуру и письменность в государстве Караханидов?', answer: 'Принятие ислама как государственной религии.' },
          { question: 'Как называлась система сбора налогов в государстве Караханидов?', answer: 'Икта.' },
          { question: 'Как в Средние века называлась обширная степная территория, где доминировали племена кипчаков?', answer: 'Дешт-и-Кипчак (Степь кипчаков).' },
          { question: 'Назовите город, который был центром восточного крыла Кипчакского ханства.', answer: 'Сыгнак.' },
          { question: 'Какой учёный, родившийся в Отраре, получил почётное звание «Второй учитель»?', answer: 'Аль-Фараби.' },
          { question: 'Кто является автором первого словаря тюркских наречий «Диван лугат ат-тюрк»?', answer: 'Махмуд Кашгари.' },
          { question: 'Как называется труд Юсуфа Баласагуни, ставший памятником тюркской литературы?', answer: '«Кутадгу билик» (Благодатное знание).' },
          { question: 'Кто основал суфийский орден в степи и стал духовным наставником для многих тюрков?', answer: 'Ходжа Ахмет Яссауи.' },
          { question: 'Какая часть средневекового города называлась Шахристаном?', answer: 'Центральная часть внутри городских стен, где жила знать.' },
          { question: 'Что такое «Рабад» в структуре средневекового города?', answer: 'Торгово-промышленное предместье, где жили и работали ремесленники.' },
          { question: 'Как называлась самая укреплённая часть города, где находился дворец правителя?', answer: 'Цитадель.' },
          { question: 'Какую религию исповедовала значительная часть племён найманов и кереев до вхождения в состав империи Чингисхана?', answer: 'Несторианство (ветвь христианства).' },
          { question: 'Какой народ составил основное этническое ядро будущего казахского этноса в XI–XIII веках?', answer: 'Кипчаки.' },
          { question: 'Кто был первым правителем государства Караханидов, принявшим ислам?', answer: 'Сатук Богра-хан.' },
        ],
        lecture: `── Карлукский каганат (756—940 гг.) ──

── Караханиды (942—1210 гг.) ──

Принятие ислама в 960 г., Сатук Богра-хан, система икта.

── Кипчакское ханство (XI в. — 1219 г.) ──

Дешт-и-Кипчак, центр восточного крыла — Сыгнак.

── Великие мыслители ──

• Аль-Фараби — «Второй учитель»
• Махмуд Кашгари — «Диван лугат ат-тюрк»
• Юсуф Баласагуни — «Кутадгу билик»
• Ходжа Ахмет Яссауи — основатель суфийского ордена

── Структура города ──

• Рабад — торгово-промышленное предместье
• Шахристан — центральная часть
• Цитадель — укреплённая часть с дворцом

── Религия ──

Найманы и Кереи исповедовали несторианство.`,
      },
    ],
  },
  {
    id: 2,
    number: '2',
    title: 'Средневековая история',
    fullTitle: 'Раздел 2: Средневековая история Казахстана',
    locked: true,
    subSections: [],
  },
  {
    id: 3,
    number: '3',
    title: 'Новое время',
    fullTitle: 'Раздел 3: Новое время',
    locked: true,
    subSections: [],
  },
  {
    id: 4,
    number: '4',
    title: 'Новейшая история',
    fullTitle: 'Раздел 4: Новейшая история Казахстана',
    locked: true,
    subSections: [],
  },
]

// ─── Helpers ─────────────────────────────────────────────────────
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function generateQuizOptions(
  question: QuizQuestion,
  allQuestions: QuizQuestion[]
): string[] {
  const wrongAnswers = allQuestions
    .filter((q) => q.answer !== question.answer)
    .map((q) => q.answer)
  const wrongSample = shuffle(wrongAnswers).slice(0, 3)
  return shuffle([question.answer, ...wrongSample])
}

// ─── Animation Variants ─────────────────────────────────────────
const pageVariants = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  exit: { opacity: 0, x: -40, transition: { duration: 0.2, ease: 'easeIn' } },
}

const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.35, ease: 'easeOut' },
  }),
}

// ─── Color Helpers ──────────────────────────────────────────────
const BLUE = '#2563EB'
const BLUE_LIGHT = '#EFF6FF'
const BLUE_MID = '#DBEAFE'

// ─── Sub Components ─────────────────────────────────────────────

function BackButton({ onClick, label }: { onClick: () => void; label?: string }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 text-sm font-medium transition-colors hover:opacity-70 active:scale-95"
      style={{ color: BLUE }}
    >
      <ArrowLeft className="w-5 h-5" />
      <span>{label || 'Назад'}</span>
    </button>
  )
}

// ─── Screen: Home ───────────────────────────────────────────────
function HomeScreen({ onNavigate }: { onNavigate: (s: Screen) => void }) {
  return (
    <motion.div
      key="home"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen flex flex-col"
    >
      {/* Header */}
      <div className="pt-12 pb-8 px-4 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
          className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg"
          style={{ backgroundColor: BLUE }}
        >
          <GraduationCap className="w-10 h-10 text-white" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="text-3xl font-bold tracking-tight"
          style={{ color: BLUE }}
        >
          История Казахстана
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-gray-500 mt-2 text-base"
        >
          Интерактивный учебник
        </motion.p>
      </div>

      {/* Sections */}
      <div className="flex-1 px-4 pb-8 space-y-3 max-w-lg mx-auto w-full">
        {sections.map((section, i) => (
          <motion.div
            key={section.id}
            custom={i}
            variants={cardVariants}
            initial="initial"
            animate="animate"
          >
            {section.locked ? (
              <div
                className="rounded-2xl p-4 flex items-center gap-4 border border-gray-200 bg-gray-50"
              >
                <div className="w-12 h-12 rounded-xl bg-gray-200 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5 text-gray-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-400">
                    Раздел {section.number}
                  </p>
                  <p className="text-sm text-gray-400">{section.title}</p>
                </div>
                <Badge variant="secondary" className="text-xs text-gray-400">
                  Скоро
                </Badge>
              </div>
            ) : (
              <button
                onClick={() =>
                  onNavigate({ type: 'section', id: section.id })
                }
                className="w-full rounded-2xl p-4 flex items-center gap-4 border-2 transition-all hover:shadow-md active:scale-[0.98] text-left"
                style={{
                  borderColor: BLUE,
                  backgroundColor: BLUE_LIGHT,
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                  style={{ backgroundColor: BLUE }}
                >
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold" style={{ color: BLUE }}>
                    Раздел {section.number}
                  </p>
                  <p className="text-sm text-gray-700">{section.title}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Badge
                    className="text-xs font-semibold"
                    style={{ backgroundColor: BLUE, color: 'white' }}
                  >
                    {section.subSections.length}主题
                  </Badge>
                </div>
              </button>
            )}
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-gray-400">
        © 2024 История Казахстана
      </footer>
    </motion.div>
  )
}

// ─── Screen: Section Detail ─────────────────────────────────────
function SectionDetailScreen({
  section,
  onNavigate,
}: {
  section: Section
  onNavigate: (s: Screen) => void
}) {
  return (
    <motion.div
      key="section-detail"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen flex flex-col"
    >
      <div className="px-4 pt-6 pb-4">
        <BackButton onClick={() => onNavigate({ type: 'home' })} />
      </div>

      <div className="px-4 pb-3 max-w-lg mx-auto w-full">
        <h1 className="text-2xl font-bold" style={{ color: BLUE }}>
          {section.fullTitle}
        </h1>
      </div>

      {/* Lecture Button */}
      <div className="px-4 pb-4 max-w-lg mx-auto w-full">
        <button
          onClick={() =>
            onNavigate({
              type: 'lecture',
              sectionId: section.id,
              subId: section.subSections[0].id,
            })
          }
          className="w-full rounded-2xl p-4 flex items-center gap-3 border-2 transition-all hover:shadow-md active:scale-[0.98]"
          style={{ borderColor: BLUE, backgroundColor: BLUE_LIGHT }}
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: BLUE }}
          >
            <BookMarked className="w-5 h-5 text-white" />
          </div>
          <div className="text-left">
            <p className="font-bold" style={{ color: BLUE }}>
              📖 Лекция
            </p>
            <p className="text-xs text-gray-500">Полный конспект раздела</p>
          </div>
        </button>
      </div>

      {/* Sub-sections */}
      <div className="flex-1 px-4 pb-8 space-y-3 max-w-lg mx-auto w-full">
        <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
          Подразделы
        </p>
        {section.subSections.map((sub, i) => (
          <motion.div
            key={sub.id}
            custom={i}
            variants={cardVariants}
            initial="initial"
            animate="animate"
          >
            <button
              onClick={() =>
                onNavigate({
                  type: 'subsection',
                  sectionId: section.id,
                  subId: sub.id,
                })
              }
              className="w-full rounded-2xl p-4 flex items-center gap-4 border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md active:scale-[0.98] text-left"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-sm"
                style={{ backgroundColor: BLUE }}
              >
                {sub.number}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800">{sub.title}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Badge variant="secondary" className="text-xs">
                  🃏 {sub.flashcards.length}
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  ❓ {sub.quizQuestions.length}
                </Badge>
              </div>
            </button>
          </motion.div>
        ))}
      </div>

      <footer className="py-6 text-center text-xs text-gray-400">
        © 2024 История Казахстана
      </footer>
    </motion.div>
  )
}

// ─── Screen: Sub-section Menu ───────────────────────────────────
function SubSectionMenuScreen({
  sectionId,
  subId,
  onNavigate,
}: {
  sectionId: number
  subId: string
  onNavigate: (s: Screen) => void
}) {
  const section = sections.find((s) => s.id === sectionId)!
  const sub = section.subSections.find((s) => s.id === subId)!

  return (
    <motion.div
      key="subsection-menu"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen flex flex-col"
    >
      <div className="px-4 pt-6 pb-4">
        <BackButton
          onClick={() => onNavigate({ type: 'section', id: sectionId })}
        />
      </div>

      <div className="px-4 pb-6 max-w-lg mx-auto w-full">
        <h2 className="text-2xl font-bold" style={{ color: BLUE }}>
          {sub.number} {sub.title}
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          {sub.flashcards.length} карточек · {sub.quizQuestions.length} вопросов
        </p>
      </div>

      <div className="flex-1 px-4 pb-8 space-y-4 max-w-lg mx-auto w-full">
        {/* Flashcards Card */}
        <motion.button
          custom={0}
          variants={cardVariants}
          initial="initial"
          animate="animate"
          onClick={() =>
            onNavigate({ type: 'flashcards', sectionId, subId })
          }
          className="w-full rounded-3xl p-6 flex flex-col items-center justify-center gap-3 border-2 bg-white shadow-sm transition-all hover:shadow-lg active:scale-[0.98] min-h-[160px]"
          style={{ borderColor: BLUE }}
        >
          <div className="text-5xl">🃏</div>
          <p className="text-xl font-bold" style={{ color: BLUE }}>
            Карточки
          </p>
          <p className="text-sm text-gray-500">
            {sub.flashcards.length} терминов для запоминания
          </p>
        </motion.button>

        {/* Quiz Card */}
        <motion.button
          custom={1}
          variants={cardVariants}
          initial="initial"
          animate="animate"
          onClick={() => onNavigate({ type: 'quiz', sectionId, subId })}
          className="w-full rounded-3xl p-6 flex flex-col items-center justify-center gap-3 border-2 bg-white shadow-sm transition-all hover:shadow-lg active:scale-[0.98] min-h-[160px]"
          style={{ borderColor: '#F59E0B', backgroundColor: '#FFFBEB' }}
        >
          <div className="text-5xl">❓</div>
          <p className="text-xl font-bold" style={{ color: '#D97706' }}>
            Квиз
          </p>
          <p className="text-sm text-gray-500">
            {sub.quizQuestions.length} вопросов с вариантами ответов
          </p>
        </motion.button>

        {/* Lecture Card */}
        <motion.button
          custom={2}
          variants={cardVariants}
          initial="initial"
          animate="animate"
          onClick={() => onNavigate({ type: 'lecture', sectionId, subId })}
          className="w-full rounded-3xl p-6 flex flex-col items-center justify-center gap-3 border-2 bg-white shadow-sm transition-all hover:shadow-lg active:scale-[0.98] min-h-[120px]"
          style={{ borderColor: '#10B981', backgroundColor: '#ECFDF5' }}
        >
          <div className="text-5xl">📖</div>
          <p className="text-xl font-bold" style={{ color: '#059669' }}>
            Лекция
          </p>
          <p className="text-sm text-gray-500">Полный конспект</p>
        </motion.button>
      </div>
    </motion.div>
  )
}

// ─── Screen: Lecture View ───────────────────────────────────────
function LectureScreen({
  sectionId,
  subId,
  onNavigate,
}: {
  sectionId: number
  subId: string
  onNavigate: (s: Screen) => void
}) {
  const section = sections.find((s) => s.id === sectionId)!
  const sub = section.subSections.find((s) => s.id === subId)!
  const allLectures = section.subSections.map((s) => ({
    id: s.id,
    title: s.title,
  }))

  const lines = sub.lecture.split('\n')

  return (
    <motion.div
      key="lecture"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen flex flex-col"
    >
      <div className="px-4 pt-6 pb-4 flex items-center justify-between">
        <BackButton
          onClick={() =>
            onNavigate({ type: 'subsection', sectionId, subId })
          }
        />
        <h2 className="text-sm font-semibold text-gray-400">
          Лекция
        </h2>
      </div>

      <div className="px-4 pb-4 max-w-lg mx-auto w-full">
        <h1 className="text-xl font-bold" style={{ color: BLUE }}>
          {sub.number} {sub.title}
        </h1>
      </div>

      {/* Lecture Tabs */}
      <div className="px-4 pb-3 max-w-lg mx-auto w-full flex gap-2 overflow-x-auto">
        {allLectures.map((lec) => (
          <button
            key={lec.id}
            onClick={() =>
              onNavigate({ type: 'lecture', sectionId, subId: lec.id })
            }
            className="shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors"
            style={
              lec.id === subId
                ? { backgroundColor: BLUE, color: 'white' }
                : { backgroundColor: BLUE_LIGHT, color: BLUE }
            }
          >
            {lec.id}
          </button>
        ))}
      </div>

      {/* Lecture Content */}
      <div className="flex-1 px-4 pb-8 max-w-lg mx-auto w-full">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm space-y-1">
          {lines.map((line, i) => {
            if (!line.trim()) return <div key={i} className="h-3" />
            if (line.startsWith('──') && line.endsWith('──')) {
              return (
                <h3
                  key={i}
                  className="font-bold text-base mt-4 mb-1"
                  style={{ color: BLUE }}
                >
                  {line.replace(/──/g, '').trim()}
                </h3>
              )
            }
            if (line.startsWith('•')) {
              return (
                <p key={i} className="text-sm text-gray-700 pl-2 leading-relaxed">
                  {line}
                </p>
              )
            }
            return (
              <p key={i} className="text-sm text-gray-700 leading-relaxed">
                {line}
              </p>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}

// ─── Screen: Flashcards ─────────────────────────────────────────
function FlashcardsScreen({
  sectionId,
  subId,
  onNavigate,
}: {
  sectionId: number
  subId: string
  onNavigate: (s: Screen) => void
}) {
  const section = sections.find((s) => s.id === sectionId)!
  const sub = section.subSections.find((s) => s.id === subId)!
  const [index, setIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const cards = sub.flashcards
  const total = cards.length
  const progress = ((index + 1) / total) * 100

  const goNext = useCallback(() => {
    setIsFlipped(false)
    setIndex((i) => (i < total - 1 ? i + 1 : i))
  }, [total])

  const goPrev = useCallback(() => {
    setIsFlipped(false)
    setIndex((i) => (i > 0 ? i - 1 : i))
  }, [])

  return (
    <motion.div
      key="flashcards"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen flex flex-col"
    >
      {/* Header */}
      <div className="px-4 pt-6 pb-2 flex items-center justify-between">
        <BackButton
          onClick={() =>
            onNavigate({ type: 'subsection', sectionId, subId })
          }
        />
        <span className="text-sm font-semibold text-gray-400">
          {index + 1} из {total}
        </span>
      </div>

      {/* Progress */}
      <div className="px-4 pb-4 max-w-lg mx-auto w-full">
        <Progress value={progress} className="h-2" />
      </div>

      {/* Card */}
      <div className="flex-1 flex items-center justify-center px-4 pb-4">
        <div
          className="w-full max-w-md cursor-pointer"
          style={{ perspective: '1200px' }}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <motion.div
            className="relative w-full min-h-[280px]"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Front */}
            <div
              className="absolute inset-0 rounded-3xl border-2 p-8 flex flex-col items-center justify-center shadow-lg"
              style={{
                borderColor: BLUE,
                backgroundColor: BLUE_LIGHT,
                backfaceVisibility: 'hidden',
              }}
            >
              <Sparkles className="w-8 h-8 mb-4" style={{ color: BLUE }} />
              <p className="text-lg font-bold text-center" style={{ color: BLUE }}>
                {cards[index].term}
              </p>
              <p className="text-xs text-gray-400 mt-4">
                Нажмите, чтобы перевернуть
              </p>
            </div>

            {/* Back */}
            <div
              className="absolute inset-0 rounded-3xl border-2 p-8 flex flex-col items-center justify-center shadow-lg"
              style={{
                borderColor: BLUE,
                backgroundColor: 'white',
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              <Brain className="w-8 h-8 mb-4" style={{ color: BLUE }} />
              <p className="text-base text-center text-gray-800 leading-relaxed">
                {cards[index].definition}
              </p>
              <p className="text-xs text-gray-400 mt-4">
                Нажмите, чтобы перевернуть
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-4 pb-8 flex items-center justify-center gap-6 max-w-lg mx-auto w-full">
        <button
          onClick={goPrev}
          disabled={index === 0}
          className="w-12 h-12 rounded-2xl border border-gray-200 bg-white flex items-center justify-center shadow-sm transition-all hover:shadow-md disabled:opacity-30 active:scale-95"
        >
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </button>

        <button
          onClick={() => {
            setIndex(0)
            setIsFlipped(false)
          }}
          className="w-12 h-12 rounded-2xl border border-gray-200 bg-white flex items-center justify-center shadow-sm transition-all hover:shadow-md active:scale-95"
        >
          <RotateCcw className="w-5 h-5 text-gray-500" />
        </button>

        <button
          onClick={goNext}
          disabled={index === total - 1}
          className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm transition-all hover:shadow-md disabled:opacity-30 active:scale-95"
          style={{ backgroundColor: BLUE }}
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>
    </motion.div>
  )
}

// ─── Screen: Quiz ───────────────────────────────────────────────
function QuizScreen({
  sectionId,
  subId,
  onNavigate,
}: {
  sectionId: number
  subId: string
  onNavigate: (s: Screen) => void
}) {
  const section = sections.find((s) => s.id === sectionId)!
  const sub = section.subSections.find((s) => s.id === subId)!
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [answers, setAnswers] = useState<(boolean | null)[]>([])

  const questions = useMemo(
    () => shuffle(sub.quizQuestions),
    [sub]
  )
  const total = questions.length
  const current = questions[index]
  const options = useMemo(
    () => generateQuizOptions(current, sub.quizQuestions),
    [current, sub]
  )

  const progress = finished ? 100 : ((index + 1) / total) * 100

  const handleSelect = (option: string) => {
    if (selected !== null) return
    setSelected(option)
    const isCorrect = option === current.answer
    if (isCorrect) setScore((s) => s + 1)
    setAnswers((a) => [...a, isCorrect])
  }

  const handleNext = () => {
    if (index < total - 1) {
      setIndex((i) => i + 1)
      setSelected(null)
    } else {
      setFinished(true)
    }
  }

  const handleRestart = () => {
    setIndex(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
    setAnswers([])
  }

  const getOptionStyle = (option: string) => {
    if (selected === null) {
      return {
        borderColor: '#E5E7EB',
        backgroundColor: 'white',
        color: '#374151',
      }
    }
    if (option === current.answer) {
      return {
        borderColor: '#22C55E',
        backgroundColor: '#F0FDF4',
        color: '#166534',
      }
    }
    if (option === selected && option !== current.answer) {
      return {
        borderColor: '#EF4444',
        backgroundColor: '#FEF2F2',
        color: '#991B1B',
      }
    }
    return {
      borderColor: '#E5E7EB',
      backgroundColor: '#F9FAFB',
      color: '#9CA3AF',
    }
  }

  const percentage = Math.round((score / total) * 100)
  const getGrade = () => {
    if (percentage >= 90) return { emoji: '🏆', text: 'Отлично!', color: '#22C55E' }
    if (percentage >= 70) return { emoji: '👏', text: 'Хорошо!', color: '#2563EB' }
    if (percentage >= 50) return { emoji: '📚', text: 'Неплохо', color: '#F59E0B' }
    return { emoji: '💪', text: 'Попробуйте ещё раз', color: '#EF4444' }
  }

  if (finished) {
    const grade = getGrade()
    return (
      <motion.div
        key="quiz-finished"
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="min-h-screen flex flex-col"
      >
        <div className="px-4 pt-6 pb-4 flex items-center justify-between">
          <BackButton
            onClick={() =>
              onNavigate({ type: 'subsection', sectionId, subId })
            }
          />
          <span className="text-sm font-semibold text-gray-400">Результат</span>
        </div>

        <div className="flex-1 px-4 pb-8 max-w-lg mx-auto w-full flex flex-col items-center justify-center gap-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="text-7xl"
          >
            {grade.emoji}
          </motion.div>

          <div className="text-center">
            <p
              className="text-3xl font-bold"
              style={{ color: grade.color }}
            >
              {score} из {total}
            </p>
            <p className="text-lg text-gray-500 mt-2">{grade.text}</p>
            <p className="text-sm text-gray-400 mt-1">{percentage}%</p>
          </div>

          {/* Score Circle */}
          <div className="relative w-32 h-32">
            <svg className="w-32 h-32 -rotate-90" viewBox="0 0 128 128">
              <circle
                cx="64"
                cy="64"
                r="56"
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="8"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                fill="none"
                stroke={grade.color}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - percentage / 100)}`}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold" style={{ color: grade.color }}>
                {percentage}%
              </span>
            </div>
          </div>

          {/* Review */}
          <div className="w-full rounded-2xl border border-gray-100 bg-gray-50 p-4 max-h-48 overflow-y-auto space-y-2">
            <p className="text-sm font-semibold text-gray-500 mb-2">
              Обзор ответов:
            </p>
            {questions.map((q, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <span className={answers[i] ? 'text-green-500' : 'text-red-500'}>
                  {answers[i] ? '✓' : '✗'}
                </span>
                <span className="text-gray-600 line-clamp-1 flex-1">
                  {q.question}
                </span>
              </div>
            ))}
          </div>

          <div className="flex gap-3 w-full">
            <Button
              onClick={() =>
                onNavigate({ type: 'subsection', sectionId, subId })
              }
              variant="outline"
              className="flex-1 rounded-2xl h-12"
            >
              <HomeIcon className="w-4 h-4 mr-2" />
              Меню
            </Button>
            <Button
              onClick={handleRestart}
              className="flex-1 rounded-2xl h-12"
              style={{ backgroundColor: BLUE }}
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Заново
            </Button>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      key="quiz"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen flex flex-col"
    >
      {/* Header */}
      <div className="px-4 pt-6 pb-2 flex items-center justify-between">
        <BackButton
          onClick={() =>
            onNavigate({ type: 'subsection', sectionId, subId })
          }
        />
        <span className="text-sm font-semibold text-gray-400">
          {index + 1} из {total}
        </span>
      </div>

      {/* Progress */}
      <div className="px-4 pb-2 max-w-lg mx-auto w-full">
        <Progress value={progress} className="h-2" />
      </div>

      {/* Score */}
      <div className="px-4 pb-4 max-w-lg mx-auto w-full flex items-center gap-2">
        <Trophy className="w-4 h-4 text-amber-500" />
        <span className="text-sm text-gray-500">
          Баллы: <strong className="text-gray-700">{score}</strong>
        </span>
      </div>

      {/* Question */}
      <div className="flex-1 px-4 pb-8 max-w-lg mx-auto w-full">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm mb-4">
          <p className="text-base font-semibold text-gray-800 leading-relaxed">
            {current.question}
          </p>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {options.map((option, i) => (
            <motion.button
              key={`${index}-${i}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => handleSelect(option)}
              disabled={selected !== null}
              className="w-full rounded-2xl p-4 text-left text-sm font-medium transition-all active:scale-[0.98] border-2 disabled:cursor-default"
              style={getOptionStyle(option)}
            >
              <span className="text-gray-400 mr-2 font-bold">
                {String.fromCharCode(65 + i)}.
              </span>
              {option}
            </motion.button>
          ))}
        </div>

        {/* Feedback */}
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4"
          >
            <div
              className="rounded-2xl p-4 text-sm"
              style={{
                backgroundColor:
                  selected === current.answer ? '#F0FDF4' : '#FEF2F2',
                color: selected === current.answer ? '#166534' : '#991B1B',
                border: `2px solid ${selected === current.answer ? '#BBF7D0' : '#FECACA'}`,
              }}
            >
              <p className="font-bold">
                {selected === current.answer
                  ? '✅ Правильно!'
                  : '❌ Неправильно'}
              </p>
              <p className="mt-1 opacity-80">
                Правильный ответ: {current.answer}
              </p>
            </div>

            <Button
              onClick={handleNext}
              className="w-full rounded-2xl h-12 mt-4"
              style={{ backgroundColor: BLUE }}
            >
              {index < total - 1 ? 'Следующий вопрос →' : 'Показать результат 🏆'}
            </Button>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

// ─── Main App ───────────────────────────────────────────────────
export default function Home() {
  const [screen, setScreen] = useState<Screen>({ type: 'home' })

  const navigate = useCallback((s: Screen) => {
    setScreen(s)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const renderScreen = () => {
    switch (screen.type) {
      case 'home':
        return <HomeScreen onNavigate={navigate} />
      case 'section': {
        const section = sections.find((s) => s.id === screen.id)!
        return <SectionDetailScreen section={section} onNavigate={navigate} />
      }
      case 'subsection':
        return (
          <SubSectionMenuScreen
            sectionId={screen.sectionId}
            subId={screen.subId}
            onNavigate={navigate}
          />
        )
      case 'lecture':
        return (
          <LectureScreen
            sectionId={screen.sectionId}
            subId={screen.subId}
            onNavigate={navigate}
          />
        )
      case 'flashcards':
        return (
          <FlashcardsScreen
            sectionId={screen.sectionId}
            subId={screen.subId}
            onNavigate={navigate}
          />
        )
      case 'quiz':
        return (
          <QuizScreen
            sectionId={screen.sectionId}
            subId={screen.subId}
            onNavigate={navigate}
          />
        )
    }
  }

  return (
    <div className="bg-white min-h-screen">
      <AnimatePresence mode="wait">{renderScreen()}</AnimatePresence>
    </div>
  )
}
