import type { Unit } from '../types';
import { C, D, L, R, T, conjTable, table } from './dsl';

const KOCHAC = C('kochać', 'to love', 'kocham, kochasz, kocha, kochamy, kochacie, kochają');
const KUPOWAC = C('kupować', 'to buy', 'kupuję, kupujesz, kupuje, kupujemy, kupujecie, kupują');
const PIC = C('pić', 'to drink', 'piję, pijesz, pije, pijemy, pijecie, piją');
const WOLEC = C('woleć', 'to prefer', 'wolę, wolisz, woli, wolimy, wolicie, wolą');
const POTRZEBOWAC = C('potrzebować', 'to need', 'potrzebuję, potrzebujesz, potrzebuje, potrzebujemy, potrzebujecie, potrzebują');
const BAC = C('bać się', 'to be afraid', 'boję się, boisz się, boi się, boimy się, boicie się, boją się');
const PIEC = C('piec', 'to bake', 'piekę, pieczesz, piecze, pieczemy, pieczecie, pieką');

// ============================================================ UNIT 10
const u10: Unit = {
  n: 10,
  pl: 'To jest moja rodzina',
  en: 'My family',
  color: '#a560e8',
  icon: '👨‍👩‍👧',
  tools: ['bignumbers'],
  can: [
    'Name family members and describe them',
    'Use big numbers and say your age: rok / lata / lat',
    'Use the accusative: Mam brata i siostrę',
  ],
  lessons: [
    L('10-1', '👨‍👩‍👧', 'Family members', 'Name the people in your family', {
      words: `
        rodzina | family | 👨‍👩‍👧
        mama;matka | mum;mom;mother | 👩
        tata;ojciec | dad;father | 👨
        siostra | sister | 👧
        brat | brother | 👦
        babcia | grandma;grandmother | 👵
        dziadek | grandpa;grandfather | 👴
        córka | daughter | 👧
        syn | son | 👦
        żona | wife | 👰
        mąż | husband | 🤵
        rodzice | parents | 👫
        dzieci | children;kids | 🧒
      `,
      sentences: `
        To jest moja rodzina. | This is my family.
        To są moi rodzice. | These are my parents.
        Moja siostra ma na imię Ola. | My sister's name is Ola.
        Mój dziadek jest bardzo miły. | My grandfather is very nice.;My grandpa is very kind.
        Czy masz dzieci? | Do you have children?;Have you got children?
      `,
      fills: `
        Mama mojej mamy to moja ___. | babcia | ciocia;siostra | My mum’s mum is my grandma.
        Syn moich rodziców to mój ___. | brat | dziadek;mąż | My parents’ son is my brother.
        To jest ___ mąż. (my) | mój | moja;moje | This is my husband.
        To jest ___ żona. (my) | moja | mój;moje | This is my wife.
      `,
    }),
    L('10-2', '🎂', 'Big numbers & age', 'Hundreds, thousands — and how old you are', {
      tips: [
        T(
          'Ile masz lat? — rok, lata or lat?',
          `${table(['number', 'word', 'example'], [
            ['1', '<b>rok</b>', 'Mam rok.'],
            ['2, 3, 4 · 22, 23, 24 · 32…', '<b>lata</b>', 'Mam dwadzieścia dwa lata.'],
            ['5–21 · 25–31 · 35…', '<b>lat</b>', 'Mam dwadzieścia lat. Mam dwanaście lat.'],
          ])}
          <p>The rule: if the number <b>ends in 2, 3 or 4</b> (but not 12, 13, 14) → <b>lata</b>; otherwise → <b>lat</b>. The same rule works for money (złote / złotych) — you’ll see it soon!</p>
          ${table(['', ''], [
            ['200 dwieście', '300 trzysta'],
            ['400 czterysta', '500 pięćset'],
            ['1000 tysiąc', '2000 dwa tysiące'],
            ['5000 pięć tysięcy', '1 000 000 milion'],
          ])}`,
        ),
      ],
      words: `
        Ile masz lat? | How old are you? | 🎂
        rok | year;one year | 1️⃣
        lata | years (2–4) | 2️⃣
        lat | years (5+) | 5️⃣
        dwieście | two hundred | 💯
        pięćset | five hundred | 💯
        tysiąc | thousand;one thousand | 🔢
        milion | million;one million | 💰
      `,
      sentences: `
        Ile masz lat? — Mam dwadzieścia trzy lata. | How old are you? — I am twenty-three.;How old are you? — I am twenty-three years old.
        Mój brat ma dwadzieścia pięć lat. | My brother is twenty-five.;My brother is twenty-five years old.
        Ile lat ma twoja babcia? — Osiemdziesiąt dwa lata. | How old is your grandma? — Eighty-two.;How old is your grandmother? — Eighty-two years old.
        Mój dziadek ma sto lat! | My grandfather is a hundred years old!;My grandpa is one hundred!
      `,
      fills: `
        Mam dwadzieścia cztery ___. | lata | lat;rok | I’m 24.
        Mam trzydzieści ___. | lat | lata;rok | I’m 30.
        Ona ma dwanaście ___. | lat | lata;rok | She’s 12.
        Moja córka ma jeden ___. | rok | lata;lat | My daughter is one.
        Mama ma czterdzieści trzy ___. | lata | lat;roku | Mum is 43.
      `,
    }),
    L('10-3', '🐱', 'Accusative: Mam brata', 'Use the accusative after mieć, kochać, znać…', {
      tips: [
        T(
          'Biernik (accusative) — the “object” case',
          `<p>After verbs like <b>mieć, kochać, znać, lubić, odwiedzać</b> the object changes:</p>
          ${table(['', 'nominative', 'accusative'], [
            ['♀ -a → -ę', 'siostra, mama, dobra kawa', 'siostr<b>ę</b>, mam<b>ę</b>, dobr<b>ą</b> kaw<b>ę</b>'],
            ['♂ living → -a', 'brat, kot, pies, dobry kolega', 'brat<b>a</b>, kot<b>a</b>, ps<b>a</b>, dobr<b>ego</b> koleg<b>ę</b>'],
            ['♂ things', 'dom, telefon', 'dom, telefon (no change)'],
            ['⚪ neuter', 'dziecko, okno', 'dziecko, okno (no change)'],
          ])}
          <p>Pronouns: <b>mnie, cię, go, ją, nas, was, ich</b> — <i>Kocham cię!</i> (I love you!) · <i>Znam go.</i> (I know him.)</p>
          ${conjTable(KOCHAC)}`,
        ),
      ],
      words: `
        kot | cat | 🐱
        pies | dog | 🐶
        mam brata | I have a brother | 👦
        mam siostrę | I have a sister | 👧
        kochać | to love | ❤️
        odwiedzać | to visit | 🚪
        Kocham cię. | I love you. | 💕
        go | him;it | 👨
        ją | her;it | 👩
      `,
      conj: [KOCHAC],
      sentences: `
        Mam brata i siostrę. | I have a brother and a sister.
        Mam psa, ale nie mam kota. | I have a dog, but I don't have a cat.
        Kocham moją mamę. | I love my mum.;I love my mother.;I love my mom.
        W niedzielę odwiedzam babcię. | On Sunday I visit grandma.;On Sunday I visit my grandmother.
        Znasz Marka? — Tak, znam go. | Do you know Marek? — Yes, I know him.
      `,
      fills: `
        Mam ___. (siostra) | siostrę | siostra;siostry | I have a sister.
        Mam ___. (brat) | brata | brat;bratem | I have a brother.
        Mam ___. (kot) | kota | kot;kotem | I have a cat.
        Mam nowy ___. (telefon) | telefon | telefonu;telefona | I have a new phone.
        Kocham ___. (mama) | mamę | mama;mamą | I love my mum.
        Znasz Annę? — Tak, znam ___. | ją | go;ich | Do you know Anna? — Yes, I know her.
      `,
    }),
    L('10-4', '👓', 'Describing family', 'Looks, age and job', {
      words: `
        Jak wygląda? | What does he look like?;What does she look like? | 👀
        włosy | hair | 💇
        długie | long | 📏
        krótkie | short | ✂️
        ciemne | dark | 🌑
        oczy | eyes | 👀
        nosić okulary | to wear glasses | 👓
        broda | beard | 🧔
        Jaki ma zawód? | What is his job?;What does he do?;What is her job? | 💼
      `,
      sentences: `
        Moja siostra ma długie, ciemne włosy. | My sister has long, dark hair.
        Mój tata nosi okulary i ma brodę. | My dad wears glasses and has a beard.
        Babcia ma niebieskie oczy. | Grandma has blue eyes.;My grandmother has blue eyes.
        Jak wygląda twój brat? — Jest wysoki i ma krótkie włosy. | What does your brother look like? — He is tall and has short hair.
        Jaki zawód ma twoja mama? — Jest lekarką. | What is your mum's job? — She is a doctor.
      `,
      fills: `
        On ma krótkie ___. | włosy | oczy;broda | He has short hair.
        Ona ___ okulary. | nosi | nosisz;ma się | She wears glasses.
        Mój dziadek ma długą ___. | brodę | broda;brody | My grandpa has a long beard.
      `,
      dialogues: [
        D('Family photo', `
          Kasia: Kto to jest? | Who is this?
          ?Ty: To jest mój brat. Ma dwadzieścia pięć lat. | This is my brother. He is 25. # To jest moja brat. Ma dwadzieścia pięć lata. # To jest mój brat. Jest dwadzieścia pięć.
          Kasia: Jaki ma zawód? | What does he do?
          ?Ty: Jest inżynierem. Pracuje w Warszawie. | He’s an engineer. He works in Warsaw. # Jest inżynier. Pracuję w Warszawa. # Ma inżyniera.
          Kasia: A kto to jest? | And who is this?
          ?Ty: To moja babcia. Kocham ją! | That’s my grandma. I love her! # To mój babcia. Kocham go! # To moja babcia. Kocham babcia!
        `),
      ],
    }),
  ],
  story: R(
    'Rodzina Kowalskich',
    `
      To jest rodzina Kowalskich. | This is the Kowalski family.
      Pan Adam ma czterdzieści osiem lat i jest lekarzem. | Mr Adam is forty-eight and is a doctor.
      Jego żona, pani Ewa, ma czterdzieści dwa lata. Jest nauczycielką. | His wife, Mrs Ewa, is forty-two. She is a teacher.
      Mają syna i córkę. | They have a son and a daughter.
      Syn, Kuba, ma dwanaście lat i ma psa. | Their son, Kuba, is twelve and has a dog.
      Córka, Zosia, ma długie włosy i nosi okulary. | Their daughter, Zosia, has long hair and wears glasses.
    `,
    `
      + Pan Adam jest lekarzem. | Mr Adam is a doctor.
      - Pani Ewa ma czterdzieści osiem lat. | Mrs Ewa is forty-eight.
      + Kowalscy mają dwoje dzieci. | The Kowalskis have two children.
      - Kuba ma kota. | Kuba has a cat.
    `,
  ),
};

// ============================================================ UNIT 11
const u11: Unit = {
  n: 11,
  pl: 'Lubię owoce',
  en: 'Food & shopping',
  color: '#58cc02',
  icon: '🍎',
  tools: [],
  can: [
    'Name fruit, vegetables and basic products',
    'Say what you like and buy: Lubię banany, kupuję chleb',
    'Ask about prices: Ile kosztuje? — złoty / złote / złotych',
    'Order a pizza and talk about meals',
  ],
  lessons: [
    L('11-1', '🍎', 'Fruit', 'Name your favourite fruit', {
      words: `
        owoce | fruit;fruits | 🧺
        jabłko | apple | 🍎
        banan | banana | 🍌
        gruszka | pear | 🍐
        truskawka | strawberry | 🍓
        śliwka | plum | 🟣
        cytryna | lemon | 🍋
        pomarańcza | orange | 🍊
        winogrono | grape | 🍇
        arbuz | watermelon | 🍉
        wiśnia | cherry;sour cherry | 🍒
      `,
      sentences: `
        Moje ulubione owoce to truskawki i banany. | My favourite fruits are strawberries and bananas.;My favorite fruits are strawberries and bananas.
        Lubię jabłka, ale wolę gruszki. | I like apples, but I prefer pears.
        Latem jem dużo arbuzów. | In summer I eat a lot of watermelons.;In summer I eat lots of watermelon.
        Czy lubisz cytryny? | Do you like lemons?
      `,
      fills: `
        jedno jabłko → dwa ___ | jabłka | jabłki;jabłek | one apple → two apples
        jeden banan → trzy ___ | banany | banani;banane | one banana → three bananas
        jedna truskawka → cztery ___ | truskawki | truskawky;truskawke | one strawberry → four strawberries
      `,
    }),
    L('11-2', '🥕', 'Vegetables', 'Name vegetables', {
      words: `
        warzywa | vegetables;veg | 🥗
        ziemniak | potato | 🥔
        pomidor | tomato | 🍅
        ogórek | cucumber | 🥒
        marchewka | carrot | 🥕
        cebula | onion | 🧅
        czosnek | garlic | 🧄
        papryka | pepper;bell pepper | 🫑
        kapusta | cabbage | 🥬
        grzyby | mushrooms | 🍄
        kukurydza | corn;sweetcorn | 🌽
      `,
      sentences: `
        Kupuję pomidory, ogórki i cebulę. | I am buying tomatoes, cucumbers and an onion.;I buy tomatoes, cucumbers and onion.
        Polacy jedzą dużo ziemniaków. | Poles eat a lot of potatoes.
        Nie lubię czosnku. | I don't like garlic.
        Marchewki są zdrowe. | Carrots are healthy.
      `,
      fills: `
        Lubię ___. (pomidory) | pomidory | pomidorów;pomidorach | I like tomatoes.
        Kupuję ___. (cebula) | cebulę | cebula;cebuli | I’m buying an onion.
        Te ogórki ___ świeże. | są | jest;jesteś | These cucumbers are fresh.
      `,
    }),
    L('11-3', '🥛', 'Bread, dairy, drinks & meat', 'More food words — and plurals that stay the same', {
      tips: [
        T(
          'Plural = accusative (for things)',
          `<p>For things and animals, the plural accusative is the same as the plural nominative. So once you know the plural, you can say what you like, buy, eat or order:</p>
          <p><b>To są banany.</b> → <b>Lubię banany.</b> · <b>To są kanapki.</b> → <b>Jem kanapki.</b> · <b>To są lody.</b> → <b>Zamawiam lody.</b></p>
          <p>Feminine singular still changes <b>-a → -ę</b>: <b>Poproszę kawę, wodę, bułkę.</b></p>
          ${conjTable(PIC, WOLEC)}`,
        ),
      ],
      words: `
        chleb | bread | 🍞
        bułka | bread roll;roll;bun | 🥖
        masło | butter | 🧈
        ser | cheese | 🧀
        jajko | egg | 🥚
        mleko | milk | 🥛
        woda | water | 💧
        sok | juice | 🧃
        kawa | coffee | ☕
        herbata | tea | 🍵
        kurczak | chicken | 🍗
        ryba | fish | 🐟
      `,
      conj: [PIC, WOLEC],
      sentences: `
        Na śniadanie jem chleb z masłem i ser. | For breakfast I eat bread with butter and cheese.
        Wolisz kawę czy herbatę? | Do you prefer coffee or tea?;Would you prefer coffee or tea?
        Poproszę wodę i sok. | Water and juice, please.;I'd like water and juice, please.
        Rano piję mleko. | In the morning I drink milk.
        Nie jem mięsa, ale jem ryby. | I don't eat meat, but I eat fish.
      `,
      fills: `
        Poproszę ___. (kawa) | kawę | kawa;kawy | A coffee, please.
        Piję ___. (herbata) | herbatę | herbata;herbatą | I drink tea.
        On ___ herbatę. (woleć) | woli | wolę;wolisz | He prefers tea.
        Oni ___ dużo wody. (pić) | piją | pije;pijecie | They drink a lot of water.
        Jem ___. (bułka) | bułkę | bułka;bułki | I’m eating a roll.
      `,
    }),
    L('11-4', '💸', 'Shops & prices', 'Ile kosztuje? — złoty, złote, złotych', {
      tips: [
        T(
          'Money follows the age rule',
          `${table(['number', 'złoty (PLN)', 'grosz (1/100)'], [
            ['1', '<b>złoty</b>', '<b>grosz</b>'],
            ['2–4, 22–24…', '<b>złote</b>', '<b>grosze</b>'],
            ['5–21, 25–31…', '<b>złotych</b>', '<b>groszy</b>'],
          ])}
          <p><b>Ile kosztuje</b> chleb? (one thing) — <b>Ile kosztują</b> jabłka? (more than one)</p>
          <p>Shops: <b>piekarnia</b> (bakery) · <b>warzywniak</b> (greengrocer) · <b>sklep spożywczy</b> (grocery) · <b>apteka</b> (pharmacy).</p>`,
        ),
      ],
      words: `
        Ile kosztuje…? | How much is…?;How much does it cost? | 💸
        Ile kosztują…? | How much are…?;How much do they cost? | 💰
        złoty | zloty | 🪙
        złote | zlotys (2–4) | 🪙
        złotych | zlotys (5+) | 💵
        sklep | shop;store | 🏪
        piekarnia | bakery | 🥐
        warzywniak | greengrocer;vegetable shop | 🥬
        kupować | to buy | 🛒
        drogi | expensive | 💎
      `,
      conj: [KUPOWAC],
      sentences: `
        Ile kosztuje ten chleb? — Pięć złotych. | How much is this bread? — Five zlotys.;How much does this bread cost? — Five zloty.
        Ile kosztują pomidory? — Osiem złotych za kilogram. | How much are the tomatoes? — Eight zlotys per kilo.;How much do tomatoes cost? — Eight zloty a kilogram.
        Ta kawa kosztuje dwadzieścia dwa złote. | This coffee costs twenty-two zlotys.
        Kupuję bułki w piekarni. | I buy rolls at the bakery.
        Gdzie jest sklep spożywczy? | Where is the grocery shop?;Where is the grocery store?
      `,
      fills: `
        Ile ___ ten ser? | kosztuje | kosztują;kosztujesz | How much is this cheese?
        Ile ___ te jabłka? | kosztują | kosztuje;kosztujemy | How much are these apples?
        To kosztuje trzy ___. | złote | złotych;złoty | It costs three zlotys.
        To kosztuje dziesięć ___. | złotych | złote;złoty | It costs ten zlotys.
        To kosztuje jeden ___. | złoty | złote;złotych | It costs one zloty.
      `,
    }),
    L('11-5', '🍕', 'Meals & ordering pizza', 'Breakfast, lunch, dinner — and a phone order', {
      tips: [
        T(
          'Polish meal times',
          `<p>🥣 <b>śniadanie</b> — breakfast · 🥪 <b>drugie śniadanie</b> — a snack at school/work · 🍲 <b>obiad</b> — the main hot meal (often 2–5 pm!) · 🥗 <b>kolacja</b> — supper.</p>
          <p><b>Co jesz na śniadanie?</b> = What do you eat <i>for</i> breakfast? (<b>na</b> + meal)</p>`,
        ),
      ],
      words: `
        śniadanie | breakfast | 🥣
        obiad | lunch;dinner;main meal | 🍲
        kolacja | supper;dinner;evening meal | 🥗
        kanapka | sandwich | 🥪
        zupa | soup | 🍜
        pizza | pizza | 🍕
        zamawiać | to order | 📞
        poproszę | I'd like…;… please;can I have | 🙏
      `,
      sentences: `
        Na śniadanie jem kanapki. | For breakfast I eat sandwiches.;I eat sandwiches for breakfast.
        Na obiad jest zupa. | For lunch there is soup.;There is soup for dinner.
        Często zamawiam pizzę. | I often order pizza.
        Poproszę dużą pizzę z grzybami. | A large pizza with mushrooms, please.;I'd like a large pizza with mushrooms, please.
        Co jesz na kolację? | What do you eat for supper?;What do you have for dinner?
      `,
      fills: `
        Na ___ jem jajka. | śniadanie | śniadaniu;śniadania | For breakfast I eat eggs.
        Zamawiam ___. (pizza) | pizzę | pizza;pizzy | I’m ordering a pizza.
        ___ dużą kawę. | Poproszę | Proszę się;Zamawia | A large coffee, please.
      `,
      dialogues: [
        D('Ordering pizza', `
          Pizzeria: Pizzeria Roma, dzień dobry! | Pizzeria Roma, hello!
          ?Ty: Dzień dobry, chcę zamówić pizzę. | Hello, I want to order a pizza. # Dobranoc, jem pizza. # Cześć, pizzeria!
          Pizzeria: Jaką pizzę? | Which pizza?
          ?Ty: Poproszę dużą pizzę z grzybami i serem. | A large pizza with mushrooms and cheese, please. # Poproszę duża pizza z grzyby. # Proszę pizzy duży.
          Pizzeria: Coś do picia? | Something to drink?
          ?Ty: Tak, poproszę sok pomarańczowy. Ile płacę? | Yes, an orange juice please. How much do I pay? # Tak, piję. Ile kosztuję? # Nie, dziękuję, poproszę.
          Pizzeria: Pięćdziesiąt dwa złote. | Fifty-two zlotys.
        `),
      ],
    }),
  ],
  story: R(
    'Na targu',
    `
      W sobotę rano Gloria idzie na targ. | On Saturday morning Gloria goes to the market.
      Kupuje jabłka, truskawki i pomidory. | She buys apples, strawberries and tomatoes.
      Truskawki kosztują dwanaście złotych za kilogram. | Strawberries cost twelve zlotys per kilo.
      Potem idzie do piekarni i kupuje chleb i bułki. | Then she goes to the bakery and buys bread and rolls.
      Na śniadanie je bułkę z masłem i pije kawę z mlekiem. | For breakfast she eats a roll with butter and drinks coffee with milk.
    `,
    `
      + Gloria kupuje truskawki. | Gloria buys strawberries.
      - Truskawki kosztują dwa złote. | Strawberries cost two zlotys.
      + Gloria kupuje chleb w piekarni. | Gloria buys bread at the bakery.
      - Gloria pije herbatę na śniadanie. | Gloria drinks tea for breakfast.
    `,
  ),
};

// ============================================================ UNIT 12
const u12: Unit = {
  n: 12,
  pl: 'Nie lubię szpinaku',
  en: 'At the restaurant · the genitive',
  color: '#1cb0f6',
  icon: '🍽️',
  tools: [],
  can: [
    'Name tableware and describe how food tastes',
    'Use the genitive after negation: Nie jem mięsa',
    'Order a meal in a restaurant and ask for the bill',
    'Say “with” and “without”: kawa z mlekiem, herbata bez cukru',
  ],
  lessons: [
    L('12-1', '🍴', 'Plates & cutlery', 'Name things on the table', {
      words: `
        talerz | plate | 🍽️
        widelec | fork | 🍴
        nóż | knife | 🔪
        łyżka | spoon | 🥄
        łyżeczka | teaspoon | 🥄
        szklanka | glass | 🥛
        filiżanka | cup | ☕
        miska | bowl | 🥣
        serwetka | napkin | 🧻
        kieliszek | wine glass;glass (for wine) | 🍷
      `,
      sentences: `
        Proszę talerz i widelec. | A plate and a fork, please.
        Jem zupę łyżką. | I eat soup with a spoon.
        Czy mogę prosić szklankę wody? | Can I have a glass of water?;May I ask for a glass of water?
        Na stole jest nóż, widelec i serwetka. | On the table there is a knife, a fork and a napkin.;There is a knife, a fork and a napkin on the table.
      `,
      fills: `
        Herbatę piję ze ___. | szklanki | talerza;widelca | I drink tea from a glass.
        Kawę piję z ___. | filiżanki | noża;łyżki | I drink coffee from a cup.
        Zupę jem ___. | łyżką | nożem;szklanką | I eat soup with a spoon.
      `,
    }),
    L('12-2', '😋', 'How does it taste?', 'Sweet, salty, spicy, delicious', {
      words: `
        słodki | sweet | 🍬
        słony | salty | 🧂
        kwaśny | sour | 🍋
        gorzki | bitter | ☕
        ostry;pikantny | spicy;hot | 🌶️
        smaczny | tasty | 😋
        pyszny | delicious | 🤤
        tłusty | fatty;greasy;oily | 🍟
        świeży | fresh | 🌿
        gorący | hot | 🔥
        zimny | cold | 🧊
      `,
      sentences: `
        Ta zupa jest bardzo smaczna! | This soup is very tasty!
        Cytryna jest kwaśna. | Lemon is sour.;The lemon is sour.
        Ta pizza jest za ostra. | This pizza is too spicy.;This pizza is too hot.
        Lubię słodkie ciasto i gorzką kawę. | I like sweet cake and bitter coffee.
        Czy ta ryba jest świeża? | Is this fish fresh?
      `,
      fills: `
        Ta czekolada jest ___. (słodki) | słodka | słodki;słodkie | This chocolate is sweet.
        Ten ser jest ___. (słony) | słony | słona;słone | This cheese is salty.
        To ciasto jest ___! (pyszny) | pyszne | pyszna;pyszny | This cake is delicious!
      `,
    }),
    L('12-3', '🚫', 'Nie lubię szpinaku', 'The genitive after negation', {
      tips: [
        T(
          'Negation → genitive (dopełniacz)',
          `<p>When you <b>negate</b> a verb that normally takes the accusative, the object goes into the <b>genitive</b>:</p>
          <p><b>Lubię kawę.</b> → <b>Nie lubię kaw<u>y</u>.</b> · <b>Jem mięso.</b> → <b>Nie jem mięs<u>a</u>.</b> · <b>Mam czas.</b> → <b>Nie mam czas<u>u</u>.</b></p>
          ${table(['gender', 'genitive ending', 'examples'], [
            ['♀', '<b>-y / -i</b>', 'kawy, herbaty, wody, ryby, czekolady, książki'],
            ['⚪', '<b>-a</b>', 'mięsa, mleka, piwa, wina'],
            ['♂ (people, animals, many things)', '<b>-a</b>', 'brata, psa, sera, chleba'],
            ['♂ (many things, abstract)', '<b>-u</b>', 'szpinaku, soku, cukru, czasu'],
          ])}
          <p>Also after <b>szukać</b> (look for) and <b>potrzebować</b> (need): <b>Szukam pracy. Potrzebuję pomocy.</b></p>
          ${conjTable(POTRZEBOWAC)}`,
        ),
      ],
      words: `
        szpinak | spinach | 🥬
        mięso | meat | 🥩
        nie lubię szpinaku | I don't like spinach | 🙅
        nie jem mięsa | I don't eat meat | 🥦
        nie piję kawy | I don't drink coffee | 🚫
        nie mam czasu | I don't have time;I have no time | ⏳
        szukać | to look for;to search | 🔍
        potrzebować | to need | 🆘
      `,
      conj: [POTRZEBOWAC],
      sentences: `
        Nie lubię szpinaku. | I don't like spinach.
        Jestem wegetarianką, nie jem mięsa. | I am a vegetarian, I don't eat meat.
        Nie piję kawy wieczorem. | I don't drink coffee in the evening.
        Szukam dobrej restauracji. | I am looking for a good restaurant.
        Przepraszam, nie mam czasu. | Sorry, I don't have time.;Sorry, I have no time.
      `,
      fills: `
        Nie lubię ___. (herbata) | herbaty | herbatę;herbata | I don’t like tea.
        Nie piję ___. (mleko) | mleka | mleko;mlekiem | I don’t drink milk.
        Nie jem ___. (ser) | sera | ser;serem | I don’t eat cheese.
        Nie mam ___. (brat) | brata | brat;bratem | I don’t have a brother.
        Szukam ___. (praca) | pracy | praca;pracę | I’m looking for a job.
        Lubię ___, ale nie lubię herbaty. (kawa) | kawę | kawy;kawa | I like coffee, but not tea.
      `,
    }),
    L('12-4', '🧾', 'At the restaurant', 'Order food and pay', {
      tips: [
        T(
          'z + instrumental · bez + genitive',
          `<p><b>z</b> (with) + instrumental: kawa <b>z mlekiem</b>, herbata <b>z cytryną</b>, pierogi <b>z mięsem</b>.</p>
          <p><b>bez</b> (without) + genitive: herbata <b>bez cukru</b>, pizza <b>bez sera</b>, kawa <b>bez mleka</b>.</p>
          <p>Before eating, Poles say <b>Smacznego!</b> (Enjoy your meal!)</p>`,
        ),
      ],
      words: `
        karta;menu | menu | 📜
        rachunek | bill;check | 🧾
        napiwek | tip | 💵
        danie główne | main course | 🍛
        deser | dessert | 🍰
        z mlekiem | with milk | 🥛
        bez cukru | without sugar;no sugar | 🚫
        Smacznego! | Enjoy your meal!;Bon appétit! | 😋
        Czy mogę zapłacić kartą? | Can I pay by card? | 💳
      `,
      sentences: `
        Poproszę kartę. | The menu, please.;Can I have the menu, please?
        Na danie główne poproszę kurczaka z ryżem. | For the main course I'd like chicken with rice, please.;For the main course, chicken with rice, please.
        Poproszę herbatę z cytryną, bez cukru. | Tea with lemon, without sugar, please.;I'd like tea with lemon and no sugar, please.
        Poproszę rachunek. | The bill, please.;The check, please.;Can I have the bill, please?
        Czy mogę zapłacić kartą? | Can I pay by card?
      `,
      fills: `
        Kawa z ___. (mleko) | mlekiem | mleka;mleko | Coffee with milk.
        Herbata bez ___. (cukier) | cukru | cukrem;cukier | Tea without sugar.
        Pizza bez ___. (ser) | sera | serem;ser | Pizza without cheese.
        Herbata z ___. (cytryna) | cytryną | cytryny;cytrynę | Tea with lemon.
      `,
      dialogues: [
        D('Dinner at a restaurant', `
          Kelner: Dobry wieczór! Co dla pana? | Good evening! What can I get you?
          ?Ty: Poproszę zupę pomidorową i pierogi. | Tomato soup and pierogi, please. # Proszę zupa i pierogami. # Nie lubię zupy pomidorowa.
          Kelner: Coś do picia? | Something to drink?
          ?Ty: Herbatę z cytryną, bez cukru. | Tea with lemon, without sugar. # Herbata z cytryna, bez cukier. # Herbatę bez cytryną.
          Kelner: Proszę bardzo. Smacznego! | Here you are. Enjoy your meal!
          ?Ty: Dziękuję! Poproszę rachunek. Czy mogę zapłacić kartą? | Thank you! The bill, please. Can I pay by card? # Dziękuję, smacznego karta! # Rachunek płacę kartę?
          Kelner: Oczywiście. | Of course.
        `),
      ],
    }),
  ],
  story: R(
    'W restauracji',
    `
      Pedro i Gloria są w restauracji. | Pedro and Gloria are in a restaurant.
      Gloria jest wegetarianką, więc nie je mięsa. | Gloria is a vegetarian, so she doesn’t eat meat.
      Zamawia pierogi z serem i ziemniakami. | She orders pierogi with cheese and potatoes.
      Pedro nie lubi zupy, więc zamawia kurczaka z ryżem. | Pedro doesn’t like soup, so he orders chicken with rice.
      Na deser jedzą sernik i piją kawę z mlekiem. | For dessert they eat cheesecake and drink coffee with milk.
      Pedro płaci kartą i zostawia napiwek. | Pedro pays by card and leaves a tip.
    `,
    `
      - Gloria je kurczaka. | Gloria eats chicken.
      + Gloria nie je mięsa. | Gloria doesn’t eat meat.
      - Pedro zamawia zupę. | Pedro orders soup.
      + Pedro płaci kartą. | Pedro pays by card.
    `,
  ),
};

// ============================================================ UNIT 13
const u13: Unit = {
  n: 13,
  pl: 'Chcę schudnąć!',
  en: 'Healthy eating & recipes',
  color: '#ff9600',
  icon: '🥗',
  tools: [],
  can: [
    'Talk about healthy and unhealthy food',
    'Use quantities with the genitive plural: dużo warzyw, mało słodyczy',
    'Use verbs that need the genitive: unikać, bać się, słuchać',
    'Explain a simple recipe',
  ],
  lessons: [
    L('13-1', '🥗', 'Healthy or not?', 'Talk about diet', {
      words: `
        zdrowy | healthy | 💪
        niezdrowy | unhealthy | 🍔
        dieta | diet | 🥗
        wegetarianin | vegetarian (male);vegetarian | 🥦
        wegetarianka | vegetarian (female);vegetarian | 🥕
        cukier | sugar | 🍬
        słodycze | sweets;candy | 🍭
        schudnąć | to lose weight | ⚖️
        ćwiczyć | to exercise;to work out | 🏋️
        fast food | fast food | 🍟
      `,
      sentences: `
        Chcę schudnąć! | I want to lose weight!
        Warzywa są zdrowe, a fast food jest niezdrowy. | Vegetables are healthy, and fast food is unhealthy.;Vegetables are healthy, but fast food is unhealthy.
        Jestem na diecie. | I am on a diet.;I'm on a diet.
        Mój brat jest wegetarianinem. | My brother is a vegetarian.
        Codziennie ćwiczę. | I exercise every day.;I work out every day.
      `,
      fills: `
        Owoce są ___. (zdrowy) | zdrowe | zdrowy;zdrowa | Fruit is healthy.
        Ona jest ___. (wegetarianka) | wegetarianką | wegetarianka;wegetarianinem | She is a vegetarian.
        Chcę ___, więc jem mniej. | schudnąć | przytyć;ćwiczę | I want to lose weight, so I eat less.
      `,
    }),
    L('13-2', '⚖️', 'A lot, a little', 'dużo / mało + genitive plural', {
      tips: [
        T(
          'Quantity words + genitive',
          `<p><b>dużo</b> (a lot) · <b>mało</b> (little) · <b>trochę</b> (a bit) · <b>więcej</b> (more) · <b>mniej</b> (less) · <b>za dużo</b> (too much) — all take the <b>genitive</b>.</p>
          ${table(['plural', 'genitive plural'], [
            ['owoce, pomidory, ziemniaki', 'owoc<b>ów</b>, pomidor<b>ów</b>, ziemniak<b>ów</b>'],
            ['warzywa, jabłka, truskawki', 'warzyw, jabł<b>e</b>k, truskaw<b>e</b>k (ending drops!)'],
            ['słodycze', 'słodycz<b>y</b>'],
          ])}
          <p>Uncountable stuff uses the singular genitive: <b>dużo wody, trochę cukru, mało mięsa</b>.</p>`,
        ),
      ],
      words: `
        dużo | a lot;a lot of;lots;much;many | 📈
        mało | little;few;not much | 📉
        za dużo | too much;too many | ⚠️
        dużo warzyw | a lot of vegetables;lots of vegetables | 🥦
        dużo owoców | a lot of fruit;lots of fruit | 🍎
        mało słodyczy | few sweets;not many sweets | 🍬
        dużo wody | a lot of water;lots of water | 💧
        trochę cukru | a bit of sugar;a little sugar | 🍚
      `,
      sentences: `
        Jem dużo warzyw i owoców. | I eat a lot of vegetables and fruit.;I eat lots of vegetables and fruit.
        Piję dużo wody. | I drink a lot of water.;I drink lots of water.
        Jem za dużo słodyczy. | I eat too many sweets.;I eat too much candy.
        Musisz jeść mniej mięsa i więcej ryb. | You must eat less meat and more fish.;You have to eat less meat and more fish.
        Poproszę kawę i trochę cukru. | A coffee and a bit of sugar, please.;Coffee and a little sugar, please.
      `,
      fills: `
        Jem dużo ___. (owoce) | owoców | owoce;owocami | I eat a lot of fruit.
        Piję mało ___. (woda) | wody | woda;wodę | I drink little water.
        Kupuję dużo ___. (jabłka) | jabłek | jabłka;jabłków | I buy a lot of apples.
        Za dużo ___! (cukier) | cukru | cukier;cukrem | Too much sugar!
        Jem mało ___. (ziemniaki) | ziemniaków | ziemniaki;ziemniak | I eat few potatoes.
      `,
    }),
    L('13-3', '😨', 'Verbs with the genitive', 'unikać, bać się, słuchać, szukać, używać', {
      tips: [
        T(
          'Verbs that always want the genitive',
          `<p><b>unikać</b> (avoid) · <b>bać się</b> (be afraid of) · <b>słuchać</b> (listen to) · <b>szukać</b> (look for) · <b>potrzebować</b> (need) · <b>używać</b> (use)</p>
          <p><i>Unikam cukru. Boję się psów. Słucham muzyki. Używam soli.</i></p>
          ${conjTable(BAC)}`,
        ),
      ],
      words: `
        unikać | to avoid | 🙅
        bać się | to be afraid;to fear | 😨
        używać | to use | 🧰
        unikam cukru | I avoid sugar | 🚫
        boję się psów | I'm afraid of dogs;I am afraid of dogs | 🐕
        słucham muzyki | I listen to music;I'm listening to music | 🎧
        sól | salt | 🧂
        pomoc | help | 🆘
      `,
      conj: [BAC],
      sentences: `
        Unikam cukru i fast foodu. | I avoid sugar and fast food.
        Moja siostra boi się pająków. | My sister is afraid of spiders.
        Wieczorem słucham muzyki. | In the evening I listen to music.
        Nie używam soli. | I don't use salt.
        Potrzebuję pomocy! | I need help!
      `,
      fills: `
        Unikam ___. (mięso) | mięsa | mięso;mięsem | I avoid meat.
        On się ___ psów. (bać się) | boi | boję;boją | He’s afraid of dogs.
        Słucham ___. (radio) | radia | radio;radiem | I listen to the radio.
        Używam ___. (sól) | soli | sól;solą | I use salt.
      `,
    }),
    L('13-4', '👩‍🍳', 'My favourite recipe', 'Ingredients and cooking verbs', {
      tips: [
        T(
          'zupa z pomidorów = zupa pomidorowa',
          `<p><b>z</b> + genitive = “made from”: <b>zupa z pomidorów</b> (soup from tomatoes) = <b>zupa pomidorowa</b>; <b>dżem z truskawek</b> = <b>dżem truskawkowy</b>.</p>
          <p>Telling a recipe: <b>Najpierw</b> kroję cebulę, <b>potem</b> smażę ją na patelni, <b>na końcu</b> dodaję sól.</p>
          ${conjTable(PIEC)}`,
        ),
      ],
      words: `
        przepis | recipe | 📜
        składniki | ingredients | 🧺
        kroić | to cut;to chop;to slice | 🔪
        smażyć | to fry | 🍳
        piec | to bake | 🥧
        gotować | to cook;to boil | 🍲
        dodawać | to add | ➕
        mieszać | to mix;to stir | 🥄
        garnek | pot;saucepan | 🫕
        patelnia | frying pan;pan | 🍳
      `,
      sentences: `
        To jest przepis na zupę pomidorową. | This is a recipe for tomato soup.
        Najpierw kroję cebulę i czosnek. | First I chop the onion and garlic.;First I cut onion and garlic.
        Potem smażę cebulę na patelni. | Then I fry the onion in a frying pan.;Then I fry the onion in a pan.
        Dodaję sól i pieprz i mieszam. | I add salt and pepper and stir.;I add salt and pepper and mix.
        W niedzielę piekę ciasto. | On Sunday I bake a cake.
      `,
      fills: `
        Dżem z ___. (truskawki) | truskawek | truskawki;truskawkami | Strawberry jam.
        Zupa z ___. (pomidory) | pomidorów | pomidory;pomidorami | Tomato soup.
        Najpierw kroję cebulę, ___ ją smażę. | potem | najpierw;żeby | First I chop the onion, then I fry it.
        Ja ___ ciasto. (piec) | piekę | pieczę;piecze | I’m baking a cake.
      `,
    }),
  ],
  story: R(
    'Marek chce schudnąć',
    `
      Marek chce schudnąć. | Marek wants to lose weight.
      Wcześniej jadł dużo fast foodu i słodyczy. | Before, he ate a lot of fast food and sweets.
      Teraz unika cukru i pije dużo wody. | Now he avoids sugar and drinks a lot of water.
      Je dużo warzyw, owoców i ryb. | He eats a lot of vegetables, fruit and fish.
      Trzy razy w tygodniu ćwiczy na siłowni. | Three times a week he works out at the gym.
      Jego ulubiony przepis to zupa z pomidorów. | His favourite recipe is tomato soup.
    `,
    `
      + Marek unika cukru. | Marek avoids sugar.
      - Marek pije mało wody. | Marek drinks little water.
      + Marek ćwiczy trzy razy w tygodniu. | Marek exercises three times a week.
      - Marek je dużo słodyczy. | Marek eats a lot of sweets.
    `,
  ),
};

// ============================================================ UNIT 14
const u14: Unit = {
  n: 14,
  pl: 'Organizuję imprezę urodzinową',
  en: 'A birthday party: quantities & dates',
  color: '#ce82ff',
  icon: '🎉',
  tools: [],
  can: [
    'Use quantities and packaging: butelka wody, kilo jabłek',
    'Name the months and say dates: piątego maja',
    'Invite people to a party and give birthday wishes',
    'Do your shopping at a market stall',
  ],
  lessons: [
    L('14-1', '🛍️', 'Bottles, kilos & pieces', 'Packaging and quantities + genitive', {
      tips: [
        T(
          'Container + genitive',
          `<p>Just like <b>dużo</b>, containers and measures take the genitive:</p>
          <p><b>butelka</b> wod<b>y</b> · <b>puszka</b> col<b>i</b> · <b>paczka</b> herbat<b>y</b> · <b>słoik</b> dżem<b>u</b> · <b>kilogram</b> jabł<b>ek</b> · <b>litr</b> mlek<b>a</b> · <b>kawałek</b> ciast<b>a</b> · <b>tabliczka</b> czekolad<b>y</b></p>
          <p>Two of them: <b>dwie butelki</b>, <b>dwa kilogramy</b>. Five of them: <b>pięć butelek</b>.</p>`,
        ),
      ],
      words: `
        butelka wody | a bottle of water;bottle of water | 🍾
        puszka coli | a can of cola;can of coke | 🥫
        paczka herbaty | a pack of tea;packet of tea | 📦
        słoik dżemu | a jar of jam | 🫙
        kilogram jabłek | a kilo of apples;a kilogram of apples | ⚖️
        pół kilo sera | half a kilo of cheese | 🧀
        litr mleka | a litre of milk;a liter of milk | 🥛
        kawałek ciasta | a piece of cake | 🍰
        tabliczka czekolady | a bar of chocolate;chocolate bar | 🍫
      `,
      sentences: `
        Poproszę dwie butelki wody. | Two bottles of water, please.
        Kupuję kilogram jabłek i litr mleka. | I am buying a kilo of apples and a litre of milk.;I buy a kilogram of apples and a liter of milk.
        Czy chcesz kawałek ciasta? | Do you want a piece of cake?;Would you like a piece of cake?
        Na imprezę kupujemy pięć butelek soku. | For the party we are buying five bottles of juice.
      `,
      fills: `
        butelka ___ (woda) | wody | woda;wodę | a bottle of water
        litr ___ (mleko) | mleka | mleko;mlekiem | a litre of milk
        kilogram ___ (pomidory) | pomidorów | pomidory;pomidorach | a kilo of tomatoes
        tabliczka ___ (czekolada) | czekolady | czekolada;czekoladę | a bar of chocolate
        dwie ___ wody | butelki | butelka;butelek | two bottles of water
      `,
    }),
    L('14-2', '🗓️', 'Months', 'The twelve months of the year', {
      tips: [
        T(
          'Months with a story',
          `<p>Polish months come from nature, not Latin! 🌿</p>
          <p><b>luty</b> — “fierce” (cold) · <b>kwiecień</b> — flowers (kwiat) · <b>czerwiec</b> — red worms (czerwiec) · <b>lipiec</b> — linden (lipa) · <b>sierpień</b> — sickle (sierp) for harvest · <b>listopad</b> — leaves fall (liście padają)</p>
          <p>🧠 Linking a word to a vivid image (the “keyword method”) is one of the best-tested memory techniques.</p>
          <p>In a month: <b>w styczniu, w maju, w grudniu</b> (locative — learn as chunks).</p>`,
        ),
      ],
      words: `
        styczeń | January | ❄️
        luty | February | 🥶
        marzec | March | 🌱
        kwiecień | April | 🌷
        maj | May | 🌸
        czerwiec | June | ☀️
        lipiec | July | 🌳
        sierpień | August | 🌾
        wrzesień | September | 🍂
        październik | October | 🎃
        listopad | November | 🍁
        grudzień | December | 🎄
      `,
      sentences: `
        Mój ulubiony miesiąc to maj. | My favourite month is May.;My favorite month is May.
        W grudniu jest zimno. | In December it is cold.;It's cold in December.
        Wakacje są w lipcu i w sierpniu. | The summer holidays are in July and August.;Holidays are in July and August.
        Rok szkolny zaczyna się we wrześniu. | The school year starts in September.
      `,
      fills: `
        Po styczniu jest ___. | luty | marzec;grudzień | After January comes February.
        Po marcu jest ___. | kwiecień | maj;luty | After March comes April.
        Boże Narodzenie jest w ___. | grudniu | grudzień;listopadzie | Christmas is in December.
      `,
    }),
    L('14-3', '📆', 'Dates', 'Którego jest dzisiaj? — piątego maja', {
      tips: [
        T(
          'Dates use the genitive',
          `<p><b>Którego jest dzisiaj?</b> (What’s the date today?) — <b>Dzisiaj jest piątego maja.</b></p>
          <p>Day = ordinal in <b>-ego</b> + month in genitive:</p>
          ${table(['day', 'month (genitive)'], [
            ['pierwszego (1st)', 'stycznia, lutego, marca'],
            ['drugiego (2nd)', 'kwietnia, maja, czerwca'],
            ['trzeciego (3rd)', 'lipca, sierpnia, września'],
            ['piątego (5th) · dziesiątego (10th)', 'października, listopada, grudnia'],
            ['dwudziestego (20th)', ''],
          ])}
          <p><b>Kiedy masz urodziny?</b> — <b>Piętnastego marca.</b></p>`,
        ),
      ],
      words: `
        Którego jest dzisiaj? | What's the date today?;What is the date today? | 📆
        Kiedy masz urodziny? | When is your birthday? | 🎂
        pierwszego | on the first;the first | 1️⃣
        drugiego | on the second;the second | 2️⃣
        trzeciego | on the third;the third | 3️⃣
        piątego | on the fifth;the fifth | 5️⃣
        dziesiątego | on the tenth;the tenth | 🔟
        maja | of May;May | 🌸
        września | of September;September | 🍂
      `,
      sentences: `
        Dzisiaj jest piątego maja. | Today is the fifth of May.;Today is May fifth.
        Moje urodziny są dziesiątego września. | My birthday is on the tenth of September.;My birthday is on September tenth.
        Kiedy masz urodziny? — Trzeciego stycznia. | When is your birthday? — On the third of January.
        Impreza jest w sobotę, dziewiętnastego września. | The party is on Saturday, the nineteenth of September.
      `,
      fills: `
        Dzisiaj jest pierwszego ___. (maj) | maja | maj;maju | Today is the 1st of May.
        Urodziny mam drugiego ___. (luty) | lutego | luty;lutym | My birthday is on the 2nd of February.
        ___ jest dzisiaj? | Którego | Która;Kiedy | What’s the date today?
      `,
    }),
    L('14-4', '🎂', 'Birthday party', 'Invite, wish and celebrate', {
      tips: [
        T(
          'Polish birthday culture',
          `<p>🎶 Poles sing <b>„Sto lat!”</b> — “(may you live) a hundred years!”</p>
          <p>Wishes: <b>Wszystkiego najlepszego!</b> (All the best!) · <b>Życzę ci zdrowia i szczęścia!</b> (I wish you health and happiness! — <b>życzyć</b> + genitive).</p>
          <p>Inviting: <b>Zapraszam cię na imprezę urodzinową!</b></p>`,
        ),
      ],
      words: `
        urodziny | birthday | 🎂
        impreza | party | 🎉
        prezent | present;gift | 🎁
        tort | birthday cake;cake | 🎂
        goście | guests | 👥
        Zapraszam cię! | I invite you!;You're invited! | 💌
        Wszystkiego najlepszego! | All the best!;Happy birthday! | 🥳
        Sto lat! | Happy birthday!;A hundred years! | 🎶
        zdrowia i szczęścia | health and happiness | 🍀
      `,
      sentences: `
        Organizuję imprezę urodzinową. | I am organising a birthday party.;I'm organizing a birthday party.
        Zapraszam cię na urodziny w sobotę! | I invite you to my birthday on Saturday!;You're invited to my birthday on Saturday!
        Wszystkiego najlepszego! Mam dla ciebie prezent. | All the best! I have a present for you.;Happy birthday! I have a gift for you.
        Życzę ci zdrowia i szczęścia! | I wish you health and happiness!
        Ilu gości zapraszasz? | How many guests are you inviting?
      `,
      fills: `
        Życzę ci ___! (zdrowie) | zdrowia | zdrowie;zdrowiem | I wish you health!
        Zapraszam cię ___ imprezę. | na | do;w | I invite you to a party.
        Wszystkiego ___! | najlepszego | najlepszy;dobrego | All the best!
      `,
      dialogues: [
        D('An invitation', `
          Andrzej: Hej! Organizuję imprezę urodzinową w sobotę. Zapraszam cię! | Hey! I’m organising a birthday party on Saturday. You’re invited!
          ?Ty: Super, dziękuję! O której? | Great, thanks! What time? # Wszystkiego najlepszego wczoraj! # Nie lubię soboty imprezy.
          Andrzej: O dziewiętnastej. | At seven pm.
          ?Ty: Co mam przynieść? | What should I bring? # Którego jest godzina? # Ile masz lata?
          Andrzej: Może butelkę soku? | Maybe a bottle of juice?
          ?Ty: Dobrze! Do soboty! | OK! See you on Saturday! # Butelka sok, dobranoc! # Sto lat, do widzenia!
        `),
      ],
    }),
    L('14-5', '🧺', 'At the market', 'A full shopping conversation', {
      words: `
        Coś jeszcze? | Anything else? | ➕
        To wszystko. | That's all.;That is all. | ✅
        Ile płacę? | How much do I pay?;How much is it? | 💳
        Czy są…? | Are there any…?;Do you have…? | ❔
        reszta | change (money);rest | 🪙
        torba | bag | 🛍️
        paragon | receipt | 🧾
      `,
      sentences: `
        Poproszę kilo jabłek i pół kilo sera. | A kilo of apples and half a kilo of cheese, please.
        Czy są świeże truskawki? | Are there fresh strawberries?;Do you have fresh strawberries?
        Coś jeszcze? — Nie, dziękuję. To wszystko. | Anything else? — No, thank you. That's all.
        Ile płacę? — Trzydzieści dwa złote. | How much do I pay? — Thirty-two zlotys.;How much is it? — Thirty-two zloty.
        Proszę paragon i resztę. | Here's the receipt and your change.
      `,
      fills: `
        Poproszę dwa ___ ziemniaków. | kilo | kilogram;kilogramów | Two kilos of potatoes, please.
        Coś ___? — Nie, to wszystko. | jeszcze | wszystko;płacę | Anything else? — No, that’s all.
        Ile ___? | płacę | płaci;płacisz się | How much do I pay?
      `,
      dialogues: [
        D('At the market stall', `
          Sprzedawczyni: Dzień dobry! Co podać? | Hello! What can I get you?
          ?Ty: Dzień dobry! Poproszę kilo jabłek. | Hello! A kilo of apples, please. # Poproszę kilo jabłka. # Cześć! Daj jabłko.
          Sprzedawczyni: Coś jeszcze? | Anything else?
          ?Ty: Czy są świeże pomidory? | Are there fresh tomatoes? # Czy jest świeży pomidorów? # Ile pomidory są?
          Sprzedawczyni: Tak, bardzo świeże. Ile? | Yes, very fresh. How many?
          ?Ty: Pół kilo. To wszystko. Ile płacę? | Half a kilo. That’s all. How much do I pay? # Pół kilo pomidory. Ile płacisz? # Dużo. Wszystko płacę.
          Sprzedawczyni: Czternaście złotych. | Fourteen zlotys.
        `),
      ],
    }),
  ],
  story: R(
    'Urodziny Andrzeja',
    `
      Andrzej ma urodziny dziewiętnastego września. | Andrzej’s birthday is on the nineteenth of September.
      Organizuje imprezę i zaprasza dziesięć osób. | He is organising a party and invites ten people.
      Kupuje pięć butelek soku, dwa kilo owoców i tort czekoladowy. | He buys five bottles of juice, two kilos of fruit and a chocolate cake.
      Goście przynoszą prezenty i śpiewają „Sto lat!”. | The guests bring presents and sing “Sto lat!”.
      Gloria mówi: „Wszystkiego najlepszego! Życzę ci zdrowia i szczęścia!” | Gloria says: “All the best! I wish you health and happiness!”
    `,
    `
      + Andrzej ma urodziny we wrześniu. | Andrzej’s birthday is in September.
      - Andrzej zaprasza pięć osób. | Andrzej invites five people.
      + Andrzej kupuje tort. | Andrzej buys a cake.
      - Goście śpiewają „Dobranoc”. | The guests sing “Good night”.
    `,
  ),
};

export const units3 = [u10, u11, u12, u13, u14];
