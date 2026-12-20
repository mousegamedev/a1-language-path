import type { Unit } from '../types';
import { C, D, L, R, T, conjTable, table } from './dsl';

const INTERESOWAC = C('interesować się', 'to be interested in', 'interesuję się, interesujesz się, interesuje się, interesujemy się, interesujecie się, interesują się');
const CZYTAC = C('czytać', 'to read', 'czytam, czytasz, czyta, czytamy, czytacie, czytają');
const GRAC = C('grać', 'to play', 'gram, grasz, gra, gramy, gracie, grają');
const SLUCHAC = C('słuchać', 'to listen', 'słucham, słuchasz, słucha, słuchamy, słuchacie, słuchają');
const LUBIC = C('lubić', 'to like', 'lubię, lubisz, lubi, lubimy, lubicie, lubią');
const CHODZIC = C('chodzić', 'to go (on foot, regularly)', 'chodzę, chodzisz, chodzi, chodzimy, chodzicie, chodzą');
const ROBIC = C('robić', 'to do; to make', 'robię, robisz, robi, robimy, robicie, robią');
const MUSIEC = C('musieć', 'must; to have to', 'muszę, musisz, musi, musimy, musicie, muszą');
const PISAC = C('pisać', 'to write', 'piszę, piszesz, pisze, piszemy, piszecie, piszą');
const PRACOWAC = C('pracować', 'to work', 'pracuję, pracujesz, pracuje, pracujemy, pracujecie, pracują');
const ISC = C('iść', 'to go (on foot, now)', 'idę, idziesz, idzie, idziemy, idziecie, idą');
const JECHAC = C('jechać', 'to go (by vehicle)', 'jadę, jedziesz, jedzie, jedziemy, jedziecie, jadą');
const WSTAWAC = C('wstawać', 'to get up', 'wstaję, wstajesz, wstaje, wstajemy, wstajecie, wstają');
const JESC = C('jeść', 'to eat', 'jem, jesz, je, jemy, jecie, jedzą');
const MOC = C('móc', 'can; to be able to', 'mogę, możesz, może, możemy, możecie, mogą');
const CHCIEC = C('chcieć', 'to want', 'chcę, chcesz, chce, chcemy, chcecie, chcą');

// ============================================================ UNIT 5
const u5: Unit = {
  n: 5,
  pl: 'Jestem obcokrajowcem',
  en: 'Nationalities & interests',
  color: '#ff4b4b',
  icon: '🌎',
  tools: [],
  can: [
    'Name countries, continents and nationalities',
    'Say who you are with być + instrumental: Jestem studentem',
    'Talk about your interests: Interesuję się muzyką',
  ],
  lessons: [
    L('5-1', '🗺️', 'Countries & continents', 'Name countries and continents', {
      words: `
        Polska | Poland | 🇵🇱
        Niemcy | Germany | 🇩🇪
        Francja | France | 🇫🇷
        Hiszpania | Spain | 🇪🇸
        Włochy | Italy | 🇮🇹
        Ukraina | Ukraine | 🇺🇦
        Chiny | China | 🇨🇳
        Japonia | Japan | 🇯🇵
        Europa | Europe | 🇪🇺
        Azja | Asia | 🌏
        Afryka | Africa | 🌍
        Ameryka | America | 🌎
      `,
      sentences: `
        Polska jest w Europie. | Poland is in Europe.
        Chiny i Japonia są w Azji. | China and Japan are in Asia.
        Niemcy to duży kraj. | Germany is a big country.
        Mój kraj to Hiszpania. | My country is Spain.
      `,
      fills: `
        Jestem z ___. (Polska) | Polski | Polska;Polsce | I’m from Poland.
        Mieszkam w ___. (Polska) | Polsce | Polski;Polska | I live in Poland.
        Ona jest z ___. (Niemcy) | Niemiec | Niemcy;Niemcach | She is from Germany.
      `,
    }),
    L('5-2', '🧑‍🤝‍🧑', 'Nationalities', 'Say what nationality someone is', {
      tips: [
        T(
          'Nationalities have ♂ and ♀ forms',
          `${table(['country', '♂', '♀', 'adjective'], [
            ['Polska', 'Polak', 'Polka', 'polski'],
            ['Niemcy', 'Niemiec', 'Niemka', 'niemiecki'],
            ['Francja', 'Francuz', 'Francuzka', 'francuski'],
            ['Hiszpania', 'Hiszpan', 'Hiszpanka', 'hiszpański'],
            ['Włochy', 'Włoch', 'Włoszka', 'włoski'],
            ['Ukraina', 'Ukrainiec', 'Ukrainka', 'ukraiński'],
            ['Anglia', 'Anglik', 'Angielka', 'angielski'],
          ])}
          <p>✍️ People get a <b>capital letter</b> (Polak), adjectives and languages don’t (polski).</p>
          <p><b>obcokrajowiec / cudzoziemiec</b> = foreigner (♀ <b>cudzoziemka</b>).</p>`,
        ),
      ],
      words: `
        Polak | Pole (man);Polish man | 👨
        Polka | Pole (woman);Polish woman | 👩
        Niemiec | German (man) | 🇩🇪
        Francuzka | French woman;Frenchwoman | 🇫🇷
        Hiszpan | Spaniard (man);Spanish man | 🇪🇸
        Włoszka | Italian (woman) | 🇮🇹
        Ukrainka | Ukrainian (woman) | 🇺🇦
        Anglik | Englishman | 🇬🇧
        obcokrajowiec | foreigner | 🧳
        narodowość | nationality | 🛂
      `,
      sentences: `
        On jest Polakiem, a ona jest Francuzką. | He is a Pole, and she is French.;He is Polish and she is French.
        Jaka jest twoja narodowość? | What is your nationality?
        Marco to Włoch, a Giulia to Włoszka. | Marco is Italian, and Giulia is Italian.
        W Polsce jestem obcokrajowcem. | In Poland I am a foreigner.;I am a foreigner in Poland.
      `,
      fills: `
        Hans jest z Niemiec. To ___. | Niemiec | Niemka;Niemcy | Hans is from Germany. He’s German.
        Olena jest z Ukrainy. To ___. | Ukrainka | Ukrainiec;Ukraina | Olena is from Ukraine. She’s Ukrainian.
        Pierre jest z Francji. To ___. | Francuz | Francuzka;Francja | Pierre is from France. He’s French.
      `,
    }),
    L('5-3', '🪞', 'Kim jesteś? — instrumental', 'Use być + instrumental to say who you are', {
      tips: [
        T(
          'Jestem + instrumental',
          `<p>When <b>być</b> connects two nouns, the second goes into the <b>instrumental</b> case (narzędnik). Ask <b>Kim jesteś?</b> (Who are you?)</p>
          ${table(['', 'nominative', 'instrumental', 'ending'], [
            ['♂', 'student, Polak, lekarz', 'student<b>em</b>, Polaki<b>em</b>, lekarz<b>em</b>', '-em (-iem after k, g)'],
            ['♀', 'studentka, Polka, lekarka', 'studentk<b>ą</b>, Polk<b>ą</b>, lekark<b>ą</b>', '-ą'],
            ['adjective ♂', 'dobry, polski', 'dobr<b>ym</b>, polsk<b>im</b>', '-ym / -im'],
            ['adjective ♀', 'dobra, polska', 'dobr<b>ą</b>, polsk<b>ą</b>', '-ą'],
          ])}
          <p>Jestem <b>dobrym studentem</b>. — Ona jest <b>miłą nauczycielką</b>.</p>
          <p>⚠️ With <b>To jest…</b> there’s no change: <b>To jest student.</b> but <b>On jest studentem.</b></p>`,
        ),
      ],
      words: `
        Kim jesteś? | Who are you?;What do you do? | 🪞
        studentem | (am a) student (instrumental, male) | 🧑‍🎓
        studentką | (am a) student (instrumental, female) | 👩‍🎓
        lekarzem | (am a) doctor (instrumental, male) | 👨‍⚕️
        nauczycielką | (am a) teacher (instrumental, female) | 👩‍🏫
        Polakiem | (am a) Pole (instrumental, male) | 🇵🇱
        Polką | (am a) Pole (instrumental, female) | 🇵🇱
        cudzoziemką | (am a) foreigner (instrumental, female) | 🧳
      `,
      sentences: `
        Kim jesteś? — Jestem studentem. | Who are you? — I am a student.;What do you do? — I am a student.
        Ona jest dobrą nauczycielką. | She is a good teacher.
        Mój tata jest lekarzem. | My dad is a doctor.;My father is a doctor.
        Jesteś Polką? — Nie, jestem Hiszpanką. | Are you Polish? — No, I am Spanish.
        Pan Nowak jest miłym człowiekiem. | Mr Nowak is a nice person.;Mr Nowak is a nice man.
      `,
      fills: `
        Jestem ___. (student) | studentem | student;studentą | I am a student.
        Anna jest ___. (lekarka) | lekarką | lekarka;lekarkiem | Anna is a doctor.
        Czy (ty) jesteś ___? (Niemiec) | Niemcem | Niemiec;Niemcą | Are you German?
        On jest ___ studentem. (dobry) | dobrym | dobry;dobrą | He is a good student.
        Ona jest ___ aktorką. (polski) | polską | polski;polskim | She is a Polish actress.
        To jest ___. (student) | student | studentem;studentą | This is a student.
      `,
    }),
    L('5-4', '🎸', 'Interests', 'Talk about what you are interested in', {
      tips: [
        T(
          'interesować się + instrumental',
          `<p><b>Czym się interesujesz?</b> (What are you interested in?) — <b>Interesuję się muzyką.</b></p>
          <p>The instrumental again: ♀ -a → <b>-ą</b> (muzyka → muzyką), ♂ / ⚪ → <b>-em</b> (sport → sportem, kino → kinem), plural → <b>-ami</b> (podróże → podróżami).</p>
          ${conjTable(INTERESOWAC)}`,
        ),
      ],
      words: `
        Czym się interesujesz? | What are you interested in? | 🤔
        sportem | in sport;sport | ⚽
        muzyką | in music;music | 🎵
        sztuką | in art;art | 🎨
        historią | in history;history | 🏛️
        polityką | in politics;politics | 🗳️
        modą | in fashion;fashion | 👗
        kinem | in cinema;cinema;films | 🎬
        literaturą | in literature;literature | 📚
        podróżami | in travelling;travel;travelling | ✈️
      `,
      conj: [INTERESOWAC],
      sentences: `
        Interesuję się muzyką i sztuką. | I am interested in music and art.;I'm interested in music and art.
        Czym się pani interesuje? | What are you interested in, madam?;What are you interested in?
        Mój brat interesuje się sportem. | My brother is interested in sport.;My brother is interested in sports.
        Interesujemy się historią Polski. | We are interested in the history of Poland.;We are interested in Polish history.
      `,
      fills: `
        Interesuję się ___. (muzyka) | muzyką | muzyka;muzykiem | I’m interested in music.
        On interesuje się ___. (sport) | sportem | sport;sportą | He’s interested in sport.
        Czym się ___? (wy) | interesujecie | interesujemy;interesują | What are you interested in?
        Oni ___ się modą. | interesują | interesuje;interesujecie | They are interested in fashion.
      `,
      dialogues: [
        D('Language exchange', `
          Kasia: Cześć! Kim jesteś? | Hi! Who are you?
          ?Ty: Jestem studentem z Anglii. | I’m a student from England. # Jestem student z Anglia. # Jesteś studentem z Anglii.
          Kasia: Super! Czym się interesujesz? | Great! What are you interested in?
          ?Ty: Interesuję się muzyką i podróżami. | I’m interested in music and travelling. # Interesuję się muzyka i podróże. # Interesujesz się muzyką.
          Kasia: Ja też! | Me too!
        `),
      ],
    }),
  ],
  story: R(
    'Nasza grupa',
    `
      W naszej grupie jest dziesięć osób. | There are ten people in our group.
      Ahmed jest z Egiptu. Jest inżynierem i interesuje się sportem. | Ahmed is from Egypt. He is an engineer and is interested in sport.
      Yuki jest Japonką. Jest studentką i interesuje się modą. | Yuki is Japanese. She is a student and is interested in fashion.
      Carlos jest Hiszpanem. Interesuje się historią i literaturą. | Carlos is Spanish. He is interested in history and literature.
      Nasza nauczycielka, pani Ewa, jest Polką. | Our teacher, Mrs Ewa, is Polish.
    `,
    `
      + Ahmed jest inżynierem. | Ahmed is an engineer.
      - Yuki jest Chinką. | Yuki is Chinese.
      + Carlos interesuje się literaturą. | Carlos is interested in literature.
      - Pani Ewa jest Hiszpanką. | Mrs Ewa is Spanish.
    `,
  ),
};

// ============================================================ UNIT 6
const u6: Unit = {
  n: 6,
  pl: 'Wieczorem czytam książkę',
  en: 'Free time & my week',
  color: '#2b70c9',
  icon: '📖',
  tools: ['conjugation'],
  can: [
    'Name the days of the week and parts of the day',
    'Conjugate -m/-sz verbs: czytam, czytasz…',
    'Say what you play: grać w tenisa, grać na gitarze',
    'Say who you do things with: z kolegą, z mamą',
  ],
  lessons: [
    L('6-1', '📅', 'Days of the week', 'Name the days and say “on Monday”', {
      tips: [
        T(
          'w + day = on (day)',
          `${table(['day', 'on…'], [
            ['poniedziałek', 'w poniedziałek'],
            ['wtorek', '<b>we</b> wtorek'],
            ['środa', 'w środ<b>ę</b>'],
            ['czwartek', 'w czwartek'],
            ['piątek', 'w piątek'],
            ['sobota', 'w sobot<b>ę</b>'],
            ['niedziela', 'w niedziel<b>ę</b>'],
          ])}
          <p>Feminine days change <b>-a → -ę</b> (accusative). <b>we</b> wtorek is just easier to say than “w wtorek”.</p>
          <p>💡 Memory hook: <b>czwartek</b> ← <i>czwarty</i> (fourth), <b>piątek</b> ← <i>piąty</i> (fifth), <b>środa</b> = “middle” of the week.</p>`,
        ),
      ],
      words: `
        poniedziałek | Monday | 1️⃣
        wtorek | Tuesday | 2️⃣
        środa | Wednesday | 3️⃣
        czwartek | Thursday | 4️⃣
        piątek | Friday | 5️⃣
        sobota | Saturday | 6️⃣
        niedziela | Sunday | 7️⃣
        weekend | weekend | 🏖️
        Kiedy? | When? | ⏳
      `,
      sentences: `
        W poniedziałek mam lekcję polskiego. | On Monday I have a Polish lesson.
        We wtorek pracuję. | On Tuesday I work.;I work on Tuesday.
        W sobotę i w niedzielę odpoczywam. | On Saturday and on Sunday I rest.;I rest on Saturday and Sunday.
        Kiedy masz egzamin? — W piątek. | When do you have an exam? — On Friday.;When is your exam? — On Friday.
      `,
      fills: `
        ___ wtorek | we | w;na | on Tuesday
        w ___ (sobota) | sobotę | sobota;soboty | on Saturday
        w ___ (środa) | środę | środa;środy | on Wednesday
        Po czwartku jest ___. | piątek | środa;sobota | After Thursday comes Friday.
      `,
    }),
    L('6-2', '🌅', 'Parts of the day', 'Morning, afternoon, evening and night', {
      words: `
        rano | in the morning;morning | 🌅
        przed południem | before noon;in the morning | 🕙
        w południe | at noon;at midday | 🕛
        po południu | in the afternoon;afternoon | 🌤️
        wieczorem | in the evening;evening | 🌆
        w nocy | at night | 🌙
        dzisiaj | today | 📍
        jutro | tomorrow | ➡️
        codziennie | every day;daily | 🔁
      `,
      sentences: `
        Rano piję kawę. | In the morning I drink coffee.;I drink coffee in the morning.
        Wieczorem czytam książkę. | In the evening I read a book.;I read a book in the evening.
        Po południu jestem w pracy. | In the afternoon I am at work.;I am at work in the afternoon.
        Co robisz dzisiaj wieczorem? | What are you doing this evening?;What are you doing tonight?
        W nocy śpię. | At night I sleep.;I sleep at night.
      `,
    }),
    L('6-3', '🎧', 'Free time: -m, -sz verbs', 'Conjugate verbs like czytać', {
      tips: [
        T(
          'Group 1: -am, -asz (the easiest one!)',
          `<p>Most verbs ending in <b>-ać</b> follow this pattern. Learn one, know hundreds:</p>
          ${conjTable(CZYTAC, GRAC, SLUCHAC)}
          <p>Same pattern: <b>oglądać</b> (to watch), <b>śpiewać</b> (to sing), <b>pływać</b> (to swim), <b>biegać</b> (to run), <b>odpoczywać</b> (to rest), <b>sprzątać</b> (to clean), <b>mieszkać</b>, <b>znać</b>, <b>mieć</b>.</p>`,
        ),
      ],
      words: `
        czytać | to read | 📖
        słuchać muzyki | to listen to music | 🎧
        oglądać telewizję | to watch TV;to watch television | 📺
        grać | to play | 🎮
        śpiewać | to sing | 🎤
        pływać | to swim | 🏊
        biegać | to run;to jog | 🏃
        odpoczywać | to rest;to relax | 🛋️
        sprzątać | to clean;to tidy up | 🧹
        czas wolny | free time | ⏱️
      `,
      conj: [CZYTAC, GRAC, SLUCHAC],
      sentences: `
        Co robisz w czasie wolnym? | What do you do in your free time?
        Wieczorem czytam książkę albo oglądam film. | In the evening I read a book or watch a film.;In the evening I read a book or watch a movie.
        W sobotę pływam i biegam. | On Saturday I swim and run.
        Oni często słuchają muzyki. | They often listen to music.
        Sprzątamy mieszkanie w niedzielę. | We clean the flat on Sunday.;We clean the apartment on Sunday.
      `,
      fills: `
        Ja ___ książkę. (czytać) | czytam | czytasz;czyta | I’m reading a book.
        Ty ___ telewizję. (oglądać) | oglądasz | oglądam;ogląda | You watch TV.
        My ___ w weekend. (odpoczywać) | odpoczywamy | odpoczywacie;odpoczywają | We rest at the weekend.
        Czy wy ___ ? (śpiewać) | śpiewacie | śpiewamy;śpiewają | Do you sing?
        Anna ___ codziennie. (biegać) | biega | biegam;biegają | Anna runs every day.
      `,
    }),
    L('6-4', '🎻', 'Playing & who with', 'grać w / grać na and z kim?', {
      tips: [
        T(
          'grać w vs. grać na',
          `<p>⚽ Sports & games: <b>grać w</b> + accusative — <b>grać w piłkę nożną, w tenisa, w szachy, w karty</b>.</p>
          <p>🎸 Instruments: <b>grać na</b> + locative — <b>grać na gitarze, na pianinie, na skrzypcach</b>.</p>
          <p>👥 <b>Z kim?</b> (With whom?) — <b>z</b> + instrumental: z kolegą, z koleżanką, z mamą, z bratem, z przyjaciółmi.</p>`,
        ),
      ],
      words: `
        grać w piłkę nożną | to play football;to play soccer | ⚽
        grać w tenisa | to play tennis | 🎾
        grać w szachy | to play chess | ♟️
        grać w gry komputerowe | to play computer games;to play video games | 🎮
        grać na gitarze | to play the guitar | 🎸
        grać na pianinie | to play the piano | 🎹
        Z kim? | With whom?;Who with? | 👥
        z kolegą | with a friend;with a colleague | 🧑
        z mamą | with mum;with mom;with my mother | 👩
        z przyjaciółmi | with friends | 🧑‍🤝‍🧑
      `,
      sentences: `
        W sobotę gram w tenisa z kolegą. | On Saturday I play tennis with a friend.
        Moja siostra gra na pianinie. | My sister plays the piano.
        Z kim grasz w szachy? | Who do you play chess with?;With whom do you play chess?
        Wieczorem gramy w gry komputerowe. | In the evening we play computer games.
        Czy grasz na gitarze? | Do you play the guitar?
      `,
      fills: `
        Gram ___ piłkę nożną. | w | na;z | I play football.
        Gram ___ gitarze. | na | w;z | I play the guitar.
        Gram w tenisa ___ kolegą. | z | w;na | I play tennis with a friend.
        Oni ___ w karty. | grają | gracie;gra | They play cards.
      `,
      dialogues: [
        D('Planning the week', `
          Marek: Co robisz w czwartek wieczorem? | What are you doing on Thursday evening?
          ?Ty: W czwartek gram w tenisa z kolegą. | On Thursday I play tennis with a friend. # W czwartek gram na tenisie. # We czwartek grasz tenis.
          Marek: A w sobotę? | And on Saturday?
          ?Ty: W sobotę odpoczywam i czytam książkę. | On Saturday I rest and read a book. # W sobota odpoczywać. # Na sobotę czytamy.
          Marek: Może gramy w szachy w niedzielę? | Maybe we play chess on Sunday?
          ?Ty: Dobrze! Do niedzieli! | OK! See you on Sunday! # Gram na szachach! # Nie rozumiem, dobranoc.
        `),
      ],
    }),
  ],
  story: R(
    'Tydzień Glorii',
    `
      W poniedziałek i we wtorek Gloria ma lekcje polskiego. | On Monday and Tuesday Gloria has Polish lessons.
      W środę po południu gra w tenisa z koleżanką. | On Wednesday afternoon she plays tennis with a friend.
      W czwartek wieczorem czyta książki. | On Thursday evening she reads books.
      W piątek słucha muzyki i tańczy w klubie. | On Friday she listens to music and dances in a club.
      W weekend Gloria odpoczywa i rozmawia z mamą przez telefon. | At the weekend Gloria rests and talks to her mum on the phone.
    `,
    `
      + Gloria ma lekcje polskiego we wtorek. | Gloria has Polish lessons on Tuesday.
      - W środę Gloria gra na gitarze. | On Wednesday Gloria plays the guitar.
      + W czwartek wieczorem Gloria czyta. | On Thursday evening Gloria reads.
      - W weekend Gloria dużo pracuje. | At the weekend Gloria works a lot.
    `,
  ),
};

// ============================================================ UNIT 7
const u7: Unit = {
  n: 7,
  pl: 'Często chodzę do kina',
  en: 'How often? Going out & opinions',
  color: '#00cd9c',
  icon: '🎬',
  tools: ['conjugation'],
  can: [
    'Say how often you do things: zawsze, często, nigdy nie…',
    'Conjugate -ę/-isz verbs: lubię, lubisz…',
    'Say where you go: do kina, na basen',
    'Express opinions: Myślę, że… Moim zdaniem…',
  ],
  lessons: [
    L('7-1', '🔁', 'How often?', 'Frequency words', {
      tips: [
        T(
          'Nigdy NIE — double negation is correct!',
          `<p>In Polish you say <b>Nigdy nie</b> piję kawy — literally “I never don’t drink coffee”. With <b>nigdy</b> you <i>always</i> need <b>nie</b>.</p>
          <p>Scale: <b>zawsze</b> 100% → <b>zwykle</b> → <b>często</b> → <b>czasami</b> → <b>rzadko</b> → <b>nigdy nie</b> 0%</p>
          <p><b>raz</b> w tygodniu (once a week), <b>dwa razy</b> w tygodniu, <b>pięć razy</b> w miesiącu.</p>`,
        ),
      ],
      words: `
        zawsze | always | 💯
        zwykle | usually | 🙂
        często | often | 🔁
        czasami | sometimes | 🔀
        rzadko | rarely;seldom | 🐢
        nigdy nie | never | 🚫
        raz w tygodniu | once a week | 1️⃣
        dwa razy w tygodniu | twice a week;two times a week | 2️⃣
        Jak często? | How often? | ❔
      `,
      sentences: `
        Jak często chodzisz do kina? | How often do you go to the cinema?;How often do you go to the movies?
        Rzadko oglądam telewizję. | I rarely watch TV.;I seldom watch television.
        Nigdy nie gram w karty. | I never play cards.
        Biegam dwa razy w tygodniu. | I run twice a week.;I jog twice a week.
        Zawsze rano piję kawę. | I always drink coffee in the morning.
      `,
      fills: `
        Nigdy ___ czytam gazet. | nie | tak;zawsze | I never read newspapers.
        Gram w tenisa raz w ___. | tygodniu | tydzień;tygodnia | I play tennis once a week.
        ___ chodzisz na basen? — Codziennie. | Jak często | Kiedy;Z kim | How often do you go swimming? — Every day.
      `,
    }),
    L('7-2', '❤️', 'I like: -ę, -isz verbs', 'Conjugate lubić, robić, chodzić', {
      tips: [
        T(
          'Group 2: -ę, -isz / -ysz',
          `${conjTable(LUBIC, ROBIC, CHODZIC)}
          <p>⚠️ Note the change in <b>ja</b> and <b>oni</b>: chodzić → cho<b>dzę</b>, cho<b>dzą</b>; but ty cho<b>dzisz</b>.</p>
          <p>After <b>cz, sz, rz, ż</b> you get <b>-ysz</b>: tańczyć → tańczę, tańcz<b>ysz</b>; uczyć się → uczę się, ucz<b>ysz</b> się.</p>
          <p><b>lubić</b> + infinitive: <b>Lubię tańczyć.</b> (I like dancing.)</p>`,
        ),
      ],
      words: `
        lubić | to like | ❤️
        robić | to do;to make | 🛠️
        chodzić | to go (on foot, regularly);to walk | 🚶
        tańczyć | to dance | 💃
        mówić | to speak;to say | 🗣️
        Co lubisz robić? | What do you like to do?;What do you like doing? | 🤔
        lubię | I like | 👍
        nie lubię | I don't like;I do not like | 👎
      `,
      conj: [LUBIC, ROBIC, CHODZIC],
      sentences: `
        Lubię tańczyć i śpiewać. | I like dancing and singing.;I like to dance and sing.
        Co robisz w weekend? | What do you do at the weekend?;What are you doing at the weekend?
        Nie lubię gotować. | I don't like cooking.;I don't like to cook.
        Oni często chodzą na spacer. | They often go for a walk.
        Czy lubicie tańczyć? | Do you like dancing?;Do you like to dance?
      `,
      fills: `
        Ja ___ kawę. (lubić) | lubię | lubisz;lubią | I like coffee.
        Co ty ___? (robić) | robisz | robię;robi | What are you doing?
        Oni ___ do kina. (chodzić) | chodzą | chodzę;chodzicie | They go to the cinema.
        My ___ po polsku. (mówić) | mówimy | mówicie;mówię | We speak Polish.
        Ona dobrze ___. (tańczyć) | tańczy | tańczę;tańczysz | She dances well.
      `,
    }),
    L('7-3', '🎭', 'Where to?', 'chodzić do… / na…', {
      tips: [
        T(
          'Dokąd? — do or na?',
          `<p><b>do</b> + genitive for buildings & places you enter: <b>do kina, do teatru, do kawiarni, do pracy, do parku</b>.</p>
          <p><b>na</b> + accusative for events & activities (and some places): <b>na koncert, na spacer, na zakupy, na basen, na siłownię, na uniwersytet</b>.</p>
          <p>💡 Learn them as chunks, not rules — that’s how native speakers store them.</p>`,
        ),
      ],
      words: `
        Dokąd? | Where to? | 🧭
        do kina | to the cinema;to the movies | 🎬
        do teatru | to the theatre;to the theater | 🎭
        do kawiarni | to a café;to the café | ☕
        do parku | to the park | 🌳
        do pracy | to work | 💼
        na basen | to the swimming pool;swimming | 🏊
        na siłownię | to the gym | 🏋️
        na koncert | to a concert | 🎤
        na spacer | for a walk | 🚶
        na zakupy | shopping | 🛍️
      `,
      sentences: `
        Często chodzę do kina. | I often go to the cinema.;I often go to the movies.
        W sobotę idziemy na koncert. | On Saturday we are going to a concert.
        Dokąd idziesz? — Do pracy. | Where are you going? — To work.
        Raz w tygodniu chodzę na siłownię. | Once a week I go to the gym.;I go to the gym once a week.
        Ona rzadko chodzi do teatru. | She rarely goes to the theatre.;She rarely goes to the theater.
      `,
      fills: `
        Chodzę ___ kina. | do | na;w | I go to the cinema.
        Chodzę ___ basen. | na | do;w | I go to the swimming pool.
        Idziemy ___ spacer. | na | do;z | We’re going for a walk.
        Idę ___ pracy. | do | na;w | I’m going to work.
      `,
    }),
    L('7-4', '💭', 'Must & opinions', 'musieć, “Myślę, że…”, “Po co? Żeby…”', {
      tips: [
        T(
          'musieć + infinitive · opinions',
          `${conjTable(MUSIEC)}
          <p><b>Muszę się uczyć.</b> (I have to study.) — <b>Musisz odpocząć!</b> (You must rest!)</p>
          <p>Opinions: <b>Myślę, że…</b> · <b>Moim zdaniem…</b> · <b>Według mnie…</b></p>
          <p><b>Po co?</b> (What for?) — <b>Żeby…</b> + infinitive: <i>Po co chodzisz na siłownię? — Żeby być w formie.</i></p>`,
        ),
      ],
      words: `
        muszę | I must;I have to | ❗
        musisz | you must;you have to | 👉
        Myślę, że… | I think that…;I think… | 💭
        Moim zdaniem… | In my opinion… | 🗨️
        Według mnie… | According to me…;In my view… | 🧐
        Po co? | What for? | 🎯
        egzamin | exam;examination | 📝
        zadanie domowe | homework | 🏠
      `,
      conj: [MUSIEC],
      sentences: `
        Dzisiaj muszę zrobić zadanie domowe. | Today I have to do my homework.;Today I must do homework.;Today I have to do homework.
        Myślę, że polski jest ładny. | I think that Polish is beautiful.;I think Polish is beautiful.
        Moim zdaniem ten film jest nudny. | In my opinion this film is boring.;In my opinion this movie is boring.
        Po co chodzisz na siłownię? — Żeby być w formie. | What do you go to the gym for? — To be in shape.;Why do you go to the gym? — To be in shape.
        Studenci muszą dużo się uczyć. | Students have to study a lot.;Students must learn a lot.
      `,
      fills: `
        Ja ___ iść do pracy. (musieć) | muszę | musisz;musi | I must go to work.
        Oni ___ się uczyć. (musieć) | muszą | musimy;musicie | They have to study.
        Myślę, ___ to jest dobry pomysł. | że | żeby;bo | I think that’s a good idea.
        ___ zdaniem polski jest trudny. | Moim | Mój;Według | In my opinion Polish is difficult.
      `,
      dialogues: [
        D('Student life', `
          Ola: Idziemy dzisiaj do kina? | Shall we go to the cinema today?
          ?Ty: Niestety nie mogę. Muszę się uczyć. | Unfortunately I can’t. I have to study. # Muszę do kina nie. # Lubię kino, bo egzamin.
          Ola: Masz egzamin? | You have an exam?
          ?Ty: Tak, jutro. Myślę, że będzie trudny. | Yes, tomorrow. I think it will be difficult. # Tak, wczoraj byłam. # Nigdy egzamin.
          Ola: Powodzenia! | Good luck!
        `),
      ],
    }),
  ],
  story: R(
    'Życie studenta',
    `
      Pedro jest studentem w Łodzi. | Pedro is a student in Łódź.
      Codziennie chodzi na uniwersytet. | Every day he goes to the university.
      Dwa razy w tygodniu chodzi na siłownię, żeby być w formie. | Twice a week he goes to the gym to stay in shape.
      Często chodzi do kina, ale nigdy nie chodzi do teatru. | He often goes to the cinema, but he never goes to the theatre.
      Moim zdaniem Pedro za mało się uczy! | In my opinion, Pedro studies too little!
    `,
    `
      + Pedro codziennie chodzi na uniwersytet. | Pedro goes to the university every day.
      - Pedro często chodzi do teatru. | Pedro often goes to the theatre.
      + Pedro chodzi na siłownię dwa razy w tygodniu. | Pedro goes to the gym twice a week.
    `,
  ),
};

// ============================================================ UNIT 8
const u8: Unit = {
  n: 8,
  pl: 'W weekend planuję odpoczywać',
  en: 'Weekend plans & flatmates',
  color: '#ffc800',
  icon: '🏖️',
  tools: ['conjugation'],
  can: [
    'Conjugate -ę/-esz verbs: piszę, piszesz; pracuję…',
    'Talk about weekend plans with planować + infinitive',
    'Talk about life with a flatmate',
    'Join ideas with i, ale, bo, albo, ani… ani',
  ],
  lessons: [
    L('8-1', '✍️', '-ę, -esz verbs', 'Conjugate pisać, pracować, iść, jechać', {
      tips: [
        T(
          'Group 3: -ę, -esz',
          `<p>Verbs in <b>-ować</b> become <b>-uję, -ujesz</b>: pracować → pracuję, planować → planuję, gotować → gotuję.</p>
          ${conjTable(PISAC, PRACOWAC)}
          <p>Two irregular movers: <b>iść</b> (on foot) and <b>jechać</b> (by car / bus / train):</p>
          ${conjTable(ISC, JECHAC)}`,
        ),
      ],
      words: `
        pisać | to write | ✍️
        pracować | to work | 💼
        gotować | to cook | 🍳
        planować | to plan | 🗓️
        pić | to drink | 🥤
        iść | to go (on foot);to walk | 🚶
        jechać | to go (by vehicle);to ride;to drive | 🚗
        spać | to sleep | 😴
      `,
      conj: [PISAC, PRACOWAC, ISC, JECHAC],
      sentences: `
        Piszę list do mamy. | I am writing a letter to mum.;I'm writing a letter to my mother.
        Gdzie pracujesz? | Where do you work?
        Jutro jadę do Krakowa. | Tomorrow I am going to Kraków.;Tomorrow I'm going to Krakow.
        Idziemy do parku. | We are going to the park.;We're walking to the park.
        On gotuje obiad, a ona pije herbatę. | He is cooking dinner, and she is drinking tea.
      `,
      fills: `
        Ja ___ e-mail. (pisać) | piszę | pisze;piszesz | I’m writing an e-mail.
        Gdzie ___ twój brat? (pracować) | pracuje | pracuję;pracujesz | Where does your brother work?
        My ___ autobusem. (jechać) | jedziemy | jadą;jedziecie | We’re going by bus.
        Oni ___ do szkoły. (iść) | idą | idziecie;idę | They are walking to school.
        Co ___ na obiad? (gotować, ty) | gotujesz | gotuję;gotuje | What are you cooking for lunch?
      `,
    }),
    L('8-2', '🗓️', 'Weekend plans', 'planować + infinitive', {
      words: `
        planuję | I plan;I'm planning | 🗓️
        spać długo | to sleep in;to sleep long | 🛌
        spotkać się z przyjaciółmi | to meet friends;to meet up with friends | 🍻
        iść na imprezę | to go to a party | 🎉
        jechać na wycieczkę | to go on a trip | 🚌
        robić zakupy | to do shopping;to shop | 🛒
        nic nie robić | to do nothing | 🛋️
        odpocząć | to have a rest;to rest | 😌
      `,
      sentences: `
        W weekend planuję odpoczywać. | At the weekend I plan to rest.;I'm planning to rest at the weekend.
        W sobotę planujemy jechać na wycieczkę. | On Saturday we are planning to go on a trip.;On Saturday we plan to go on a trip.
        W niedzielę chcę spać długo i nic nie robić. | On Sunday I want to sleep in and do nothing.
        Co planujesz robić w weekend? | What are you planning to do at the weekend?;What do you plan to do at the weekend?
        Wieczorem idę na imprezę. | In the evening I'm going to a party.
      `,
      fills: `
        W piątek ___ iść do kina. (planować, ja) | planuję | planujesz;planuje | On Friday I plan to go to the cinema.
        Co ___ robić w sobotę? (planować, wy) | planujecie | planujemy;planują | What are you planning to do on Saturday?
        W niedzielę nic ___ robię. | nie | tak;nigdy | On Sunday I do nothing.
      `,
      dialogues: [
        D('Weekend chat', `
          Kasia: Co planujesz robić w weekend? | What are you planning to do at the weekend?
          ?Ty: W sobotę planuję jechać na wycieczkę. | On Saturday I’m planning to go on a trip. # W sobotę planuję jadę wycieczka. # Planujesz w sobota.
          Kasia: A w niedzielę? | And on Sunday?
          ?Ty: W niedzielę chcę spać długo i nic nie robić. | On Sunday I want to sleep in and do nothing. # W niedzielę nic robię wszystko. # Niedziela śpię długi.
          Kasia: Brzmi idealnie! | Sounds perfect!
        `),
      ],
    }),
    L('8-3', '🏠', 'Living with a flatmate', 'Rooms and chores', {
      words: `
        współlokator | flatmate (male);roommate | 🧑
        współlokatorka | flatmate (female);roommate | 👩
        mieszkanie | flat;apartment | 🏢
        pokój | room | 🚪
        kuchnia | kitchen | 🍳
        łazienka | bathroom | 🛁
        zmywać naczynia | to wash the dishes;to do the dishes | 🍽️
        wynosić śmieci | to take out the rubbish;to take out the trash | 🗑️
        głośno | loud;loudly | 🔊
        cicho | quiet;quietly | 🤫
      `,
      sentences: `
        Mój współlokator nigdy nie zmywa naczyń. | My flatmate never washes the dishes.;My roommate never does the dishes.
        Kto dzisiaj wynosi śmieci? | Who is taking out the rubbish today?;Who takes out the trash today?
        Nasze mieszkanie ma dwa pokoje, kuchnię i łazienkę. | Our flat has two rooms, a kitchen and a bathroom.;Our apartment has two rooms, a kitchen and a bathroom.
        Proszę, nie słuchaj muzyki tak głośno! | Please don't listen to music so loudly!
        W nocy musi być cicho. | At night it must be quiet.;It has to be quiet at night.
      `,
      fills: `
        Gotuję w ___. | kuchni | łazience;pokoju | I cook in the kitchen.
        Moja ___ jest bardzo miła. | współlokatorka | współlokator;współlokatorzy | My flatmate is very nice.
        W nocy jest ___. | cicho | głośno;cichy | It’s quiet at night.
      `,
    }),
    L('8-4', '🔗', 'Linking words', 'i, a, ale, bo, ponieważ, albo, ani… ani', {
      tips: [
        T(
          'Little words, big difference',
          `${table(['word', 'meaning', 'example'], [
            ['i', 'and (adding)', 'Czytam <b>i</b> piszę.'],
            ['a', 'and / while (contrast)', 'Ja czytam, <b>a</b> on śpi.'],
            ['ale', 'but', 'Lubię kawę, <b>ale</b> nie lubię herbaty.'],
            ['bo / ponieważ', 'because', 'Nie idę, <b>bo</b> jestem zmęczony.'],
            ['albo / lub', 'or (statement)', 'W sobotę gram w tenisa <b>albo</b> pływam.'],
            ['czy', 'or (question)', 'Kawa <b>czy</b> herbata?'],
            ['ani… ani', 'neither… nor', 'Nie lubię <b>ani</b> kawy, <b>ani</b> herbaty.'],
          ])}`,
        ),
      ],
      words: `
        i | and | ➕
        a | and;while;whereas | ↔️
        ale | but | ↩️
        ponieważ | because;since | ➡️
        albo | or | 🔀
        czy | or (in questions);whether | ❓
        ani… ani | neither… nor | 🚫
        zmęczony | tired | 🥱
      `,
      sentences: `
        Kawa czy herbata? | Coffee or tea?
        Ja pracuję, a mój współlokator śpi. | I am working, and my flatmate is sleeping.;I am working while my roommate is sleeping.
        Nie idę na imprezę, ponieważ jestem zmęczony. | I am not going to the party because I am tired.
        Lubię Kraków, ale mieszkam w Łodzi. | I like Kraków, but I live in Łódź.;I like Krakow but I live in Lodz.
        W niedzielę czytam albo oglądam filmy. | On Sunday I read or watch films.;On Sunday I read or watch movies.
      `,
      fills: `
        Kawa ___ herbata? | czy | albo;ani | Coffee or tea?
        Lubię pływać, ___ nie lubię biegać. | ale | i;bo | I like swimming, but I don’t like running.
        Nie idę do pracy, ___ jestem chory. | bo | ale;albo | I’m not going to work because I’m ill.
        Ja gotuję, ___ ty zmywasz naczynia. | a | ale;czy | I cook, and you wash the dishes.
        Nie piję ___ kawy, ani herbaty. | ani | i;albo | I drink neither coffee nor tea.
      `,
    }),
  ],
  story: R(
    'Mój współlokator',
    `
      Mieszkam z Tomkiem w małym mieszkaniu. | I live with Tomek in a small flat.
      Tomek jest miły, ale trochę leniwy. | Tomek is nice but a bit lazy.
      Nigdy nie zmywa naczyń i rzadko sprząta. | He never washes the dishes and rarely cleans.
      Wieczorem gra na gitarze bardzo głośno. | In the evening he plays the guitar very loudly.
      W weekend planujemy razem posprzątać mieszkanie. | At the weekend we are planning to clean the flat together.
    `,
    `
      - Tomek często sprząta. | Tomek often cleans.
      + Tomek gra na gitarze. | Tomek plays the guitar.
      + Mieszkanie jest małe. | The flat is small.
      - Tomek zawsze zmywa naczynia. | Tomek always washes the dishes.
    `,
  ),
};

// ============================================================ UNIT 9
const u9: Unit = {
  n: 9,
  pl: 'Codziennie wstaję o szóstej',
  en: 'Daily routine & telling the time',
  color: '#ff86d0',
  icon: '⏰',
  tools: ['clock', 'conjugation'],
  can: [
    'Describe your daily routine',
    'Ask and tell the time: Która jest godzina?',
    'Say at what time: o szóstej, o ósmej trzydzieści',
    'Use móc, chcieć, musieć to give advice',
  ],
  lessons: [
    L('9-1', '🛏️', 'My daily routine', 'Describe a normal day', {
      tips: [
        T(
          'Routine verbs',
          `${conjTable(WSTAWAC, JESC)}
          <p><b>-wać</b> verbs like wstawać lose <b>-wa-</b>: wstaję, wstajesz (not “wstawam”).</p>
          <p>Reflexive verbs keep <b>się</b>: <b>myję się</b>, <b>ubieram się</b>, <b>kładę się spać</b>.</p>
          <p>Sequence words: <b>najpierw</b> (first) → <b>potem</b> (then) → <b>na końcu</b> (finally).</p>`,
        ),
      ],
      words: `
        wstawać | to get up | ⏰
        myć się | to wash (yourself) | 🧼
        brać prysznic | to take a shower;to shower | 🚿
        ubierać się | to get dressed | 👕
        jeść śniadanie | to eat breakfast;to have breakfast | 🥣
        wracać do domu | to return home;to come back home | 🏡
        kłaść się spać | to go to bed | 🛌
        najpierw | first;first of all | 1️⃣
        potem | then;later;afterwards | ➡️
      `,
      conj: [WSTAWAC, JESC],
      sentences: `
        Codziennie wstaję o szóstej. | Every day I get up at six.;I get up at six every day.
        Najpierw biorę prysznic, potem jem śniadanie. | First I take a shower, then I eat breakfast.;First I shower, then I have breakfast.
        Wracam do domu wieczorem. | I return home in the evening.;I come back home in the evening.
        O której się kładziesz spać? | What time do you go to bed?
        Co jesz na śniadanie? | What do you eat for breakfast?
      `,
      fills: `
        Ja ___ o siódmej. (wstawać) | wstaję | wstawam;wstaje | I get up at seven.
        Ty ___ śniadanie? (jeść) | jesz | jem;je | Are you eating breakfast?
        Oni ___ kanapki. (jeść) | jedzą | jemy;jecie | They are eating sandwiches.
        Najpierw się myję, ___ się ubieram. | potem | najpierw;bo | First I wash, then I get dressed.
      `,
    }),
    L('9-2', '🕐', 'What time is it?', 'Tell the time with ordinal numbers', {
      tips: [
        T(
          'Hours are ordinal and feminine',
          `<p><b>Która jest godzina?</b> — <b>Jest ósma.</b> (It’s 8 o’clock — literally “the eighth (hour)”.)</p>
          ${table(['', '', '', ''], [
            ['1 pierwsza', '2 druga', '3 trzecia', '4 czwarta'],
            ['5 piąta', '6 szósta', '7 siódma', '8 ósma'],
            ['9 dziewiąta', '10 dziesiąta', '11 jedenasta', '12 dwunasta'],
          ])}
          <p>Official style (timetables, 24 h): <b>osiemnasta trzydzieści</b> = 18:30.</p>
          <p>Informal style: <b>kwadrans po ósmej</b> (8:15), <b>wpół do dziewiątej</b> (8:30 — “half to nine”!), <b>za kwadrans dziewiąta</b> (8:45).</p>
          <p>🕰️ Practise on the <b>Clock trainer</b> node!</p>`,
        ),
      ],
      words: `
        Która jest godzina? | What time is it? | 🕐
        godzina | hour;time;o'clock | ⌛
        pierwsza | one o'clock;first | 🕐
        druga | two o'clock;second | 🕑
        trzecia | three o'clock;third | 🕒
        szósta | six o'clock;sixth | 🕕
        ósma | eight o'clock;eighth | 🕗
        dwunasta | twelve o'clock;twelfth | 🕛
        wpół do | half past (the previous hour);half to | 🕧
        kwadrans | quarter;a quarter of an hour | ¼
      `,
      sentences: `
        Przepraszam, która jest godzina? | Excuse me, what time is it?
        Jest ósma trzydzieści. | It is eight thirty.;It's eight thirty.
        Jest wpół do dziewiątej. | It is half past eight.;It's half past eight.
        Jest kwadrans po trzeciej. | It is a quarter past three.;It's quarter past three.
        Jest za kwadrans szósta. | It is a quarter to six.;It's quarter to six.
      `,
      fills: `
        8:00 — Jest ___. | ósma | osiem;ósmej | It’s eight o’clock.
        3:00 — Jest ___. | trzecia | trzy;trzeciej | It’s three o’clock.
        7:30 — Jest wpół do ___. | ósmej | siódmej;ósma | It’s half past seven.
        12:00 — Jest ___. | dwunasta | dwanaście;druga | It’s twelve o’clock.
      `,
    }),
    L('9-3', '⏱️', 'At what time?', 'O której? — o szóstej', {
      tips: [
        T(
          'o + ordinal in -ej',
          `<p><b>O której (godzinie)?</b> — <b>o</b> + hour ending in <b>-ej</b>:</p>
          ${table(['', '', ''], [
            ['o pierwszej', 'o drugiej', 'o trzeciej'],
            ['o czwartej', 'o piątej', 'o szóstej'],
            ['o siódmej', 'o ósmej', 'o dziewiątej'],
            ['o dziesiątej', 'o jedenastej', 'o dwunastej'],
          ])}
          <p><b>od</b> ósmej <b>do</b> szesnastej = from 8 to 16 (4 pm).</p>`,
        ),
      ],
      words: `
        O której? | At what time?;What time? | ⏱️
        o szóstej | at six;at six o'clock | 🕕
        o siódmej | at seven;at seven o'clock | 🕖
        o ósmej | at eight;at eight o'clock | 🕗
        o dziewiątej | at nine;at nine o'clock | 🕘
        o dziesiątej | at ten;at ten o'clock | 🕙
        o dwunastej | at twelve;at noon | 🕛
        od… do… | from… to…;from… until… | ↔️
      `,
      sentences: `
        O której zaczynasz pracę? — O dziewiątej. | What time do you start work? — At nine.
        Pracuję od ósmej do szesnastej. | I work from eight to four.;I work from 8 to 16.
        Lekcja jest o dziesiątej trzydzieści. | The lesson is at ten thirty.
        O siódmej jem śniadanie. | At seven I eat breakfast.;I have breakfast at seven.
      `,
      fills: `
        Wstaję o ___. (6) | szóstej | szósta;sześć | I get up at six.
        Film jest o ___. (8) | ósmej | ósma;osiem | The film is at eight.
        ___ której jest koncert? | O | W;Na | What time is the concert?
        Sklep jest otwarty ___ dziewiątej do dwudziestej. | od | o;do | The shop is open from nine to eight pm.
      `,
    }),
    L('9-4', '😊', 'Can, want, must — advice', 'móc, chcieć, musieć + infinitive', {
      tips: [
        T(
          'Modal verbs + infinitive',
          `${conjTable(MOC, CHCIEC)}
          <p><b>Mogę</b> pływać. (I can swim.) · <b>Chcę</b> spać. (I want to sleep.) · <b>Muszę</b> pracować. (I have to work.)</p>
          <p>Giving advice: <b>Musisz więcej spać!</b> · <b>Możesz chodzić na spacery.</b></p>
          <p>🧭 Summary of present tense groups: <b>-m/-sz</b> (czytam) · <b>-ę/-isz</b> (lubię) · <b>-ę/-esz</b> (piszę).</p>`,
        ),
      ],
      words: `
        mogę | I can;I may | 💪
        możesz | you can;you may | 👉
        chcę | I want | 🙏
        chcesz | you want;do you want | ❔
        szczęśliwy | happy | 😃
        więcej | more | ➕
        mniej | less;fewer | ➖
        rada | advice;tip | 💡
      `,
      conj: [MOC, CHCIEC],
      sentences: `
        Co robić, żeby być szczęśliwym? | What to do to be happy?;What should you do to be happy?
        Musisz więcej spać i mniej pracować. | You must sleep more and work less.;You have to sleep more and work less.
        Czy mogę otworzyć okno? | Can I open the window?;May I open the window?
        Chcemy iść na spacer. | We want to go for a walk.
        Nie mogę dzisiaj, muszę pracować. | I can't today, I have to work.
      `,
      fills: `
        Czy ___ mi pomóc? (móc, ty) | możesz | mogę;może | Can you help me?
        Oni ___ jechać do Gdańska. (chcieć) | chcą | chce;chcecie | They want to go to Gdańsk.
        My nie ___ dzisiaj przyjść. (móc) | możemy | mogą;możecie | We can’t come today.
        Co ___ robić w weekend? (chcieć, ty) | chcesz | chcę;chce | What do you want to do at the weekend?
      `,
      dialogues: [
        D('Tired friend', `
          Marek: Jestem bardzo zmęczony. Wstaję o piątej i pracuję do dwudziestej. | I’m very tired. I get up at five and work until eight pm.
          ?Ty: Musisz więcej spać! | You must sleep more! # Musisz mniej spać! # Możesz wstawać o czwartej.
          Marek: Ale nie mogę, mam dużo pracy. | But I can’t, I have a lot of work.
          ?Ty: A możesz czasem pracować z domu? | And can you sometimes work from home? # Mogę pracuję w domu. # Chcesz pracować więcej?
          Marek: Dobry pomysł! Dzięki. | Good idea! Thanks.
        `),
      ],
    }),
  ],
  story: R(
    'Dzień pani Nowak',
    `
      Pani Nowak codziennie wstaje o szóstej. | Mrs Nowak gets up at six every day.
      Najpierw bierze prysznic, potem pije kawę i je śniadanie. | First she takes a shower, then she drinks coffee and eats breakfast.
      O siódmej trzydzieści jedzie autobusem do pracy. | At seven thirty she goes to work by bus.
      Pracuje od ósmej do szesnastej. | She works from eight to four.
      Wieczorem czyta książkę albo ogląda film. | In the evening she reads a book or watches a film.
      Kładzie się spać o dwudziestej drugiej. | She goes to bed at ten pm.
    `,
    `
      + Pani Nowak wstaje o szóstej. | Mrs Nowak gets up at six.
      - Pani Nowak idzie do pracy pieszo. | Mrs Nowak walks to work.
      + Pani Nowak pracuje osiem godzin. | Mrs Nowak works eight hours.
      - Pani Nowak kładzie się spać o północy. | Mrs Nowak goes to bed at midnight.
    `,
  ),
};

export const units2 = [u5, u6, u7, u8, u9];
