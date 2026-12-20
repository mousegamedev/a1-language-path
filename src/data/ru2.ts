// Russian A1 — units 5–9.
import type { Unit } from '../types';
import { C, D, L, R, T, conjTableRu, table } from './dsl';

export const INTERESOVATSYA = C('интересоваться', 'to be interested in', 'интересуюсь, интересуешься, интересуется, интересуемся, интересуетесь, интересуются');
export const ZANIMATSYA = C('заниматься', 'to do (a sport, an activity)', 'занимаюсь, занимаешься, занимается, занимаемся, занимаетесь, занимаются');
export const CHITAT = C('читать', 'to read', 'читаю, читаешь, читает, читаем, читаете, читают');
export const SLUSHAT = C('слушать', 'to listen (to)', 'слушаю, слушаешь, слушает, слушаем, слушаете, слушают');
export const DELAT = C('делать', 'to do; to make', 'делаю, делаешь, делает, делаем, делаете, делают');
export const IGRAT = C('играть', 'to play', 'играю, играешь, играет, играем, играете, играют');
export const LYUBIT = C('любить', 'to love; to like', 'люблю, любишь, любит, любим, любите, любят');
export const SMOTRET = C('смотреть', 'to watch; to look', 'смотрю, смотришь, смотрит, смотрим, смотрите, смотрят');
export const GOTOVIT = C('готовить', 'to cook; to prepare', 'готовлю, готовишь, готовит, готовим, готовите, готовят');
export const KHODIT = C('ходить', 'to go (on foot, regularly)', 'хожу, ходишь, ходит, ходим, ходите, ходят');
export const PISAT = C('писать', 'to write', 'пишу, пишешь, пишет, пишем, пишете, пишут');
export const IDTI = C('идти', 'to go (on foot, now)', 'иду, идёшь, идёт, идём, идёте, идут');
export const EKHAT = C('ехать', 'to go (by transport, now)', 'еду, едешь, едет, едем, едете, едут');
export const KHOTET = C('хотеть', 'to want', 'хочу, хочешь, хочет, хотим, хотите, хотят');
export const VSTAVAT = C('вставать', 'to get up', 'встаю, встаёшь, встаёт, встаём, встаёте, встают');
export const MOCH = C('мочь', 'can; to be able', 'могу, можешь, может, можем, можете, могут');

// ============================================================ UNIT 5
const u5: Unit = {
  n: 5,
  pl: 'Я иностранец',
  en: 'I am a foreigner',
  color: '#ff4b4b',
  icon: '🗺️',
  tools: [],
  can: ['Name countries and nationalities', 'Say where something is: в Москве, в России', 'Talk about your interests'],
  lessons: [
    L('5-1', '🗺️', 'Countries & continents', 'Name countries and continents', {
      tips: [
        T(
          'Countries',
          `<p>Most countries are feminine and end in <b>-ия</b>: Росс<b>ия</b>, Герман<b>ия</b>, Франц<b>ия</b>, Итал<b>ия</b>, Испан<b>ия</b>.</p>
          <p>Russians often say <b>Америка</b> for the USA (officially <b>США</b>).</p>`,
        ),
      ],
      words: `
        страна | country | 🗺️
        Россия | Russia | 🇷🇺
        Франция | France | 🇫🇷
        Италия | Italy | 🇮🇹
        Китай | China | 🇨🇳
        Япония | Japan | 🇯🇵
        Америка | America; the USA | 🇺🇸
        Европа | Europe | 🇪🇺
        Азия | Asia | 🌏
      `,
      sentences: `
        Россия — большая страна. | Russia is a big country.
        Франция и Италия — это Европа. | France and Italy are in Europe.;France and Italy are Europe.
        Китай и Япония — это Азия. | China and Japan are in Asia.;China and Japan are Asia.
        Какая это страна? | What country is it?;What country is this?
      `,
      fills: `
        Париж — это ___. | Франция | Италия;Китай | Paris is in France.
        Рим — это ___. | Италия | Япония;Франция | Rome is in Italy.
        Токио — это ___. | Япония | Китай;Европа | Tokyo is in Japan.
      `,
    }),
    L('5-2', '🧑‍🤝‍🧑', 'Nationalities', 'Say what nationality someone is', {
      tips: [
        T(
          'He / she',
          `${table(['Country', 'он', 'она'], [
            ['Россия', 'русский', 'русская'],
            ['Германия', 'немец', 'немка'],
            ['Франция', 'француз', 'француженка'],
            ['Италия', 'итальянец', 'итальянка'],
            ['Испания', 'испанец', 'испанка'],
            ['Америка', 'американец', 'американка'],
            ['Англия', 'англичанин', 'англичанка'],
          ])}
          <p>⚠️ <b>русский</b> is an adjective, so the woman is <b>русская</b>. Nationalities are written with a small letter.</p>`,
        ),
      ],
      words: `
        русский | Russian (man) | 🇷🇺
        русская | Russian (woman) | 🇷🇺
        немец | German (man) | 🇩🇪
        немка | German (woman) | 🇩🇪
        итальянец | Italian (man) | 🇮🇹
        итальянка | Italian (woman) | 🇮🇹
        американец | American (man) | 🇺🇸
        американка | American (woman) | 🇺🇸
        англичанин | Englishman | 🇬🇧
        англичанка | Englishwoman | 🇬🇧
      `,
      sentences: `
        Кто вы по национальности? — Я русский. | What is your nationality? — I am Russian.
        Он немец, а она итальянка. | He is German, and she is Italian.
        Мой друг — американец. | My friend is American.;My friend is an American.
        Ты англичанка? — Да. | Are you English? — Yes.
      `,
      fills: `
        Андреа из Италии. Она ___. | итальянка | итальянец;русская | Andrea is from Italy. She is Italian.
        Ганс из Германии. Он ___. | немец | немка;американец | Hans is from Germany. He is German.
        Маша из России. Она ___. | русская | русский;немка | Masha is from Russia. She is Russian.
        Джон из Лондона. Он ___. | англичанин | англичанка;итальянец | John is from London. He is English.
      `,
      dialogues: [
        D('At the hostel', `
          Марко: Привет! Я Марко, я итальянец. А ты? | Hi! I’m Marco, I’m Italian. And you?
          ?Вы: Я англичанка. Я из Лондона. | I’m English. I’m from London. # Я англичанин из Лондон. # Ты итальянка.
          Марко: А это твоя подруга? Она тоже англичанка? | And is that your friend? Is she English too?
          ?Вы: Нет, она немка. | No, she’s German. # Нет, она немец. # Да, он немка.
        `),
      ],
    }),
    L('5-3', '📍', 'Где? — в Москве', 'Say where something is (prepositional case)', {
      tips: [
        T(
          'в / на + -е',
          `<p>To say <i>where</i>, use <b>в</b> (in) or <b>на</b> (on/at) and change the ending — usually to <b>-е</b>:</p>
          ${table(['Где?', ''], [
            ['Москва → в Москв<b>е</b>', 'город → в город<b>е</b>'],
            ['Россия → в Росси<b>и</b>', 'университет → в университет<b>е</b>'],
            ['работа → на работ<b>е</b>', 'улица → на улиц<b>е</b>'],
          ])}
          <p>Words in <b>-ия</b> take <b>-ии</b>. And <b>дома</b> (at home) needs no preposition.</p>`,
        ),
      ],
      words: `
        в Москве | in Moscow | 🏙️
        в России | in Russia | 🇷🇺
        в городе | in the city; in town | 🌆
        в университете | at university; at the university | 🎓
        на работе | at work | 💼
        на улице | outside; on the street | 🛣️
        дома | at home | 🏡
        в магазине | in the shop; at the store | 🏪
      `,
      sentences: `
        Где ты? — Я на работе. | Where are you? — I am at work.;Where are you? — I'm at work.
        Мой брат живёт в Москве. | My brother lives in Moscow.
        Мы учимся в университете. | We study at university.;We study at the university.
        Дети на улице. | The children are outside.;The kids are outside.
        Мама дома. | Mum is at home.;Mom is at home.
      `,
      fills: `
        Я живу в ___. (Москва) | Москве | Москва;Москву | I live in Moscow.
        Она сейчас на ___. (работа) | работе | работа;работу | She is at work now.
        Они живут в ___. (Россия) | России | Россие;Россия | They live in Russia.
        Где папа? — Он ___. | дома | дом;доме | Where’s dad? — He’s at home.
      `,
      dialogues: [
        D('On the phone', `
          Мама: Где ты сейчас? | Where are you now?
          ?Вы: Я в университете. | I’m at university. # Я в университет. # Ты в университете.
          Мама: А где Пабло? | And where is Pablo?
          ?Вы: Он в магазине. | He’s in the shop. # Он в магазин. # Он магазине.
        `),
      ],
    }),
    L('5-4', '🎸', 'Interests', 'Talk about what you are interested in', {
      tips: [
        T(
          'интересоваться + чем?',
          `<p><b>Я интересуюсь музыкой.</b> — I’m interested in music. After <b>интересоваться</b> and <b>заниматься</b> the noun takes the instrumental case:</p>
          ${table(['', 'чем?'], [
            ['музыка', 'музык<b>ой</b>'],
            ['история', 'истори<b>ей</b>'],
            ['спорт', 'спорт<b>ом</b>'],
            ['кино', 'кино (never changes)'],
          ])}`,
        ),
        T('Verbs ending in -ся', conjTableRu(INTERESOVATSYA, ZANIMATSYA)),
      ],
      words: `
        музыка | music | 🎵
        спорт | sport; sports | ⚽
        кино | cinema; movies; film | 🎬
        искусство | art | 🎨
        история | history; story | 🏛️
        политика | politics | 🏛️
        путешествия | travel; travelling | ✈️
        фотография | photography; photo | 📷
        интересоваться | to be interested in | 🤔
        заниматься спортом | to do sport; to play sports | 🏋️
      `,
      conj: [INTERESOVATSYA, ZANIMATSYA],
      sentences: `
        Чем ты интересуешься? | What are you interested in?
        Я интересуюсь музыкой и кино. | I am interested in music and cinema.;I'm interested in music and films.
        Она занимается спортом. | She does sport.;She plays sports.
        Мы интересуемся историей. | We are interested in history.
        Мой друг любит путешествия. | My friend loves travelling.;My friend likes travel.
      `,
      fills: `
        Я интересуюсь ___. | музыкой | музыка;музыку | I’m interested in music.
        Он занимается ___. | спортом | спорт;спорта | He does sport.
        Чем ты ___? | интересуешься | интересуюсь;интересуется | What are you interested in?
        Мы ___ спортом. | занимаемся | занимаюсь;занимаются | We do sport.
      `,
    }),
  ],
  story: R(
    'Иностранцы в Москве',
    `
      Марко — итальянец. Он из Рима. | Marco is Italian. He is from Rome.
      Сейчас он живёт в Москве и учится в университете. | Now he lives in Moscow and studies at university.
      Марко интересуется историей и искусством. | Marco is interested in history and art.
      Его подруга Джейн — американка. | His friend Jane is American.
      Джейн работает в Москве. Она журналистка. | Jane works in Moscow. She is a journalist.
      Она занимается спортом и любит фотографию. | She does sport and loves photography.
    `,
    `
      + Марко из Италии. | Marco is from Italy.
      - Марко работает в Москве. | Marco works in Moscow.
      + Джейн — журналистка. | Jane is a journalist.
      - Джейн интересуется политикой. | Jane is interested in politics.
    `,
  ),
};

// ============================================================ UNIT 6
const u6: Unit = {
  n: 6,
  pl: 'Вечером я читаю книгу',
  en: 'In the evening I read a book',
  color: '#2b70c9',
  icon: '📖',
  tools: ['conjugation'],
  can: ['Name the days of the week and parts of the day', 'Conjugate verbs like читать', 'Say what you play and who with'],
  lessons: [
    L('6-1', '📅', 'Days of the week', 'Name the days and say “on Monday”', {
      tips: [
        T(
          'в понедельник — on Monday',
          `<p>Days are written with a small letter. “On Monday” = <b>в</b> + the day: <b>в понедельник</b>, <b>во вторник</b>, <b>в четверг</b>.</p>
          <p>Feminine days change <b>-а → -у</b>: <b>в сред<u>у</u></b>, <b>в пятниц<u>у</u></b>, <b>в суббот<u>у</u></b>.</p>`,
        ),
      ],
      words: `
        понедельник | Monday | 1️⃣
        вторник | Tuesday | 2️⃣
        среда | Wednesday | 3️⃣
        четверг | Thursday | 4️⃣
        пятница | Friday | 5️⃣
        суббота | Saturday | 6️⃣
        воскресенье | Sunday | 7️⃣
        Какой сегодня день? | What day is it today?;What day is today? | 📅
        сегодня | today | 📍
        завтра | tomorrow | ➡️
      `,
      sentences: `
        Какой сегодня день? — Сегодня среда. | What day is it today? — Today is Wednesday.;What day is today? — It's Wednesday.
        Завтра суббота! | Tomorrow is Saturday!
        В понедельник я работаю. | On Monday I work.;I work on Monday.
        В субботу мы отдыхаем. | On Saturday we rest.;We relax on Saturday.
        Во вторник у меня урок. | On Tuesday I have a lesson.;I have a lesson on Tuesday.
      `,
      fills: `
        После понедельника — ___. | вторник | среда;воскресенье | After Monday comes Tuesday.
        Я работаю в ___. (среда) | среду | среда;среде | I work on Wednesday.
        ___ вторник у нас тест. | Во | В;На | On Tuesday we have a test.
        Сегодня пятница, а завтра ___. | суббота | воскресенье;четверг | Today is Friday, and tomorrow is Saturday.
      `,
    }),
    L('6-2', '🌅', 'Parts of the day', 'Morning, afternoon, evening and night', {
      tips: [
        T(
          'утро → утром',
          `<p>To say <i>when</i>, use the instrumental form — no preposition: <b>утро → утром</b> (in the morning), <b>день → днём</b>, <b>вечер → вечером</b>, <b>ночь → ночью</b>.</p>`,
        ),
      ],
      words: `
        утро | morning | 🌅
        день | day; afternoon | 🌞
        вечер | evening | 🌆
        ночь | night | 🌌
        утром | in the morning | ☕
        днём | in the afternoon; during the day | 🏙️
        вечером | in the evening | 🛋️
        ночью | at night | 😴
      `,
      sentences: `
        Утром я пью кофе. | In the morning I drink coffee.;I drink coffee in the morning.
        Днём мы работаем. | In the afternoon we work.;We work during the day.
        Что ты делаешь вечером? | What are you doing in the evening?;What do you do in the evening?
        Ночью я сплю. | At night I sleep.;I sleep at night.
      `,
      fills: `
        ___ я пью кофе. | Утром | Утро;Утра | In the morning I drink coffee.
        Что ты делаешь ___? | вечером | вечер;вечера | What are you doing in the evening?
        ___ все спят. | Ночью | Ночь;Ночи | At night everyone sleeps.
      `,
    }),
    L('6-3', '🎧', 'Free time: -ю, -ешь verbs', 'Conjugate verbs like читать', {
      tips: [
        T(
          'The first conjugation',
          `<p>Most verbs in <b>-ать</b> drop <b>-ть</b> and add these endings:</p>
          ${conjTableRu(CHITAT, SLUSHAT)}
          <p>Pattern: <b>-ю, -ешь, -ет, -ем, -ете, -ют</b>. Objects take the accusative: feminine <b>-а → -у</b>: <i>читаю книг<b>у</b>, слушаю музык<b>у</b></i>.</p>`,
        ),
      ],
      words: `
        читать | to read | 📖
        слушать | to listen; to listen to | 🎧
        делать | to do; to make | 🛠️
        отдыхать | to rest; to relax | 🛋️
        гулять | to go for a walk; to walk | 🚶
        газета | newspaper | 📰
        журнал | magazine | 📔
        свободное время | free time; spare time | ⏳
      `,
      conj: [CHITAT, SLUSHAT, DELAT],
      sentences: `
        Что ты делаешь в свободное время? | What do you do in your free time?
        Я читаю книгу. | I am reading a book.;I read a book.
        Мы слушаем музыку. | We are listening to music.;We listen to music.
        Вечером они гуляют в парке. | In the evening they walk in the park.;They go for a walk in the park in the evening.
        Папа читает газету. | Dad is reading the newspaper.;Dad reads the newspaper.
      `,
      fills: `
        Я ___ журнал. | читаю | читает;читают | I’m reading a magazine.
        Что вы ___ вечером? | делаете | делаем;делают | What do you do in the evening?
        Она ___ музыку. | слушает | слушаю;слушают | She listens to music.
        Мы ___ в субботу. | отдыхаем | отдыхаете;отдыхают | We rest on Saturday.
        Я читаю ___. (книга) | книгу | книга;книге | I’m reading a book.
      `,
      dialogues: [
        D('Weekend chat', `
          Ира: Что ты делаешь в субботу? | What are you doing on Saturday?
          ?Вы: Утром я читаю, а вечером гуляю. | In the morning I read, and in the evening I go for a walk. # Утро я читать. # Ты читаешь утром.
          Ира: А в воскресенье? | And on Sunday?
          ?Вы: В воскресенье я отдыхаю дома. | On Sunday I relax at home. # В воскресенье я отдыхает дом. # Воскресенье дома.
        `),
      ],
    }),
    L('6-4', '🎻', 'Playing & who with', 'играть в / играть на and с кем?', {
      tips: [
        T(
          'играть в / на',
          `<p>Games and sports: <b>играть в</b> + accusative — <b>в футбол</b>, <b>в теннис</b>, <b>в шахматы</b>.</p>
          <p>Instruments: <b>играть на</b> + prepositional — <b>на гитаре</b>, <b>на пианино</b>.</p>
          <p>With whom? <b>с</b> + instrumental: <b>с другом</b>, <b>с подругой</b>, <b>с братом</b>, <b>с мамой</b>.</p>`,
        ),
      ],
      words: `
        играть | to play | 🎮
        в футбол | football; soccer | ⚽
        в теннис | tennis | 🎾
        в шахматы | chess | ♟️
        на гитаре | the guitar; guitar | 🎸
        на пианино | the piano; piano | 🎹
        с другом | with a friend | 🧑‍🤝‍🧑
        с подругой | with a (female) friend; with a girlfriend | 👭
      `,
      conj: [IGRAT],
      sentences: `
        Я играю в футбол с другом. | I play football with a friend.;I play soccer with my friend.
        Она играет на гитаре. | She plays the guitar.
        Ты играешь в шахматы? | Do you play chess?
        В пятницу мы играем в теннис. | On Friday we play tennis.;We play tennis on Friday.
        Он играет на пианино с мамой. | He plays the piano with his mum.;He plays the piano with mom.
      `,
      fills: `
        Я играю ___ футбол. | в | на;с | I play football.
        Она играет ___ гитаре. | на | в;с | She plays the guitar.
        Мы гуляем ___ другом. | с | в;на | We go for a walk with a friend.
        Вы ___ в теннис? | играете | играешь;играют | Do you play tennis?
      `,
    }),
  ],
  story: R(
    'Неделя Лизы',
    `
      В понедельник, во вторник и в среду Лиза работает. | On Monday, Tuesday and Wednesday Liza works.
      В четверг она играет в теннис с подругой. | On Thursday she plays tennis with a friend.
      В пятницу вечером Лиза слушает музыку и отдыхает. | On Friday evening Liza listens to music and relaxes.
      В субботу утром она гуляет в парке. | On Saturday morning she walks in the park.
      В воскресенье она читает книгу дома. | On Sunday she reads a book at home.
    `,
    `
      + Лиза работает в среду. | Liza works on Wednesday.
      - В четверг Лиза играет в футбол. | On Thursday Liza plays football.
      + В субботу Лиза гуляет. | On Saturday Liza goes for a walk.
      - В воскресенье Лиза работает. | On Sunday Liza works.
    `,
  ),
};

// ============================================================ UNIT 7
const u7: Unit = {
  n: 7,
  pl: 'Я часто хожу в кино',
  en: 'I often go to the cinema',
  color: '#00cd9c',
  icon: '🎬',
  tools: ['conjugation'],
  can: ['Say how often you do things', 'Conjugate verbs like любить and смотреть', 'Say where you are going and what you must do'],
  lessons: [
    L('7-1', '🔁', 'How often?', 'Frequency words', {
      tips: [
        T(
          'никогда не…',
          `<p>From most to least: <b>всегда → обычно → часто → иногда → редко → никогда</b>.</p>
          <p>⚠️ Russian uses a double negative: <b>Я никогда не</b> смотрю телевизор. — I never watch TV.</p>`,
        ),
      ],
      words: `
        всегда | always | ♾️
        обычно | usually | 🔄
        часто | often | 🔁
        иногда | sometimes | 🎲
        редко | rarely; seldom | 🐌
        никогда не | never | 🚫
        каждый день | every day | 📆
        раз в неделю | once a week | 1️⃣
      `,
      sentences: `
        Я всегда пью кофе утром. | I always drink coffee in the morning.
        Мы часто гуляем в парке. | We often walk in the park.;We often go for a walk in the park.
        Она никогда не читает газеты. | She never reads newspapers.
        Иногда я играю в теннис. | Sometimes I play tennis.;I sometimes play tennis.
        Раз в неделю он играет в футбол. | Once a week he plays football.;He plays football once a week.
      `,
      fills: `
        Я ___ не смотрю телевизор. | никогда | всегда;часто | I never watch TV.
        Он ___ читает: каждый день! | часто | редко;никогда | He reads often: every day!
        Мы гуляем ___ день. | каждый | раз;всегда | We go for a walk every day.
      `,
    }),
    L('7-2', '❤️', 'I like: -ю, -ишь verbs', 'Conjugate любить, смотреть, готовить', {
      tips: [
        T(
          'The second conjugation',
          `<p>Verbs in <b>-ить</b> (and some in -еть) have endings <b>-ю/-у, -ишь, -ит, -им, -ите, -ят/-ат</b>.</p>
          ${conjTableRu(LYUBIT, SMOTRET)}
          <p>⚠️ <b>любить</b> adds an <b>л</b> only in the я-form: <b>люблю</b>. <b>Я люблю</b> + infinitive = I like doing: <i>Я люблю готовить.</i></p>`,
        ),
      ],
      words: `
        любить | to love; to like | ❤️
        смотреть | to watch; to look | 👀
        готовить | to cook; to prepare | 🍳
        телевизор | television; TV | 📺
        фильм | film; movie | 🎞️
        сериал | TV series; series | 🍿
        Я люблю… | I like…;I love… | 😍
        Я не люблю… | I don't like… | 🙅
      `,
      conj: [LYUBIT, SMOTRET, GOTOVIT],
      sentences: `
        Я люблю смотреть фильмы. | I like watching films.;I love watching movies.
        Ты любишь готовить? | Do you like cooking?;Do you like to cook?
        Вечером мы смотрим сериал. | In the evening we watch a series.;We watch a TV series in the evening.
        Она не любит телевизор. | She doesn't like TV.;She does not like television.
        Мама готовит ужин. | Mum is cooking dinner.;Mom is making dinner.
      `,
      fills: `
        Я ___ музыку. | люблю | любит;любишь | I love music.
        Что вы ___? — Фильм. | смотрите | смотрим;смотрят | What are you watching? — A film.
        Он хорошо ___. | готовит | готовлю;готовят | He cooks well.
        Они ___ сериалы. | смотрят | смотрит;смотрите | They watch series.
      `,
      dialogues: [
        D('Likes', `
          Олег: Ты любишь готовить? | Do you like cooking?
          ?Вы: Да, очень люблю! А ты? | Yes, I love it! And you? # Да, я любит готовит. # Ты любишь.
          Олег: Нет, я не люблю готовить. Я люблю смотреть фильмы. | No, I don’t like cooking. I like watching films.
          ?Вы: Я тоже люблю фильмы! | I like films too! # Я тоже люблю фильмом. # Ты тоже любишь.
        `),
      ],
    }),
    L('7-3', '🎭', 'Where to?', 'ходить в… / на…', {
      tips: [
        T(
          'Где? vs Куда?',
          `<p><b>Где?</b> (where — location) → в / на + <i>prepositional</i>: <b>в кино, в театре, на концерте</b>.</p>
          <p><b>Куда?</b> (where to — direction) → в / на + <i>accusative</i>: <b>в театр, в школу, на концерт, на работу</b>.</p>
          <p><b>ходить</b> = to go (on foot) regularly: <b>Я часто хожу в кино.</b> Home: <b>домой</b> (to home) vs <b>дома</b> (at home).</p>`,
        ),
        T('Verb: ходить', conjTableRu(KHODIT)),
      ],
      words: `
        Куда? | Where to?;Where? | 🧭
        ходить | to go (on foot, regularly) | 🚶
        в кино | to the cinema; to the movies | 🎬
        в театр | to the theatre; to the theater | 🎭
        в парк | to the park | 🌳
        в бассейн | to the swimming pool; to the pool | 🏊
        на концерт | to a concert; to the concert | 🎤
        на работу | to work | 💼
        домой | home (direction) | 🏠
      `,
      conj: [KHODIT],
      sentences: `
        Куда ты идёшь? — В кино. | Where are you going? — To the cinema.;Where are you going? — To the movies.
        Я часто хожу в бассейн. | I often go to the pool.;I often go to the swimming pool.
        Мы редко ходим в театр. | We rarely go to the theatre.;We seldom go to the theater.
        В субботу они ходят на концерт. | On Saturday they go to a concert.
        Вечером я иду домой. | In the evening I go home.;In the evening I'm going home.
      `,
      fills: `
        Я хожу ___ бассейн. | в | на;с | I go to the pool.
        Мы ходим ___ концерт. | на | в;с | We go to a concert.
        ___ ты идёшь? — В парк. | Куда | Где;Когда | Where are you going? — To the park.
        Вечером он идёт ___. | домой | дома;дом | In the evening he goes home.
      `,
    }),
    L('7-4', '💭', 'Must & opinions', 'надо, должен, “Я думаю, что…”', {
      tips: [
        T(
          'Must',
          `<p><b>Мне надо</b> / <b>мне нужно</b> + infinitive = I need to / I have to: <i>Мне надо работать.</i></p>
          <p><b>должен</b> (m) / <b>должна</b> (f) / <b>должны</b> (pl) + infinitive = must: <i>Я должна идти.</i></p>
          <p>Opinions: <b>Я думаю, что</b>… — I think that… Purpose: <b>Зачем?</b> — <b>Чтобы</b>…</p>`,
        ),
      ],
      words: `
        надо | it is necessary; need to | ❗
        мне надо | I need to; I have to | 📌
        должен | must (masc.); have to | ☝️
        должна | must (fem.); have to | ☝️
        думать | to think | 💭
        Я думаю, что… | I think that…;I think… | 🤔
        зачем? | what for?; why? | 🎯
        конечно | of course; certainly | 👌
      `,
      sentences: `
        Мне надо работать. | I have to work.;I need to work.
        Ты должен читать каждый день. | You must read every day.;You have to read every day.
        Я думаю, что это интересно. | I think that it is interesting.;I think it's interesting.
        Зачем ты ходишь в бассейн? — Чтобы плавать. | Why do you go to the pool? — To swim.
        Конечно! | Of course!
      `,
      fills: `
        Анна, ты ___ отдыхать. | должна | должен;должны | Anna, you must rest.
        Мы ___ работать завтра. | должны | должен;должна | We must work tomorrow.
        ___ надо идти. | Мне | Я;Меня | I have to go.
        Я думаю, ___ это хороший фильм. | что | чтобы;потому | I think that it’s a good film.
      `,
    }),
  ],
  story: R(
    'Что любит Оля',
    `
      Оля очень любит кино. | Olya loves the cinema very much.
      Она часто ходит в кино с подругой. | She often goes to the cinema with a friend.
      Иногда она ходит в театр, но редко. | Sometimes she goes to the theatre, but rarely.
      Каждый день Оля ходит в бассейн. | Every day Olya goes to the pool.
      Она никогда не смотрит телевизор. | She never watches TV.
      Оля думает, что сериалы скучные. | Olya thinks that series are boring.
    `,
    `
      + Оля часто ходит в кино. | Olya often goes to the cinema.
      - Оля часто ходит в театр. | Olya often goes to the theatre.
      + Оля каждый день плавает. | Olya swims every day.
      - Оля любит сериалы. | Olya loves series.
    `,
  ),
};

// ============================================================ UNIT 8
const u8: Unit = {
  n: 8,
  pl: 'В выходные я хочу отдыхать',
  en: 'At the weekend I want to rest',
  color: '#ffc800',
  icon: '🏖️',
  tools: ['conjugation'],
  can: ['Conjugate писать, идти, ехать and хотеть', 'Talk about weekend plans', 'Describe your flat and link ideas with и, а, но, поэтому'],
  lessons: [
    L('8-1', '✍️', 'Verbs that change', 'писать, идти, ехать', {
      tips: [
        T(
          'Stem changes',
          `<p>Some verbs change their stem. Learn the <b>я</b> and <b>ты</b> forms — the rest follow <b>ты</b>:</p>
          ${conjTableRu(PISAT, IDTI, EKHAT)}
          <p><b>идти</b> = to go on foot (now), <b>ехать</b> = to go by transport (now): <i>Я иду в парк. Я еду в Москву.</i></p>`,
        ),
      ],
      words: `
        писать | to write | ✍️
        идти | to go (on foot); to walk | 🚶‍♀️
        ехать | to go (by transport); to drive; to ride | 🚌
        на автобусе | by bus | 🚌
        на метро | by metro; by underground; by subway | 🚇
        на машине | by car | 🚗
        пешком | on foot | 👟
      `,
      conj: [PISAT, IDTI, EKHAT],
      sentences: `
        Что ты пишешь? — Письмо. | What are you writing? — A letter.
        Я иду в магазин. | I am going to the shop.;I'm walking to the store.
        Мы едем на работу на метро. | We go to work by metro.;We are going to work by subway.
        Они едут в Москву на машине. | They are going to Moscow by car.;They drive to Moscow.
        Сегодня я иду домой пешком. | Today I'm walking home.;Today I go home on foot.
      `,
      fills: `
        Куда ты ___? (идти) | идёшь | иду;идут | Where are you going?
        Мы ___ в Петербург. (ехать) | едем | едете;едут | We are going to Petersburg.
        Она ___ письмо. | пишет | пишу;пишут | She is writing a letter.
        Я еду ___ автобусе. | на | в;с | I’m going by bus.
      `,
    }),
    L('8-2', '🗓️', 'Weekend plans', 'хотеть / планировать + infinitive', {
      tips: [
        T(
          'хотеть — irregular!',
          `${conjTableRu(KHOTET)}
          <p>Singular forms have <b>ч</b> (хочу, хочешь, хочет), plural forms have <b>т</b> (хотим, хотите, хотят).</p>
          <p>Plans: <b>Я хочу</b> / <b>Я планирую</b> + infinitive. Weekend: <b>в выходные</b>.</p>`,
        ),
      ],
      words: `
        хотеть | to want | 🙋
        планировать | to plan | 🗓️
        в выходные | at the weekend; on the weekend | 🏖️
        выходные | weekend; days off | 🎉
        в гости | to visit (someone); to see friends | 🏘️
        на дачу | to the dacha; to the country house | 🏡
        за город | out of town; to the countryside | 🌲
        спать | to sleep | 😴
      `,
      conj: [KHOTET],
      sentences: `
        Что ты хочешь делать в выходные? | What do you want to do at the weekend?;What do you want to do on the weekend?
        Я хочу спать и отдыхать. | I want to sleep and rest.
        Мы планируем ехать на дачу. | We are planning to go to the dacha.;We plan to go to the country house.
        Они хотят пойти в гости. | They want to visit friends.;They want to go visiting.
        В субботу мы едем за город. | On Saturday we are going out of town.;We go to the countryside on Saturday.
      `,
      fills: `
        Я ___ отдыхать. | хочу | хочет;хотим | I want to rest.
        Вы ___ в кино? | хотите | хочешь;хотят | Do you want to go to the cinema?
        Мы ___ ехать на дачу. | хотим | хочем;хотят | We want to go to the dacha.
        Он ___ спать. | хочет | хочу;хотят | He wants to sleep.
      `,
      dialogues: [
        D('Plans', `
          Ира: Что ты планируешь делать в выходные? | What are you planning to do at the weekend?
          ?Вы: Я хочу ехать за город. А ты? | I want to go out of town. And you? # Я хочет ехать за город. # Ты хочешь за город.
          Ира: Мы едем на дачу. Хочешь с нами? | We’re going to the dacha. Do you want to come with us?
          ?Вы: Конечно, хочу! Спасибо! | Of course I do! Thanks! # Конечно, хочет! # Нет, хочу.
        `),
      ],
    }),
    L('8-3', '🏠', 'Living with a flatmate', 'Rooms and chores', {
      tips: [
        T(
          'Rooms',
          `<p>Most room names are feminine: <b>кухня</b>, <b>комната</b>, <b>спальня</b>. <b>ванная</b> and <b>гостиная</b> look like adjectives because they are (“bath room”, “guest room”).</p>`,
        ),
      ],
      words: `
        комната | room | 🚪
        кухня | kitchen | 🍳
        спальня | bedroom | 🛏️
        ванная | bathroom | 🛁
        гостиная | living room | 🛋️
        убирать | to clean; to tidy up | 🧹
        мыть посуду | to wash the dishes; to do the dishes | 🍽️
        сосед по квартире | flatmate; roommate | 🧑‍🤝‍🧑
      `,
      sentences: `
        У нас большая кухня и маленькая ванная. | We have a big kitchen and a small bathroom.
        Мой сосед по квартире часто убирает. | My flatmate often cleans.;My roommate often tidies up.
        Кто моет посуду? — Я! | Who washes the dishes? — Me!;Who does the dishes? — I do!
        В гостиной мы смотрим фильмы. | In the living room we watch films.;We watch movies in the living room.
        Моя комната светлая. | My room is bright.
      `,
      fills: `
        Мы готовим на ___. | кухне | кухня;кухню | We cook in the kitchen.
        Я сплю в ___. | спальне | спальня;спальню | I sleep in the bedroom.
        Сегодня я ___ квартиру. | убираю | убирает;убирают | Today I’m cleaning the flat.
      `,
    }),
    L('8-4', '🔗', 'Linking words', 'и, а, но, поэтому, или, ни… ни', {
      tips: [
        T(
          'и / а / но',
          `<p><b>и</b> — and (adding): <i>Я читаю и пишу.</i></p>
          <p><b>а</b> — and / whereas (contrast): <i>Я читаю, а он пишет.</i></p>
          <p><b>но</b> — but: <i>Я устал, но работаю.</i></p>
          <p><b>поэтому</b> — so / therefore. <b>или</b> — or. <b>ни… ни…</b> — neither… nor (with <b>не</b>).</p>`,
        ),
      ],
      words: `
        и | and | ➕
        а | and; whereas; while | ↔️
        но | but | ⚠️
        поэтому | so; therefore; that's why | ➡️
        или | or | 🔀
        ни… ни… | neither… nor… | 🚫
        потому что | because | 💡
      `,
      sentences: `
        Я люблю чай, а он любит кофе. | I like tea, and he likes coffee.;I like tea, whereas he likes coffee.
        Я устал, поэтому я иду домой. | I am tired, so I am going home.;I'm tired, so I'm going home.
        Ты хочешь чай или кофе? | Do you want tea or coffee?;Would you like tea or coffee?
        Он не пьёт ни чай, ни кофе. | He drinks neither tea nor coffee.
        Квартира маленькая, но красивая. | The flat is small but beautiful.;The apartment is small but nice.
      `,
      fills: `
        Я читаю, ___ он смотрит телевизор. | а | но;или | I’m reading, and he’s watching TV.
        Идёт дождь, ___ мы дома. | поэтому | но;или | It’s raining, so we’re at home.
        Это дорого, ___ хорошо. | но | или;поэтому | It’s expensive, but good.
        Чай ___ кофе? | или | а;но | Tea or coffee?
      `,
    }),
  ],
  story: R(
    'Мой сосед по квартире',
    `
      Меня зовут Том. Я живу в Москве с соседом. | My name is Tom. I live in Moscow with a flatmate.
      Его зовут Дима. У нас две комнаты, кухня и ванная. | His name is Dima. We have two rooms, a kitchen and a bathroom.
      Дима любит готовить, а я мою посуду. | Dima likes cooking, and I wash the dishes.
      В субботу мы убираем квартиру. | On Saturday we clean the flat.
      В выходные Дима обычно едет на дачу, но я хочу спать! | At the weekend Dima usually goes to the dacha, but I want to sleep!
    `,
    `
      + Том живёт в Москве. | Tom lives in Moscow.
      - В квартире три комнаты. | There are three rooms in the flat.
      + Дима любит готовить. | Dima likes cooking.
      - Том в выходные едет на дачу. | Tom goes to the dacha at the weekend.
    `,
  ),
};

// ============================================================ UNIT 9
const u9: Unit = {
  n: 9,
  pl: 'Каждый день я встаю в семь',
  en: 'Every day I get up at seven',
  color: '#ff86d0',
  icon: '⏰',
  tools: ['clock', 'conjugation'],
  can: ['Describe your daily routine', 'Tell the time and say at what time you do things', 'Use мочь, хотеть and должен'],
  lessons: [
    L('9-1', '🛏️', 'My daily routine', 'Describe a normal day', {
      tips: [
        T(
          'вставать',
          `${conjTableRu(VSTAVAT)}
          <p>Verbs in <b>-авать</b> lose <b>-ва-</b> in the present: встава́ть → <b>встаю</b>. Meals have verbs: <b>завтракать</b> (have breakfast), <b>обедать</b> (have lunch), <b>ужинать</b> (have dinner).</p>`,
        ),
      ],
      words: `
        вставать | to get up | ⏰
        завтракать | to have breakfast | 🥐
        обедать | to have lunch | 🍲
        ужинать | to have dinner; to have supper | 🍝
        принимать душ | to take a shower; to have a shower | 🚿
        ложиться спать | to go to bed | 🛌
        потом | then; later; after that | ➡️
        после работы | after work | 🏁
      `,
      conj: [VSTAVAT],
      sentences: `
        Я встаю рано. | I get up early.
        Потом я принимаю душ и завтракаю. | Then I take a shower and have breakfast.
        Мы обедаем на работе. | We have lunch at work.
        После работы я ужинаю дома. | After work I have dinner at home.
        Я ложусь спать поздно. | I go to bed late.
      `,
      fills: `
        Я ___ рано. (вставать) | встаю | вставаю;встаёт | I get up early.
        Во сколько ты ___? (вставать) | встаёшь | встаю;встают | What time do you get up?
        Утром мы ___. | завтракаем | ужинаем;обедаем | In the morning we have breakfast.
        Вечером они ___. | ужинают | завтракают;встают | In the evening they have dinner.
      `,
    }),
    L('9-2', '🕐', 'What time is it?', 'Tell the time', {
      tips: [
        T(
          'час, часа, часов',
          `<p><b>Который час?</b> or <b>Сколько времени?</b> — What time is it?</p>
          ${table(['', ''], [
            ['1:00', '<b>час</b>'],
            ['2:00 – 4:00', 'два / три / четыре <b>часа</b>'],
            ['5:00 – 12:00', 'пять … двенадцать <b>часов</b>'],
          ])}
          <p>Everyday style looks <i>forward</i> to the next hour: 8:30 = <b>половина девятого</b> (“half of the ninth”), 8:15 = <b>четверть девятого</b>, 8:45 = <b>без четверти девять</b>. Train it in the <b>Clock trainer</b>!</p>`,
        ),
      ],
      words: `
        Который час? | What time is it? | 🕐
        Сколько времени? | What time is it?;What's the time? | ⌚
        час | one o'clock; hour | 🕐
        два часа | two o'clock | 🕑
        пять часов | five o'clock | 🕔
        половина | half; half past | 🕧
        четверть | quarter; a quarter past | 🕒
        без четверти | a quarter to | 🕤
        минута | minute | ⏱️
      `,
      sentences: `
        Который час? — Три часа. | What time is it? — Three o'clock.;What time is it? — It's three o'clock.
        Сейчас семь часов. | It is seven o'clock now.;It's seven o'clock.
        Сейчас половина девятого. | It is half past eight.;It's half past eight.
        Сейчас без четверти десять. | It is a quarter to ten.;It's a quarter to ten.
        Сейчас десять минут третьего. | It is ten past two.;It's ten past two.
      `,
      fills: `
        Сейчас два ___. | часа | часов;час | It’s two o’clock.
        Сейчас шесть ___. | часов | часа;час | It’s six o’clock.
        8:30 — половина ___. | девятого | восьмого;девять | It’s half past eight.
        9:45 — без четверти ___. | десять | девять;десятого | It’s a quarter to ten.
      `,
    }),
    L('9-3', '⏱️', 'At what time?', 'Во сколько? — в семь часов', {
      tips: [
        T(
          'в + time',
          `<p><b>Во сколько?</b> — At what time? → <b>в</b> + time: <b>в семь часов</b>, <b>в час</b>, <b>в десять</b>.</p>
          <p>Half past: <b>в половине восьмого</b> (at 7:30). Approximate time: put the number <i>after</i> “часов”: <b>часов в семь</b> = at about seven.</p>`,
        ),
      ],
      words: `
        Во сколько? | At what time?;What time? | ⏰
        в семь часов | at seven o'clock; at seven | 7️⃣
        в час | at one o'clock; at one | 1️⃣
        в половине восьмого | at half past seven | 🕢
        рано | early | 🌄
        поздно | late | 🌃
        урок | lesson; class | 📚
        начинаться | to start; to begin | ▶️
      `,
      sentences: `
        Во сколько ты встаёшь? — В семь часов. | What time do you get up? — At seven o'clock.;At what time do you get up? — At seven.
        Урок начинается в девять. | The lesson starts at nine.;The class begins at nine.
        Мы обедаем в час. | We have lunch at one.;We have lunch at one o'clock.
        Фильм начинается в половине восьмого. | The film starts at half past seven.;The movie starts at 7:30.
        Я ложусь спать поздно, в двенадцать. | I go to bed late, at twelve.
      `,
      fills: `
        ___ сколько начинается урок? | Во | В;На | What time does the lesson start?
        Я встаю ___ шесть часов. | в | во;на | I get up at six o’clock.
        Фильм начинается в ___ восьмого. | половине | половина;половину | The film starts at half past seven.
        Урок ___ в девять. | начинается | начинаю;начинаемся | The lesson starts at nine.
      `,
      dialogues: [
        D('Making plans', `
          Олег: Во сколько начинается фильм? | What time does the film start?
          ?Вы: В половине восьмого. | At half past seven. # Половина восьмого в. # В семь половина.
          Олег: А во сколько ты заканчиваешь работу? | And what time do you finish work?
          ?Вы: В шесть часов. | At six o’clock. # В шесть часа. # Шесть в часов.
        `),
      ],
    }),
    L('9-4', '😊', 'Can, want, must', 'мочь, хотеть, должен + infinitive', {
      tips: [
        T(
          'мочь — can',
          `${conjTableRu(MOCH)}
          <p>Note the switch <b>г → ж</b> in the middle forms. <b>Можно?</b> = May I? / Is it allowed? <b>Нельзя</b> = it’s not allowed.</p>
          <p>Advice: <b>Тебе надо больше спать.</b> — You need to sleep more.</p>`,
        ),
      ],
      words: `
        мочь | can; to be able | 💪
        Можно? | May I?;Can I? | 🙋
        нельзя | not allowed; you can't; it's forbidden | ⛔
        больше | more | ➕
        меньше | less | ➖
        устал | tired (masc.) | 🥱
        устала | tired (fem.) | 🥱
        Ты можешь…? | Can you…? | ❓
      `,
      conj: [MOCH],
      sentences: `
        Ты можешь прийти завтра? | Can you come tomorrow?
        Можно? — Да, конечно. | May I? — Yes, of course.;Can I? — Yes, of course.
        Здесь нельзя курить. | You can't smoke here.;Smoking is not allowed here.
        Я устала, я хочу спать. | I am tired, I want to sleep.;I'm tired, I want to sleep.
        Тебе надо меньше работать. | You need to work less.
      `,
      fills: `
        Я не ___ сегодня. | могу | может;можешь | I can’t today.
        Вы ___ говорить медленнее? | можете | можем;могут | Can you speak more slowly?
        Они не ___ прийти. | могут | может;можем | They can’t come.
        Здесь ___ курить. | нельзя | можно;надо | You can’t smoke here.
      `,
    }),
  ],
  story: R(
    'День Ивана',
    `
      Иван — врач. Он встаёт очень рано, в шесть часов. | Ivan is a doctor. He gets up very early, at six o’clock.
      Он принимает душ и завтракает. | He takes a shower and has breakfast.
      В половине восьмого он едет на работу на метро. | At half past seven he goes to work by metro.
      Иван обедает в час. | Ivan has lunch at one.
      После работы он ужинает дома и смотрит фильм. | After work he has dinner at home and watches a film.
      Он ложится спать в одиннадцать. Он очень устал! | He goes to bed at eleven. He is very tired!
    `,
    `
      + Иван встаёт в шесть часов. | Ivan gets up at six o’clock.
      - Иван едет на работу на машине. | Ivan goes to work by car.
      + Иван обедает в час. | Ivan has lunch at one.
      - Иван ложится спать в десять. | Ivan goes to bed at ten.
    `,
  ),
};

export const ru2 = [u5, u6, u7, u8, u9];
