import type { Unit } from '../types';
import { C, D, L, R, T, conjTable, table } from './dsl';

export const BYC = C('być', 'to be', 'jestem, jesteś, jest, jesteśmy, jesteście, są');
export const MIEC = C('mieć', 'to have', 'mam, masz, ma, mamy, macie, mają');
export const NAZYWAC = C('nazywać się', 'to be called', 'nazywam się, nazywasz się, nazywa się, nazywamy się, nazywacie się, nazywają się');
export const MIESZKAC = C('mieszkać', 'to live', 'mieszkam, mieszkasz, mieszka, mieszkamy, mieszkacie, mieszkają');
export const ZNAC = C('znać', 'to know (a language, a person)', 'znam, znasz, zna, znamy, znacie, znają');
export const MOWIC = C('mówić', 'to speak', 'mówię, mówisz, mówi, mówimy, mówicie, mówią');
export const UCZYC = C('uczyć się', 'to learn', 'uczę się, uczysz się, uczy się, uczymy się, uczycie się, uczą się');

// ============================================================ UNIT 1
const u1: Unit = {
  n: 1,
  pl: 'Poznajemy się',
  en: 'Getting to know each other',
  color: '#58cc02',
  icon: '👋',
  tools: ['alphabet', 'numbers'],
  can: [
    'Say hello and goodbye, formally and informally',
    'Ask and answer: name, surname, where you are from, where you live',
    'Count from 0 to 100 and give your phone number and address',
  ],
  lessons: [
    L('1-1', '👋', 'Hello & goodbye', 'Greet people at any time of day', {
      tips: [
        T(
          'Formal or informal?',
          `<p>Polish has two “registers”. With friends, family and children you say <b>Cześć!</b> (hi / bye). With strangers, teachers, shop staff — anyone you’d call <i>sir</i> or <i>madam</i> — you say <b>Dzień dobry</b> (good day).</p>
          <p>🌙 After about 6 pm, <b>Dzień dobry</b> becomes <b>Dobry wieczór</b>. <b>Dobranoc</b> is only for going to bed.</p>`,
        ),
      ],
      words: `
        dzień dobry | hello (formal); good morning; good afternoon; good day | 🌞 | formal, used all day until evening
        cześć | hi; bye; hello (informal) | 👋 | informal: friends, family
        hej | hey | 🙋 | very informal
        dobry wieczór | good evening | 🌆 | formal, in the evening
        do widzenia | goodbye | 🚪 | formal
        na razie | see you; bye for now | ✌️ | informal
        pa | bye-bye; bye | 😘 | informal, friendly
        dobranoc | good night | 🌙 | before sleep
      `,
      sentences: `
        Dzień dobry, pani Anno! | Good morning, Mrs Anna!;Good morning, Anna!;Hello, Anna!
        Cześć, Marek! | Hi, Marek!;Hello, Marek!;Bye, Marek!
        Dobry wieczór, panie profesorze. | Good evening, professor.
        Do widzenia! Na razie! | Goodbye! See you!;Goodbye! Bye for now!
      `,
      fills: `
        Rano w sklepie mówię: „___”. | Dzień dobry | Dobranoc;Pa | In the morning in a shop I say: “Good morning.”
        Wieczorem w restauracji mówię: „___”. | Dobry wieczór | Cześć;Dobranoc | In the evening in a restaurant I say: “Good evening.”
        Idę spać. Mówię: „___”. | Dobranoc | Dzień dobry;Dobry wieczór | I’m going to sleep. I say: “Good night.”
      `,
      dialogues: [
        D('Morning in Łódź', `
          Pani Ewa: Dzień dobry! | Good morning!
          ?Ty: Dzień dobry! | Good morning! # Dobranoc! # Pa!
          Pani Ewa: Do widzenia! | Goodbye!
          ?Ty: Do widzenia! | Goodbye! # Dobry wieczór! # Hej!
        `),
      ],
    }),
    L('1-2', '🙏', 'Magic words', 'Please, thank you, sorry, yes and no', {
      tips: [
        T(
          'Proszę — the Swiss-army word',
          `<p><b>Proszę</b> means <i>please</i>, but also <i>here you are</i> (handing something over) and <i>you’re welcome</i> (after <b>dziękuję</b>).</p>
          <p>Answer <b>Przepraszam</b> (sorry) with <b>Nie szkodzi</b> (no problem).</p>`,
        ),
      ],
      words: `
        dziękuję | thank you; thanks | 🙏
        proszę | please; here you are; you're welcome | 🤲
        przepraszam | sorry; excuse me | 😅
        nie szkodzi | no problem; never mind | 👌
        tak | yes | ✅
        nie | no; not | ❌
        do jutra | see you tomorrow; until tomorrow | 📅
        do zobaczenia | see you; see you later | 👀
      `,
      sentences: `
        Dziękuję bardzo! | Thank you very much!;Thanks a lot!
        Przepraszam! — Nie szkodzi. | Sorry! — No problem.;Excuse me! — Never mind.
        Tak, proszę. | Yes, please.
        Nie, dziękuję. | No, thank you.;No, thanks.
        Do zobaczenia jutro! | See you tomorrow!
      `,
      fills: `
        — Dziękuję! — ___! | Proszę | Przepraszam;Dobranoc | — Thank you! — You’re welcome!
        — Przepraszam! — Nie ___. | szkodzi | proszę;tak | — Sorry! — No problem.
        — Kawa? — Tak, ___. | proszę | nie;przepraszam | — Coffee? — Yes, please.
      `,
      dialogues: [
        D('Bumping into someone', `
          Tomek: Oj, przepraszam! | Oops, sorry!
          ?Ty: Nie szkodzi. | No problem. # Dziękuję bardzo. # Dobranoc.
          Tomek: Do zobaczenia! | See you!
          ?Ty: Na razie! | Bye for now! # Dzień dobry! # Proszę!
        `),
      ],
    }),
    L('1-3', '🪪', 'What’s your name?', 'Introduce yourself and ask someone’s name', {
      tips: [
        T(
          'Two ways to say your name',
          `<p><b>Mam na imię Anna.</b> — literally “I have for a first name Anna” → first name only.</p>
          <p><b>Nazywam się Anna Nowak.</b> — “I call myself…” → full name or surname.</p>
          <p>Talking to a stranger, use <b>pan</b> (sir) / <b>pani</b> (madam) + the <i>on/ona</i> form of the verb: <b>Jak pan się nazywa?</b> — <b>Jak ma pani na imię?</b></p>`,
        ),
        T('Verbs: mieć & nazywać się', conjTable(MIEC, NAZYWAC)),
      ],
      words: `
        imię | first name; name | 🏷️
        nazwisko | surname; last name | 📛
        Jak masz na imię? | What is your name?;What's your first name? | 🙋
        Mam na imię… | My name is…;My first name is… | 🙂
        Jak się nazywasz? | What is your name?;What's your full name? | 🪪
        Nazywam się… | My name is…;I am called… | 🪪
        a ty? | and you?;what about you? | 👉
        pan | sir; Mr; you (formal, man) | 👨‍💼
        pani | madam; Mrs; Ms; you (formal, woman) | 👩‍💼
      `,
      conj: [MIEC, NAZYWAC],
      sentences: `
        Mam na imię Kasia. A ty? | My name is Kasia. And you?;My name is Kasia. What about you?
        Nazywam się Jan Kowalski. | My name is Jan Kowalski.;I am Jan Kowalski.
        Jak się pani nazywa? | What is your name, madam?;What is your name?
        Jak pan ma na imię? | What is your first name, sir?;What is your name, sir?
        On ma na imię Pedro. | His name is Pedro.
      `,
      fills: `
        Jak ___ na imię? (ty) | masz | mam;ma | What’s your name?
        ___ się Marta Kowalska. (ja) | Nazywam | Nazywasz;Nazywa | My name is Marta Kowalska.
        Jak pan się ___? | nazywa | nazywasz;nazywam | What is your name, sir?
        Oni ___ na imię Ola i Piotr. | mają | macie;mamy | Their names are Ola and Piotr.
      `,
      dialogues: [
        D('First day in class', `
          Stefan: Cześć, jak masz na imię? | Hi, what’s your name?
          ?Ty: Mam na imię Alex. A ty? | My name is Alex. And you? # Nazywa się Alex. # Dobranoc, Alex.
          Stefan: Mam na imię Stefan. Jak się nazywasz? | My name is Stefan. What’s your surname?
          ?Ty: Nazywam się Alex Smith. | My name is Alex Smith. # Nazywasz się Smith. # Mam Smith.
        `),
      ],
    }),
    L('1-4', '🌍', 'Where are you from?', 'Say where you are from and where you live', {
      tips: [
        T(
          'Jestem z… — I am from…',
          `<p>After <b>z</b> (from) the country changes its ending (that’s the genitive case — you’ll meet it properly later). For now, learn them as chunks:</p>
          ${table(['Country', 'I am from…'], [
            ['Polska', 'z Polski'],
            ['Anglia', 'z Anglii'],
            ['Hiszpania', 'z Hiszpanii'],
            ['Francja', 'z Francji'],
            ['Niemcy', 'z Niemiec'],
            ['Włochy', 'z Włoch'],
            ['Ukraina', 'z Ukrainy'],
          ])}
          <p>Where you live: <b>mieszkam w Polsce</b>, <b>w Łodzi</b>, <b>w Warszawie</b>, <b>w Krakowie</b>.</p>`,
        ),
        T('Verbs: być & mieszkać', conjTable(BYC, MIESZKAC)),
      ],
      words: `
        Skąd jesteś? | Where are you from? | 🧭
        Jestem z Polski. | I am from Poland.;I'm from Poland. | 🇵🇱
        z Anglii | from England | 🇬🇧
        z Hiszpanii | from Spain | 🇪🇸
        z Francji | from France | 🇫🇷
        z Niemiec | from Germany | 🇩🇪
        z Ukrainy | from Ukraine | 🇺🇦
        Gdzie mieszkasz? | Where do you live? | 🏠
        teraz | now | ⏰
        mieszkam w Polsce | I live in Poland | 🏡
      `,
      conj: [BYC, MIESZKAC],
      sentences: `
        Skąd pan jest? | Where are you from, sir?;Where are you from?
        Jestem z Hiszpanii, a ona jest z Francji. | I am from Spain, and she is from France.;I'm from Spain and she is from France.
        Teraz mieszkam w Łodzi. | Now I live in Łódź.;I live in Łódź now.
        Gdzie teraz mieszkacie? | Where do you live now?
        Mieszkamy w Warszawie. | We live in Warsaw.
        Czy ty jesteś z Polski? | Are you from Poland?
      `,
      fills: `
        Skąd ___ Magda? | jest | jestem;są | Where is Magda from?
        My ___ z Argentyny. | jesteśmy | jesteście;są | We are from Argentina.
        Oni ___ z Brazylii. | są | jest;jesteście | They are from Brazil.
        Gdzie (ty) teraz ___? | mieszkasz | mieszkam;mieszka | Where do you live now?
        Czy (wy) ___ w Warszawie? | mieszkacie | mieszkamy;mieszkają | Do you live in Warsaw?
      `,
      dialogues: [
        D('At the dormitory', `
          Gloria: Cześć! Skąd jesteś? | Hi! Where are you from?
          ?Ty: Jestem z Anglii. A ty? | I’m from England. And you? # Mieszkam z Anglii. # Jest z Anglii.
          Gloria: Ja jestem z Meksyku. Gdzie teraz mieszkasz? | I’m from Mexico. Where do you live now?
          ?Ty: Teraz mieszkam w Łodzi. | Now I live in Łódź. # Teraz jestem w Łódź mieszka. # Mieszkasz w Łodzi.
        `),
      ],
    }),
    L('1-5', '🔢', 'Numbers 0–20', 'Count from zero to twenty', {
      tips: [
        T(
          'Patterns make numbers easy',
          `<p>11–19 all end in <b>-naście</b>: jede<b>naście</b>, dwa<b>naście</b>, trzy<b>naście</b>…</p>
          <p>Watch the stems that change: <b>cztery → czternaście</b>, <b>pięć → piętnaście</b>, <b>sześć → szesnaście</b>, <b>dziewięć → dziewiętnaście</b>.</p>
          <p>🎯 Try the <b>Number trainer</b> on the path for unlimited listening practice.</p>`,
        ),
      ],
      words: `
        zero | zero | 0️⃣
        jeden | one | 1️⃣
        dwa | two | 2️⃣
        trzy | three | 3️⃣
        cztery | four | 4️⃣
        pięć | five | 5️⃣
        sześć | six | 6️⃣
        siedem | seven | 7️⃣
        osiem | eight | 8️⃣
        dziewięć | nine | 9️⃣
        dziesięć | ten | 🔟
        jedenaście | eleven
        dwanaście | twelve
        piętnaście | fifteen
        dwadzieścia | twenty
      `,
      sentences: `
        Mam dwa telefony. | I have two phones.
        Jeden, dwa, trzy, cztery, pięć. | One, two, three, four, five.
      `,
      fills: `
        trzy + trzy = ___ | sześć | siedem;pięć | 3 + 3 = 6
        dziesięć + jeden = ___ | jedenaście | dwanaście;dziesięć | 10 + 1 = 11
        osiem + siedem = ___ | piętnaście | szesnaście;czternaście | 8 + 7 = 15
        dziesięć + dziesięć = ___ | dwadzieścia | dwanaście;dziewiętnaście | 10 + 10 = 20
      `,
    }),
    L('1-6', '📞', 'Phone & address', 'Numbers to 100, phone numbers and addresses', {
      tips: [
        T(
          'Tens and “my / your / his / her”',
          `${table(['', ''], [
            ['30 trzydzieści', '40 czterdzieści'],
            ['50 pięćdziesiąt', '60 sześćdziesiąt'],
            ['70 siedemdziesiąt', '80 osiemdziesiąt'],
            ['90 dziewięćdziesiąt', '100 sto'],
          ])}
          <p>Combine like English: <b>dwadzieścia jeden</b> = 21, <b>czterdzieści pięć</b> = 45.</p>
          <p><b>mój</b> (my) · <b>twój</b> (your) · <b>jego</b> (his) · <b>jej</b> (her)<br>
          <b>Mój numer telefonu to</b> 608 817 221. — <b>Jej adres to</b> ulica Piotrkowska 98.</p>
          <p>Polish phone numbers are read in groups of three: <i>sześćset osiem…</i> or digit by digit — both are fine.</p>`,
        ),
      ],
      words: `
        trzydzieści | thirty
        czterdzieści | forty
        pięćdziesiąt | fifty
        sto | one hundred;hundred | 💯
        numer telefonu | phone number | 📱
        adres | address | 📮
        ulica | street | 🛣️
        mój | my | 🙋
        twój | your | 👉
        jego | his | 👨
        jej | her | 👩
      `,
      sentences: `
        Jaki masz numer telefonu? | What is your phone number?;What's your phone number?
        Mój numer telefonu to sześćset osiem. | My phone number is six hundred and eight.;My phone number is 608.
        Jaki masz adres? | What is your address?;What's your address?
        Mój adres to ulica Nowa cztery. | My address is Nowa Street four.;My address is 4 Nowa Street.
        Jego adres to ulica Piotrkowska. | His address is Piotrkowska Street.
      `,
      fills: `
        To jest Anna. ___ adres to ulica Długa 5. | Jej | Jego;Mój | This is Anna. Her address is 5 Długa Street.
        To jest Marek. ___ numer telefonu to 500 600 700. | Jego | Jej;Twój | This is Marek. His phone number is 500 600 700.
        dwadzieścia + trzydzieści = ___ | pięćdziesiąt | czterdzieści;sześćdziesiąt | 20 + 30 = 50
      `,
      dialogues: [
        D('Exchanging numbers', `
          Kasia: Jaki masz numer telefonu? | What’s your phone number?
          ?Ty: Mój numer telefonu to 608 243 950. | My phone number is 608 243 950. # Mój adres to 608 243 950. # Twój numer to Kasia.
          Kasia: Dziękuję! A jaki masz adres? | Thanks! And what’s your address?
          ?Ty: Mój adres to ulica Matejki 12. | My address is 12 Matejki Street. # Jestem z ulica. # Mam na imię ulica.
          Kasia: Super. Na razie! | Great. See you!
        `),
      ],
    }),
  ],
  story: R(
    'Pedro i Gloria',
    `
      To jest Pedro. | This is Pedro.
      On jest z Meksyku. | He is from Mexico.
      Teraz mieszka w Polsce, w Łodzi. | Now he lives in Poland, in Łódź.
      To jest Gloria. Ona jest z Brazylii. | This is Gloria. She is from Brazil.
      Gloria też mieszka w Łodzi. | Gloria also lives in Łódź.
      Jej adres to ulica Matejki 12. | Her address is 12 Matejki Street.
      Pedro mieszka w akademiku, w pokoju numer 340. | Pedro lives in a dormitory, in room number 340.
    `,
    `
      + Pedro jest z Meksyku. | Pedro is from Mexico.
      - Gloria jest z Hiszpanii. | Gloria is from Spain.
      + Gloria i Pedro mieszkają w Łodzi. | Gloria and Pedro live in Łódź.
      - Pedro mieszka w pokoju numer 12. | Pedro lives in room number 12.
    `,
  ),
};

// ============================================================ UNIT 2
const u2: Unit = {
  n: 2,
  pl: 'Rozmawiamy po polsku',
  en: 'Talking in Polish',
  color: '#1cb0f6',
  icon: '💬',
  tools: [],
  can: [
    'Ask “How are you?” and answer',
    'Survive a Polish class: “I don’t understand”, “please repeat”',
    'Talk about which languages you know and why you learn Polish',
  ],
  lessons: [
    L('2-1', '😊', 'How are you?', 'Ask and answer “How are you?”', {
      tips: [
        T(
          'Jak się masz?',
          `<p><b>Jak się masz?</b> (informal) — <b>Jak się pan / pani ma?</b> (formal).<br><b>Co słychać?</b> = “What’s up?” (literally “what can be heard?”).</p>
          <p>A scale of answers: <b>świetnie</b> 😁 → <b>bardzo dobrze</b> → <b>dobrze</b> 🙂 → <b>nieźle</b> → <b>tak sobie</b> 😐 → <b>źle</b> 😞</p>`,
        ),
      ],
      words: `
        Jak się masz? | How are you? | 🙂
        Co słychać? | What's up?;How is it going? | 👂
        dobrze | good; well; fine; OK | 👍
        bardzo dobrze | very well; very good | 😊
        świetnie | great; excellent | 🤩
        nieźle | not bad | 😌
        tak sobie | so-so | 😐
        źle | bad; badly | 😞
        a u ciebie? | and you?;and how about you? | 👉
      `,
      sentences: `
        Cześć! Jak się masz? | Hi! How are you?
        Dziękuję, dobrze. A ty? | Thank you, fine. And you?;Thanks, well. And you?
        Co słychać? — Nieźle! | What's up? — Not bad!;How is it going? — Not bad!
        Jak się pani ma? | How are you, madam?;How are you?
        Dzisiaj jest świetnie! | Today is great!;Today it's great!
      `,
      fills: `
        Jak się ___? (ty) | masz | ma;mam | How are you?
        Jak się pan ___? | ma | masz;mamy | How are you, sir?
        Jak się państwo ___? | mają | macie;mamy | How are you (ladies and gentlemen)?
      `,
      dialogues: [
        D('Meeting a friend', `
          Ola: Hej! Co słychać? | Hey! What’s up?
          ?Ty: Dobrze, dziękuję. A u ciebie? | Good, thanks. And you? # Mam na imię dobrze. # Dobranoc, Ola.
          Ola: Tak sobie. Mam egzamin. | So-so. I have an exam.
          ?Ty: Oj! Powodzenia! | Oh! Good luck! # Świetnie! Egzamin! # Nie szkodzi, dzień dobry.
        `),
      ],
    }),
    L('2-2', '🏫', 'In the classroom', 'Understand your teacher and ask for help', {
      tips: [
        T(
          'Proszę + infinitive = polite instruction',
          `<p>Teachers give instructions with <b>Proszę</b> + an infinitive (the dictionary form):</p>
          <p><b>Proszę przeczytać.</b> (Please read.) · <b>Proszę napisać.</b> (Please write.) · <b>Proszę powtórzyć.</b> (Please repeat.)</p>
          <p>Your lifesavers: <b>Nie rozumiem.</b> · <b>Proszę powtórzyć.</b> · <b>Co to znaczy?</b> · <b>Jak jest po polsku…?</b></p>`,
        ),
      ],
      words: `
        Nie rozumiem. | I don't understand. | 🤷
        Proszę powtórzyć. | Please repeat. | 🔁
        Proszę przeczytać. | Please read. | 📖
        Proszę napisać. | Please write. | ✍️
        Proszę posłuchać. | Please listen. | 👂
        Proszę otworzyć książkę. | Please open the book. | 📘
        Proszę zamknąć okno. | Please close the window. | 🪟
        Co to znaczy? | What does it mean?;What does this mean? | ❓
        Nie wiem. | I don't know. | 🤔
        Jak jest po polsku…? | How do you say … in Polish? | 🇵🇱
      `,
      sentences: `
        Przepraszam, nie rozumiem. Proszę powtórzyć. | Sorry, I don't understand. Please repeat.;Excuse me, I don't understand. Please repeat.
        Co znaczy „zeszyt”? | What does “zeszyt” mean?
        Jak jest po polsku „hello”? | How do you say “hello” in Polish?
        Proszę otworzyć książkę na stronie dwadzieścia. | Please open the book on page twenty.;Please open the book at page twenty.
        Nie pamiętam. | I don't remember.
      `,
      fills: `
        Proszę ___ okno! Jest zimno! | zamknąć | przeczytać;posłuchać | Please close the window! It’s cold!
        Nie rozumiem. Proszę ___. | powtórzyć | zamknąć;wiem | I don’t understand. Please repeat.
        Co ___ „zeszyt” po polsku? | znaczy | wiem;rozumiem | What does “zeszyt” mean in Polish?
        Proszę ___ jeszcze raz dialog. | przeczytać | wiem;znaczy | Please read the dialogue once more.
      `,
    }),
    L('2-3', '🗣️', 'Languages', 'Say which languages you know and speak', {
      tips: [
        T(
          'Three useful patterns',
          `<p>🔸 <b>znam</b> + language: <b>Znam polski.</b> (I know Polish.)<br>
          🔸 <b>mówię po</b> + -u: <b>Mówię po polsku.</b> (I speak Polish.)<br>
          🔸 <b>uczę się</b> + -ego: <b>Uczę się polskiego.</b> (I’m learning Polish.)</p>
          ${table(['znam…', 'mówię…', 'uczę się…'], [
            ['polski', 'po polsku', 'polskiego'],
            ['angielski', 'po angielsku', 'angielskiego'],
            ['hiszpański', 'po hiszpańsku', 'hiszpańskiego'],
            ['niemiecki', 'po niemiecku', 'niemieckiego'],
          ])}
          ${conjTable(ZNAC, MOWIC, UCZYC)}`,
        ),
      ],
      words: `
        język | language | 🗣️
        polski | Polish | 🇵🇱
        angielski | English | 🇬🇧
        hiszpański | Spanish | 🇪🇸
        niemiecki | German | 🇩🇪
        po polsku | in Polish | 💬
        po angielsku | in English | 💬
        trochę | a little;a bit | 🤏
        Jakie języki znasz? | What languages do you know?;Which languages do you know? | 🌐
      `,
      conj: [ZNAC, MOWIC, UCZYC],
      sentences: `
        Znam angielski i trochę polski. | I know English and a little Polish.;I know English and a bit of Polish.
        Czy mówisz po polsku? | Do you speak Polish?
        Mówię trochę po polsku. | I speak a little Polish.;I speak Polish a little.
        Uczę się polskiego. | I am learning Polish.;I learn Polish.
        Ona nie mówi po niemiecku. | She doesn't speak German.;She does not speak German.
      `,
      fills: `
        Jakie państwo ___ języki? | znają | znacie;znamy | What languages do you (ladies and gentlemen) know?
        Czy pani ___ po francusku? | mówi | mówisz;mówię | Do you speak French, madam?
        Dlaczego pan ___ polskiego? | uczy się | uczę się;uczysz się | Why are you learning Polish, sir?
        Mówię po ___. | polsku | polski;polskiego | I speak Polish.
        Uczę się ___. | polskiego | polsku;polski | I’m learning Polish.
      `,
    }),
    L('2-4', '🎯', 'Why Polish?', 'Give reasons with “bo” and “żeby”', {
      tips: [
        T(
          'bo vs. żeby',
          `<p><b>bo</b> = because (+ a normal sentence):<br><b>Uczę się polskiego, bo mieszkam w Polsce.</b></p>
          <p><b>żeby</b> = in order to (+ infinitive):<br><b>Uczę się polskiego, żeby pracować w Polsce.</b></p>
          <p><b>Dlaczego…?</b> = Why…?</p>`,
        ),
      ],
      words: `
        Dlaczego? | Why? | ❓
        bo | because | ➡️
        żeby | in order to;to;so that | 🎯
        pracować | to work | 💼
        studiować | to study (at university) | 🎓
        rozmawiać | to talk;to have a conversation | 💬
        rozumieć | to understand | 💡
        chcę | I want | 🙏
        w Polsce | in Poland | 🇵🇱
      `,
      sentences: `
        Dlaczego uczysz się polskiego? | Why are you learning Polish?;Why do you learn Polish?
        Uczę się polskiego, bo mieszkam w Polsce. | I am learning Polish because I live in Poland.;I learn Polish because I live in Poland.
        Uczę się polskiego, żeby pracować w Polsce. | I am learning Polish to work in Poland.;I learn Polish in order to work in Poland.
        Chcę studiować medycynę w Polsce. | I want to study medicine in Poland.
        Chcę rozmawiać z kolegami po polsku. | I want to talk with colleagues in Polish.;I want to talk to friends in Polish.
      `,
      fills: `
        Uczę się polskiego, ___ mam polską dziewczynę. | bo | żeby;i | I’m learning Polish because I have a Polish girlfriend.
        Uczę się polskiego, ___ rozumieć polskie filmy. | żeby | bo;a | I’m learning Polish to understand Polish films.
        ___ uczysz się polskiego? | Dlaczego | Bo;Żeby | Why are you learning Polish?
      `,
      dialogues: [
        D('Why are you here?', `
          Nauczycielka: Dlaczego uczy się pan polskiego? | Why are you learning Polish, sir?
          ?Ty: Bo mieszkam i pracuję w Polsce. | Because I live and work in Poland. # Żeby mieszkam w Polsce. # Bo pracować w Polsce.
          Nauczycielka: A jakie języki pan zna? | And what languages do you know?
          ?Ty: Znam angielski, hiszpański i trochę polski. | I know English, Spanish and a little Polish. # Mówię angielski po polsku. # Uczę się po polsku angielski.
          Nauczycielka: Świetnie! | Great!
        `),
      ],
    }),
  ],
  story: R(
    'Gloria uczy się polskiego',
    `
      Gloria jest z Brazylii. | Gloria is from Brazil.
      Zna angielski, portugalski i trochę polski. | She knows English, Portuguese and a little Polish.
      Uczy się polskiego, bo chce pracować w Polsce. | She is learning Polish because she wants to work in Poland.
      Pedro mówi po hiszpańsku i po angielsku. | Pedro speaks Spanish and English.
      Gloria dobrze rozumie hiszpański. | Gloria understands Spanish well.
      Gloria mówi, że polska gramatyka jest trochę skomplikowana. | Gloria says that Polish grammar is a bit complicated.
    `,
    `
      + Gloria zna portugalski. | Gloria knows Portuguese.
      - Gloria uczy się polskiego, żeby studiować. | Gloria is learning Polish in order to study.
      - Pedro nie mówi po angielsku. | Pedro doesn’t speak English.
      + Gloria rozumie hiszpański. | Gloria understands Spanish.
    `,
  ),
};

// ============================================================ UNIT 3
const u3: Unit = {
  n: 3,
  pl: 'Wiem, co to jest. Wiem, kto to jest',
  en: 'Things and people around me',
  color: '#ce82ff',
  icon: '📦',
  tools: [],
  can: [
    'Name everyday objects and people: To jest…, To są…',
    'Tell a noun’s gender from its ending',
    'Use ten / ta / to and jeden / jedna / jedno',
    'Name basic jobs in male and female forms',
  ],
  lessons: [
    L('3-1', '📦', 'What is it?', 'Name objects with “To jest…”', {
      tips: [
        T(
          'Co to jest? Kto to jest?',
          `<p>Use <b>Co to jest?</b> (What is it?) for things and animals, <b>Kto to jest?</b> (Who is it?) for people.</p>
          <p>Answer: <b>To jest…</b> (This is…). Polish has no words for “a” or “the”: <b>To jest stół</b> = This is a table / the table.</p>
          <p>Yes/no questions start with <b>Czy</b>: <b>Czy to jest dom?</b> — <b>Tak, to jest dom.</b> / <b>Nie, to nie jest dom.</b></p>`,
        ),
      ],
      words: `
        Co to jest? | What is it?;What is this? | ❓
        to jest | this is;it is;that is | 👉
        stół | table | 🪑
        krzesło | chair | 💺
        okno | window | 🪟
        drzwi | door | 🚪
        lampa | lamp | 💡
        książka | book | 📕
        zeszyt | notebook;exercise book | 📓
        długopis | pen | 🖊️
        ołówek | pencil | ✏️
        telefon | phone;telephone | 📱
      `,
      sentences: `
        Co to jest? — To jest książka. | What is it? — It is a book.;What is this? — This is a book.
        Czy to jest długopis? | Is it a pen?;Is this a pen?
        Nie, to nie jest długopis. To jest ołówek. | No, it is not a pen. It is a pencil.;No, this is not a pen. This is a pencil.
        Tak, to jest telefon. | Yes, it is a phone.;Yes, this is a phone.
      `,
      fills: `
        ___ to jest? — To jest krzesło. | Co | Kto;Czy | What is it? — It’s a chair.
        ___ to jest zeszyt? — Tak. | Czy | Co;Kto | Is it a notebook? — Yes.
        Nie, to ___ jest lampa. | nie | tak;czy | No, it’s not a lamp.
      `,
    }),
    L('3-2', '🧑‍🤝‍🧑', 'Who is it?', 'Name people with “Kto to jest?”', {
      words: `
        Kto to jest? | Who is it?;Who is this? | 🧐
        mężczyzna | man | 👨
        kobieta | woman | 👩
        dziecko | child | 🧒
        chłopak | boy;boyfriend;guy | 👦
        dziewczyna | girl;girlfriend | 👧
        kolega | friend (male);colleague (male) | 🧑
        koleżanka | friend (female);colleague (female) | 👩‍🦰
        przyjaciel | close friend (male) | 🤝
        przyjaciółka | close friend (female) | 💞
        student | student (male) | 🧑‍🎓
        studentka | student (female) | 👩‍🎓
      `,
      sentences: `
        Kto to jest? — To jest mój kolega. | Who is it? — It is my friend.;Who is this? — This is my friend.
        To jest kobieta, a to jest mężczyzna. | This is a woman, and this is a man.
        Czy to jest twoja przyjaciółka? | Is this your friend?;Is it your friend?
        To jest Ola, moja przyjaciółka. | This is Ola, my friend.;This is Ola, my close friend.
      `,
      fills: `
        ___ to jest? — To jest dziecko. | Kto | Co;Czy | Who is it? — It’s a child.
        ___ to jest? — To jest rower. | Co | Kto;Jak | What is it? — It’s a bike.
        Marek to mój ___. | kolega | koleżanka;kobieta | Marek is my friend.
        Ola to moja ___. | koleżanka | kolega;mężczyzna | Ola is my friend.
      `,
    }),
    L('3-3', '⚧', 'He, she, it: gender', 'Recognise masculine, feminine and neuter nouns', {
      tips: [
        T(
          'Every noun has a gender — look at the ending!',
          `${table(['', 'ending', 'examples', 'this', 'one'], [
            ['♂ masculine', 'consonant', 'stół, dom, telefon', '<b>ten</b>', '<b>jeden</b>'],
            ['♀ feminine', '-a (sometimes -i)', 'lampa, książka, pani', '<b>ta</b>', '<b>jedna</b>'],
            ['⚪ neuter', '-o, -e, -ę, -um', 'okno, krzesło, dziecko', '<b>to</b>', '<b>jedno</b>'],
          ])}
          <p>Exceptions: male people ending in <b>-a</b> are masculine: <b>ten mężczyzna</b>, <b>ten kolega</b>. <b>drzwi</b> (door) is plural only.</p>
          <p><b>tamten / tamta / tamto</b> = that (over there).</p>`,
        ),
      ],
      words: `
        dom | house;home | 🏠
        samochód | car | 🚗
        rower | bike;bicycle | 🚲
        autobus | bus | 🚌
        kubek | mug;cup | ☕
        klucz | key | 🔑
        torebka | handbag;bag | 👜
        łóżko | bed | 🛏️
        komputer | computer | 💻
        zegar | clock | 🕰️
        ten | this (masculine) | ♂
        ta | this (feminine) | ♀
      `,
      sentences: `
        Ten samochód jest nowy. | This car is new.
        Ta torebka jest ładna. | This handbag is nice.;This bag is pretty.
        To krzesło jest stare. | This chair is old.
        Tamten dom jest duży. | That house is big.
        Mam jeden rower i jedno łóżko. | I have one bike and one bed.
      `,
      fills: `
        ___ komputer | ten | ta;to | this computer
        ___ lampa | ta | ten;to | this lamp
        ___ okno | to | ten;ta | this window
        ___ mężczyzna | ten | ta;to | this man
        ___ książka | jedna | jeden;jedno | one book
        ___ dziecko | jedno | jeden;jedna | one child
        ___ klucz | jeden | jedna;jedno | one key
      `,
    }),
    L('3-4', '👩‍⚕️', 'Jobs', 'Name jobs in male and female forms', {
      tips: [
        T(
          'He’s a teacher, she’s a teacher',
          `<p>Many jobs have a male and a female form:</p>
          ${table(['♂', '♀', ''], [
            ['nauczyciel', 'nauczycielka', 'teacher'],
            ['lekarz', 'lekarka', 'doctor'],
            ['aktor', 'aktorka', 'actor / actress'],
            ['kelner', 'kelnerka', 'waiter / waitress'],
            ['student', 'studentka', 'student'],
            ['sprzedawca', 'sprzedawczyni', 'shop assistant'],
          ])}
          <p>Some are the same for both: <b>inżynier</b>, <b>architekt</b>, <b>dentysta</b> (♀ dentystka).</p>`,
        ),
      ],
      words: `
        nauczyciel | teacher (male);teacher | 👨‍🏫
        nauczycielka | teacher (female);teacher | 👩‍🏫
        lekarz | doctor (male);doctor | 👨‍⚕️
        lekarka | doctor (female);doctor | 👩‍⚕️
        kelner | waiter | 🤵
        kelnerka | waitress | 💁‍♀️
        aktor | actor | 🎭
        aktorka | actress | 🎬
        inżynier | engineer | 👷
        sprzedawca | shop assistant;salesman | 🛒
      `,
      sentences: `
        To jest lekarz, a to jest nauczyciel. | This is a doctor, and this is a teacher.
        Kto to jest? — To jest aktorka. | Who is it? — It is an actress.;Who is this? — This is an actress.
        Pan Nowak to inżynier. | Mr Nowak is an engineer.
        Czy ta pani to kelnerka? | Is this lady a waitress?
      `,
      fills: `
        Marek to nauczyciel, a Anna to ___. | nauczycielka | nauczyciel;nauczycielki | Marek is a teacher and Anna is a teacher.
        Pani Kowalska to ___. | lekarka | lekarz;lekarza | Mrs Kowalska is a doctor.
        Pan Jan to ___. | kelner | kelnerka;kelnerki | Mr Jan is a waiter.
      `,
    }),
    L('3-5', '📚', 'To są… — plurals', 'Talk about more than one thing', {
      tips: [
        T(
          'Plural for things (not male people)',
          `<p><b>To jest</b> stół → <b>To są</b> stoły. And <b>ten / ta / to</b> → <b>te</b> (these).</p>
          ${table(['ending', 'singular → plural'], [
            ['most consonants → <b>-y</b>', 'stół → stoły, telefon → telefony, lampa → lampy'],
            ['after k, g → <b>-i</b>', 'książka → książki, ołówek → ołówki'],
            ['after cz, sz, rz, c, l, j → <b>-e</b>', 'klucz → klucze, ulica → ulice'],
            ['neuter -o / -e → <b>-a</b>', 'okno → okna, krzesło → krzesła'],
          ])}
          <p>Numbers: <b>dwa</b> (♂/⚪), <b>dwie</b> (♀): dwa stoły, dwa okna, dwie lampy.</p>`,
        ),
      ],
      words: `
        To są… | These are…;They are…;Those are… | 👉
        te | these | 👇
        stoły | tables | 🪑
        krzesła | chairs | 💺
        okna | windows | 🪟
        książki | books | 📚
        długopisy | pens | 🖊️
        klucze | keys | 🔑
        dwie | two (feminine) | ✌️
      `,
      sentences: `
        To są moje książki. | These are my books.
        Te długopisy są nowe. | These pens are new.
        W sali są dwa okna i dwie lampy. | In the room there are two windows and two lamps.;There are two windows and two lamps in the room.
        Gdzie są klucze? | Where are the keys?
      `,
      fills: `
        To ___ krzesła. | są | jest;jesteś | These are chairs.
        ___ zeszyty są nowe. | Te | Ten;Ta | These notebooks are new.
        jedna lampa → dwie ___ | lampy | lampa;lampę | one lamp → two lamps
        jeden ołówek → dwa ___ | ołówki | ołówky;ołówka | one pencil → two pencils
        jedno okno → dwa ___ | okna | okno;okny | one window → two windows
      `,
    }),
  ],
  story: R(
    'Moja sala lekcyjna',
    `
      To jest moja sala lekcyjna. | This is my classroom.
      Tu jest stół i dwanaście krzeseł. | Here there is a table and twelve chairs.
      Na stole są książki, zeszyty i długopisy. | On the table there are books, notebooks and pens.
      Tam jest okno, a tu są drzwi. | There is a window there, and here is the door.
      To jest pani Ewa. Ona jest nauczycielką. | This is Mrs Ewa. She is a teacher.
      A to jest Tomek, mój kolega. On jest studentem. | And this is Tomek, my friend. He is a student.
    `,
    `
      + Na stole są książki. | There are books on the table.
      - Pani Ewa jest lekarką. | Mrs Ewa is a doctor.
      + Tomek to kolega. | Tomek is a friend.
      - W sali nie ma okna. | There is no window in the room.
    `,
  ),
};

// ============================================================ UNIT 4
const u4: Unit = {
  n: 4,
  pl: 'On jest sympatyczny',
  en: 'Describing people and things',
  color: '#ff9600',
  icon: '🎨',
  tools: [],
  can: [
    'Name colours and basic opposite adjectives',
    'Describe a person’s character and looks',
    'Match adjectives to gender: nowy / nowa / nowe',
    'Ask “Whose is it?” and use my / your / our',
  ],
  lessons: [
    L('4-1', '🎨', 'Colours', 'Name colours and use them with nouns', {
      tips: [
        T(
          'Adjectives agree with the noun',
          `<p>Adjectives change their ending to match the noun’s gender:</p>
          ${table(['♂ -y / -i', '♀ -a', '⚪ -e', 'plural (things) -e'], [
            ['czerwon<b>y</b> samochód', 'czerwon<b>a</b> lampa', 'czerwon<b>e</b> okno', 'czerwon<b>e</b> samochody'],
            ['niebiesk<b>i</b> długopis', 'niebiesk<b>a</b> torebka', 'niebiesk<b>e</b> krzesło', 'niebiesk<b>ie</b> książki'],
          ])}
          <p>After <b>k</b> and <b>g</b> you write <b>-i / -ie</b>: niebieski, drogie.</p>
          <p>Questions: <b>Jaki? Jaka? Jakie?</b> (What kind of…?)</p>`,
        ),
      ],
      words: `
        czerwony | red | 🔴
        niebieski | blue | 🔵
        zielony | green | 🟢
        żółty | yellow | 🟡
        czarny | black | ⚫
        biały | white | ⚪
        szary | grey;gray | 🩶
        brązowy | brown | 🟤
        różowy | pink | 🩷
        pomarańczowy | orange | 🟠
        Jaki to kolor? | What colour is it?;What color is it? | 🎨
      `,
      sentences: `
        Mam czerwony samochód. | I have a red car.
        Ta torebka jest czarna. | This handbag is black.;This bag is black.
        Jakie jest twoje okno? — Białe. | What is your window like? — White.
        Moje ulubione kolory to zielony i niebieski. | My favourite colours are green and blue.;My favorite colors are green and blue.
      `,
      fills: `
        zielon___ lampa | a | y;e | a green lamp
        czarn___ telefon | y | a;e | a black phone
        biał___ krzesło | e | a;y | a white chair
        ___ jest ten dom? — Duży. | Jaki | Jaka;Jakie | What is this house like? — Big.
        ___ jest ta książka? — Ciekawa. | Jaka | Jaki;Jakie | What is this book like? — Interesting.
      `,
    }),
    L('4-2', '⚖️', 'Opposites', 'Big/small, new/old, cheap/expensive', {
      words: `
        duży | big;large | 🐘
        mały | small;little | 🐭
        nowy | new | ✨
        stary | old | 🏚️
        ładny | nice;pretty;beautiful | 🌸
        brzydki | ugly | 👹
        drogi | expensive | 💎
        tani | cheap | 🏷️
        łatwy | easy | 😎
        trudny | difficult;hard | 🧗
        ciekawy | interesting | 🤓
        nudny | boring | 🥱
      `,
      sentences: `
        Ten dom jest duży, ale stary. | This house is big but old.
        Język polski nie jest łatwy. | The Polish language is not easy.;Polish is not easy.
        Ta książka jest bardzo ciekawa. | This book is very interesting.
        Czy ten telefon jest drogi? — Nie, jest tani. | Is this phone expensive? — No, it is cheap.
        To ćwiczenie jest trudne. | This exercise is difficult.;This exercise is hard.
      `,
      fills: `
        Ta lampa jest ___. (tani) | tania | tani;tanie | This lamp is cheap.
        To krzesło jest ___. (nowy) | nowe | nowa;nowy | This chair is new.
        Ten film jest ___. (nudny) | nudny | nudna;nudne | This film is boring.
        Polska gramatyka jest ___. (trudny) | trudna | trudny;trudne | Polish grammar is difficult.
      `,
    }),
    L('4-3', '🧑', 'Describing people', 'Talk about character and appearance', {
      tips: [
        T(
          'Czy on jest…?',
          `<p>Ask yes/no with <b>Czy</b>: <b>Czy on jest wysoki?</b> — <b>Tak, jest wysoki.</b> / <b>Nie, jest niski.</b></p>
          <p>Describe women with <b>-a</b>: Anna jest wysok<b>a</b> i sympatyczn<b>a</b>.</p>
          <p>🧠 Make it personal: describe someone you know in your head after the lesson — linking new words to real people makes them stick.</p>`,
        ),
      ],
      words: `
        sympatyczny | nice;likeable;friendly | 😊
        miły | kind;nice;pleasant | 🤗
        wesoły | cheerful;happy | 😄
        smutny | sad | 😢
        inteligentny | intelligent;clever;smart | 🧠
        leniwy | lazy | 🦥
        pracowity | hard-working | 🐝
        wysoki | tall;high | 🦒
        niski | short;low | 🐁
        młody | young | 👶
        przystojny | handsome | 😎
        szczupły | slim;thin | 🧍
      `,
      sentences: `
        Marek jest wysoki i przystojny. | Marek is tall and handsome.
        Moja koleżanka jest bardzo miła. | My friend is very nice.;My friend is very kind.
        Czy on jest leniwy? — Nie, jest pracowity! | Is he lazy? — No, he is hard-working!
        Anna jest młoda, wesoła i inteligentna. | Anna is young, cheerful and intelligent.
      `,
      fills: `
        Ola jest ___. (wysoki) | wysoka | wysoki;wysokie | Ola is tall.
        Pan Jan jest ___. (miły) | miły | miła;miłe | Mr Jan is nice.
        Moja siostra jest ___. (pracowity) | pracowita | pracowity;pracowite | My sister is hard-working.
        Ten student jest ___. (inteligentny) | inteligentny | inteligentna;inteligentne | This student is intelligent.
      `,
    }),
    L('4-4', '🔑', 'Whose is it?', 'Possessives: my, your, our, their', {
      tips: [
        T(
          'mój / moja / moje',
          `${table(['', '♂', '♀', '⚪ & plural things'], [
            ['my', 'mój', 'moja', 'moje'],
            ['your (ty)', 'twój', 'twoja', 'twoje'],
            ['our', 'nasz', 'nasza', 'nasze'],
            ['your (wy)', 'wasz', 'wasza', 'wasze'],
            ['his / her / their', 'jego / jej / ich', '(never change)', ''],
          ])}
          <p><b>Czyj? Czyja? Czyje?</b> = Whose? — <b>Czyj to jest klucz?</b> — <b>Mój!</b></p>`,
        ),
      ],
      words: `
        Czyj to jest? | Whose is it? | 🤔
        mój | my (masculine);my;mine | 🙋
        moja | my (feminine);my;mine | 🙋‍♀️
        moje | my (neuter);my;mine | 🙋
        twoja | your (feminine);your;yours | 👉
        nasz | our;ours | 👪
        wasz | your (plural);yours | 👥
        ich | their;theirs | 👫
        ulubiony | favourite;favorite | ⭐
      `,
      sentences: `
        Czyj to jest długopis? — To jest mój długopis. | Whose pen is it? — It is my pen.;Whose pen is this? — This is my pen.
        Czyja to jest torebka? — Jej. | Whose handbag is it? — Hers.;Whose bag is this? — Hers.
        To jest nasz nowy dom. | This is our new house.
        Gdzie są twoje klucze? | Where are your keys?
        Moja ulubiona książka jest stara. | My favourite book is old.;My favorite book is old.
      `,
      fills: `
        To jest ___ telefon. (my) | mój | moja;moje | This is my phone.
        To jest ___ lampa. (my) | moja | mój;moje | This is my lamp.
        To są ___ książki. (your, ty) | twoje | twój;twoja | These are your books.
        ___ to jest okno? | Czyje | Czyj;Czyja | Whose window is it?
        To jest ___ mieszkanie. (our) | nasze | nasz;nasza | This is our flat.
      `,
      dialogues: [
        D('Lost and found', `
          Pani Ewa: Czyj to jest klucz? | Whose key is this?
          ?Ty: To mój klucz! Dziękuję! | It’s my key! Thank you! # To moja klucz! # Twoja klucz, proszę.
          Pani Ewa: A czyja jest ta czerwona torebka? | And whose is this red handbag?
          ?Ty: Nie wiem. Może Anny? | I don’t know. Maybe Anna’s? # Moje czerwone torebka. # Czyj jest czerwony.
        `),
      ],
    }),
  ],
  story: R(
    'Mój przyjaciel Tomek',
    `
      Mój przyjaciel ma na imię Tomek. | My friend’s name is Tomek.
      Tomek jest wysoki i szczupły. | Tomek is tall and slim.
      Jest bardzo sympatyczny i wesoły, ale trochę leniwy. | He is very nice and cheerful, but a bit lazy.
      Ma nowy, czerwony rower. | He has a new, red bike.
      Jego ulubiony kolor to zielony. | His favourite colour is green.
    `,
    `
      + Tomek jest wysoki. | Tomek is tall.
      - Tomek jest smutny. | Tomek is sad.
      - Rower Tomka jest stary. | Tomek’s bike is old.
      + Ulubiony kolor Tomka to zielony. | Tomek’s favourite colour is green.
    `,
  ),
};

export const units1 = [u1, u2, u3, u4];
