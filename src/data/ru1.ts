// Russian A1 — units 1–4. Original content, same structure as the Polish course.
import type { Unit } from '../types';
import { C, D, L, R, T, conjTableRu, table } from './dsl';

export const ZHIT = C('жить', 'to live', 'живу, живёшь, живёт, живём, живёте, живут');
export const GOVORIT = C('говорить', 'to speak', 'говорю, говоришь, говорит, говорим, говорите, говорят');
export const ZNAT = C('знать', 'to know', 'знаю, знаешь, знает, знаем, знаете, знают');
export const PONIMAT = C('понимать', 'to understand', 'понимаю, понимаешь, понимает, понимаем, понимаете, понимают');
export const IZUCHAT = C('изучать', 'to study (a subject)', 'изучаю, изучаешь, изучает, изучаем, изучаете, изучают');
export const RABOTAT = C('работать', 'to work', 'работаю, работаешь, работает, работаем, работаете, работают');

// ============================================================ UNIT 1
const u1: Unit = {
  n: 1,
  pl: 'Давайте познакомимся',
  en: 'Let’s get to know each other',
  color: '#58cc02',
  icon: '👋',
  tools: ['alphabet', 'numbers'],
  can: [
    'Read Cyrillic and say hello and goodbye, formally and informally',
    'Ask and answer: name, where you are from, where you live',
    'Count from 0 to 100 and give your phone number and address',
  ],
  lessons: [
    L('1-1', '👋', 'Hello & goodbye', 'Greet people at any time of day', {
      tips: [
        T(
          'ты or вы?',
          `<p>Russian has two ways to say <i>you</i>. <b>ты</b> is for friends, family and children. <b>вы</b> is for strangers, teachers, older people — and for more than one person.</p>
          <p>So: <b>Привет!</b> (hi) to a friend, but <b>Здравствуйте!</b> (hello) to a teacher or a shop assistant.</p>
          <p>🔤 New to Cyrillic? Open the <b>Alphabet &amp; sounds</b> gym below this unit — tap any letter to hear it.</p>`,
        ),
      ],
      words: `
        здравствуйте | hello (formal); hello | 🙂 | formal, to anyone you call вы
        привет | hi; hello (informal) | 👋 | informal: friends, family
        доброе утро | good morning | 🌅
        добрый день | good afternoon; good day | 🌞
        добрый вечер | good evening | 🌆
        до свидания | goodbye | 🚪 | neutral and polite
        пока | bye; see you | ✌️ | informal
        спокойной ночи | good night | 🌙 | before sleep
      `,
      sentences: `
        Здравствуйте, Анна Петровна! | Hello, Anna Petrovna!;Hello, Anna!
        Привет, Максим! | Hi, Maxim!;Hello, Maxim!
        Добрый вечер! | Good evening!
        До свидания! Пока! | Goodbye! Bye!
        Доброе утро, мама! | Good morning, mum!;Good morning, mom!
      `,
      fills: `
        Утром я говорю: «___!» | Доброе утро | Спокойной ночи;Добрый вечер | In the morning I say: “Good morning!”
        Вечером в ресторане: «___!» | Добрый вечер | Доброе утро;Пока | In the evening in a restaurant: “Good evening!”
        Я иду спать. «___!» | Спокойной ночи | Здравствуйте;Добрый день | I’m going to bed. “Good night!”
      `,
      dialogues: [
        D('Morning at the university', `
          Анна Петровна: Здравствуйте! | Hello!
          ?Вы: Здравствуйте! | Hello! # Спокойной ночи! # Пока!
          Анна Петровна: До свидания! | Goodbye!
          ?Вы: До свидания! | Goodbye! # Добрый вечер! # Привет!
        `),
      ],
    }),
    L('1-2', '🙏', 'Magic words', 'Please, thank you, sorry, yes and no', {
      tips: [
        T(
          'Пожалуйста — please & you’re welcome',
          `<p><b>Пожалуйста</b> means <i>please</i>, <i>here you are</i> and <i>you’re welcome</i> (after <b>спасибо</b>).</p>
          <p>Answer <b>Извините</b> (sorry) with <b>Ничего</b> (it’s nothing / no problem). Don’t say the silent <b>в</b> in здра(в)ствуйте!</p>`,
        ),
      ],
      words: `
        спасибо | thank you; thanks | 🙏
        пожалуйста | please; you're welcome; here you are | 🤲
        извините | sorry; excuse me | 😅
        ничего | no problem; it's nothing; never mind | 👌
        да | yes | ✅
        нет | no | ❌
        до завтра | see you tomorrow; until tomorrow | 📅
        большое спасибо | thank you very much; thanks a lot | 💐
      `,
      sentences: `
        Большое спасибо! | Thank you very much!;Thanks a lot!
        Извините! — Ничего. | Sorry! — No problem.;Excuse me! — Never mind.
        Да, пожалуйста. | Yes, please.
        Нет, спасибо. | No, thank you.;No, thanks.
        До завтра! | See you tomorrow!;Until tomorrow!
      `,
      fills: `
        — Спасибо! — ___! | Пожалуйста | Извините;Пока | — Thank you! — You’re welcome!
        — Извините! — ___. | Ничего | Спасибо;Да | — Sorry! — No problem.
        — Чай? — Да, ___. | пожалуйста | нет;извините | — Tea? — Yes, please.
      `,
      dialogues: [
        D('Bumping into someone', `
          Иван: Ой, извините! | Oops, sorry!
          ?Вы: Ничего. | No problem. # Большое спасибо. # Спокойной ночи.
          Иван: Спасибо. До свидания! | Thanks. Goodbye!
          ?Вы: До свидания! | Goodbye! # Доброе утро! # Пожалуйста!
        `),
      ],
    }),
    L('1-3', '🪪', 'What’s your name?', 'Introduce yourself and ask someone’s name', {
      tips: [
        T(
          'Меня зовут… — “they call me…”',
          `<p>Russians don’t say “my name is”. They say <b>Меня зовут Анна</b> — literally “me (they) call Anna”.</p>
          <p>Asking: <b>Как тебя зовут?</b> (to a friend) — <b>Как вас зовут?</b> (polite).</p>
          <p>💡 Russian has <b>no “am / is / are” in the present</b>: <b>Я Анна</b> = I am Anna. <b>Это Иван</b> = This is Ivan.</p>`,
        ),
      ],
      words: `
        имя | first name; name | 🏷️
        фамилия | surname; last name | 📛
        Как тебя зовут? | What is your name?;What's your name? | 🙋
        Меня зовут… | My name is…;I am called… | 🙂
        Как вас зовут? | What is your name? (formal);What is your name? | 🪪
        а ты? | and you?;what about you? | 👉
        очень приятно | nice to meet you;pleased to meet you | 🤝
        я | I | 🙋‍♂️
      `,
      sentences: `
        Меня зовут Катя. А тебя? | My name is Katya. And you?;My name is Katya. And yours?
        Как вас зовут? — Меня зовут Иван Петров. | What is your name? — My name is Ivan Petrov.
        Я Максим. Очень приятно! | I am Maxim. Nice to meet you!;I'm Maxim. Nice to meet you!
        Моё имя Анна, а фамилия Смирнова. | My first name is Anna, and my surname is Smirnova.
        Это Пабло. | This is Pablo.
      `,
      fills: `
        Как тебя ___? | зовут | зовёт;имя | What’s your name?
        ___ зовут Ольга. | Меня | Я;Мой | My name is Olga.
        Как ___ зовут? (formal) | вас | ты;вы | What is your name?
        Очень ___! | приятно | спасибо;привет | Nice to meet you!
      `,
      dialogues: [
        D('First day in class', `
          Катя: Привет! Как тебя зовут? | Hi! What’s your name?
          ?Вы: Меня зовут Пабло. А тебя? | My name is Pablo. And you? # Я зовут Пабло. # Тебя зовут Пабло.
          Катя: Меня зовут Катя. Очень приятно! | My name is Katya. Nice to meet you!
          ?Вы: Очень приятно! | Nice to meet you! # Спокойной ночи! # Извините!
        `),
      ],
    }),
    L('1-4', '🌍', 'Where are you from?', 'Say where you are from and where you live', {
      tips: [
        T(
          'Я из… — I am from…',
          `<p>After <b>из</b> (from) the place changes its ending (that’s the genitive case — you’ll meet it later). Learn these as chunks:</p>
          ${table(['Place', 'I am from…'], [
            ['Россия', 'из России'],
            ['Англия', 'из Англии'],
            ['Испания', 'из Испании'],
            ['Германия', 'из Германии'],
            ['Польша', 'из Польши'],
            ['Москва', 'из Москвы'],
          ])}
          <p>Where you live: <b>Я живу в Москве</b>, <b>в Петербурге</b>, <b>в России</b>.</p>`,
        ),
        T('Verb: жить (to live)', conjTableRu(ZHIT)),
      ],
      words: `
        Откуда ты? | Where are you from? | 🧭
        Я из России. | I am from Russia.;I'm from Russia. | 🇷🇺
        из Англии | from England | 🇬🇧
        из Испании | from Spain | 🇪🇸
        из Германии | from Germany | 🇩🇪
        из Польши | from Poland | 🇵🇱
        Где ты живёшь? | Where do you live? | 🏠
        сейчас | now; right now | ⏰
        Я живу в Москве. | I live in Moscow. | 🏙️
      `,
      conj: [ZHIT],
      sentences: `
        Откуда вы? | Where are you from?
        Я из Испании, а она из Германии. | I am from Spain, and she is from Germany.;I'm from Spain and she is from Germany.
        Сейчас я живу в Москве. | Now I live in Moscow.;I live in Moscow now.
        Где вы сейчас живёте? | Where do you live now?
        Мы живём в Петербурге. | We live in Petersburg.;We live in Saint Petersburg.
        Ты из Польши? | Are you from Poland?
      `,
      fills: `
        Где ты ___? | живёшь | живу;живут | Where do you live?
        Мы ___ в Москве. | живём | живёте;живёт | We live in Moscow.
        Они ___ в Казани. | живут | живёт;живём | They live in Kazan.
        Я ___ Англии. | из | в;на | I am from England.
      `,
      dialogues: [
        D('In the dormitory', `
          Лиза: Привет! Откуда ты? | Hi! Where are you from?
          ?Вы: Я из Англии. А ты? | I’m from England. And you? # Я живу из Англии. # Ты из Англии.
          Лиза: Я из Новосибирска. Где ты сейчас живёшь? | I’m from Novosibirsk. Where do you live now?
          ?Вы: Сейчас я живу в Москве. | Now I live in Moscow. # Сейчас я живёт Москва. # Ты живёшь в Москве.
        `),
      ],
    }),
    L('1-5', '🔢', 'Numbers 0–20', 'Count from zero to twenty', {
      tips: [
        T(
          'Patterns that help',
          `<p>11–19 all end in <b>-надцать</b> (“on ten”): один → один<b>надцать</b>, два → две<b>надцать</b>, пять → пят<b>надцать</b>.</p>
          <p>Practise as much as you like in the <b>Number trainer</b> gym.</p>`,
        ),
      ],
      words: `
        ноль | zero | 0️⃣
        один | one | 1️⃣
        два | two | 2️⃣
        три | three | 3️⃣
        четыре | four | 4️⃣
        пять | five | 5️⃣
        шесть | six | 6️⃣
        семь | seven | 7️⃣
        восемь | eight | 8️⃣
        девять | nine | 9️⃣
        десять | ten | 🔟
        одиннадцать | eleven | 🕚
        двенадцать | twelve | 🕛
        тринадцать | thirteen | 🔢
        четырнадцать | fourteen | 🔢
        пятнадцать | fifteen | 🔢
        шестнадцать | sixteen | 🔢
        семнадцать | seventeen | 🔢
        восемнадцать | eighteen | 🔞
        девятнадцать | nineteen | 🔢
        двадцать | twenty | 🔢
      `,
      sentences: `
        Один, два, три! | One, two, three!
        Пять плюс пять — десять. | Five plus five is ten.;Five plus five equals ten.
        Мне восемнадцать. | I am eighteen.;I'm eighteen.
        Номер семь. | Number seven.
        Двенадцать минус два — десять. | Twelve minus two is ten.
      `,
      fills: `
        Два плюс два — ___. | четыре | пять;три | Two plus two is four.
        Десять плюс один — ___. | одиннадцать | двенадцать;десять | Ten plus one is eleven.
        Шесть плюс семь — ___. | тринадцать | двенадцать;четырнадцать | Six plus seven is thirteen.
        Десять плюс десять — ___. | двадцать | двенадцать;девятнадцать | Ten plus ten is twenty.
      `,
    }),
    L('1-6', '📞', 'Phone & address', 'Numbers to 100, phone numbers and addresses', {
      tips: [
        T(
          'Tens',
          `${table(['', ''], [
            ['20 двадцать', '60 шестьдесят'],
            ['30 тридцать', '70 семьдесят'],
            ['40 <b>сорок</b>', '80 восемьдесят'],
            ['50 пятьдесят', '90 <b>девяносто</b>'],
          ])}
          <p>Then just add: 25 = <b>двадцать пять</b>, 99 = <b>девяносто девять</b>. 100 = <b>сто</b>.</p>
          <p>Russians read phone numbers in groups: 495-123-45-67 → <i>четыреста девяносто пять, сто двадцать три, сорок пять, шестьдесят семь</i>.</p>`,
        ),
      ],
      words: `
        тридцать | thirty | 🔢
        сорок | forty | 🔢
        пятьдесят | fifty | 🔢
        шестьдесят | sixty | 🔢
        семьдесят | seventy | 🔢
        восемьдесят | eighty | 🔢
        девяносто | ninety | 🔢
        сто | a hundred; one hundred | 💯
        номер телефона | phone number;telephone number | 📞
        адрес | address | 📮
        улица | street | 🛣️
        квартира | flat; apartment | 🏢
      `,
      sentences: `
        Какой у тебя номер телефона? | What is your phone number?;What's your phone number?
        Какой у вас адрес? | What is your address?
        Я живу на улице Пушкина, дом десять. | I live on Pushkin Street, number ten.;I live at 10 Pushkin Street.
        Квартира сорок пять. | Flat forty-five.;Apartment forty-five.
        Мой номер — восемьдесят девять, тридцать три. | My number is eighty-nine, thirty-three.
      `,
      fills: `
        Сорок плюс десять — ___. | пятьдесят | шестьдесят;сорок | Forty plus ten is fifty.
        Девяносто плюс десять — ___. | сто | девяносто;восемьдесят | Ninety plus ten is a hundred.
        Какой у тебя ___ телефона? | номер | адрес;улица | What’s your phone number?
        Я живу на ___ Ленина. | улице | квартире;номер | I live on Lenin Street.
      `,
      dialogues: [
        D('New friend', `
          Максим: Какой у тебя номер телефона? | What’s your phone number?
          ?Вы: Восемь, девятьсот шестнадцать, сорок, двадцать два. | Eight, nine hundred sixteen, forty, twenty-two. # Меня зовут восемь. # Я из номера.
          Максим: Спасибо! А какой у тебя адрес? | Thanks! And what’s your address?
          ?Вы: Улица Гагарина, дом пять, квартира тридцать. | Gagarin Street, building five, flat thirty. # Я улица Гагарина. # Спокойной ночи, квартира.
        `),
      ],
    }),
  ],
  story: R(
    'Пабло и Лиза',
    `
      Это Пабло. | This is Pablo.
      Он из Испании. | He is from Spain.
      Сейчас он живёт в России, в Москве. | Now he lives in Russia, in Moscow.
      Это Лиза. Она из Новосибирска. | This is Liza. She is from Novosibirsk.
      Лиза тоже живёт в Москве. | Liza also lives in Moscow.
      Её адрес — улица Пушкина, дом двенадцать. | Her address is 12 Pushkin Street.
      Пабло живёт в общежитии, в комнате номер сорок. | Pablo lives in a dormitory, in room number forty.
    `,
    `
      + Пабло из Испании. | Pablo is from Spain.
      - Лиза из Германии. | Liza is from Germany.
      + Пабло и Лиза живут в Москве. | Pablo and Liza live in Moscow.
      - Пабло живёт в комнате номер двенадцать. | Pablo lives in room number twelve.
    `,
  ),
};

// ============================================================ UNIT 2
const u2: Unit = {
  n: 2,
  pl: 'Мы говорим по-русски',
  en: 'We speak Russian',
  color: '#1cb0f6',
  icon: '💬',
  tools: [],
  can: ['Ask how someone is and answer', 'Understand your teacher and ask for help', 'Say which languages you speak and why you learn Russian'],
  lessons: [
    L('2-1', '😊', 'How are you?', 'Ask and answer “How are you?”', {
      tips: [
        T(
          'Как дела?',
          `<p><b>Как дела?</b> (literally “how are things?”) is the everyday question. Polite version: <b>Как у вас дела?</b></p>
          <p>Answers from 😀 to 😞: <b>отлично</b> → <b>хорошо</b> → <b>нормально</b> → <b>так себе</b> → <b>плохо</b>. Then ask back: <b>А у тебя?</b> / <b>А у вас?</b></p>`,
        ),
      ],
      words: `
        Как дела? | How are you?;How are things? | 😊
        отлично | great; excellent | 🤩
        хорошо | good; well; fine | 🙂
        нормально | okay; all right; fine | 😐
        так себе | so-so | 🤷
        плохо | bad; badly | 😞
        А у тебя? | And you?;And how are you? | 👉
        тоже | also; too | ➕
      `,
      sentences: `
        Привет! Как дела? | Hi! How are you?;Hi! How are things?
        Спасибо, хорошо. А у тебя? | Fine, thanks. And you?;Good, thank you. And you?
        У меня тоже всё хорошо. | I am fine too.;Everything is good with me too.
        Как у вас дела? | How are you?
        Так себе. | So-so.
      `,
      fills: `
        Как ___? | дела | дело;хорошо | How are you?
        Спасибо, ___. А у тебя? | хорошо | плохой;привет | Fine, thanks. And you?
        У меня ___ хорошо. | тоже | тебя;как | I am fine too.
      `,
      dialogues: [
        D('Meeting a friend', `
          Ира: Привет! Как дела? | Hi! How are you?
          ?Вы: Отлично, спасибо! А у тебя? | Great, thanks! And you? # Меня зовут отлично. # До свидания, дела.
          Ира: Так себе. | So-so.
          ?Вы: Почему? | Why? # Пожалуйста! # Очень приятно!
        `),
      ],
    }),
    L('2-2', '🏫', 'In the classroom', 'Understand your teacher and ask for help', {
      tips: [
        T(
          'Survival phrases',
          `<p>These phrases keep any conversation going. Learn them as whole chunks:</p>
          <p><b>Я не понимаю.</b> — <b>Повторите, пожалуйста.</b> — <b>Говорите медленнее, пожалуйста.</b> — <b>Как по-русски…?</b></p>`,
        ),
      ],
      words: `
        Я не понимаю. | I don't understand.;I do not understand. | 🤔
        Повторите, пожалуйста. | Please repeat.;Repeat, please.;Could you repeat, please? | 🔁
        Говорите медленнее. | Speak more slowly.;Speak slower. | 🐢
        Как по-русски…? | How do you say … in Russian?;What is … in Russian? | 🗣️
        Что это значит? | What does it mean?;What does this mean? | ❓
        Я не знаю. | I don't know.;I do not know. | 🤷‍♀️
        правильно | correct; right | ✔️
        ещё раз | once more; again | 🔄
      `,
      conj: [PONIMAT],
      sentences: `
        Извините, я не понимаю. | Sorry, I don't understand.;Excuse me, I don't understand.
        Повторите, пожалуйста, ещё раз. | Please repeat once more.;Please repeat again.
        Как по-русски «apple»? | How do you say “apple” in Russian?;What is “apple” in Russian?
        Что значит «дом»? | What does “дом” mean?
        Правильно! Очень хорошо! | Correct! Very good!;Right! Very good!
      `,
      fills: `
        Я не ___. | понимаю | понимает;понимаешь | I don’t understand.
        ___, пожалуйста. | Повторите | Повторить;Повторю | Please repeat.
        Говорите ___, пожалуйста. | медленнее | медленно;быстро | Speak more slowly, please.
        Вы ___? — Да, понимаем. | понимаете | понимаю;понимают | Do you understand? — Yes, we do.
      `,
      dialogues: [
        D('At the lesson', `
          Преподаватель: Откройте книгу на странице десять. | Open the book at page ten.
          ?Вы: Извините, я не понимаю. Повторите, пожалуйста. | Sorry, I don’t understand. Please repeat. # Я не знаю, спасибо. # Очень приятно, пожалуйста.
          Преподаватель: Страница десять. | Page ten.
          ?Вы: Спасибо! | Thank you! # Ничего! # Пока!
        `),
      ],
    }),
    L('2-3', '🗣️', 'Languages', 'Say which languages you know and speak', {
      tips: [
        T(
          'говорить по-русски',
          `<p>With <b>говорить</b> (to speak) and <b>понимать</b> (to understand) use <b>по-</b>…<b>-ски</b>: <b>по-русски</b>, <b>по-английски</b>, <b>по-испански</b>.</p>
          <p>With <b>знать</b> and <b>изучать</b> use the language name: <b>Я знаю английский язык. Я изучаю русский язык.</b></p>`,
        ),
        T('Verbs: говорить & знать', conjTableRu(GOVORIT, ZNAT)),
      ],
      words: `
        по-русски | in Russian; Russian | 🇷🇺
        по-английски | in English; English | 🇬🇧
        по-испански | in Spanish; Spanish | 🇪🇸
        по-немецки | in German; German | 🇩🇪
        по-французски | in French; French | 🇫🇷
        язык | language; tongue | 👅
        немного | a little; a bit | 🤏
        хорошо говорю | I speak well | 🗣️
      `,
      conj: [GOVORIT, ZNAT],
      sentences: `
        Ты говоришь по-русски? | Do you speak Russian?
        Я немного говорю по-русски. | I speak a little Russian.;I speak Russian a little.
        Она хорошо говорит по-английски. | She speaks English well.;She speaks good English.
        Мы знаем английский язык. | We know English.;We know the English language.
        Какие языки вы знаете? | What languages do you know?;Which languages do you know?
      `,
      fills: `
        Ты ___ по-английски? | говоришь | говорю;говорят | Do you speak English?
        Они хорошо ___ по-испански. | говорят | говорит;говорим | They speak Spanish well.
        Я ___ немецкий язык. | знаю | знает;знают | I know German.
        Вы ___ по-французски? | говорите | говорим;говоришь | Do you speak French?
      `,
      dialogues: [
        D('At a party', `
          Олег: Ты говоришь по-русски? | Do you speak Russian?
          ?Вы: Да, немного. Я говорю по-английски и по-испански. | Yes, a little. I speak English and Spanish. # Да, я говорит по-русски. # Нет, по-русски зовут.
          Олег: Здорово! А я говорю по-немецки. | Great! And I speak German.
          ?Вы: Я не говорю по-немецки. | I don’t speak German. # Я не говорить немецки. # Ты не говоришь по-немецки.
        `),
      ],
    }),
    L('2-4', '🎯', 'Why Russian?', 'Give reasons with “потому что” and “чтобы”', {
      tips: [
        T(
          'потому что / чтобы',
          `<p><b>Почему?</b> (why?) → <b>потому что</b> (because) + a sentence: <i>Я изучаю русский, <b>потому что</b> у меня друг в Москве.</i></p>
          <p><b>Зачем?</b> (what for?) → <b>чтобы</b> (in order to) + infinitive: <i>Я изучаю русский, <b>чтобы</b> работать в России.</i></p>`,
        ),
        T('Verbs: изучать & работать', conjTableRu(IZUCHAT, RABOTAT)),
      ],
      words: `
        почему? | why? | ❓
        потому что | because | 💡
        чтобы | in order to; so that | 🎯
        работать | to work | 💼
        интересно | interesting; it's interesting | 🤓
        трудно | difficult; it's hard | 😓
        легко | easy; it's easy | 😎
        красивый язык | a beautiful language | 🌹
      `,
      conj: [IZUCHAT, RABOTAT],
      sentences: `
        Почему ты изучаешь русский язык? | Why are you studying Russian?;Why do you study Russian?
        Потому что это интересно. | Because it is interesting.;Because it's interesting.
        Я изучаю русский, чтобы работать в Москве. | I study Russian to work in Moscow.;I am studying Russian in order to work in Moscow.
        Русский язык трудный, но красивый. | Russian is difficult but beautiful.;The Russian language is hard but beautiful.
        Мы работаем в Петербурге. | We work in Petersburg.;We work in Saint Petersburg.
      `,
      fills: `
        Я изучаю русский, ___ это красивый язык. | потому что | чтобы;почему | I study Russian because it’s a beautiful language.
        Она изучает русский, ___ работать в России. | чтобы | потому что;почему | She studies Russian in order to work in Russia.
        Где ты ___? | работаешь | работаю;работают | Where do you work?
        Мы ___ русский язык. | изучаем | изучаю;изучают | We study Russian.
      `,
      dialogues: [
        D('Why Russian?', `
          Олег: Почему ты изучаешь русский? | Why are you studying Russian?
          ?Вы: Потому что это очень интересно. | Because it’s very interesting. # Чтобы это интересно. # Почему интересно.
          Олег: А русский язык трудный? | And is Russian difficult?
          ?Вы: Да, трудный, но красивый. | Yes, it’s difficult, but beautiful. # Да, я трудно. # Нет, спасибо.
        `),
      ],
    }),
  ],
  story: R(
    'Пабло изучает русский',
    `
      Пабло из Испании. | Pablo is from Spain.
      Он знает испанский, английский и немного русский. | He knows Spanish, English and a little Russian.
      Он изучает русский язык, потому что хочет работать в Москве. | He studies Russian because he wants to work in Moscow.
      Лиза говорит по-русски и по-английски. | Liza speaks Russian and English.
      Она немного понимает по-испански. | She understands a little Spanish.
      Пабло говорит, что русский язык трудный, но интересный. | Pablo says that Russian is difficult but interesting.
    `,
    `
      + Пабло знает английский. | Pablo knows English.
      - Пабло изучает русский, чтобы учиться в университете. | Pablo studies Russian in order to study at university.
      - Лиза не говорит по-английски. | Liza doesn’t speak English.
      + Лиза немного понимает по-испански. | Liza understands a little Spanish.
    `,
  ),
};

// ============================================================ UNIT 3
const u3: Unit = {
  n: 3,
  pl: 'Что это? Кто это?',
  en: 'What is it? Who is it?',
  color: '#ce82ff',
  icon: '📦',
  tools: [],
  can: ['Name everyday objects and people', 'Tell masculine, feminine and neuter nouns apart', 'Name jobs and make simple plurals'],
  lessons: [
    L('3-1', '📦', 'What is it?', 'Name objects with “Это…”', {
      tips: [
        T(
          'Это… — this is…',
          `<p><b>Что это?</b> — What is it? → <b>Это книга.</b> — It’s a book.</p>
          <p>Russian has <b>no articles</b> (no “a” or “the”) and no “is”: <b>Это стол</b> = This is a table.</p>`,
        ),
      ],
      words: `
        Что это? | What is it?;What is this? | ❓
        книга | book | 📕
        ручка | pen | 🖊️
        стол | table; desk | 🪑
        стул | chair | 💺
        окно | window | 🪟
        телефон | phone; telephone | 📱
        сумка | bag; handbag | 👜
        ключ | key | 🔑
      `,
      sentences: `
        Что это? — Это книга. | What is it? — It's a book.;What is this? — This is a book.
        Это мой телефон. | This is my phone.
        Это стол, а это стул. | This is a table, and this is a chair.
        Где ключ? | Where is the key?
        Это не ручка, это карандаш. | It's not a pen, it's a pencil.;This is not a pen, this is a pencil.
      `,
      fills: `
        Что ___? — Это сумка. | это | кто;где | What is it? — It’s a bag.
        Это не стол, это ___. | стул | ключ;окно | It’s not a table, it’s a chair.
        ___ ключ? — Вот он. | Где | Что;Кто | Where’s the key? — Here it is.
      `,
      dialogues: [
        D('Lost and found', `
          Ира: Что это? | What is it?
          ?Вы: Это мой телефон. Спасибо! | It’s my phone. Thanks! # Это мой кто. # Я телефон.
          Ира: А это? Это твоя сумка? | And this? Is it your bag?
          ?Вы: Нет, это не моя сумка. | No, it’s not my bag. # Да, нет сумка. # Это сумка не я.
        `),
      ],
    }),
    L('3-2', '🧑‍🤝‍🧑', 'Who is it?', 'Name people with “Кто это?”', {
      tips: [
        T(
          'Кто? — Что?',
          `<p>Ask <b>Кто это?</b> for people <i>and animals</i>, <b>Что это?</b> for things.</p>
          <p>Many nouns have a male and a female form: <b>студент</b> / <b>студентка</b>, <b>друг</b> / <b>подруга</b>.</p>`,
        ),
      ],
      words: `
        Кто это? | Who is it?;Who is this? | 🧐
        друг | friend (male) | 👨
        подруга | friend (female) | 👩
        студент | student (male) | 🧑‍🎓
        студентка | student (female) | 👩‍🎓
        преподаватель | teacher (at university); lecturer | 👨‍🏫
        мужчина | man | 🧔
        женщина | woman | 👩‍🦰
        ребёнок | child; kid | 🧒
      `,
      sentences: `
        Кто это? — Это мой друг Максим. | Who is it? — It's my friend Maxim.;Who is this? — This is my friend Maxim.
        Это Ольга, моя подруга. | This is Olga, my friend.
        Она студентка, а он преподаватель. | She is a student, and he is a teacher.
        Кто это? — Это кот. | Who is it? — It's a cat.
        Этот мужчина — врач. | This man is a doctor.
      `,
      fills: `
        ___ это? — Это Иван. | Кто | Что;Где | Who is it? — It’s Ivan.
        Анна — ___. | студентка | студент;друг | Anna is a student.
        Это Ольга, моя ___. | подруга | друг;мужчина | This is Olga, my friend.
      `,
      dialogues: [
        D('Photos', `
          Лиза: Кто это? | Who is this?
          ?Вы: Это мой друг Пабло. Он студент. | This is my friend Pablo. He’s a student. # Что это Пабло. # Это моя подруга Пабло.
          Лиза: А кто эта женщина? | And who is this woman?
          ?Вы: Это мой преподаватель, Анна Петровна. | It’s my teacher, Anna Petrovna. # Это мой мужчина. # Это что Анна.
        `),
      ],
    }),
    L('3-3', '⚧', 'He, she, it: gender', 'Recognise masculine, feminine and neuter nouns', {
      tips: [
        T(
          'Look at the ending',
          `${table(['он (masc.)', 'она (fem.)', 'оно (neut.)'], [
            ['consonant: <b>дом</b>, стол', '<b>-а</b>: мама, книга', '<b>-о</b>: окно, письмо'],
            ['<b>-й</b>: музей', '<b>-я</b>: неделя', '<b>-е</b>: море'],
            ['<b>-ь</b>: словарь', '<b>-ь</b>: тетрадь', '<b>-мя</b>: имя'],
          ])}
          <p>⚠️ Words in <b>-ь</b> can be either — learn them with <b>он</b> or <b>она</b>. <b>папа</b> and <b>мужчина</b> are masculine despite <b>-а</b>.</p>`,
        ),
      ],
      words: `
        он | he; it (masculine) | 👨
        она | she; it (feminine) | 👩
        оно | it (neuter) | 📦
        дом | house; home | 🏠
        море | sea | 🌊
        неделя | week | 📅
        словарь | dictionary | 📖 | он
        тетрадь | notebook; exercise book | 📓 | она
        письмо | letter | ✉️
        машина | car | 🚗
      `,
      sentences: `
        Где словарь? — Вот он. | Where is the dictionary? — Here it is.
        Где машина? — Вот она. | Where is the car? — Here it is.
        Это окно. Оно большое. | This is a window. It is big.;It's a window. It's big.
        Это дом, а там море. | This is a house, and there is the sea.
        Где тетрадь? — Она здесь. | Where is the notebook? — It is here.;Where is the notebook? — It's here.
      `,
      fills: `
        Где письмо? — Вот ___. | оно | он;она | Where’s the letter? — Here it is.
        Где дом? — Вот ___. | он | она;оно | Where’s the house? — Here it is.
        Где сумка? — Вот ___. | она | он;оно | Where is the bag? — Here it is.
        Это словарь. ___ новый. | Он | Она;Оно | It’s a dictionary. It’s new.
      `,
    }),
    L('3-4', '👩‍⚕️', 'Jobs', 'Name jobs in male and female forms', {
      tips: [
        T(
          'Кто он по профессии?',
          `<p>Ask: <b>Кто вы по профессии?</b> — What do you do? Answer with no verb: <b>Я врач.</b></p>
          <p>Some jobs have a female form (<b>учитель → учительница</b>, <b>журналист → журналистка</b>). Others are the same for everyone: <b>врач</b>, <b>инженер</b>, <b>программист</b>.</p>`,
        ),
      ],
      words: `
        врач | doctor | 🧑‍⚕️
        учитель | teacher (male, at school) | 👨‍🏫
        учительница | teacher (female, at school) | 👩‍🏫
        инженер | engineer | 👷
        программист | programmer; developer | 👩‍💻
        журналист | journalist (male) | 🎤
        журналистка | journalist (female) | 📰
        продавец | shop assistant; seller | 🛒
        повар | cook; chef | 👨‍🍳
      `,
      sentences: `
        Кто вы по профессии? — Я инженер. | What do you do? — I am an engineer.;What is your profession? — I'm an engineer.
        Моя мама — врач. | My mum is a doctor.;My mother is a doctor.
        Он программист, а она журналистка. | He is a programmer, and she is a journalist.
        Мой друг работает поваром. | My friend works as a cook.;My friend works as a chef.
        Ты учитель? — Нет, я студент. | Are you a teacher? — No, I am a student.
      `,
      fills: `
        Анна — ___. Она работает в школе. | учительница | учитель;повар | Anna is a teacher. She works at a school.
        Иван — ___. Он пишет статьи. | журналист | журналистка;врач | Ivan is a journalist. He writes articles.
        Кто вы по ___? | профессии | работа;имя | What is your profession?
      `,
      dialogues: [
        D('Small talk', `
          Олег: Кто вы по профессии? | What do you do?
          ?Вы: Я программист. А вы? | I’m a programmer. And you? # Я по профессии зовут. # Вы программист.
          Олег: Я врач. Я работаю в больнице. | I’m a doctor. I work in a hospital.
          ?Вы: Интересно! | Interesting! # Извините, нет. # Спокойной ночи!
        `),
      ],
    }),
    L('3-5', '📚', 'Это… — plurals', 'Talk about more than one thing', {
      tips: [
        T(
          'Making plurals',
          `${table(['Singular', 'Plural', 'Rule'], [
            ['стол, студент', 'стол<b>ы</b>, студент<b>ы</b>', '+ ы'],
            ['книга, машина', 'книг<b>и</b>, машин<b>ы</b>', 'а → ы / и'],
            ['окно, письмо', 'окн<b>а</b>, письм<b>а</b>', 'о → а'],
            ['словарь, неделя', 'словар<b>и</b>, недел<b>и</b>', 'ь / я → и'],
          ])}
          <p>✏️ Spelling rule: after <b>г к х ж ш щ ч</b> write <b>и</b>, never ы: книг<b>и</b>, ручк<b>и</b>, ключ<b>и</b>.</p>
          <p>Irregular: <b>друг → друзья</b>, <b>ребёнок → дети</b>, <b>человек → люди</b>.</p>`,
        ),
      ],
      words: `
        книги | books | 📚
        столы | tables | 🪑
        окна | windows | 🪟
        ручки | pens | 🖊️
        студенты | students | 🧑‍🎓
        друзья | friends | 👫
        дети | children; kids | 👧
        люди | people | 👥
      `,
      sentences: `
        Это мои книги. | These are my books.
        Где ручки? — Вот они. | Where are the pens? — Here they are.
        Это мои друзья. | These are my friends.
        Дети дома. | The children are at home.;The kids are at home.
        Там студенты и преподаватели. | There are students and teachers there.
      `,
      fills: `
        Это стол, а это ___. | столы | столи;стола | This is a table, and these are tables.
        Это книга, а это ___. | книги | книгы;книга | This is a book, and these are books.
        Это ребёнок, а это ___. | дети | ребёнки;ребёнокы | This is a child, and these are children.
        Это друг, а это ___. | друзья | други;друга | This is a friend, and these are friends.
      `,
    }),
  ],
  story: R(
    'В классе',
    `
      Это класс. Здесь окна, столы и стулья. | This is a classroom. There are windows, tables and chairs here.
      Это наш преподаватель. Её зовут Анна Петровна. | This is our teacher. Her name is Anna Petrovna.
      Это студенты: Пабло, Лиза и Том. | These are the students: Pablo, Liza and Tom.
      Пабло — программист, а Том — журналист. | Pablo is a programmer, and Tom is a journalist.
      На столе книги, тетради и ручки. | On the table there are books, notebooks and pens.
      А что это? Это телефон Тома! | And what is this? It’s Tom’s phone!
    `,
    `
      + Преподавателя зовут Анна Петровна. | The teacher’s name is Anna Petrovna.
      - Том — программист. | Tom is a programmer.
      + На столе ручки. | There are pens on the table.
      - Это телефон Лизы. | It’s Liza’s phone.
    `,
  ),
};

// ============================================================ UNIT 4
const u4: Unit = {
  n: 4,
  pl: 'Какой он?',
  en: 'What is he like?',
  color: '#ff9600',
  icon: '🎨',
  tools: [],
  can: ['Name colours and match adjectives to nouns', 'Describe things and people', 'Say whose something is'],
  lessons: [
    L('4-1', '🎨', 'Colours', 'Name colours and use them with nouns', {
      tips: [
        T(
          'Adjectives agree',
          `<p>An adjective changes its ending to match the noun:</p>
          ${table(['он', 'она', 'оно', 'они'], [
            ['красн<b>ый</b> дом', 'красн<b>ая</b> машина', 'красн<b>ое</b> окно', 'красн<b>ые</b> ручки'],
            ['син<b>ий</b> стол', 'син<b>яя</b> сумка', 'син<b>ее</b> море', 'син<b>ие</b> книги'],
          ])}
          <p>Ask: <b>Какой?</b> (m) <b>Какая?</b> (f) <b>Какое?</b> (n) <b>Какие?</b> (pl).</p>`,
        ),
      ],
      words: `
        красный | red | 🟥
        синий | blue; dark blue | 🟦
        голубой | light blue; sky blue | 🩵
        зелёный | green | 🟩
        жёлтый | yellow | 🟨
        белый | white | ⬜
        чёрный | black | ⬛
        серый | grey; gray | 🐘
        коричневый | brown | 🟫
        розовый | pink | 🩷
      `,
      sentences: `
        Какая это машина? — Красная. | What car is it? — A red one.;What kind of car is it? — Red.
        У меня чёрная сумка. | I have a black bag.
        Небо голубое, а море синее. | The sky is light blue, and the sea is dark blue.
        Это зелёное яблоко. | This is a green apple.;It's a green apple.
        Мои любимые цвета — белый и жёлтый. | My favourite colours are white and yellow.
      `,
      fills: `
        Это красн___ машина. | ая | ый;ое | This is a red car.
        Это бел___ дом. | ый | ая;ое | This is a white house.
        Это зелён___ окно. | ое | ый;ая | This is a green window.
        Это чёрн___ ручки. | ые | ая;ый | These are black pens.
      `,
    }),
    L('4-2', '⚖️', 'Opposites', 'Big/small, new/old, cheap/expensive', {
      tips: [
        T(
          'Stressed ending -ой',
          `<p>Some adjectives end in a stressed <b>-ой</b> in the masculine: <b>большой</b>, <b>дорогой</b>, <b>молодой</b>. The other forms are as usual: больш<b>ая</b>, больш<b>ое</b>, больш<b>ие</b>.</p>`,
        ),
      ],
      words: `
        большой | big; large | 🐘
        маленький | small; little | 🐭
        новый | new | ✨
        старый | old | 🏚️
        дорогой | expensive; dear | 💎
        дешёвый | cheap | 🏷️
        интересный | interesting | 🤓
        скучный | boring | 😴
        хороший | good | 👍
        плохой | bad | 👎
      `,
      sentences: `
        Это большой дом. | This is a big house.;It's a big house.
        Моя машина старая, но хорошая. | My car is old but good.
        Телефон дорогой? — Нет, дешёвый. | Is the phone expensive? — No, it's cheap.
        Это интересная книга. | This is an interesting book.;It's an interesting book.
        Фильм скучный. | The film is boring.;The movie is boring.
      `,
      fills: `
        Слон большой, а мышь ___. | маленькая | маленький;большая | An elephant is big, and a mouse is small.
        Мой телефон не новый, он ___. | старый | старая;старое | My phone isn’t new, it’s old.
        Это ___ книга. | интересная | интересный;интересное | This is an interesting book.
        Кофе здесь ___. | дешёвый | дешёвая;дешёвое | The coffee here is cheap.
      `,
    }),
    L('4-3', '🧑', 'Describing people', 'Talk about character and appearance', {
      tips: [
        T(
          'Какой он?',
          `<p><b>Какой он?</b> — What is he like? <b>Какая она?</b> — What is she like?</p>
          <p>Remember to match the ending: <b>Он весёлый.</b> — <b>Она весёлая.</b> — <b>Они весёлые.</b></p>`,
        ),
      ],
      words: `
        высокий | tall; high | 🦒
        низкий | short; low | 🐧
        молодой | young | 🧒
        красивый | beautiful; handsome; pretty | 🌹
        симпатичный | nice; likeable; good-looking | 😊
        добрый | kind; good-natured | 🤗
        умный | clever; smart; intelligent | 🧠
        весёлый | cheerful; fun; merry | 😄
        серьёзный | serious | 🧐
      `,
      sentences: `
        Какой он? — Он высокий и симпатичный. | What is he like? — He is tall and nice.;What is he like? — He's tall and good-looking.
        Моя подруга очень умная. | My friend is very clever.;My friend is very smart.
        Наш преподаватель добрый, но серьёзный. | Our teacher is kind but serious.
        Дети весёлые. | The children are cheerful.;The kids are cheerful.
        Она молодая и красивая. | She is young and beautiful.
      `,
      fills: `
        Максим высокий, а Ольга ___. | низкая | низкий;низкое | Maxim is tall, and Olga is short.
        Моя бабушка очень ___. | добрая | добрый;доброе | My grandmother is very kind.
        Какой он? — Он ___. | умный | умная;умные | What is he like? — He’s clever.
        Студенты ___. | весёлые | весёлый;весёлая | The students are cheerful.
      `,
      dialogues: [
        D('A new colleague', `
          Ира: Какой твой новый коллега? | What is your new colleague like?
          ?Вы: Он очень симпатичный и умный. | He’s very nice and clever. # Она очень симпатичный. # Он умная.
          Ира: А он весёлый? | And is he fun?
          ?Вы: Нет, он серьёзный. | No, he’s serious. # Нет, он серьёзная. # Да, весёлые она.
        `),
      ],
    }),
    L('4-4', '🔑', 'Whose is it?', 'Possessives: my, your, our, their', {
      tips: [
        T(
          'Чей? Чья? Чьё? Чьи?',
          `${table(['', 'он', 'она', 'оно', 'они'], [
            ['my', 'мой', 'моя', 'моё', 'мои'],
            ['your (ты)', 'твой', 'твоя', 'твоё', 'твои'],
            ['our', 'наш', 'наша', 'наше', 'наши'],
            ['your (вы)', 'ваш', 'ваша', 'ваше', 'ваши'],
          ])}
          <p><b>его</b> (his), <b>её</b> (her) and <b>их</b> (their) never change: <b>его машина</b>, <b>его дом</b>, <b>их дети</b>.</p>`,
        ),
      ],
      words: `
        мой | my (masc.) | ☝️
        моя | my (fem.) | ☝️
        твой | your (masc., informal) | 👉
        наш | our (masc.) | 👨‍👩‍👧
        ваш | your (masc., formal or plural) | 🫵
        его | his | 👨
        её | her | 👩
        их | their | 👥
        Чей это? | Whose is it?;Whose is this? | 🤔
      `,
      sentences: `
        Чей это телефон? — Мой. | Whose phone is it? — Mine.;Whose phone is this? — It's mine.
        Чья это сумка? — Это её сумка. | Whose bag is it? — It is her bag.;Whose bag is this? — It's her bag.
        Это наш дом. | This is our house.;It's our house.
        Где ваша машина? | Where is your car?
        Это его книги, а это их ключи. | These are his books, and these are their keys.
      `,
      fills: `
        Это ___ сумка. (my) | моя | мой;моё | This is my bag.
        ___ это ключ? — Мой. | Чей | Чья;Чьё | Whose key is it? — Mine.
        Где ___ телефон? (your, ты) | твой | твоя;твоё | Where is your phone?
        Это ___ квартира. (our) | наша | наш;наше | This is our flat.
      `,
      dialogues: [
        D('Whose is it?', `
          Лиза: Чья это ручка? | Whose pen is this?
          ?Вы: Это моя ручка. Спасибо! | It’s my pen. Thanks! # Это мой ручка. # Чья моя.
          Лиза: А чей это словарь? | And whose dictionary is this?
          ?Вы: Это его словарь. Это словарь Пабло. | It’s his dictionary. It’s Pablo’s dictionary. # Это её словарь Пабло. # Это их мой.
        `),
      ],
    }),
  ],
  story: R(
    'Мой друг Максим',
    `
      Это мой друг Максим. | This is my friend Maxim.
      Он высокий и симпатичный. | He is tall and nice.
      Максим — программист. Он очень умный. | Maxim is a programmer. He is very clever.
      У него новая машина. Она красная. | He has a new car. It’s red.
      Его подруга Оля — журналистка. | His girlfriend Olya is a journalist.
      Оля весёлая и добрая. | Olya is cheerful and kind.
    `,
    `
      + Максим высокий. | Maxim is tall.
      - Машина Максима старая. | Maxim’s car is old.
      + Оля — журналистка. | Olya is a journalist.
      - Оля серьёзная. | Olya is serious.
    `,
  ),
};

export const ru1 = [u1, u2, u3, u4];
