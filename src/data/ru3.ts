// Russian A1 — units 10–14.
import type { Unit } from '../types';
import { C, D, L, R, T, conjTableRu, table } from './dsl';

export const EST = C('есть', 'to eat', 'ем, ешь, ест, едим, едите, едят');
export const PIT = C('пить', 'to drink', 'пью, пьёшь, пьёт, пьём, пьёте, пьют');
export const KUPIT = C('покупать', 'to buy', 'покупаю, покупаешь, покупает, покупаем, покупаете, покупают');
export const BOYATSYA = C('бояться', 'to be afraid of', 'боюсь, боишься, боится, боимся, боитесь, боятся');
export const ISKAT = C('искать', 'to look for; to search', 'ищу, ищешь, ищет, ищем, ищете, ищут');
export const PRIGLASHAT = C('приглашать', 'to invite', 'приглашаю, приглашаешь, приглашает, приглашаем, приглашаете, приглашают');
export const POZDRAVLYAT = C('поздравлять', 'to congratulate; to wish happy…', 'поздравляю, поздравляешь, поздравляет, поздравляем, поздравляете, поздравляют');

// ============================================================ UNIT 10
const u10: Unit = {
  n: 10,
  pl: 'Это моя семья',
  en: 'This is my family',
  color: '#a560e8',
  icon: '👨‍👩‍👧',
  tools: ['bignumbers'],
  can: ['Name your family members', 'Count to a million and say your age', 'Say what you have: у меня есть…'],
  lessons: [
    L('10-1', '👨‍👩‍👧', 'Family members', 'Name the people in your family', {
      tips: [
        T(
          'Семья',
          `<p><b>мама / папа</b> are everyday words, <b>мать / отец</b> are more formal. <b>дочь</b> (daughter) is feminine even though it ends in <b>-ь</b>.</p>
          <p>Russians often add a diminutive: <b>бабушка</b>, <b>дедушка</b>, <b>сестрёнка</b> (little sister).</p>`,
        ),
      ],
      words: `
        семья | family | 👨‍👩‍👧‍👦
        мама | mum; mom; mother | 👩
        папа | dad; father | 👨
        брат | brother | 👦
        сестра | sister | 👧
        бабушка | grandmother; grandma | 👵
        дедушка | grandfather; grandpa | 👴
        сын | son | 👶
        дочь | daughter | 👧
        муж | husband | 🤵
        жена | wife | 👰
        родители | parents | 👪
      `,
      sentences: `
        Это моя семья. | This is my family.
        Мой папа — инженер, а мама — врач. | My dad is an engineer, and my mum is a doctor.;My father is an engineer and my mother is a doctor.
        Моя сестра живёт в Казани. | My sister lives in Kazan.
        Бабушка и дедушка живут на даче. | Grandma and grandpa live at the dacha.;My grandparents live in the country house.
        Это мой муж и наш сын. | This is my husband and our son.
      `,
      fills: `
        Мама моей мамы — моя ___. | бабушка | сестра;дочь | My mum’s mum is my grandmother.
        Сын моих родителей — мой ___. | брат | муж;дедушка | My parents’ son is my brother.
        Это мой ___, а это моя жена. | муж | брат;сын | This is my husband, and this is my wife.
      `,
    }),
    L('10-2', '🎂', 'Big numbers & age', 'Hundreds, thousands — and how old you are', {
      tips: [
        T(
          'Сколько тебе лет?',
          `<p>Age uses the dative: <b>Мне двадцать лет</b> — literally “to me twenty years”.</p>
          ${table(['Number ends in…', 'Word', 'Example'], [
            ['1 (not 11)', '<b>год</b>', 'двадцать один год'],
            ['2, 3, 4 (not 12–14)', '<b>года</b>', 'двадцать два года'],
            ['5–20, 0', '<b>лет</b>', 'тридцать лет'],
          ])}
          <p>Big numbers: <b>двести</b> (200), <b>пятьсот</b> (500), <b>тысяча</b> (1000), <b>две тысячи</b>, <b>пять тысяч</b>, <b>миллион</b>. Practise in the <b>Big numbers</b> gym.</p>`,
        ),
      ],
      words: `
        двести | two hundred | 💯
        триста | three hundred | 💯
        пятьсот | five hundred | 💯
        тысяча | a thousand; one thousand | 🔢
        миллион | a million; one million | 💰
        Сколько тебе лет? | How old are you? | 🎂
        Мне двадцать лет. | I am twenty years old.;I'm twenty.;I am twenty. | 🎉
        год | year | 📅
      `,
      sentences: `
        Сколько тебе лет? — Мне двадцать один год. | How old are you? — I am twenty-one.;How old are you? — I'm twenty-one years old.
        Моей бабушке восемьдесят лет. | My grandmother is eighty years old.;My grandmother is eighty.
        Брату три года. | My brother is three years old.;My brother is three.
        Сколько лет твоему папе? | How old is your dad?;How old is your father?
        В Москве двенадцать миллионов человек. | There are twelve million people in Moscow.
      `,
      fills: `
        Мне двадцать два ___. | года | лет;год | I’m twenty-two.
        Ему тридцать один ___. | год | года;лет | He is thirty-one.
        Ей двадцать пять ___. | лет | года;год | She is twenty-five.
        ___ тебе лет? | Сколько | Как;Какой | How old are you?
      `,
    }),
    L('10-3', '🐱', 'У меня есть…', 'Say what you have — and use the accusative', {
      tips: [
        T(
          'У меня есть брат',
          `<p>Russian has no common verb “to have”. Say <b>У меня есть</b> + nominative — “at me there is”:</p>
          ${table(['', ''], [
            ['у меня есть', 'I have'],
            ['у тебя есть', 'you have'],
            ['у него / у неё есть', 'he / she has'],
            ['у нас / у вас / у них есть', 'we / you / they have'],
          ])}
          <p>Objects of verbs like <b>любить</b>, <b>знать</b>, <b>видеть</b> take the accusative: feminine <b>-а → -у</b>: <i>Я люблю мам<b>у</b>.</i> Living masculine nouns add <b>-а</b>: <i>Я знаю брат<b>а</b>.</i></p>`,
        ),
      ],
      words: `
        У меня есть… | I have… | 🙋
        У тебя есть…? | Do you have…?;Have you got…? | ❓
        у него | he has (у него есть) | 👨
        у неё | she has (у неё есть) | 👩
        собака | dog | 🐶
        кошка | cat | 🐱
        кот | cat (male); tomcat | 🐈
        видеть | to see | 👁️
      `,
      sentences: `
        У меня есть брат и сестра. | I have a brother and a sister.
        У тебя есть собака? — Нет, у меня есть кошка. | Do you have a dog? — No, I have a cat.
        У неё есть муж и сын. | She has a husband and a son.
        Я очень люблю маму. | I love my mum very much.;I love mom very much.
        Ты знаешь моего брата? | Do you know my brother?
      `,
      fills: `
        У ___ есть сестра. (я) | меня | я;мне | I have a sister.
        У ___ есть машина? (ты) | тебя | ты;тебе | Do you have a car?
        Я люблю ___. (мама) | маму | мама;маме | I love my mum.
        Ты знаешь ___? (Иван) | Ивана | Иван;Ивану | Do you know Ivan?
      `,
      dialogues: [
        D('Family photos', `
          Лиза: У тебя есть брат или сестра? | Do you have a brother or a sister?
          ?Вы: У меня есть брат. Его зовут Том. | I have a brother. His name is Tom. # Я есть брат. # У меня есть брата.
          Лиза: А у тебя есть собака? | And do you have a dog?
          ?Вы: Нет, но у меня есть кошка. | No, but I have a cat. # Нет, но я кошка. # Да, у тебя кошка.
        `),
      ],
    }),
    L('10-4', '👓', 'Describing family', 'Looks, age and character', {
      tips: [
        T(
          'Глаза и волосы',
          `<p><b>У неё голубые глаза и светлые волосы.</b> — She has blue eyes and fair hair. <b>глаза</b> and <b>волосы</b> are plural, so the adjective ends in <b>-ые / -ие</b>.</p>
          <p><b>похож на</b> + accusative = looks like: <b>Он похож на папу.</b> (She: <b>похожа</b>.)</p>`,
        ),
      ],
      words: `
        глаза | eyes | 👀
        волосы | hair | 💇
        светлые волосы | fair hair; blond hair | 👱
        тёмные волосы | dark hair | 🧑‍🦱
        борода | beard | 🧔
        очки | glasses | 👓
        похож на… | looks like…;similar to… | 🪞
        старший брат | older brother; elder brother | 👦
        младшая сестра | younger sister; little sister | 👧
      `,
      sentences: `
        У моей сестры зелёные глаза. | My sister has green eyes.
        У папы борода и очки. | Dad has a beard and glasses.;My father has a beard and glasses.
        Мой старший брат похож на маму. | My older brother looks like mum.;My elder brother looks like our mother.
        У неё длинные тёмные волосы. | She has long dark hair.
        Моя младшая сестра очень весёлая. | My younger sister is very cheerful.
      `,
      fills: `
        У него голуб___ глаза. | ые | ой;ая | He has blue eyes.
        Он ___ на папу. | похож | похожа;похожи | He looks like his dad.
        Она похожа на ___. (мама) | маму | мама;мамой | She looks like her mum.
        У дедушки ___ и очки. | борода | бороду;бороды | Grandpa has a beard and glasses.
      `,
    }),
  ],
  story: R(
    'Семья Ольги',
    `
      Меня зовут Ольга. Мне двадцать пять лет. | My name is Olga. I am twenty-five.
      У меня большая семья. | I have a big family.
      Мой папа — инженер, ему пятьдесят лет. У него борода и очки. | My dad is an engineer, he is fifty. He has a beard and glasses.
      Моя мама — учительница. Я похожа на маму. | My mum is a teacher. I look like my mum.
      У меня есть старший брат и младшая сестра. | I have an older brother and a younger sister.
      А ещё у нас есть собака Шарик! | And we also have a dog, Sharik!
    `,
    `
      + Ольге двадцать пять лет. | Olga is twenty-five.
      - Папа Ольги — врач. | Olga’s dad is a doctor.
      + Ольга похожа на маму. | Olga looks like her mum.
      - У Ольги есть кошка. | Olga has a cat.
    `,
  ),
};

// ============================================================ UNIT 11
const u11: Unit = {
  n: 11,
  pl: 'Я люблю фрукты',
  en: 'I like fruit',
  color: '#58cc02',
  icon: '🍎',
  tools: [],
  can: ['Name fruit, vegetables and basic food', 'Ask about prices and pay in roubles', 'Talk about meals and order food'],
  lessons: [
    L('11-1', '🍎', 'Fruit', 'Name your favourite fruit', {
      tips: [
        T(
          'Plural fruit',
          `<p>Talking in general, Russians use the plural: <b>Я люблю яблоки, бананы и апельсины.</b></p>
          <p><b>виноград</b> (grapes) and <b>клубника</b> (strawberries) are collective — they stay singular: <b>Я люблю клубнику.</b></p>`,
        ),
      ],
      words: `
        фрукты | fruit; fruits | 🍓
        яблоко | apple | 🍎
        банан | banana | 🍌
        апельсин | orange | 🍊
        груша | pear | 🍐
        виноград | grapes | 🍇
        клубника | strawberries; strawberry | 🍓
        лимон | lemon | 🍋
        арбуз | watermelon | 🍉
      `,
      sentences: `
        Я люблю яблоки и груши. | I like apples and pears.;I love apples and pears.
        Это мой любимый фрукт — банан. | This is my favourite fruit — banana.
        Летом мы едим арбуз. | In summer we eat watermelon.
        Ты любишь клубнику? | Do you like strawberries?
        Чай с лимоном, пожалуйста. | Tea with lemon, please.
      `,
      fills: `
        Жёлтый и кислый фрукт — это ___. | лимон | банан;арбуз | A yellow, sour fruit is a lemon.
        Большой, зелёный, а внутри красный — это ___. | арбуз | яблоко;груша | Big and green, red inside — a watermelon.
        Я люблю ___. (клубника) | клубнику | клубника;клубнике | I like strawberries.
      `,
    }),
    L('11-2', '🥕', 'Vegetables', 'Name vegetables', {
      words: `
        овощи | vegetables | 🥗
        картошка | potatoes; potato | 🥔
        помидор | tomato | 🍅
        огурец | cucumber | 🥒
        морковь | carrots; carrot | 🥕
        лук | onion; onions | 🧅
        капуста | cabbage | 🥬
        перец | pepper | 🫑
        чеснок | garlic | 🧄
      `,
      tips: [
        T(
          'Borscht ingredients',
          `<p>Many classic Russian dishes are vegetable-based. <b>Борщ</b>: свёкла (beetroot), капуста, картошка, морковь, лук. <b>Салат</b>: помидоры, огурцы, лук.</p>
          <p><b>картошка</b>, <b>морковь</b> and <b>лук</b> are usually used in the singular for the food: <i>Я люблю картошку.</i></p>`,
        ),
      ],
      sentences: `
        Я люблю овощи. | I like vegetables.;I love vegetables.
        В салате помидоры и огурцы. | There are tomatoes and cucumbers in the salad.
        Мама готовит картошку. | Mum is cooking potatoes.;Mom is making potatoes.
        Я не люблю лук. | I don't like onions.;I do not like onion.
        Морковь полезная. | Carrots are healthy.;Carrot is healthy.
      `,
      fills: `
        Красный овощ в салате — это ___. | помидор | огурец;лук | The red vegetable in a salad is a tomato.
        Зелёный и длинный — это ___. | огурец | помидор;чеснок | Green and long — it’s a cucumber.
        Я люблю ___. (картошка) | картошку | картошка;картошке | I like potatoes.
      `,
    }),
    L('11-3', '🥛', 'Bread, dairy, drinks & meat', 'More food words — and eating & drinking', {
      tips: [
        T(
          'есть & пить — irregular',
          `${conjTableRu(EST, PIT)}
          <p>⚠️ <b>есть</b> (to eat) looks like <b>есть</b> (there is) — context tells them apart. <b>кофе</b> is masculine: <b>чёрный кофе</b>.</p>`,
        ),
      ],
      words: `
        хлеб | bread | 🍞
        молоко | milk | 🥛
        сыр | cheese | 🧀
        масло | butter; oil | 🧈
        яйцо | egg | 🥚
        мясо | meat | 🥩
        курица | chicken | 🍗
        рыба | fish | 🐟
        кофе | coffee | ☕
        чай | tea | 🍵
        сок | juice | 🧃
        вода | water | 💧
      `,
      conj: [EST, PIT],
      sentences: `
        Утром я пью кофе с молоком. | In the morning I drink coffee with milk.
        Ты ешь мясо? — Нет, я ем рыбу. | Do you eat meat? — No, I eat fish.
        Мы едим хлеб с сыром. | We eat bread with cheese.
        Дети пьют сок. | The children drink juice.;The kids are drinking juice.
        Дайте, пожалуйста, воду. | Water, please.;Give me some water, please.
      `,
      fills: `
        Я ___ чай. (пить) | пью | пьёт;пьют | I drink tea.
        Что ты ___? (есть) | ешь | ем;едят | What are you eating?
        Они ___ рыбу. (есть) | едят | ест;едим | They eat fish.
        Мы ___ кофе. (пить) | пьём | пью;пьют | We drink coffee.
      `,
    }),
    L('11-4', '💸', 'Shops & prices', 'Сколько стоит? — рубль, рубля, рублей', {
      tips: [
        T(
          'рубль, рубля, рублей',
          `<p>Same rule as with age:</p>
          ${table(['Ends in…', '', 'Example'], [
            ['1', '<b>рубль</b>', 'двадцать один рубль'],
            ['2, 3, 4', '<b>рубля</b>', 'три рубля'],
            ['5–20, 0', '<b>рублей</b>', 'сто рублей'],
          ])}
          <p><b>Сколько стоит?</b> (one thing) — <b>Сколько стоят?</b> (several). Polite request: <b>Дайте, пожалуйста…</b></p>`,
        ),
        T('Verb: покупать', conjTableRu(KUPIT)),
      ],
      words: `
        Сколько стоит? | How much is it?;How much does it cost? | 💰
        рубль | rouble; ruble | 🪙
        магазин | shop; store | 🏪
        рынок | market | 🧺
        дорого | expensive; it's expensive | 💸
        дёшево | cheap; it's cheap | 🏷️
        Дайте, пожалуйста… | Please give me…;Could I have…, please? | 🤲
        покупать | to buy | 🛍️
      `,
      conj: [KUPIT],
      sentences: `
        Сколько стоит хлеб? — Пятьдесят рублей. | How much is the bread? — Fifty roubles.;How much does the bread cost? — Fifty rubles.
        Сколько стоят яблоки? | How much are the apples?;How much do the apples cost?
        Это дорого! | It's expensive!;That's expensive!
        Дайте, пожалуйста, молоко и сыр. | Milk and cheese, please.;Please give me milk and cheese.
        Мы покупаем овощи на рынке. | We buy vegetables at the market.
      `,
      fills: `
        Сыр стоит триста ___. | рублей | рубля;рубль | The cheese costs three hundred roubles.
        Хлеб стоит сорок три ___. | рубля | рублей;рубль | The bread costs forty-three roubles.
        Сколько ___ бананы? | стоят | стоит;стою | How much are the bananas?
        Я ___ хлеб в магазине. | покупаю | покупает;покупают | I buy bread at the shop.
      `,
      dialogues: [
        D('At the corner shop', `
          Продавец: Здравствуйте! Что вы хотите? | Hello! What would you like?
          ?Вы: Дайте, пожалуйста, хлеб и молоко. | Bread and milk, please. # Дай хлеб молоко. # Я хлеб, спасибо.
          Продавец: Пожалуйста. Сто двадцать рублей. | Here you are. A hundred and twenty roubles.
          ?Вы: Вот, пожалуйста. Спасибо! | Here you are. Thank you! # Это дёшево, извините! # Сколько стоит?
        `),
      ],
    }),
    L('11-5', '🍕', 'Meals & ordering', 'Breakfast, lunch, dinner — and a phone order', {
      tips: [
        T(
          'на завтрак',
          `<p><b>завтрак</b> (breakfast), <b>обед</b> (lunch — the main meal), <b>ужин</b> (dinner).</p>
          <p>“For breakfast” = <b>на завтрак</b>: <i>На завтрак я ем кашу.</i> To order: <b>Я хочу заказать…</b> — I’d like to order…</p>`,
        ),
      ],
      words: `
        завтрак | breakfast | 🍳
        обед | lunch | 🍲
        ужин | dinner; supper | 🍝
        на завтрак | for breakfast | ☀️
        каша | porridge; kasha | 🥣
        пицца | pizza | 🍕
        заказать | to order | 📲
        доставка | delivery | 🛵
      `,
      sentences: `
        Что ты ешь на завтрак? | What do you eat for breakfast?;What do you have for breakfast?
        На завтрак я ем кашу и пью чай. | For breakfast I eat porridge and drink tea.
        Обед в два часа. | Lunch is at two o'clock.;Lunch is at two.
        Я хочу заказать пиццу. | I would like to order a pizza.;I want to order pizza.
        Доставка бесплатная. | Delivery is free.
      `,
      fills: `
        На ___ я ем кашу. | завтрак | завтраке;завтрака | For breakfast I eat porridge.
        Я хочу ___ пиццу. | заказать | заказ;закажу | I’d like to order a pizza.
        Вечером у нас ___. | ужин | завтрак;обед | In the evening we have dinner.
      `,
      dialogues: [
        D('Ordering pizza', `
          Оператор: Пиццерия «Мама Миа», здравствуйте! | “Mama Mia” pizzeria, hello!
          ?Вы: Здравствуйте! Я хочу заказать пиццу. | Hello! I’d like to order a pizza. # Привет, пицца хочу. # Я пицца заказать.
          Оператор: Какую пиццу? | Which pizza?
          ?Вы: Большую, с сыром и грибами. | A large one, with cheese and mushrooms. # Большая сыр. # С пиццей, пожалуйста.
          Оператор: Ваш адрес? | Your address?
          ?Вы: Улица Пушкина, дом пять, квартира двенадцать. | Pushkin Street, building five, flat twelve. # Меня зовут улица. # Сколько стоит адрес?
        `),
      ],
    }),
  ],
  story: R(
    'На рынке',
    `
      В субботу Лиза идёт на рынок. | On Saturday Liza goes to the market.
      Там овощи и фрукты дешёвые. | There vegetables and fruit are cheap.
      Она покупает картошку, помидоры и огурцы. | She buys potatoes, tomatoes and cucumbers.
      Ещё она покупает яблоки и клубнику. | She also buys apples and strawberries.
      Клубника стоит триста рублей. Это дорого, но очень вкусно! | The strawberries cost three hundred roubles. It’s expensive, but very tasty!
      Вечером Лиза готовит салат на ужин. | In the evening Liza makes a salad for dinner.
    `,
    `
      + Лиза идёт на рынок в субботу. | Liza goes to the market on Saturday.
      - Лиза покупает мясо. | Liza buys meat.
      + Клубника стоит триста рублей. | The strawberries cost three hundred roubles.
      - На ужин Лиза готовит пиццу. | Liza makes pizza for dinner.
    `,
  ),
};

// ============================================================ UNIT 12
const u12: Unit = {
  n: 12,
  pl: 'Без сахара, пожалуйста',
  en: 'No sugar, please',
  color: '#1cb0f6',
  icon: '🍽️',
  tools: [],
  can: ['Name things on the table and describe taste', 'Say what there isn’t: нет + genitive', 'Order and pay in a restaurant'],
  lessons: [
    L('12-1', '🍴', 'Plates & cutlery', 'Name things on the table', {
      words: `
        тарелка | plate | 🍽️
        вилка | fork | 🍴
        нож | knife | 🔪
        ложка | spoon | 🥄
        чашка | cup | ☕
        стакан | glass | 🥛
        салфетка | napkin; serviette | 🧻
        стол | table | 🪑
      `,
      tips: [
        T(
          'Чем? — with what?',
          `<p>We eat <i>with</i> something using the instrumental, without a preposition: <b>Я ем суп ложкой</b> (with a spoon), <b>вилкой</b> (with a fork).</p>`,
        ),
      ],
      sentences: `
        На столе тарелки, вилки и ножи. | On the table there are plates, forks and knives.
        Дайте, пожалуйста, ложку. | A spoon, please.;Could I have a spoon, please?
        Можно ещё одну чашку? | Can I have one more cup?;May I have another cup?
        Где салфетки? | Where are the napkins?
        Я ем суп ложкой. | I eat soup with a spoon.
      `,
      fills: `
        Суп едят ___. | ложкой | вилкой;ножом | You eat soup with a spoon.
        Чай пьют из ___. | чашки | тарелки;вилки | You drink tea from a cup.
        Хлеб режут ___. | ножом | ложкой;чашкой | You cut bread with a knife.
      `,
    }),
    L('12-2', '😋', 'How does it taste?', 'Sweet, salty, spicy, delicious', {
      tips: [
        T(
          'вкусный / вкусно',
          `<p>Adjective with a noun: <b>вкусный суп</b>, <b>вкусная пицца</b>. On its own, as a comment: <b>Вкусно!</b> (It’s tasty!)</p>`,
        ),
      ],
      words: `
        вкусный | tasty; delicious | 😋
        невкусный | not tasty; bland | 😖
        сладкий | sweet | 🍬
        солёный | salty | 🧂
        острый | spicy; hot; sharp | 🌶️
        кислый | sour | 🍋
        горький | bitter | ☕
        свежий | fresh | 🌿
        Вкусно! | Delicious!;It's tasty! | 🤤
      `,
      sentences: `
        Этот суп очень вкусный! | This soup is very tasty!;This soup is delicious!
        Торт слишком сладкий. | The cake is too sweet.
        Ты любишь острую еду? | Do you like spicy food?
        Лимон кислый, а кофе горький. | Lemon is sour, and coffee is bitter.
        Хлеб свежий? | Is the bread fresh?
      `,
      fills: `
        Шоколад ___. | сладкий | солёный;кислый | Chocolate is sweet.
        Лимон ___. | кислый | сладкий;горький | Lemon is sour.
        Это очень ___ пицца! | вкусная | вкусный;вкусное | This is a very tasty pizza!
        Перец ___. | острый | сладкая;кислое | The pepper is spicy.
      `,
    }),
    L('12-3', '🚫', 'нет + genitive', 'Say what there isn’t and what is without', {
      tips: [
        T(
          'нет чего?',
          `<p>To say there <i>isn’t</i> something, use <b>нет</b> + genitive. Also after <b>без</b> (without):</p>
          ${table(['', 'genitive'], [
            ['сахар, сыр (m)', 'нет сахар<b>а</b>, без сыр<b>а</b>'],
            ['молоко, мясо (n)', 'нет молок<b>а</b>, без мяс<b>а</b>'],
            ['вода, рыба (f)', 'нет вод<b>ы</b>, без рыб<b>ы</b>'],
            ['курица, вилка (f)', 'нет куриц<b>ы</b>, нет вилк<b>и</b>'],
          ])}
          <p>The same after a negated verb is common too: <b>Я не ем мяса.</b></p>`,
        ),
      ],
      words: `
        нет | there is no; there isn't | 🚫
        без | without | ➖
        сахар | sugar | 🍬
        соль | salt | 🧂
        нет сахара | there is no sugar; no sugar | ❌
        без мяса | without meat; meat-free | 🥗
        с | with | ➕
        вегетарианец | vegetarian (man) | 🌱
      `,
      sentences: `
        Кофе без сахара, пожалуйста. | Coffee without sugar, please.;Coffee with no sugar, please.
        Дома нет молока. | There is no milk at home.;There's no milk at home.
        Я вегетарианец, я не ем мяса. | I am a vegetarian, I don't eat meat.
        Чай с сахаром или без сахара? | Tea with sugar or without sugar?
        У нас нет хлеба. | We have no bread.;We don't have any bread.
      `,
      fills: `
        Дома нет ___. (молоко) | молока | молоко;молоку | There’s no milk at home.
        Кофе без ___, пожалуйста. (сахар) | сахара | сахар;сахаром | Coffee without sugar, please.
        В холодильнике нет ___. (рыба) | рыбы | рыба;рыбу | There’s no fish in the fridge.
        Суп без ___. (мясо) | мяса | мясо;мясом | Soup without meat.
      `,
    }),
    L('12-4', '🧾', 'At the restaurant', 'Order food and pay', {
      tips: [
        T(
          'Я буду…',
          `<p>To order, Russians say <b>Я буду</b> + the dish (“I will have…”): <b>Я буду суп и салат.</b></p>
          <p>Call the waiter politely: <b>Извините!</b> Ask for the bill: <b>Счёт, пожалуйста.</b></p>`,
        ),
      ],
      words: `
        ресторан | restaurant | 🍽️
        меню | menu | 📜
        официант | waiter | 🤵
        суп | soup | 🍜
        салат | salad | 🥗
        десерт | dessert | 🍰
        Я буду… | I'll have…;I will have… | 🙋
        Счёт, пожалуйста. | The bill, please.;Check, please. | 🧾
      `,
      sentences: `
        Можно меню, пожалуйста? | Can I have the menu, please?;May I have the menu, please?
        Что вы будете? — Я буду борщ. | What will you have? — I'll have borscht.
        Я буду салат и рыбу. | I'll have a salad and fish.;I will have salad and fish.
        На десерт — торт. | For dessert — cake.
        Счёт, пожалуйста. | The bill, please.;Check, please.
      `,
      fills: `
        Что вы ___? — Я буду суп. | будете | будешь;буду | What will you have? — I’ll have soup.
        ___, пожалуйста. Мы хотим платить. | Счёт | Меню;Салат | The bill, please. We want to pay.
        На ___ — мороженое. | десерт | десерта;десертом | For dessert — ice cream.
      `,
      dialogues: [
        D('Dinner out', `
          Официант: Добрый вечер! Вот меню. | Good evening! Here’s the menu.
          ?Вы: Спасибо. Я буду борщ и курицу. | Thank you. I’ll have borscht and chicken. # Я есть борщ курица. # Спасибо, вы будете.
          Официант: Что будете пить? | What will you drink?
          ?Вы: Воду без газа, пожалуйста. | Still water, please. # Вода без газом. # Я пью вилку.
          Официант: Десерт? | Dessert?
          ?Вы: Нет, спасибо. Счёт, пожалуйста. | No, thanks. The bill, please. # Да, счёт десерт. # Нет, меню, пока.
        `),
      ],
    }),
  ],
  story: R(
    'В ресторане',
    `
      Пабло и Лиза в ресторане. | Pablo and Liza are at a restaurant.
      Официант даёт меню. | The waiter gives them the menu.
      Лиза вегетарианка, поэтому она не ест мяса. | Liza is a vegetarian, so she doesn’t eat meat.
      Она будет салат и суп без мяса. | She’ll have a salad and a soup without meat.
      Пабло будет борщ и курицу. | Pablo will have borscht and chicken.
      Борщ очень вкусный, но немного солёный. | The borscht is very tasty, but a bit salty.
      Потом они пьют чай без сахара. | Then they drink tea without sugar.
    `,
    `
      + Лиза не ест мяса. | Liza doesn’t eat meat.
      - Пабло будет рыбу. | Pablo will have fish.
      + Борщ немного солёный. | The borscht is a bit salty.
      - Они пьют чай с сахаром. | They drink tea with sugar.
    `,
  ),
};

// ============================================================ UNIT 13
const u13: Unit = {
  n: 13,
  pl: 'Я хочу похудеть!',
  en: 'I want to lose weight!',
  color: '#ff9600',
  icon: '🥗',
  tools: [],
  can: ['Talk about healthy food and diets', 'Use много / мало / сколько + genitive', 'Use verbs like бояться and искать and follow a recipe'],
  lessons: [
    L('13-1', '🥗', 'Healthy or not?', 'Talk about diet', {
      tips: [
        T(
          'полезно / вредно',
          `<p><b>полезный</b> = good for you, <b>вредный</b> = bad for you. As a comment: <b>Это полезно. Это вредно.</b></p>
          <p><b>похудеть</b> = to lose weight, <b>поправиться</b> = to put on weight.</p>`,
        ),
      ],
      words: `
        здоровый | healthy | 💪
        полезный | healthy; good for you; useful | ✅
        вредный | unhealthy; bad for you; harmful | ⚠️
        диета | diet | 🥦
        похудеть | to lose weight | ⚖️
        фастфуд | fast food | 🍔
        сладкое | sweets; sweet things | 🍩
        здоровье | health | ❤️
      `,
      sentences: `
        Овощи — это полезно. | Vegetables are healthy.;Vegetables are good for you.
        Фастфуд очень вредный. | Fast food is very unhealthy.;Fast food is very bad for you.
        Я хочу похудеть, поэтому я на диете. | I want to lose weight, so I am on a diet.
        Он не ест сладкое. | He doesn't eat sweets.
        Спорт — это здоровье! | Sport is health!
      `,
      fills: `
        Фрукты ___. | полезные | вредные;вредный | Fruit is healthy.
        Я на ___. | диете | диета;диету | I’m on a diet.
        Я хочу ___. | похудеть | похудею;худой | I want to lose weight.
      `,
    }),
    L('13-2', '⚖️', 'A lot, a little', 'много / мало + genitive', {
      tips: [
        T(
          'много чего?',
          `<p>After <b>много</b> (a lot), <b>мало</b> (little), <b>немного</b> (a bit) and <b>сколько</b> (how much/many) use the genitive.</p>
          <p>Things you can’t count stay singular: <b>много сахара, мало воды</b>. Countable things go genitive plural: <b>много овощей, мало фруктов, сколько яблок?</b></p>`,
        ),
      ],
      words: `
        много | a lot; much; many | 📈
        мало | little; few; not much | 📉
        сколько | how much; how many | ❓
        много воды | a lot of water | 💧
        мало сахара | little sugar; not much sugar | 🍬
        много овощей | a lot of vegetables; lots of vegetables | 🥦
        мало фруктов | few fruits; not much fruit | 🍏
        слишком | too | 😬
      `,
      sentences: `
        Я пью много воды. | I drink a lot of water.;I drink lots of water.
        Ты ешь слишком мало овощей. | You eat too few vegetables.;You don't eat enough vegetables.
        В торте много сахара. | There is a lot of sugar in the cake.
        Сколько яблок ты хочешь? | How many apples do you want?
        Он ест мало мяса. | He eats little meat.;He doesn't eat much meat.
      `,
      fills: `
        Я ем много ___. (овощи) | овощей | овощи;овощам | I eat a lot of vegetables.
        Пей больше ___! (вода) | воды | вода;воду | Drink more water!
        В чае мало ___. (сахар) | сахара | сахар;сахаром | There’s little sugar in the tea.
        ___ стоит торт? | Сколько | Много;Как | How much is the cake?
      `,
    }),
    L('13-3', '😨', 'Verbs to know', 'бояться, искать, хотеть + genitive / accusative', {
      tips: [
        T(
          'бояться + genitive',
          `<p><b>бояться</b> (to be afraid of) takes the genitive: <b>Я боюсь собак</b> (dogs), <b>боюсь темноты</b> (the dark).</p>
          <p><b>искать</b> (to look for) changes <b>ск → щ</b>: <b>ищу, ищешь</b>…</p>
          ${conjTableRu(BOYATSYA, ISKAT)}`,
        ),
      ],
      words: `
        бояться | to be afraid; to fear | 😨
        искать | to look for; to search | 🔍
        Я боюсь… | I'm afraid of…;I am afraid of… | 😱
        собак | (of) dogs | 🐕
        пауков | (of) spiders | 🕷️
        Что ты ищешь? | What are you looking for? | 🔎
        рецепт | recipe | 📋
      `,
      conj: [BOYATSYA, ISKAT],
      sentences: `
        Я боюсь собак. | I am afraid of dogs.;I'm scared of dogs.
        Моя сестра боится пауков. | My sister is afraid of spiders.
        Что ты ищешь? — Я ищу ключи. | What are you looking for? — I'm looking for my keys.
        Мы ищем хороший рецепт. | We are looking for a good recipe.
        Не бойся! | Don't be afraid!
      `,
      fills: `
        Я ___ пауков. | боюсь | боится;боятся | I’m afraid of spiders.
        Он ___ рецепт. | ищет | ищу;ищут | He’s looking for a recipe.
        Ты ___ собак? | боишься | боюсь;боится | Are you afraid of dogs?
        Мы ___ ключи. | ищем | ищете;ищут | We’re looking for the keys.
      `,
    }),
    L('13-4', '👩‍🍳', 'My favourite recipe', 'Ingredients and cooking verbs', {
      tips: [
        T(
          'Recipe imperatives',
          `<p>Recipes give orders with <b>-те</b>: <b>Нарежьте</b> (cut) — <b>Варите</b> (boil) — <b>Добавьте</b> (add) — <b>Посолите</b> (salt) — <b>Перемешайте</b> (stir).</p>`,
        ),
      ],
      words: `
        резать | to cut; to slice | 🔪
        варить | to boil; to cook | 🍲
        жарить | to fry | 🍳
        добавить | to add | ➕
        кастрюля | pot; saucepan | 🥘
        сковорода | frying pan; pan | 🍳
        Добавьте соль. | Add salt.;Add some salt. | 🧂
        минут | minutes | ⏲️
      `,
      sentences: `
        Нарежьте картошку и лук. | Cut the potatoes and the onion.;Slice the potatoes and onion.
        Варите суп сорок минут. | Boil the soup for forty minutes.;Cook the soup for forty minutes.
        Жарьте мясо на сковороде. | Fry the meat in a frying pan.;Fry the meat in a pan.
        Добавьте соль и перец. | Add salt and pepper.
        Положите овощи в кастрюлю. | Put the vegetables in the pot.;Put the vegetables in the saucepan.
      `,
      fills: `
        Суп варят в ___. | кастрюле | сковороде;чашке | Soup is boiled in a pot.
        Мясо жарят на ___. | сковороде | кастрюле;тарелке | Meat is fried in a frying pan.
        ___ соль. | Добавьте | Добавить;Добавка | Add salt.
      `,
      dialogues: [
        D('Cooking together', `
          Бабушка: Сначала нарежь картошку. | First cut the potatoes.
          ?Вы: Хорошо. А потом? | OK. And then? # Хорошо, а нож потом. # Нарежу я.
          Бабушка: Потом вари её двадцать минут. | Then boil them for twenty minutes.
          ?Вы: Добавить соль? | Shall I add salt? # Соль добавляю минут. # Сколько соль?
          Бабушка: Да, немного соли. | Yes, a little salt.
        `),
      ],
    }),
  ],
  story: R(
    'Диета Максима',
    `
      Максим хочет похудеть. | Maxim wants to lose weight.
      Раньше он ел много фастфуда и сладкого. | Before, he ate a lot of fast food and sweets.
      Теперь он ест много овощей и фруктов. | Now he eats a lot of vegetables and fruit.
      Он пьёт много воды и кофе без сахара. | He drinks a lot of water and coffee without sugar.
      Каждый день Максим ищет новый рецепт. | Every day Maxim looks for a new recipe.
      Он боится только одного — торта на дне рождения! | He is afraid of only one thing — the birthday cake!
    `,
    `
      + Максим хочет похудеть. | Maxim wants to lose weight.
      - Теперь Максим ест много фастфуда. | Now Maxim eats a lot of fast food.
      + Максим пьёт кофе без сахара. | Maxim drinks coffee without sugar.
      - Максим боится собак. | Maxim is afraid of dogs.
    `,
  ),
};

// ============================================================ UNIT 14
const u14: Unit = {
  n: 14,
  pl: 'Я организую день рождения',
  en: 'I’m organising a birthday party',
  color: '#ce82ff',
  icon: '🎂',
  tools: [],
  can: ['Buy quantities: a bottle of…, a kilo of…', 'Name the months and say dates', 'Invite people, give wishes and shop at the market'],
  lessons: [
    L('14-1', '🛍️', 'Bottles, kilos & pieces', 'Packaging and quantities + genitive', {
      tips: [
        T(
          'бутылка чего?',
          `<p>Containers and amounts take the genitive: <b>бутылка воды</b>, <b>пачка чая</b>, <b>килограмм яблок</b>, <b>литр молока</b>, <b>кусок торта</b>.</p>
          <p>Ask for them in the accusative: <b>Дайте, пожалуйста, бутылк<u>у</u> воды.</b></p>`,
        ),
      ],
      words: `
        бутылка | bottle | 🍾
        пачка | packet; pack | 📦
        банка | jar; can | 🫙
        килограмм | kilogram; kilo | ⚖️
        литр | litre; liter | 🧴
        кусок | piece; slice | 🍰
        бутылка воды | a bottle of water | 💧
        килограмм яблок | a kilo of apples | 🍎
      `,
      sentences: `
        Дайте, пожалуйста, бутылку воды. | A bottle of water, please.;Please give me a bottle of water.
        Я покупаю килограмм яблок и пачку чая. | I am buying a kilo of apples and a packet of tea.
        Нам нужен литр молока. | We need a litre of milk.;We need a liter of milk.
        Хочешь кусок торта? | Do you want a piece of cake?
        Банка огурцов стоит сто рублей. | A jar of cucumbers costs a hundred roubles.
      `,
      fills: `
        Бутылка ___. (вода) | воды | вода;воду | A bottle of water.
        Килограмм ___. (яблоки) | яблок | яблоки;яблоков | A kilo of apples.
        Литр ___. (молоко) | молока | молоко;молоку | A litre of milk.
        Дайте, пожалуйста, ___ чая. | пачку | пачка;пачки | A packet of tea, please.
      `,
    }),
    L('14-2', '🗓️', 'Months', 'The twelve months of the year', {
      tips: [
        T(
          'в январе — in January',
          `<p>Months are masculine and written with a small letter. “In January” = <b>в</b> + prepositional: <b>в январ<u>е</u>, в ма<u>е</u>, в август<u>е</u></b>.</p>
          <p>Seasons: <b>зимой</b> (in winter), <b>весной</b> (in spring), <b>летом</b> (in summer), <b>осенью</b> (in autumn).</p>`,
        ),
      ],
      words: `
        январь | January | ❄️
        февраль | February | 💘
        март | March | 🌷
        апрель | April | 🌧️
        май | May | 🌸
        июнь | June | ☀️
        июль | July | 🏖️
        август | August | 🌻
        сентябрь | September | 🍂
        октябрь | October | 🎃
        ноябрь | November | 🌫️
        декабрь | December | 🎄
      `,
      sentences: `
        Мой любимый месяц — май. | My favourite month is May.
        В декабре очень холодно. | It is very cold in December.;It's very cold in December.
        В июле мы едем на море. | In July we go to the seaside.;In July we are going to the sea.
        Новый год в январе. | New Year is in January.
        Летом я отдыхаю. | In summer I rest.;In summer I have a holiday.
      `,
      fills: `
        После марта — ___. | апрель | май;февраль | After March comes April.
        Я родился в ___. (май) | мае | май;мая | I was born in May.
        Новый год — в ___. (январь) | январе | январь;января | New Year is in January.
        Последний месяц года — ___. | декабрь | январь;ноябрь | The last month of the year is December.
      `,
    }),
    L('14-3', '📆', 'Dates', 'Какое сегодня число? — пятое мая', {
      tips: [
        T(
          'Dates use ordinal numbers',
          `<p><b>Какое сегодня число?</b> — What’s the date today? → <b>Сегодня пятое мая.</b> (neuter ordinal + month in the genitive).</p>
          <p>“On a date” uses the genitive: <b>Когда у тебя день рождения? — Пятого мая.</b></p>
          ${table(['', 'Сегодня…', 'Когда?'], [
            ['1', 'первое', 'первого'],
            ['2', 'второе', 'второго'],
            ['3', 'третье', 'третьего'],
            ['5', 'пятое', 'пятого'],
            ['10', 'десятое', 'десятого'],
            ['20', 'двадцатое', 'двадцатого'],
          ])}`,
        ),
      ],
      words: `
        Какое сегодня число? | What is the date today?;What's the date today? | 📅
        число | date; number | 🔢
        первое | the first | 1️⃣
        второе | the second | 2️⃣
        третье | the third | 3️⃣
        пятое | the fifth | 5️⃣
        десятое | the tenth | 🔟
        день рождения | birthday | 🎂
      `,
      sentences: `
        Какое сегодня число? — Сегодня первое марта. | What is the date today? — Today is the first of March.;What's the date today? — It's the first of March.
        Когда у тебя день рождения? — Пятого мая. | When is your birthday? — On the fifth of May.;When is your birthday? — On May fifth.
        Сегодня третье сентября. | Today is the third of September.;It's the third of September today.
        Концерт десятого июня. | The concert is on the tenth of June.
      `,
      fills: `
        Сегодня ___ мая. (5) | пятое | пятого;пять | Today is the fifth of May.
        Мой день рождения ___ января. (2) | второго | второе;два | My birthday is on the second of January.
        Какое сегодня ___? | число | день;месяц | What’s the date today?
        Сегодня первое ___. (март) | марта | март;марте | Today is the first of March.
      `,
    }),
    L('14-4', '🎂', 'Birthday party', 'Invite, wish and celebrate', {
      tips: [
        T(
          'С днём рождения!',
          `<p><b>С днём рождения!</b> — Happy birthday! <b>Поздравляю!</b> — Congratulations!</p>
          <p>Inviting: <b>Приглашаю тебя на день рождения</b> (на + accusative). Wishing: <b>Желаю тебе счастья и здоровья!</b></p>`,
        ),
        T('Verbs', conjTableRu(PRIGLASHAT, POZDRAVLYAT)),
      ],
      words: `
        С днём рождения! | Happy birthday! | 🥳
        Поздравляю! | Congratulations! | 🎉
        подарок | present; gift | 🎁
        торт | cake | 🎂
        свечи | candles | 🕯️
        гости | guests | 👥
        приглашать | to invite | ✉️
        праздник | holiday; celebration; party | 🎊
      `,
      conj: [PRIGLASHAT, POZDRAVLYAT],
      sentences: `
        Приглашаю тебя на день рождения! | I invite you to my birthday party!;I'm inviting you to my birthday!
        С днём рождения! Это подарок для тебя. | Happy birthday! This is a present for you.
        На торте двадцать свечей. | There are twenty candles on the cake.
        Гости приходят в семь часов. | The guests are coming at seven o'clock.
        Поздравляю! Желаю счастья! | Congratulations! I wish you happiness!
      `,
      fills: `
        Я ___ тебя на праздник. | приглашаю | приглашает;приглашают | I’m inviting you to the party.
        Мы ___ тебя с днём рождения! | поздравляем | поздравляю;поздравляют | We wish you a happy birthday!
        С днём ___! | рождения | рождение;праздник | Happy birthday!
        Это ___ для тебя. | подарок | торт;гости | This is a present for you.
      `,
      dialogues: [
        D('An invitation', `
          Лиза: Пабло, в субботу у меня день рождения. Приглашаю тебя! | Pablo, on Saturday it’s my birthday. I’m inviting you!
          ?Вы: Спасибо! С удовольствием! Во сколько? | Thanks! With pleasure! What time? # Спасибо, я приглашаю. # С днём рождения, суббота.
          Лиза: В семь часов. | At seven o’clock.
          ?Вы: Отлично! Что тебе подарить? | Great! What should I get you? # Отлично, подарок мне! # Семь часов торт.
        `),
      ],
    }),
    L('14-5', '🧺', 'At the market', 'A full shopping conversation', {
      tips: [
        T(
          'Market phrases',
          `<p><b>Почём…?</b> — colloquial “how much (per kilo)?”. <b>Взвесьте, пожалуйста…</b> — please weigh… <b>Это всё.</b> — That’s all. <b>Сдачи не надо.</b> — Keep the change.</p>`,
        ),
      ],
      words: `
        Почём? | How much (per kilo)?;How much? | 🏷️
        Взвесьте, пожалуйста. | Please weigh it.;Weigh it, please. | ⚖️
        Это всё. | That's all.;That is all. | ✅
        Что ещё? | Anything else?;What else? | ➕
        сдача | change (money) | 🪙
        наличными | in cash; cash | 💵
        картой | by card | 💳
      `,
      sentences: `
        Почём помидоры? — Двести рублей килограмм. | How much are the tomatoes? — Two hundred roubles a kilo.
        Взвесьте, пожалуйста, два килограмма картошки. | Please weigh two kilos of potatoes.
        Что ещё? — Это всё, спасибо. | Anything else? — That's all, thank you.
        Можно картой? — Нет, только наличными. | Can I pay by card? — No, cash only.
        Вот ваша сдача. | Here is your change.;Here's your change.
      `,
      fills: `
        ___ яблоки? — Сто рублей. | Почём | Сколько;Как | How much are the apples? — A hundred roubles.
        Это ___, спасибо. | всё | все;весь | That’s all, thank you.
        Можно заплатить ___? | картой | карта;карту | Can I pay by card?
      `,
      dialogues: [
        D('At the market', `
          Продавщица: Здравствуйте! Что вам? | Hello! What can I get you?
          ?Вы: Почём клубника? | How much are the strawberries? # Сколько клубника есть? # Клубника почему?
          Продавщица: Четыреста рублей килограмм. | Four hundred roubles a kilo.
          ?Вы: Взвесьте, пожалуйста, килограмм. И два лимона. | Please weigh a kilo. And two lemons. # Взвесьте килограмма лимон. # Я весы, пожалуйста.
          Продавщица: Что ещё? | Anything else?
          ?Вы: Это всё. Можно картой? | That’s all. Can I pay by card? # Это все. Картой можно нет. # Ещё всё, наличными картой.
          Продавщица: Можно. С вас четыреста пятьдесят рублей. | Yes. That’s four hundred and fifty roubles.
        `),
      ],
    }),
  ],
  story: R(
    'День рождения Лизы',
    `
      Пятого мая у Лизы день рождения. | On the fifth of May it is Liza’s birthday.
      Она приглашает друзей в субботу в семь часов. | She invites her friends for Saturday at seven o’clock.
      Утром Лиза идёт на рынок. | In the morning Liza goes to the market.
      Она покупает килограмм клубники, бутылку сока и торт. | She buys a kilo of strawberries, a bottle of juice and a cake.
      Вечером приходят гости: Пабло, Максим и Оля. | In the evening the guests come: Pablo, Maxim and Olya.
      Пабло дарит ей книгу. Все поздравляют Лизу: «С днём рождения!» | Pablo gives her a book. Everyone says to Liza: “Happy birthday!”
    `,
    `
      + День рождения Лизы пятого мая. | Liza’s birthday is on the fifth of May.
      - Гости приходят в шесть часов. | The guests come at six o’clock.
      + Лиза покупает клубнику на рынке. | Liza buys strawberries at the market.
      - Пабло дарит Лизе цветы. | Pablo gives Liza flowers.
    `,
  ),
};

export const ru3 = [u10, u11, u12, u13, u14];
