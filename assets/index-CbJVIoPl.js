(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=e=>e.split(`
`).map(e=>e.trim()).filter(e=>e&&!e.startsWith(`//`)),t=e=>e.split(`;`).map(e=>e.trim()).filter(Boolean);function n(e,t,n){let r=n.split(`,`).map(e=>e.trim());if(r.length!==6)throw Error(`Conj needs 6 forms: `+e);return{verb:e,en:t,forms:r}}function r(t,n){return{title:t,lines:e(n).map(e=>{let t=e.startsWith(`?`),n=t?e.slice(1):e,r=n.indexOf(`:`),i=n.slice(0,r).trim(),[a,...o]=n.slice(r+1).split(`#`).map(e=>e.trim()),[s,c]=a.split(`|`).map(e=>e.trim());return{who:i,pl:s,en:c,wrong:t?o:void 0}})}}function i(e,t){return{title:e,html:t}}function a(t,n,r){return{title:t,lines:e(n).map(e=>{let[t,n]=e.split(`|`).map(e=>e.trim());return{pl:t,en:n}}),checks:e(r).map(e=>{let[t,n]=e.slice(1).split(`|`).map(e=>e.trim());return{pl:t,en:n,answer:e.startsWith(`+`)}})}}function o(n,r,i,a,o){return{id:n,icon:r,title:i,goal:a,words:o.words?function(n){return e(n).map(e=>{let[n,r,i,a]=e.split(`|`).map(e=>e?.trim()),o=t(n);return{id:`w:`+o[0].toLowerCase(),pl:o,en:t(r),emoji:i||void 0,note:a||void 0}})}(o.words):[],sentences:o.sentences?function(n){return e(n).map(e=>{let[n,r]=e.split(`|`).map(e=>e.trim()),i=t(n);return{id:`s:`+i[0],pl:i,en:t(r)}})}(o.sentences):[],fills:o.fills?function(n){return e(n).map(e=>{let[n,r,i,a]=e.split(`|`).map(e=>e?.trim());return{text:n,answer:r,options:[r,...t(i)],en:a||void 0}})}(o.fills):[],conj:o.conj??[],dialogues:o.dialogues??[],tips:o.tips??[]}}function s(e,t){return`<table class="gtable"><thead><tr>${e.map(e=>`<th>${e}</th>`).join(``)}</tr></thead><tbody>${t.map(e=>`<tr>${e.map(e=>`<td>${e}</td>`).join(``)}</tr>`).join(``)}</tbody></table>`}var c=[`ja`,`ty`,`on / ona / ono`,`my`,`wy`,`oni / one`];function l(...e){return s([``,...e.map(e=>`<b>${e.verb}</b><br><small>${e.en}</small>`)],c.map((t,n)=>[t,...e.map(e=>e.forms[n])]))}var u=[`я`,`ты`,`он / она / оно`,`мы`,`вы`,`они`];function d(...e){return s([``,...e.map(e=>`<b>${e.verb}</b><br><small>${e.en}</small>`)],u.map((t,n)=>[t,...e.map(e=>e.forms[n])]))}var f=n(`być`,`to be`,`jestem, jesteś, jest, jesteśmy, jesteście, są`),p=n(`mieć`,`to have`,`mam, masz, ma, mamy, macie, mają`),m=n(`nazywać się`,`to be called`,`nazywam się, nazywasz się, nazywa się, nazywamy się, nazywacie się, nazywają się`),h=n(`mieszkać`,`to live`,`mieszkam, mieszkasz, mieszka, mieszkamy, mieszkacie, mieszkają`),ee=n(`znać`,`to know (a language, a person)`,`znam, znasz, zna, znamy, znacie, znają`),te=n(`mówić`,`to speak`,`mówię, mówisz, mówi, mówimy, mówicie, mówią`),ne=n(`uczyć się`,`to learn`,`uczę się, uczysz się, uczy się, uczymy się, uczycie się, uczą się`),re=[{n:1,pl:`Poznajemy się`,en:`Getting to know each other`,color:`#58cc02`,icon:`👋`,tools:[`alphabet`,`numbers`],can:[`Say hello and goodbye, formally and informally`,`Ask and answer: name, surname, where you are from, where you live`,`Count from 0 to 100 and give your phone number and address`],lessons:[o(`1-1`,`👋`,`Hello & goodbye`,`Greet people at any time of day`,{tips:[i(`Formal or informal?`,`<p>Polish has two “registers”. With friends, family and children you say <b>Cześć!</b> (hi / bye). With strangers, teachers, shop staff — anyone you’d call <i>sir</i> or <i>madam</i> — you say <b>Dzień dobry</b> (good day).</p>
          <p>🌙 After about 6 pm, <b>Dzień dobry</b> becomes <b>Dobry wieczór</b>. <b>Dobranoc</b> is only for going to bed.</p>`)],words:`
        dzień dobry | hello (formal); good morning; good afternoon; good day | 🌞 | formal, used all day until evening
        cześć | hi; bye; hello (informal) | 👋 | informal: friends, family
        hej | hey | 🙋 | very informal
        dobry wieczór | good evening | 🌆 | formal, in the evening
        do widzenia | goodbye | 🚪 | formal
        na razie | see you; bye for now | ✌️ | informal
        pa | bye-bye; bye | 😘 | informal, friendly
        dobranoc | good night | 🌙 | before sleep
      `,sentences:`
        Dzień dobry, pani Anno! | Good morning, Mrs Anna!;Good morning, Anna!;Hello, Anna!
        Cześć, Marek! | Hi, Marek!;Hello, Marek!;Bye, Marek!
        Dobry wieczór, panie profesorze. | Good evening, professor.
        Do widzenia! Na razie! | Goodbye! See you!;Goodbye! Bye for now!
      `,fills:`
        Rano w sklepie mówię: „___”. | Dzień dobry | Dobranoc;Pa | In the morning in a shop I say: “Good morning.”
        Wieczorem w restauracji mówię: „___”. | Dobry wieczór | Cześć;Dobranoc | In the evening in a restaurant I say: “Good evening.”
        Idę spać. Mówię: „___”. | Dobranoc | Dzień dobry;Dobry wieczór | I’m going to sleep. I say: “Good night.”
      `,dialogues:[r(`Morning in Łódź`,`
          Pani Ewa: Dzień dobry! | Good morning!
          ?Ty: Dzień dobry! | Good morning! # Dobranoc! # Pa!
          Pani Ewa: Do widzenia! | Goodbye!
          ?Ty: Do widzenia! | Goodbye! # Dobry wieczór! # Hej!
        `)]}),o(`1-2`,`🙏`,`Magic words`,`Please, thank you, sorry, yes and no`,{tips:[i(`Proszę — the Swiss-army word`,`<p><b>Proszę</b> means <i>please</i>, but also <i>here you are</i> (handing something over) and <i>you’re welcome</i> (after <b>dziękuję</b>).</p>
          <p>Answer <b>Przepraszam</b> (sorry) with <b>Nie szkodzi</b> (no problem).</p>`)],words:`
        dziękuję | thank you; thanks | 🙏
        proszę | please; here you are; you're welcome | 🤲
        przepraszam | sorry; excuse me | 😅
        nie szkodzi | no problem; never mind | 👌
        tak | yes | ✅
        nie | no; not | ❌
        do jutra | see you tomorrow; until tomorrow | 📅
        do zobaczenia | see you; see you later | 👀
      `,sentences:`
        Dziękuję bardzo! | Thank you very much!;Thanks a lot!
        Przepraszam! — Nie szkodzi. | Sorry! — No problem.;Excuse me! — Never mind.
        Tak, proszę. | Yes, please.
        Nie, dziękuję. | No, thank you.;No, thanks.
        Do zobaczenia jutro! | See you tomorrow!
      `,fills:`
        — Dziękuję! — ___! | Proszę | Przepraszam;Dobranoc | — Thank you! — You’re welcome!
        — Przepraszam! — Nie ___. | szkodzi | proszę;tak | — Sorry! — No problem.
        — Kawa? — Tak, ___. | proszę | nie;przepraszam | — Coffee? — Yes, please.
      `,dialogues:[r(`Bumping into someone`,`
          Tomek: Oj, przepraszam! | Oops, sorry!
          ?Ty: Nie szkodzi. | No problem. # Dziękuję bardzo. # Dobranoc.
          Tomek: Do zobaczenia! | See you!
          ?Ty: Na razie! | Bye for now! # Dzień dobry! # Proszę!
        `)]}),o(`1-3`,`🪪`,`What’s your name?`,`Introduce yourself and ask someone’s name`,{tips:[i(`Two ways to say your name`,`<p><b>Mam na imię Anna.</b> — literally “I have for a first name Anna” → first name only.</p>
          <p><b>Nazywam się Anna Nowak.</b> — “I call myself…” → full name or surname.</p>
          <p>Talking to a stranger, use <b>pan</b> (sir) / <b>pani</b> (madam) + the <i>on/ona</i> form of the verb: <b>Jak pan się nazywa?</b> — <b>Jak ma pani na imię?</b></p>`),i(`Verbs: mieć & nazywać się`,l(p,m))],words:`
        imię | first name; name | 🏷️
        nazwisko | surname; last name | 📛
        Jak masz na imię? | What is your name?;What's your first name? | 🙋
        Mam na imię… | My name is…;My first name is… | 🙂
        Jak się nazywasz? | What is your name?;What's your full name? | 🪪
        Nazywam się… | My name is…;I am called… | 🪪
        a ty? | and you?;what about you? | 👉
        pan | sir; Mr; you (formal, man) | 👨‍💼
        pani | madam; Mrs; Ms; you (formal, woman) | 👩‍💼
      `,conj:[p,m],sentences:`
        Mam na imię Kasia. A ty? | My name is Kasia. And you?;My name is Kasia. What about you?
        Nazywam się Jan Kowalski. | My name is Jan Kowalski.;I am Jan Kowalski.
        Jak się pani nazywa? | What is your name, madam?;What is your name?
        Jak pan ma na imię? | What is your first name, sir?;What is your name, sir?
        On ma na imię Pedro. | His name is Pedro.
      `,fills:`
        Jak ___ na imię? (ty) | masz | mam;ma | What’s your name?
        ___ się Marta Kowalska. (ja) | Nazywam | Nazywasz;Nazywa | My name is Marta Kowalska.
        Jak pan się ___? | nazywa | nazywasz;nazywam | What is your name, sir?
        Oni ___ na imię Ola i Piotr. | mają | macie;mamy | Their names are Ola and Piotr.
      `,dialogues:[r(`First day in class`,`
          Stefan: Cześć, jak masz na imię? | Hi, what’s your name?
          ?Ty: Mam na imię Alex. A ty? | My name is Alex. And you? # Nazywa się Alex. # Dobranoc, Alex.
          Stefan: Mam na imię Stefan. Jak się nazywasz? | My name is Stefan. What’s your surname?
          ?Ty: Nazywam się Alex Smith. | My name is Alex Smith. # Nazywasz się Smith. # Mam Smith.
        `)]}),o(`1-4`,`🌍`,`Where are you from?`,`Say where you are from and where you live`,{tips:[i(`Jestem z… — I am from…`,`<p>After <b>z</b> (from) the country changes its ending (that’s the genitive case — you’ll meet it properly later). For now, learn them as chunks:</p>
          ${s([`Country`,`I am from…`],[[`Polska`,`z Polski`],[`Anglia`,`z Anglii`],[`Hiszpania`,`z Hiszpanii`],[`Francja`,`z Francji`],[`Niemcy`,`z Niemiec`],[`Włochy`,`z Włoch`],[`Ukraina`,`z Ukrainy`]])}
          <p>Where you live: <b>mieszkam w Polsce</b>, <b>w Łodzi</b>, <b>w Warszawie</b>, <b>w Krakowie</b>.</p>`),i(`Verbs: być & mieszkać`,l(f,h))],words:`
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
      `,conj:[f,h],sentences:`
        Skąd pan jest? | Where are you from, sir?;Where are you from?
        Jestem z Hiszpanii, a ona jest z Francji. | I am from Spain, and she is from France.;I'm from Spain and she is from France.
        Teraz mieszkam w Łodzi. | Now I live in Łódź.;I live in Łódź now.
        Gdzie teraz mieszkacie? | Where do you live now?
        Mieszkamy w Warszawie. | We live in Warsaw.
        Czy ty jesteś z Polski? | Are you from Poland?
      `,fills:`
        Skąd ___ Magda? | jest | jestem;są | Where is Magda from?
        My ___ z Argentyny. | jesteśmy | jesteście;są | We are from Argentina.
        Oni ___ z Brazylii. | są | jest;jesteście | They are from Brazil.
        Gdzie (ty) teraz ___? | mieszkasz | mieszkam;mieszka | Where do you live now?
        Czy (wy) ___ w Warszawie? | mieszkacie | mieszkamy;mieszkają | Do you live in Warsaw?
      `,dialogues:[r(`At the dormitory`,`
          Gloria: Cześć! Skąd jesteś? | Hi! Where are you from?
          ?Ty: Jestem z Anglii. A ty? | I’m from England. And you? # Mieszkam z Anglii. # Jest z Anglii.
          Gloria: Ja jestem z Meksyku. Gdzie teraz mieszkasz? | I’m from Mexico. Where do you live now?
          ?Ty: Teraz mieszkam w Łodzi. | Now I live in Łódź. # Teraz jestem w Łódź mieszka. # Mieszkasz w Łodzi.
        `)]}),o(`1-5`,`🔢`,`Numbers 0–20`,`Count from zero to twenty`,{tips:[i(`Patterns make numbers easy`,`<p>11–19 all end in <b>-naście</b>: jede<b>naście</b>, dwa<b>naście</b>, trzy<b>naście</b>…</p>
          <p>Watch the stems that change: <b>cztery → czternaście</b>, <b>pięć → piętnaście</b>, <b>sześć → szesnaście</b>, <b>dziewięć → dziewiętnaście</b>.</p>
          <p>🎯 Try the <b>Number trainer</b> on the path for unlimited listening practice.</p>`)],words:`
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
      `,sentences:`
        Mam dwa telefony. | I have two phones.
        Jeden, dwa, trzy, cztery, pięć. | One, two, three, four, five.
      `,fills:`
        trzy + trzy = ___ | sześć | siedem;pięć | 3 + 3 = 6
        dziesięć + jeden = ___ | jedenaście | dwanaście;dziesięć | 10 + 1 = 11
        osiem + siedem = ___ | piętnaście | szesnaście;czternaście | 8 + 7 = 15
        dziesięć + dziesięć = ___ | dwadzieścia | dwanaście;dziewiętnaście | 10 + 10 = 20
      `}),o(`1-6`,`📞`,`Phone & address`,`Numbers to 100, phone numbers and addresses`,{tips:[i(`Tens and “my / your / his / her”`,`${s([``,``],[[`30 trzydzieści`,`40 czterdzieści`],[`50 pięćdziesiąt`,`60 sześćdziesiąt`],[`70 siedemdziesiąt`,`80 osiemdziesiąt`],[`90 dziewięćdziesiąt`,`100 sto`]])}
          <p>Combine like English: <b>dwadzieścia jeden</b> = 21, <b>czterdzieści pięć</b> = 45.</p>
          <p><b>mój</b> (my) · <b>twój</b> (your) · <b>jego</b> (his) · <b>jej</b> (her)<br>
          <b>Mój numer telefonu to</b> 608 817 221. — <b>Jej adres to</b> ulica Piotrkowska 98.</p>
          <p>Polish phone numbers are read in groups of three: <i>sześćset osiem…</i> or digit by digit — both are fine.</p>`)],words:`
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
      `,sentences:`
        Jaki masz numer telefonu? | What is your phone number?;What's your phone number?
        Mój numer telefonu to sześćset osiem. | My phone number is six hundred and eight.;My phone number is 608.
        Jaki masz adres? | What is your address?;What's your address?
        Mój adres to ulica Nowa cztery. | My address is Nowa Street four.;My address is 4 Nowa Street.
        Jego adres to ulica Piotrkowska. | His address is Piotrkowska Street.
      `,fills:`
        To jest Anna. ___ adres to ulica Długa 5. | Jej | Jego;Mój | This is Anna. Her address is 5 Długa Street.
        To jest Marek. ___ numer telefonu to 500 600 700. | Jego | Jej;Twój | This is Marek. His phone number is 500 600 700.
        dwadzieścia + trzydzieści = ___ | pięćdziesiąt | czterdzieści;sześćdziesiąt | 20 + 30 = 50
      `,dialogues:[r(`Exchanging numbers`,`
          Kasia: Jaki masz numer telefonu? | What’s your phone number?
          ?Ty: Mój numer telefonu to 608 243 950. | My phone number is 608 243 950. # Mój adres to 608 243 950. # Twój numer to Kasia.
          Kasia: Dziękuję! A jaki masz adres? | Thanks! And what’s your address?
          ?Ty: Mój adres to ulica Matejki 12. | My address is 12 Matejki Street. # Jestem z ulica. # Mam na imię ulica.
          Kasia: Super. Na razie! | Great. See you!
        `)]})],story:a(`Pedro i Gloria`,`
      To jest Pedro. | This is Pedro.
      On jest z Meksyku. | He is from Mexico.
      Teraz mieszka w Polsce, w Łodzi. | Now he lives in Poland, in Łódź.
      To jest Gloria. Ona jest z Brazylii. | This is Gloria. She is from Brazil.
      Gloria też mieszka w Łodzi. | Gloria also lives in Łódź.
      Jej adres to ulica Matejki 12. | Her address is 12 Matejki Street.
      Pedro mieszka w akademiku, w pokoju numer 340. | Pedro lives in a dormitory, in room number 340.
    `,`
      + Pedro jest z Meksyku. | Pedro is from Mexico.
      - Gloria jest z Hiszpanii. | Gloria is from Spain.
      + Gloria i Pedro mieszkają w Łodzi. | Gloria and Pedro live in Łódź.
      - Pedro mieszka w pokoju numer 12. | Pedro lives in room number 12.
    `)},{n:2,pl:`Rozmawiamy po polsku`,en:`Talking in Polish`,color:`#1cb0f6`,icon:`💬`,tools:[],can:[`Ask “How are you?” and answer`,`Survive a Polish class: “I don’t understand”, “please repeat”`,`Talk about which languages you know and why you learn Polish`],lessons:[o(`2-1`,`😊`,`How are you?`,`Ask and answer “How are you?”`,{tips:[i(`Jak się masz?`,`<p><b>Jak się masz?</b> (informal) — <b>Jak się pan / pani ma?</b> (formal).<br><b>Co słychać?</b> = “What’s up?” (literally “what can be heard?”).</p>
          <p>A scale of answers: <b>świetnie</b> 😁 → <b>bardzo dobrze</b> → <b>dobrze</b> 🙂 → <b>nieźle</b> → <b>tak sobie</b> 😐 → <b>źle</b> 😞</p>`)],words:`
        Jak się masz? | How are you? | 🙂
        Co słychać? | What's up?;How is it going? | 👂
        dobrze | good; well; fine; OK | 👍
        bardzo dobrze | very well; very good | 😊
        świetnie | great; excellent | 🤩
        nieźle | not bad | 😌
        tak sobie | so-so | 😐
        źle | bad; badly | 😞
        a u ciebie? | and you?;and how about you? | 👉
      `,sentences:`
        Cześć! Jak się masz? | Hi! How are you?
        Dziękuję, dobrze. A ty? | Thank you, fine. And you?;Thanks, well. And you?
        Co słychać? — Nieźle! | What's up? — Not bad!;How is it going? — Not bad!
        Jak się pani ma? | How are you, madam?;How are you?
        Dzisiaj jest świetnie! | Today is great!;Today it's great!
      `,fills:`
        Jak się ___? (ty) | masz | ma;mam | How are you?
        Jak się pan ___? | ma | masz;mamy | How are you, sir?
        Jak się państwo ___? | mają | macie;mamy | How are you (ladies and gentlemen)?
      `,dialogues:[r(`Meeting a friend`,`
          Ola: Hej! Co słychać? | Hey! What’s up?
          ?Ty: Dobrze, dziękuję. A u ciebie? | Good, thanks. And you? # Mam na imię dobrze. # Dobranoc, Ola.
          Ola: Tak sobie. Mam egzamin. | So-so. I have an exam.
          ?Ty: Oj! Powodzenia! | Oh! Good luck! # Świetnie! Egzamin! # Nie szkodzi, dzień dobry.
        `)]}),o(`2-2`,`🏫`,`In the classroom`,`Understand your teacher and ask for help`,{tips:[i(`Proszę + infinitive = polite instruction`,`<p>Teachers give instructions with <b>Proszę</b> + an infinitive (the dictionary form):</p>
          <p><b>Proszę przeczytać.</b> (Please read.) · <b>Proszę napisać.</b> (Please write.) · <b>Proszę powtórzyć.</b> (Please repeat.)</p>
          <p>Your lifesavers: <b>Nie rozumiem.</b> · <b>Proszę powtórzyć.</b> · <b>Co to znaczy?</b> · <b>Jak jest po polsku…?</b></p>`)],words:`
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
      `,sentences:`
        Przepraszam, nie rozumiem. Proszę powtórzyć. | Sorry, I don't understand. Please repeat.;Excuse me, I don't understand. Please repeat.
        Co znaczy „zeszyt”? | What does “zeszyt” mean?
        Jak jest po polsku „hello”? | How do you say “hello” in Polish?
        Proszę otworzyć książkę na stronie dwadzieścia. | Please open the book on page twenty.;Please open the book at page twenty.
        Nie pamiętam. | I don't remember.
      `,fills:`
        Proszę ___ okno! Jest zimno! | zamknąć | przeczytać;posłuchać | Please close the window! It’s cold!
        Nie rozumiem. Proszę ___. | powtórzyć | zamknąć;wiem | I don’t understand. Please repeat.
        Co ___ „zeszyt” po polsku? | znaczy | wiem;rozumiem | What does “zeszyt” mean in Polish?
        Proszę ___ jeszcze raz dialog. | przeczytać | wiem;znaczy | Please read the dialogue once more.
      `}),o(`2-3`,`🗣️`,`Languages`,`Say which languages you know and speak`,{tips:[i(`Three useful patterns`,`<p>🔸 <b>znam</b> + language: <b>Znam polski.</b> (I know Polish.)<br>
          🔸 <b>mówię po</b> + -u: <b>Mówię po polsku.</b> (I speak Polish.)<br>
          🔸 <b>uczę się</b> + -ego: <b>Uczę się polskiego.</b> (I’m learning Polish.)</p>
          ${s([`znam…`,`mówię…`,`uczę się…`],[[`polski`,`po polsku`,`polskiego`],[`angielski`,`po angielsku`,`angielskiego`],[`hiszpański`,`po hiszpańsku`,`hiszpańskiego`],[`niemiecki`,`po niemiecku`,`niemieckiego`]])}
          ${l(ee,te,ne)}`)],words:`
        język | language | 🗣️
        polski | Polish | 🇵🇱
        angielski | English | 🇬🇧
        hiszpański | Spanish | 🇪🇸
        niemiecki | German | 🇩🇪
        po polsku | in Polish | 💬
        po angielsku | in English | 💬
        trochę | a little;a bit | 🤏
        Jakie języki znasz? | What languages do you know?;Which languages do you know? | 🌐
      `,conj:[ee,te,ne],sentences:`
        Znam angielski i trochę polski. | I know English and a little Polish.;I know English and a bit of Polish.
        Czy mówisz po polsku? | Do you speak Polish?
        Mówię trochę po polsku. | I speak a little Polish.;I speak Polish a little.
        Uczę się polskiego. | I am learning Polish.;I learn Polish.
        Ona nie mówi po niemiecku. | She doesn't speak German.;She does not speak German.
      `,fills:`
        Jakie państwo ___ języki? | znają | znacie;znamy | What languages do you (ladies and gentlemen) know?
        Czy pani ___ po francusku? | mówi | mówisz;mówię | Do you speak French, madam?
        Dlaczego pan ___ polskiego? | uczy się | uczę się;uczysz się | Why are you learning Polish, sir?
        Mówię po ___. | polsku | polski;polskiego | I speak Polish.
        Uczę się ___. | polskiego | polsku;polski | I’m learning Polish.
      `}),o(`2-4`,`🎯`,`Why Polish?`,`Give reasons with “bo” and “żeby”`,{tips:[i(`bo vs. żeby`,`<p><b>bo</b> = because (+ a normal sentence):<br><b>Uczę się polskiego, bo mieszkam w Polsce.</b></p>
          <p><b>żeby</b> = in order to (+ infinitive):<br><b>Uczę się polskiego, żeby pracować w Polsce.</b></p>
          <p><b>Dlaczego…?</b> = Why…?</p>`)],words:`
        Dlaczego? | Why? | ❓
        bo | because | ➡️
        żeby | in order to;to;so that | 🎯
        pracować | to work | 💼
        studiować | to study (at university) | 🎓
        rozmawiać | to talk;to have a conversation | 💬
        rozumieć | to understand | 💡
        chcę | I want | 🙏
        w Polsce | in Poland | 🇵🇱
      `,sentences:`
        Dlaczego uczysz się polskiego? | Why are you learning Polish?;Why do you learn Polish?
        Uczę się polskiego, bo mieszkam w Polsce. | I am learning Polish because I live in Poland.;I learn Polish because I live in Poland.
        Uczę się polskiego, żeby pracować w Polsce. | I am learning Polish to work in Poland.;I learn Polish in order to work in Poland.
        Chcę studiować medycynę w Polsce. | I want to study medicine in Poland.
        Chcę rozmawiać z kolegami po polsku. | I want to talk with colleagues in Polish.;I want to talk to friends in Polish.
      `,fills:`
        Uczę się polskiego, ___ mam polską dziewczynę. | bo | żeby;i | I’m learning Polish because I have a Polish girlfriend.
        Uczę się polskiego, ___ rozumieć polskie filmy. | żeby | bo;a | I’m learning Polish to understand Polish films.
        ___ uczysz się polskiego? | Dlaczego | Bo;Żeby | Why are you learning Polish?
      `,dialogues:[r(`Why are you here?`,`
          Nauczycielka: Dlaczego uczy się pan polskiego? | Why are you learning Polish, sir?
          ?Ty: Bo mieszkam i pracuję w Polsce. | Because I live and work in Poland. # Żeby mieszkam w Polsce. # Bo pracować w Polsce.
          Nauczycielka: A jakie języki pan zna? | And what languages do you know?
          ?Ty: Znam angielski, hiszpański i trochę polski. | I know English, Spanish and a little Polish. # Mówię angielski po polsku. # Uczę się po polsku angielski.
          Nauczycielka: Świetnie! | Great!
        `)]})],story:a(`Gloria uczy się polskiego`,`
      Gloria jest z Brazylii. | Gloria is from Brazil.
      Zna angielski, portugalski i trochę polski. | She knows English, Portuguese and a little Polish.
      Uczy się polskiego, bo chce pracować w Polsce. | She is learning Polish because she wants to work in Poland.
      Pedro mówi po hiszpańsku i po angielsku. | Pedro speaks Spanish and English.
      Gloria dobrze rozumie hiszpański. | Gloria understands Spanish well.
      Gloria mówi, że polska gramatyka jest trochę skomplikowana. | Gloria says that Polish grammar is a bit complicated.
    `,`
      + Gloria zna portugalski. | Gloria knows Portuguese.
      - Gloria uczy się polskiego, żeby studiować. | Gloria is learning Polish in order to study.
      - Pedro nie mówi po angielsku. | Pedro doesn’t speak English.
      + Gloria rozumie hiszpański. | Gloria understands Spanish.
    `)},{n:3,pl:`Wiem, co to jest. Wiem, kto to jest`,en:`Things and people around me`,color:`#ce82ff`,icon:`📦`,tools:[],can:[`Name everyday objects and people: To jest…, To są…`,`Tell a noun’s gender from its ending`,`Use ten / ta / to and jeden / jedna / jedno`,`Name basic jobs in male and female forms`],lessons:[o(`3-1`,`📦`,`What is it?`,`Name objects with “To jest…”`,{tips:[i(`Co to jest? Kto to jest?`,`<p>Use <b>Co to jest?</b> (What is it?) for things and animals, <b>Kto to jest?</b> (Who is it?) for people.</p>
          <p>Answer: <b>To jest…</b> (This is…). Polish has no words for “a” or “the”: <b>To jest stół</b> = This is a table / the table.</p>
          <p>Yes/no questions start with <b>Czy</b>: <b>Czy to jest dom?</b> — <b>Tak, to jest dom.</b> / <b>Nie, to nie jest dom.</b></p>`)],words:`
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
      `,sentences:`
        Co to jest? — To jest książka. | What is it? — It is a book.;What is this? — This is a book.
        Czy to jest długopis? | Is it a pen?;Is this a pen?
        Nie, to nie jest długopis. To jest ołówek. | No, it is not a pen. It is a pencil.;No, this is not a pen. This is a pencil.
        Tak, to jest telefon. | Yes, it is a phone.;Yes, this is a phone.
      `,fills:`
        ___ to jest? — To jest krzesło. | Co | Kto;Czy | What is it? — It’s a chair.
        ___ to jest zeszyt? — Tak. | Czy | Co;Kto | Is it a notebook? — Yes.
        Nie, to ___ jest lampa. | nie | tak;czy | No, it’s not a lamp.
      `}),o(`3-2`,`🧑‍🤝‍🧑`,`Who is it?`,`Name people with “Kto to jest?”`,{words:`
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
      `,sentences:`
        Kto to jest? — To jest mój kolega. | Who is it? — It is my friend.;Who is this? — This is my friend.
        To jest kobieta, a to jest mężczyzna. | This is a woman, and this is a man.
        Czy to jest twoja przyjaciółka? | Is this your friend?;Is it your friend?
        To jest Ola, moja przyjaciółka. | This is Ola, my friend.;This is Ola, my close friend.
      `,fills:`
        ___ to jest? — To jest dziecko. | Kto | Co;Czy | Who is it? — It’s a child.
        ___ to jest? — To jest rower. | Co | Kto;Jak | What is it? — It’s a bike.
        Marek to mój ___. | kolega | koleżanka;kobieta | Marek is my friend.
        Ola to moja ___. | koleżanka | kolega;mężczyzna | Ola is my friend.
      `}),o(`3-3`,`⚧`,`He, she, it: gender`,`Recognise masculine, feminine and neuter nouns`,{tips:[i(`Every noun has a gender — look at the ending!`,`${s([``,`ending`,`examples`,`this`,`one`],[[`♂ masculine`,`consonant`,`stół, dom, telefon`,`<b>ten</b>`,`<b>jeden</b>`],[`♀ feminine`,`-a (sometimes -i)`,`lampa, książka, pani`,`<b>ta</b>`,`<b>jedna</b>`],[`⚪ neuter`,`-o, -e, -ę, -um`,`okno, krzesło, dziecko`,`<b>to</b>`,`<b>jedno</b>`]])}
          <p>Exceptions: male people ending in <b>-a</b> are masculine: <b>ten mężczyzna</b>, <b>ten kolega</b>. <b>drzwi</b> (door) is plural only.</p>
          <p><b>tamten / tamta / tamto</b> = that (over there).</p>`)],words:`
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
      `,sentences:`
        Ten samochód jest nowy. | This car is new.
        Ta torebka jest ładna. | This handbag is nice.;This bag is pretty.
        To krzesło jest stare. | This chair is old.
        Tamten dom jest duży. | That house is big.
        Mam jeden rower i jedno łóżko. | I have one bike and one bed.
      `,fills:`
        ___ komputer | ten | ta;to | this computer
        ___ lampa | ta | ten;to | this lamp
        ___ okno | to | ten;ta | this window
        ___ mężczyzna | ten | ta;to | this man
        ___ książka | jedna | jeden;jedno | one book
        ___ dziecko | jedno | jeden;jedna | one child
        ___ klucz | jeden | jedna;jedno | one key
      `}),o(`3-4`,`👩‍⚕️`,`Jobs`,`Name jobs in male and female forms`,{tips:[i(`He’s a teacher, she’s a teacher`,`<p>Many jobs have a male and a female form:</p>
          ${s([`♂`,`♀`,``],[[`nauczyciel`,`nauczycielka`,`teacher`],[`lekarz`,`lekarka`,`doctor`],[`aktor`,`aktorka`,`actor / actress`],[`kelner`,`kelnerka`,`waiter / waitress`],[`student`,`studentka`,`student`],[`sprzedawca`,`sprzedawczyni`,`shop assistant`]])}
          <p>Some are the same for both: <b>inżynier</b>, <b>architekt</b>, <b>dentysta</b> (♀ dentystka).</p>`)],words:`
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
      `,sentences:`
        To jest lekarz, a to jest nauczyciel. | This is a doctor, and this is a teacher.
        Kto to jest? — To jest aktorka. | Who is it? — It is an actress.;Who is this? — This is an actress.
        Pan Nowak to inżynier. | Mr Nowak is an engineer.
        Czy ta pani to kelnerka? | Is this lady a waitress?
      `,fills:`
        Marek to nauczyciel, a Anna to ___. | nauczycielka | nauczyciel;nauczycielki | Marek is a teacher and Anna is a teacher.
        Pani Kowalska to ___. | lekarka | lekarz;lekarza | Mrs Kowalska is a doctor.
        Pan Jan to ___. | kelner | kelnerka;kelnerki | Mr Jan is a waiter.
      `}),o(`3-5`,`📚`,`To są… — plurals`,`Talk about more than one thing`,{tips:[i(`Plural for things (not male people)`,`<p><b>To jest</b> stół → <b>To są</b> stoły. And <b>ten / ta / to</b> → <b>te</b> (these).</p>
          ${s([`ending`,`singular → plural`],[[`most consonants → <b>-y</b>`,`stół → stoły, telefon → telefony, lampa → lampy`],[`after k, g → <b>-i</b>`,`książka → książki, ołówek → ołówki`],[`after cz, sz, rz, c, l, j → <b>-e</b>`,`klucz → klucze, ulica → ulice`],[`neuter -o / -e → <b>-a</b>`,`okno → okna, krzesło → krzesła`]])}
          <p>Numbers: <b>dwa</b> (♂/⚪), <b>dwie</b> (♀): dwa stoły, dwa okna, dwie lampy.</p>`)],words:`
        To są… | These are…;They are…;Those are… | 👉
        te | these | 👇
        stoły | tables | 🪑
        krzesła | chairs | 💺
        okna | windows | 🪟
        książki | books | 📚
        długopisy | pens | 🖊️
        klucze | keys | 🔑
        dwie | two (feminine) | ✌️
      `,sentences:`
        To są moje książki. | These are my books.
        Te długopisy są nowe. | These pens are new.
        W sali są dwa okna i dwie lampy. | In the room there are two windows and two lamps.;There are two windows and two lamps in the room.
        Gdzie są klucze? | Where are the keys?
      `,fills:`
        To ___ krzesła. | są | jest;jesteś | These are chairs.
        ___ zeszyty są nowe. | Te | Ten;Ta | These notebooks are new.
        jedna lampa → dwie ___ | lampy | lampa;lampę | one lamp → two lamps
        jeden ołówek → dwa ___ | ołówki | ołówky;ołówka | one pencil → two pencils
        jedno okno → dwa ___ | okna | okno;okny | one window → two windows
      `})],story:a(`Moja sala lekcyjna`,`
      To jest moja sala lekcyjna. | This is my classroom.
      Tu jest stół i dwanaście krzeseł. | Here there is a table and twelve chairs.
      Na stole są książki, zeszyty i długopisy. | On the table there are books, notebooks and pens.
      Tam jest okno, a tu są drzwi. | There is a window there, and here is the door.
      To jest pani Ewa. Ona jest nauczycielką. | This is Mrs Ewa. She is a teacher.
      A to jest Tomek, mój kolega. On jest studentem. | And this is Tomek, my friend. He is a student.
    `,`
      + Na stole są książki. | There are books on the table.
      - Pani Ewa jest lekarką. | Mrs Ewa is a doctor.
      + Tomek to kolega. | Tomek is a friend.
      - W sali nie ma okna. | There is no window in the room.
    `)},{n:4,pl:`On jest sympatyczny`,en:`Describing people and things`,color:`#ff9600`,icon:`🎨`,tools:[],can:[`Name colours and basic opposite adjectives`,`Describe a person’s character and looks`,`Match adjectives to gender: nowy / nowa / nowe`,`Ask “Whose is it?” and use my / your / our`],lessons:[o(`4-1`,`🎨`,`Colours`,`Name colours and use them with nouns`,{tips:[i(`Adjectives agree with the noun`,`<p>Adjectives change their ending to match the noun’s gender:</p>
          ${s([`♂ -y / -i`,`♀ -a`,`⚪ -e`,`plural (things) -e`],[[`czerwon<b>y</b> samochód`,`czerwon<b>a</b> lampa`,`czerwon<b>e</b> okno`,`czerwon<b>e</b> samochody`],[`niebiesk<b>i</b> długopis`,`niebiesk<b>a</b> torebka`,`niebiesk<b>e</b> krzesło`,`niebiesk<b>ie</b> książki`]])}
          <p>After <b>k</b> and <b>g</b> you write <b>-i / -ie</b>: niebieski, drogie.</p>
          <p>Questions: <b>Jaki? Jaka? Jakie?</b> (What kind of…?)</p>`)],words:`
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
      `,sentences:`
        Mam czerwony samochód. | I have a red car.
        Ta torebka jest czarna. | This handbag is black.;This bag is black.
        Jakie jest twoje okno? — Białe. | What is your window like? — White.
        Moje ulubione kolory to zielony i niebieski. | My favourite colours are green and blue.;My favorite colors are green and blue.
      `,fills:`
        zielon___ lampa | a | y;e | a green lamp
        czarn___ telefon | y | a;e | a black phone
        biał___ krzesło | e | a;y | a white chair
        ___ jest ten dom? — Duży. | Jaki | Jaka;Jakie | What is this house like? — Big.
        ___ jest ta książka? — Ciekawa. | Jaka | Jaki;Jakie | What is this book like? — Interesting.
      `}),o(`4-2`,`⚖️`,`Opposites`,`Big/small, new/old, cheap/expensive`,{words:`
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
      `,sentences:`
        Ten dom jest duży, ale stary. | This house is big but old.
        Język polski nie jest łatwy. | The Polish language is not easy.;Polish is not easy.
        Ta książka jest bardzo ciekawa. | This book is very interesting.
        Czy ten telefon jest drogi? — Nie, jest tani. | Is this phone expensive? — No, it is cheap.
        To ćwiczenie jest trudne. | This exercise is difficult.;This exercise is hard.
      `,fills:`
        Ta lampa jest ___. (tani) | tania | tani;tanie | This lamp is cheap.
        To krzesło jest ___. (nowy) | nowe | nowa;nowy | This chair is new.
        Ten film jest ___. (nudny) | nudny | nudna;nudne | This film is boring.
        Polska gramatyka jest ___. (trudny) | trudna | trudny;trudne | Polish grammar is difficult.
      `}),o(`4-3`,`🧑`,`Describing people`,`Talk about character and appearance`,{tips:[i(`Czy on jest…?`,`<p>Ask yes/no with <b>Czy</b>: <b>Czy on jest wysoki?</b> — <b>Tak, jest wysoki.</b> / <b>Nie, jest niski.</b></p>
          <p>Describe women with <b>-a</b>: Anna jest wysok<b>a</b> i sympatyczn<b>a</b>.</p>
          <p>🧠 Make it personal: describe someone you know in your head after the lesson — linking new words to real people makes them stick.</p>`)],words:`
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
      `,sentences:`
        Marek jest wysoki i przystojny. | Marek is tall and handsome.
        Moja koleżanka jest bardzo miła. | My friend is very nice.;My friend is very kind.
        Czy on jest leniwy? — Nie, jest pracowity! | Is he lazy? — No, he is hard-working!
        Anna jest młoda, wesoła i inteligentna. | Anna is young, cheerful and intelligent.
      `,fills:`
        Ola jest ___. (wysoki) | wysoka | wysoki;wysokie | Ola is tall.
        Pan Jan jest ___. (miły) | miły | miła;miłe | Mr Jan is nice.
        Moja siostra jest ___. (pracowity) | pracowita | pracowity;pracowite | My sister is hard-working.
        Ten student jest ___. (inteligentny) | inteligentny | inteligentna;inteligentne | This student is intelligent.
      `}),o(`4-4`,`🔑`,`Whose is it?`,`Possessives: my, your, our, their`,{tips:[i(`mój / moja / moje`,`${s([``,`♂`,`♀`,`⚪ & plural things`],[[`my`,`mój`,`moja`,`moje`],[`your (ty)`,`twój`,`twoja`,`twoje`],[`our`,`nasz`,`nasza`,`nasze`],[`your (wy)`,`wasz`,`wasza`,`wasze`],[`his / her / their`,`jego / jej / ich`,`(never change)`,``]])}
          <p><b>Czyj? Czyja? Czyje?</b> = Whose? — <b>Czyj to jest klucz?</b> — <b>Mój!</b></p>`)],words:`
        Czyj to jest? | Whose is it? | 🤔
        mój | my (masculine);my;mine | 🙋
        moja | my (feminine);my;mine | 🙋‍♀️
        moje | my (neuter);my;mine | 🙋
        twoja | your (feminine);your;yours | 👉
        nasz | our;ours | 👪
        wasz | your (plural);yours | 👥
        ich | their;theirs | 👫
        ulubiony | favourite;favorite | ⭐
      `,sentences:`
        Czyj to jest długopis? — To jest mój długopis. | Whose pen is it? — It is my pen.;Whose pen is this? — This is my pen.
        Czyja to jest torebka? — Jej. | Whose handbag is it? — Hers.;Whose bag is this? — Hers.
        To jest nasz nowy dom. | This is our new house.
        Gdzie są twoje klucze? | Where are your keys?
        Moja ulubiona książka jest stara. | My favourite book is old.;My favorite book is old.
      `,fills:`
        To jest ___ telefon. (my) | mój | moja;moje | This is my phone.
        To jest ___ lampa. (my) | moja | mój;moje | This is my lamp.
        To są ___ książki. (your, ty) | twoje | twój;twoja | These are your books.
        ___ to jest okno? | Czyje | Czyj;Czyja | Whose window is it?
        To jest ___ mieszkanie. (our) | nasze | nasz;nasza | This is our flat.
      `,dialogues:[r(`Lost and found`,`
          Pani Ewa: Czyj to jest klucz? | Whose key is this?
          ?Ty: To mój klucz! Dziękuję! | It’s my key! Thank you! # To moja klucz! # Twoja klucz, proszę.
          Pani Ewa: A czyja jest ta czerwona torebka? | And whose is this red handbag?
          ?Ty: Nie wiem. Może Anny? | I don’t know. Maybe Anna’s? # Moje czerwone torebka. # Czyj jest czerwony.
        `)]})],story:a(`Mój przyjaciel Tomek`,`
      Mój przyjaciel ma na imię Tomek. | My friend’s name is Tomek.
      Tomek jest wysoki i szczupły. | Tomek is tall and slim.
      Jest bardzo sympatyczny i wesoły, ale trochę leniwy. | He is very nice and cheerful, but a bit lazy.
      Ma nowy, czerwony rower. | He has a new, red bike.
      Jego ulubiony kolor to zielony. | His favourite colour is green.
    `,`
      + Tomek jest wysoki. | Tomek is tall.
      - Tomek jest smutny. | Tomek is sad.
      - Rower Tomka jest stary. | Tomek’s bike is old.
      + Ulubiony kolor Tomka to zielony. | Tomek’s favourite colour is green.
    `)}],ie=n(`interesować się`,`to be interested in`,`interesuję się, interesujesz się, interesuje się, interesujemy się, interesujecie się, interesują się`),g=n(`czytać`,`to read`,`czytam, czytasz, czyta, czytamy, czytacie, czytają`),_=n(`grać`,`to play`,`gram, grasz, gra, gramy, gracie, grają`),ae=n(`słuchać`,`to listen`,`słucham, słuchasz, słucha, słuchamy, słuchacie, słuchają`),oe=n(`lubić`,`to like`,`lubię, lubisz, lubi, lubimy, lubicie, lubią`),v=n(`chodzić`,`to go (on foot, regularly)`,`chodzę, chodzisz, chodzi, chodzimy, chodzicie, chodzą`),se=n(`robić`,`to do; to make`,`robię, robisz, robi, robimy, robicie, robią`),y=n(`musieć`,`must; to have to`,`muszę, musisz, musi, musimy, musicie, muszą`),ce=n(`pisać`,`to write`,`piszę, piszesz, pisze, piszemy, piszecie, piszą`),le=n(`pracować`,`to work`,`pracuję, pracujesz, pracuje, pracujemy, pracujecie, pracują`),ue=n(`iść`,`to go (on foot, now)`,`idę, idziesz, idzie, idziemy, idziecie, idą`),de=n(`jechać`,`to go (by vehicle)`,`jadę, jedziesz, jedzie, jedziemy, jedziecie, jadą`),et=n(`wstawać`,`to get up`,`wstaję, wstajesz, wstaje, wstajemy, wstajecie, wstają`),tt=n(`jeść`,`to eat`,`jem, jesz, je, jemy, jecie, jedzą`),nt=n(`móc`,`can; to be able to`,`mogę, możesz, może, możemy, możecie, mogą`),rt=n(`chcieć`,`to want`,`chcę, chcesz, chce, chcemy, chcecie, chcą`),it=[{n:5,pl:`Jestem obcokrajowcem`,en:`Nationalities & interests`,color:`#ff4b4b`,icon:`🌎`,tools:[],can:[`Name countries, continents and nationalities`,`Say who you are with być + instrumental: Jestem studentem`,`Talk about your interests: Interesuję się muzyką`],lessons:[o(`5-1`,`🗺️`,`Countries & continents`,`Name countries and continents`,{words:`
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
      `,sentences:`
        Polska jest w Europie. | Poland is in Europe.
        Chiny i Japonia są w Azji. | China and Japan are in Asia.
        Niemcy to duży kraj. | Germany is a big country.
        Mój kraj to Hiszpania. | My country is Spain.
      `,fills:`
        Jestem z ___. (Polska) | Polski | Polska;Polsce | I’m from Poland.
        Mieszkam w ___. (Polska) | Polsce | Polski;Polska | I live in Poland.
        Ona jest z ___. (Niemcy) | Niemiec | Niemcy;Niemcach | She is from Germany.
      `}),o(`5-2`,`🧑‍🤝‍🧑`,`Nationalities`,`Say what nationality someone is`,{tips:[i(`Nationalities have ♂ and ♀ forms`,`${s([`country`,`♂`,`♀`,`adjective`],[[`Polska`,`Polak`,`Polka`,`polski`],[`Niemcy`,`Niemiec`,`Niemka`,`niemiecki`],[`Francja`,`Francuz`,`Francuzka`,`francuski`],[`Hiszpania`,`Hiszpan`,`Hiszpanka`,`hiszpański`],[`Włochy`,`Włoch`,`Włoszka`,`włoski`],[`Ukraina`,`Ukrainiec`,`Ukrainka`,`ukraiński`],[`Anglia`,`Anglik`,`Angielka`,`angielski`]])}
          <p>✍️ People get a <b>capital letter</b> (Polak), adjectives and languages don’t (polski).</p>
          <p><b>obcokrajowiec / cudzoziemiec</b> = foreigner (♀ <b>cudzoziemka</b>).</p>`)],words:`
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
      `,sentences:`
        On jest Polakiem, a ona jest Francuzką. | He is a Pole, and she is French.;He is Polish and she is French.
        Jaka jest twoja narodowość? | What is your nationality?
        Marco to Włoch, a Giulia to Włoszka. | Marco is Italian, and Giulia is Italian.
        W Polsce jestem obcokrajowcem. | In Poland I am a foreigner.;I am a foreigner in Poland.
      `,fills:`
        Hans jest z Niemiec. To ___. | Niemiec | Niemka;Niemcy | Hans is from Germany. He’s German.
        Olena jest z Ukrainy. To ___. | Ukrainka | Ukrainiec;Ukraina | Olena is from Ukraine. She’s Ukrainian.
        Pierre jest z Francji. To ___. | Francuz | Francuzka;Francja | Pierre is from France. He’s French.
      `}),o(`5-3`,`🪞`,`Kim jesteś? — instrumental`,`Use być + instrumental to say who you are`,{tips:[i(`Jestem + instrumental`,`<p>When <b>być</b> connects two nouns, the second goes into the <b>instrumental</b> case (narzędnik). Ask <b>Kim jesteś?</b> (Who are you?)</p>
          ${s([``,`nominative`,`instrumental`,`ending`],[[`♂`,`student, Polak, lekarz`,`student<b>em</b>, Polaki<b>em</b>, lekarz<b>em</b>`,`-em (-iem after k, g)`],[`♀`,`studentka, Polka, lekarka`,`studentk<b>ą</b>, Polk<b>ą</b>, lekark<b>ą</b>`,`-ą`],[`adjective ♂`,`dobry, polski`,`dobr<b>ym</b>, polsk<b>im</b>`,`-ym / -im`],[`adjective ♀`,`dobra, polska`,`dobr<b>ą</b>, polsk<b>ą</b>`,`-ą`]])}
          <p>Jestem <b>dobrym studentem</b>. — Ona jest <b>miłą nauczycielką</b>.</p>
          <p>⚠️ With <b>To jest…</b> there’s no change: <b>To jest student.</b> but <b>On jest studentem.</b></p>`)],words:`
        Kim jesteś? | Who are you?;What do you do? | 🪞
        studentem | (am a) student (instrumental, male) | 🧑‍🎓
        studentką | (am a) student (instrumental, female) | 👩‍🎓
        lekarzem | (am a) doctor (instrumental, male) | 👨‍⚕️
        nauczycielką | (am a) teacher (instrumental, female) | 👩‍🏫
        Polakiem | (am a) Pole (instrumental, male) | 🇵🇱
        Polką | (am a) Pole (instrumental, female) | 🇵🇱
        cudzoziemką | (am a) foreigner (instrumental, female) | 🧳
      `,sentences:`
        Kim jesteś? — Jestem studentem. | Who are you? — I am a student.;What do you do? — I am a student.
        Ona jest dobrą nauczycielką. | She is a good teacher.
        Mój tata jest lekarzem. | My dad is a doctor.;My father is a doctor.
        Jesteś Polką? — Nie, jestem Hiszpanką. | Are you Polish? — No, I am Spanish.
        Pan Nowak jest miłym człowiekiem. | Mr Nowak is a nice person.;Mr Nowak is a nice man.
      `,fills:`
        Jestem ___. (student) | studentem | student;studentą | I am a student.
        Anna jest ___. (lekarka) | lekarką | lekarka;lekarkiem | Anna is a doctor.
        Czy (ty) jesteś ___? (Niemiec) | Niemcem | Niemiec;Niemcą | Are you German?
        On jest ___ studentem. (dobry) | dobrym | dobry;dobrą | He is a good student.
        Ona jest ___ aktorką. (polski) | polską | polski;polskim | She is a Polish actress.
        To jest ___. (student) | student | studentem;studentą | This is a student.
      `}),o(`5-4`,`🎸`,`Interests`,`Talk about what you are interested in`,{tips:[i(`interesować się + instrumental`,`<p><b>Czym się interesujesz?</b> (What are you interested in?) — <b>Interesuję się muzyką.</b></p>
          <p>The instrumental again: ♀ -a → <b>-ą</b> (muzyka → muzyką), ♂ / ⚪ → <b>-em</b> (sport → sportem, kino → kinem), plural → <b>-ami</b> (podróże → podróżami).</p>
          ${l(ie)}`)],words:`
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
      `,conj:[ie],sentences:`
        Interesuję się muzyką i sztuką. | I am interested in music and art.;I'm interested in music and art.
        Czym się pani interesuje? | What are you interested in, madam?;What are you interested in?
        Mój brat interesuje się sportem. | My brother is interested in sport.;My brother is interested in sports.
        Interesujemy się historią Polski. | We are interested in the history of Poland.;We are interested in Polish history.
      `,fills:`
        Interesuję się ___. (muzyka) | muzyką | muzyka;muzykiem | I’m interested in music.
        On interesuje się ___. (sport) | sportem | sport;sportą | He’s interested in sport.
        Czym się ___? (wy) | interesujecie | interesujemy;interesują | What are you interested in?
        Oni ___ się modą. | interesują | interesuje;interesujecie | They are interested in fashion.
      `,dialogues:[r(`Language exchange`,`
          Kasia: Cześć! Kim jesteś? | Hi! Who are you?
          ?Ty: Jestem studentem z Anglii. | I’m a student from England. # Jestem student z Anglia. # Jesteś studentem z Anglii.
          Kasia: Super! Czym się interesujesz? | Great! What are you interested in?
          ?Ty: Interesuję się muzyką i podróżami. | I’m interested in music and travelling. # Interesuję się muzyka i podróże. # Interesujesz się muzyką.
          Kasia: Ja też! | Me too!
        `)]})],story:a(`Nasza grupa`,`
      W naszej grupie jest dziesięć osób. | There are ten people in our group.
      Ahmed jest z Egiptu. Jest inżynierem i interesuje się sportem. | Ahmed is from Egypt. He is an engineer and is interested in sport.
      Yuki jest Japonką. Jest studentką i interesuje się modą. | Yuki is Japanese. She is a student and is interested in fashion.
      Carlos jest Hiszpanem. Interesuje się historią i literaturą. | Carlos is Spanish. He is interested in history and literature.
      Nasza nauczycielka, pani Ewa, jest Polką. | Our teacher, Mrs Ewa, is Polish.
    `,`
      + Ahmed jest inżynierem. | Ahmed is an engineer.
      - Yuki jest Chinką. | Yuki is Chinese.
      + Carlos interesuje się literaturą. | Carlos is interested in literature.
      - Pani Ewa jest Hiszpanką. | Mrs Ewa is Spanish.
    `)},{n:6,pl:`Wieczorem czytam książkę`,en:`Free time & my week`,color:`#2b70c9`,icon:`📖`,tools:[`conjugation`],can:[`Name the days of the week and parts of the day`,`Conjugate -m/-sz verbs: czytam, czytasz…`,`Say what you play: grać w tenisa, grać na gitarze`,`Say who you do things with: z kolegą, z mamą`],lessons:[o(`6-1`,`📅`,`Days of the week`,`Name the days and say “on Monday”`,{tips:[i(`w + day = on (day)`,`${s([`day`,`on…`],[[`poniedziałek`,`w poniedziałek`],[`wtorek`,`<b>we</b> wtorek`],[`środa`,`w środ<b>ę</b>`],[`czwartek`,`w czwartek`],[`piątek`,`w piątek`],[`sobota`,`w sobot<b>ę</b>`],[`niedziela`,`w niedziel<b>ę</b>`]])}
          <p>Feminine days change <b>-a → -ę</b> (accusative). <b>we</b> wtorek is just easier to say than “w wtorek”.</p>
          <p>💡 Memory hook: <b>czwartek</b> ← <i>czwarty</i> (fourth), <b>piątek</b> ← <i>piąty</i> (fifth), <b>środa</b> = “middle” of the week.</p>`)],words:`
        poniedziałek | Monday | 1️⃣
        wtorek | Tuesday | 2️⃣
        środa | Wednesday | 3️⃣
        czwartek | Thursday | 4️⃣
        piątek | Friday | 5️⃣
        sobota | Saturday | 6️⃣
        niedziela | Sunday | 7️⃣
        weekend | weekend | 🏖️
        Kiedy? | When? | ⏳
      `,sentences:`
        W poniedziałek mam lekcję polskiego. | On Monday I have a Polish lesson.
        We wtorek pracuję. | On Tuesday I work.;I work on Tuesday.
        W sobotę i w niedzielę odpoczywam. | On Saturday and on Sunday I rest.;I rest on Saturday and Sunday.
        Kiedy masz egzamin? — W piątek. | When do you have an exam? — On Friday.;When is your exam? — On Friday.
      `,fills:`
        ___ wtorek | we | w;na | on Tuesday
        w ___ (sobota) | sobotę | sobota;soboty | on Saturday
        w ___ (środa) | środę | środa;środy | on Wednesday
        Po czwartku jest ___. | piątek | środa;sobota | After Thursday comes Friday.
      `}),o(`6-2`,`🌅`,`Parts of the day`,`Morning, afternoon, evening and night`,{words:`
        rano | in the morning;morning | 🌅
        przed południem | before noon;in the morning | 🕙
        w południe | at noon;at midday | 🕛
        po południu | in the afternoon;afternoon | 🌤️
        wieczorem | in the evening;evening | 🌆
        w nocy | at night | 🌙
        dzisiaj | today | 📍
        jutro | tomorrow | ➡️
        codziennie | every day;daily | 🔁
      `,sentences:`
        Rano piję kawę. | In the morning I drink coffee.;I drink coffee in the morning.
        Wieczorem czytam książkę. | In the evening I read a book.;I read a book in the evening.
        Po południu jestem w pracy. | In the afternoon I am at work.;I am at work in the afternoon.
        Co robisz dzisiaj wieczorem? | What are you doing this evening?;What are you doing tonight?
        W nocy śpię. | At night I sleep.;I sleep at night.
      `}),o(`6-3`,`🎧`,`Free time: -m, -sz verbs`,`Conjugate verbs like czytać`,{tips:[i(`Group 1: -am, -asz (the easiest one!)`,`<p>Most verbs ending in <b>-ać</b> follow this pattern. Learn one, know hundreds:</p>
          ${l(g,_,ae)}
          <p>Same pattern: <b>oglądać</b> (to watch), <b>śpiewać</b> (to sing), <b>pływać</b> (to swim), <b>biegać</b> (to run), <b>odpoczywać</b> (to rest), <b>sprzątać</b> (to clean), <b>mieszkać</b>, <b>znać</b>, <b>mieć</b>.</p>`)],words:`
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
      `,conj:[g,_,ae],sentences:`
        Co robisz w czasie wolnym? | What do you do in your free time?
        Wieczorem czytam książkę albo oglądam film. | In the evening I read a book or watch a film.;In the evening I read a book or watch a movie.
        W sobotę pływam i biegam. | On Saturday I swim and run.
        Oni często słuchają muzyki. | They often listen to music.
        Sprzątamy mieszkanie w niedzielę. | We clean the flat on Sunday.;We clean the apartment on Sunday.
      `,fills:`
        Ja ___ książkę. (czytać) | czytam | czytasz;czyta | I’m reading a book.
        Ty ___ telewizję. (oglądać) | oglądasz | oglądam;ogląda | You watch TV.
        My ___ w weekend. (odpoczywać) | odpoczywamy | odpoczywacie;odpoczywają | We rest at the weekend.
        Czy wy ___ ? (śpiewać) | śpiewacie | śpiewamy;śpiewają | Do you sing?
        Anna ___ codziennie. (biegać) | biega | biegam;biegają | Anna runs every day.
      `}),o(`6-4`,`🎻`,`Playing & who with`,`grać w / grać na and z kim?`,{tips:[i(`grać w vs. grać na`,`<p>⚽ Sports & games: <b>grać w</b> + accusative — <b>grać w piłkę nożną, w tenisa, w szachy, w karty</b>.</p>
          <p>🎸 Instruments: <b>grać na</b> + locative — <b>grać na gitarze, na pianinie, na skrzypcach</b>.</p>
          <p>👥 <b>Z kim?</b> (With whom?) — <b>z</b> + instrumental: z kolegą, z koleżanką, z mamą, z bratem, z przyjaciółmi.</p>`)],words:`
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
      `,sentences:`
        W sobotę gram w tenisa z kolegą. | On Saturday I play tennis with a friend.
        Moja siostra gra na pianinie. | My sister plays the piano.
        Z kim grasz w szachy? | Who do you play chess with?;With whom do you play chess?
        Wieczorem gramy w gry komputerowe. | In the evening we play computer games.
        Czy grasz na gitarze? | Do you play the guitar?
      `,fills:`
        Gram ___ piłkę nożną. | w | na;z | I play football.
        Gram ___ gitarze. | na | w;z | I play the guitar.
        Gram w tenisa ___ kolegą. | z | w;na | I play tennis with a friend.
        Oni ___ w karty. | grają | gracie;gra | They play cards.
      `,dialogues:[r(`Planning the week`,`
          Marek: Co robisz w czwartek wieczorem? | What are you doing on Thursday evening?
          ?Ty: W czwartek gram w tenisa z kolegą. | On Thursday I play tennis with a friend. # W czwartek gram na tenisie. # We czwartek grasz tenis.
          Marek: A w sobotę? | And on Saturday?
          ?Ty: W sobotę odpoczywam i czytam książkę. | On Saturday I rest and read a book. # W sobota odpoczywać. # Na sobotę czytamy.
          Marek: Może gramy w szachy w niedzielę? | Maybe we play chess on Sunday?
          ?Ty: Dobrze! Do niedzieli! | OK! See you on Sunday! # Gram na szachach! # Nie rozumiem, dobranoc.
        `)]})],story:a(`Tydzień Glorii`,`
      W poniedziałek i we wtorek Gloria ma lekcje polskiego. | On Monday and Tuesday Gloria has Polish lessons.
      W środę po południu gra w tenisa z koleżanką. | On Wednesday afternoon she plays tennis with a friend.
      W czwartek wieczorem czyta książki. | On Thursday evening she reads books.
      W piątek słucha muzyki i tańczy w klubie. | On Friday she listens to music and dances in a club.
      W weekend Gloria odpoczywa i rozmawia z mamą przez telefon. | At the weekend Gloria rests and talks to her mum on the phone.
    `,`
      + Gloria ma lekcje polskiego we wtorek. | Gloria has Polish lessons on Tuesday.
      - W środę Gloria gra na gitarze. | On Wednesday Gloria plays the guitar.
      + W czwartek wieczorem Gloria czyta. | On Thursday evening Gloria reads.
      - W weekend Gloria dużo pracuje. | At the weekend Gloria works a lot.
    `)},{n:7,pl:`Często chodzę do kina`,en:`How often? Going out & opinions`,color:`#00cd9c`,icon:`🎬`,tools:[`conjugation`],can:[`Say how often you do things: zawsze, często, nigdy nie…`,`Conjugate -ę/-isz verbs: lubię, lubisz…`,`Say where you go: do kina, na basen`,`Express opinions: Myślę, że… Moim zdaniem…`],lessons:[o(`7-1`,`🔁`,`How often?`,`Frequency words`,{tips:[i(`Nigdy NIE — double negation is correct!`,`<p>In Polish you say <b>Nigdy nie</b> piję kawy — literally “I never don’t drink coffee”. With <b>nigdy</b> you <i>always</i> need <b>nie</b>.</p>
          <p>Scale: <b>zawsze</b> 100% → <b>zwykle</b> → <b>często</b> → <b>czasami</b> → <b>rzadko</b> → <b>nigdy nie</b> 0%</p>
          <p><b>raz</b> w tygodniu (once a week), <b>dwa razy</b> w tygodniu, <b>pięć razy</b> w miesiącu.</p>`)],words:`
        zawsze | always | 💯
        zwykle | usually | 🙂
        często | often | 🔁
        czasami | sometimes | 🔀
        rzadko | rarely;seldom | 🐢
        nigdy nie | never | 🚫
        raz w tygodniu | once a week | 1️⃣
        dwa razy w tygodniu | twice a week;two times a week | 2️⃣
        Jak często? | How often? | ❔
      `,sentences:`
        Jak często chodzisz do kina? | How often do you go to the cinema?;How often do you go to the movies?
        Rzadko oglądam telewizję. | I rarely watch TV.;I seldom watch television.
        Nigdy nie gram w karty. | I never play cards.
        Biegam dwa razy w tygodniu. | I run twice a week.;I jog twice a week.
        Zawsze rano piję kawę. | I always drink coffee in the morning.
      `,fills:`
        Nigdy ___ czytam gazet. | nie | tak;zawsze | I never read newspapers.
        Gram w tenisa raz w ___. | tygodniu | tydzień;tygodnia | I play tennis once a week.
        ___ chodzisz na basen? — Codziennie. | Jak często | Kiedy;Z kim | How often do you go swimming? — Every day.
      `}),o(`7-2`,`❤️`,`I like: -ę, -isz verbs`,`Conjugate lubić, robić, chodzić`,{tips:[i(`Group 2: -ę, -isz / -ysz`,`${l(oe,se,v)}
          <p>⚠️ Note the change in <b>ja</b> and <b>oni</b>: chodzić → cho<b>dzę</b>, cho<b>dzą</b>; but ty cho<b>dzisz</b>.</p>
          <p>After <b>cz, sz, rz, ż</b> you get <b>-ysz</b>: tańczyć → tańczę, tańcz<b>ysz</b>; uczyć się → uczę się, ucz<b>ysz</b> się.</p>
          <p><b>lubić</b> + infinitive: <b>Lubię tańczyć.</b> (I like dancing.)</p>`)],words:`
        lubić | to like | ❤️
        robić | to do;to make | 🛠️
        chodzić | to go (on foot, regularly);to walk | 🚶
        tańczyć | to dance | 💃
        mówić | to speak;to say | 🗣️
        Co lubisz robić? | What do you like to do?;What do you like doing? | 🤔
        lubię | I like | 👍
        nie lubię | I don't like;I do not like | 👎
      `,conj:[oe,se,v],sentences:`
        Lubię tańczyć i śpiewać. | I like dancing and singing.;I like to dance and sing.
        Co robisz w weekend? | What do you do at the weekend?;What are you doing at the weekend?
        Nie lubię gotować. | I don't like cooking.;I don't like to cook.
        Oni często chodzą na spacer. | They often go for a walk.
        Czy lubicie tańczyć? | Do you like dancing?;Do you like to dance?
      `,fills:`
        Ja ___ kawę. (lubić) | lubię | lubisz;lubią | I like coffee.
        Co ty ___? (robić) | robisz | robię;robi | What are you doing?
        Oni ___ do kina. (chodzić) | chodzą | chodzę;chodzicie | They go to the cinema.
        My ___ po polsku. (mówić) | mówimy | mówicie;mówię | We speak Polish.
        Ona dobrze ___. (tańczyć) | tańczy | tańczę;tańczysz | She dances well.
      `}),o(`7-3`,`🎭`,`Where to?`,`chodzić do… / na…`,{tips:[i(`Dokąd? — do or na?`,`<p><b>do</b> + genitive for buildings & places you enter: <b>do kina, do teatru, do kawiarni, do pracy, do parku</b>.</p>
          <p><b>na</b> + accusative for events & activities (and some places): <b>na koncert, na spacer, na zakupy, na basen, na siłownię, na uniwersytet</b>.</p>
          <p>💡 Learn them as chunks, not rules — that’s how native speakers store them.</p>`)],words:`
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
      `,sentences:`
        Często chodzę do kina. | I often go to the cinema.;I often go to the movies.
        W sobotę idziemy na koncert. | On Saturday we are going to a concert.
        Dokąd idziesz? — Do pracy. | Where are you going? — To work.
        Raz w tygodniu chodzę na siłownię. | Once a week I go to the gym.;I go to the gym once a week.
        Ona rzadko chodzi do teatru. | She rarely goes to the theatre.;She rarely goes to the theater.
      `,fills:`
        Chodzę ___ kina. | do | na;w | I go to the cinema.
        Chodzę ___ basen. | na | do;w | I go to the swimming pool.
        Idziemy ___ spacer. | na | do;z | We’re going for a walk.
        Idę ___ pracy. | do | na;w | I’m going to work.
      `}),o(`7-4`,`💭`,`Must & opinions`,`musieć, “Myślę, że…”, “Po co? Żeby…”`,{tips:[i(`musieć + infinitive · opinions`,`${l(y)}
          <p><b>Muszę się uczyć.</b> (I have to study.) — <b>Musisz odpocząć!</b> (You must rest!)</p>
          <p>Opinions: <b>Myślę, że…</b> · <b>Moim zdaniem…</b> · <b>Według mnie…</b></p>
          <p><b>Po co?</b> (What for?) — <b>Żeby…</b> + infinitive: <i>Po co chodzisz na siłownię? — Żeby być w formie.</i></p>`)],words:`
        muszę | I must;I have to | ❗
        musisz | you must;you have to | 👉
        Myślę, że… | I think that…;I think… | 💭
        Moim zdaniem… | In my opinion… | 🗨️
        Według mnie… | According to me…;In my view… | 🧐
        Po co? | What for? | 🎯
        egzamin | exam;examination | 📝
        zadanie domowe | homework | 🏠
      `,conj:[y],sentences:`
        Dzisiaj muszę zrobić zadanie domowe. | Today I have to do my homework.;Today I must do homework.;Today I have to do homework.
        Myślę, że polski jest ładny. | I think that Polish is beautiful.;I think Polish is beautiful.
        Moim zdaniem ten film jest nudny. | In my opinion this film is boring.;In my opinion this movie is boring.
        Po co chodzisz na siłownię? — Żeby być w formie. | What do you go to the gym for? — To be in shape.;Why do you go to the gym? — To be in shape.
        Studenci muszą dużo się uczyć. | Students have to study a lot.;Students must learn a lot.
      `,fills:`
        Ja ___ iść do pracy. (musieć) | muszę | musisz;musi | I must go to work.
        Oni ___ się uczyć. (musieć) | muszą | musimy;musicie | They have to study.
        Myślę, ___ to jest dobry pomysł. | że | żeby;bo | I think that’s a good idea.
        ___ zdaniem polski jest trudny. | Moim | Mój;Według | In my opinion Polish is difficult.
      `,dialogues:[r(`Student life`,`
          Ola: Idziemy dzisiaj do kina? | Shall we go to the cinema today?
          ?Ty: Niestety nie mogę. Muszę się uczyć. | Unfortunately I can’t. I have to study. # Muszę do kina nie. # Lubię kino, bo egzamin.
          Ola: Masz egzamin? | You have an exam?
          ?Ty: Tak, jutro. Myślę, że będzie trudny. | Yes, tomorrow. I think it will be difficult. # Tak, wczoraj byłam. # Nigdy egzamin.
          Ola: Powodzenia! | Good luck!
        `)]})],story:a(`Życie studenta`,`
      Pedro jest studentem w Łodzi. | Pedro is a student in Łódź.
      Codziennie chodzi na uniwersytet. | Every day he goes to the university.
      Dwa razy w tygodniu chodzi na siłownię, żeby być w formie. | Twice a week he goes to the gym to stay in shape.
      Często chodzi do kina, ale nigdy nie chodzi do teatru. | He often goes to the cinema, but he never goes to the theatre.
      Moim zdaniem Pedro za mało się uczy! | In my opinion, Pedro studies too little!
    `,`
      + Pedro codziennie chodzi na uniwersytet. | Pedro goes to the university every day.
      - Pedro często chodzi do teatru. | Pedro often goes to the theatre.
      + Pedro chodzi na siłownię dwa razy w tygodniu. | Pedro goes to the gym twice a week.
    `)},{n:8,pl:`W weekend planuję odpoczywać`,en:`Weekend plans & flatmates`,color:`#ffc800`,icon:`🏖️`,tools:[`conjugation`],can:[`Conjugate -ę/-esz verbs: piszę, piszesz; pracuję…`,`Talk about weekend plans with planować + infinitive`,`Talk about life with a flatmate`,`Join ideas with i, ale, bo, albo, ani… ani`],lessons:[o(`8-1`,`✍️`,`-ę, -esz verbs`,`Conjugate pisać, pracować, iść, jechać`,{tips:[i(`Group 3: -ę, -esz`,`<p>Verbs in <b>-ować</b> become <b>-uję, -ujesz</b>: pracować → pracuję, planować → planuję, gotować → gotuję.</p>
          ${l(ce,le)}
          <p>Two irregular movers: <b>iść</b> (on foot) and <b>jechać</b> (by car / bus / train):</p>
          ${l(ue,de)}`)],words:`
        pisać | to write | ✍️
        pracować | to work | 💼
        gotować | to cook | 🍳
        planować | to plan | 🗓️
        pić | to drink | 🥤
        iść | to go (on foot);to walk | 🚶
        jechać | to go (by vehicle);to ride;to drive | 🚗
        spać | to sleep | 😴
      `,conj:[ce,le,ue,de],sentences:`
        Piszę list do mamy. | I am writing a letter to mum.;I'm writing a letter to my mother.
        Gdzie pracujesz? | Where do you work?
        Jutro jadę do Krakowa. | Tomorrow I am going to Kraków.;Tomorrow I'm going to Krakow.
        Idziemy do parku. | We are going to the park.;We're walking to the park.
        On gotuje obiad, a ona pije herbatę. | He is cooking dinner, and she is drinking tea.
      `,fills:`
        Ja ___ e-mail. (pisać) | piszę | pisze;piszesz | I’m writing an e-mail.
        Gdzie ___ twój brat? (pracować) | pracuje | pracuję;pracujesz | Where does your brother work?
        My ___ autobusem. (jechać) | jedziemy | jadą;jedziecie | We’re going by bus.
        Oni ___ do szkoły. (iść) | idą | idziecie;idę | They are walking to school.
        Co ___ na obiad? (gotować, ty) | gotujesz | gotuję;gotuje | What are you cooking for lunch?
      `}),o(`8-2`,`🗓️`,`Weekend plans`,`planować + infinitive`,{words:`
        planuję | I plan;I'm planning | 🗓️
        spać długo | to sleep in;to sleep long | 🛌
        spotkać się z przyjaciółmi | to meet friends;to meet up with friends | 🍻
        iść na imprezę | to go to a party | 🎉
        jechać na wycieczkę | to go on a trip | 🚌
        robić zakupy | to do shopping;to shop | 🛒
        nic nie robić | to do nothing | 🛋️
        odpocząć | to have a rest;to rest | 😌
      `,sentences:`
        W weekend planuję odpoczywać. | At the weekend I plan to rest.;I'm planning to rest at the weekend.
        W sobotę planujemy jechać na wycieczkę. | On Saturday we are planning to go on a trip.;On Saturday we plan to go on a trip.
        W niedzielę chcę spać długo i nic nie robić. | On Sunday I want to sleep in and do nothing.
        Co planujesz robić w weekend? | What are you planning to do at the weekend?;What do you plan to do at the weekend?
        Wieczorem idę na imprezę. | In the evening I'm going to a party.
      `,fills:`
        W piątek ___ iść do kina. (planować, ja) | planuję | planujesz;planuje | On Friday I plan to go to the cinema.
        Co ___ robić w sobotę? (planować, wy) | planujecie | planujemy;planują | What are you planning to do on Saturday?
        W niedzielę nic ___ robię. | nie | tak;nigdy | On Sunday I do nothing.
      `,dialogues:[r(`Weekend chat`,`
          Kasia: Co planujesz robić w weekend? | What are you planning to do at the weekend?
          ?Ty: W sobotę planuję jechać na wycieczkę. | On Saturday I’m planning to go on a trip. # W sobotę planuję jadę wycieczka. # Planujesz w sobota.
          Kasia: A w niedzielę? | And on Sunday?
          ?Ty: W niedzielę chcę spać długo i nic nie robić. | On Sunday I want to sleep in and do nothing. # W niedzielę nic robię wszystko. # Niedziela śpię długi.
          Kasia: Brzmi idealnie! | Sounds perfect!
        `)]}),o(`8-3`,`🏠`,`Living with a flatmate`,`Rooms and chores`,{words:`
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
      `,sentences:`
        Mój współlokator nigdy nie zmywa naczyń. | My flatmate never washes the dishes.;My roommate never does the dishes.
        Kto dzisiaj wynosi śmieci? | Who is taking out the rubbish today?;Who takes out the trash today?
        Nasze mieszkanie ma dwa pokoje, kuchnię i łazienkę. | Our flat has two rooms, a kitchen and a bathroom.;Our apartment has two rooms, a kitchen and a bathroom.
        Proszę, nie słuchaj muzyki tak głośno! | Please don't listen to music so loudly!
        W nocy musi być cicho. | At night it must be quiet.;It has to be quiet at night.
      `,fills:`
        Gotuję w ___. | kuchni | łazience;pokoju | I cook in the kitchen.
        Moja ___ jest bardzo miła. | współlokatorka | współlokator;współlokatorzy | My flatmate is very nice.
        W nocy jest ___. | cicho | głośno;cichy | It’s quiet at night.
      `}),o(`8-4`,`🔗`,`Linking words`,`i, a, ale, bo, ponieważ, albo, ani… ani`,{tips:[i(`Little words, big difference`,`${s([`word`,`meaning`,`example`],[[`i`,`and (adding)`,`Czytam <b>i</b> piszę.`],[`a`,`and / while (contrast)`,`Ja czytam, <b>a</b> on śpi.`],[`ale`,`but`,`Lubię kawę, <b>ale</b> nie lubię herbaty.`],[`bo / ponieważ`,`because`,`Nie idę, <b>bo</b> jestem zmęczony.`],[`albo / lub`,`or (statement)`,`W sobotę gram w tenisa <b>albo</b> pływam.`],[`czy`,`or (question)`,`Kawa <b>czy</b> herbata?`],[`ani… ani`,`neither… nor`,`Nie lubię <b>ani</b> kawy, <b>ani</b> herbaty.`]])}`)],words:`
        i | and | ➕
        a | and;while;whereas | ↔️
        ale | but | ↩️
        ponieważ | because;since | ➡️
        albo | or | 🔀
        czy | or (in questions);whether | ❓
        ani… ani | neither… nor | 🚫
        zmęczony | tired | 🥱
      `,sentences:`
        Kawa czy herbata? | Coffee or tea?
        Ja pracuję, a mój współlokator śpi. | I am working, and my flatmate is sleeping.;I am working while my roommate is sleeping.
        Nie idę na imprezę, ponieważ jestem zmęczony. | I am not going to the party because I am tired.
        Lubię Kraków, ale mieszkam w Łodzi. | I like Kraków, but I live in Łódź.;I like Krakow but I live in Lodz.
        W niedzielę czytam albo oglądam filmy. | On Sunday I read or watch films.;On Sunday I read or watch movies.
      `,fills:`
        Kawa ___ herbata? | czy | albo;ani | Coffee or tea?
        Lubię pływać, ___ nie lubię biegać. | ale | i;bo | I like swimming, but I don’t like running.
        Nie idę do pracy, ___ jestem chory. | bo | ale;albo | I’m not going to work because I’m ill.
        Ja gotuję, ___ ty zmywasz naczynia. | a | ale;czy | I cook, and you wash the dishes.
        Nie piję ___ kawy, ani herbaty. | ani | i;albo | I drink neither coffee nor tea.
      `})],story:a(`Mój współlokator`,`
      Mieszkam z Tomkiem w małym mieszkaniu. | I live with Tomek in a small flat.
      Tomek jest miły, ale trochę leniwy. | Tomek is nice but a bit lazy.
      Nigdy nie zmywa naczyń i rzadko sprząta. | He never washes the dishes and rarely cleans.
      Wieczorem gra na gitarze bardzo głośno. | In the evening he plays the guitar very loudly.
      W weekend planujemy razem posprzątać mieszkanie. | At the weekend we are planning to clean the flat together.
    `,`
      - Tomek często sprząta. | Tomek often cleans.
      + Tomek gra na gitarze. | Tomek plays the guitar.
      + Mieszkanie jest małe. | The flat is small.
      - Tomek zawsze zmywa naczynia. | Tomek always washes the dishes.
    `)},{n:9,pl:`Codziennie wstaję o szóstej`,en:`Daily routine & telling the time`,color:`#ff86d0`,icon:`⏰`,tools:[`clock`,`conjugation`],can:[`Describe your daily routine`,`Ask and tell the time: Która jest godzina?`,`Say at what time: o szóstej, o ósmej trzydzieści`,`Use móc, chcieć, musieć to give advice`],lessons:[o(`9-1`,`🛏️`,`My daily routine`,`Describe a normal day`,{tips:[i(`Routine verbs`,`${l(et,tt)}
          <p><b>-wać</b> verbs like wstawać lose <b>-wa-</b>: wstaję, wstajesz (not “wstawam”).</p>
          <p>Reflexive verbs keep <b>się</b>: <b>myję się</b>, <b>ubieram się</b>, <b>kładę się spać</b>.</p>
          <p>Sequence words: <b>najpierw</b> (first) → <b>potem</b> (then) → <b>na końcu</b> (finally).</p>`)],words:`
        wstawać | to get up | ⏰
        myć się | to wash (yourself) | 🧼
        brać prysznic | to take a shower;to shower | 🚿
        ubierać się | to get dressed | 👕
        jeść śniadanie | to eat breakfast;to have breakfast | 🥣
        wracać do domu | to return home;to come back home | 🏡
        kłaść się spać | to go to bed | 🛌
        najpierw | first;first of all | 1️⃣
        potem | then;later;afterwards | ➡️
      `,conj:[et,tt],sentences:`
        Codziennie wstaję o szóstej. | Every day I get up at six.;I get up at six every day.
        Najpierw biorę prysznic, potem jem śniadanie. | First I take a shower, then I eat breakfast.;First I shower, then I have breakfast.
        Wracam do domu wieczorem. | I return home in the evening.;I come back home in the evening.
        O której się kładziesz spać? | What time do you go to bed?
        Co jesz na śniadanie? | What do you eat for breakfast?
      `,fills:`
        Ja ___ o siódmej. (wstawać) | wstaję | wstawam;wstaje | I get up at seven.
        Ty ___ śniadanie? (jeść) | jesz | jem;je | Are you eating breakfast?
        Oni ___ kanapki. (jeść) | jedzą | jemy;jecie | They are eating sandwiches.
        Najpierw się myję, ___ się ubieram. | potem | najpierw;bo | First I wash, then I get dressed.
      `}),o(`9-2`,`🕐`,`What time is it?`,`Tell the time with ordinal numbers`,{tips:[i(`Hours are ordinal and feminine`,`<p><b>Która jest godzina?</b> — <b>Jest ósma.</b> (It’s 8 o’clock — literally “the eighth (hour)”.)</p>
          ${s([``,``,``,``],[[`1 pierwsza`,`2 druga`,`3 trzecia`,`4 czwarta`],[`5 piąta`,`6 szósta`,`7 siódma`,`8 ósma`],[`9 dziewiąta`,`10 dziesiąta`,`11 jedenasta`,`12 dwunasta`]])}
          <p>Official style (timetables, 24 h): <b>osiemnasta trzydzieści</b> = 18:30.</p>
          <p>Informal style: <b>kwadrans po ósmej</b> (8:15), <b>wpół do dziewiątej</b> (8:30 — “half to nine”!), <b>za kwadrans dziewiąta</b> (8:45).</p>
          <p>🕰️ Practise on the <b>Clock trainer</b> node!</p>`)],words:`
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
      `,sentences:`
        Przepraszam, która jest godzina? | Excuse me, what time is it?
        Jest ósma trzydzieści. | It is eight thirty.;It's eight thirty.
        Jest wpół do dziewiątej. | It is half past eight.;It's half past eight.
        Jest kwadrans po trzeciej. | It is a quarter past three.;It's quarter past three.
        Jest za kwadrans szósta. | It is a quarter to six.;It's quarter to six.
      `,fills:`
        8:00 — Jest ___. | ósma | osiem;ósmej | It’s eight o’clock.
        3:00 — Jest ___. | trzecia | trzy;trzeciej | It’s three o’clock.
        7:30 — Jest wpół do ___. | ósmej | siódmej;ósma | It’s half past seven.
        12:00 — Jest ___. | dwunasta | dwanaście;druga | It’s twelve o’clock.
      `}),o(`9-3`,`⏱️`,`At what time?`,`O której? — o szóstej`,{tips:[i(`o + ordinal in -ej`,`<p><b>O której (godzinie)?</b> — <b>o</b> + hour ending in <b>-ej</b>:</p>
          ${s([``,``,``],[[`o pierwszej`,`o drugiej`,`o trzeciej`],[`o czwartej`,`o piątej`,`o szóstej`],[`o siódmej`,`o ósmej`,`o dziewiątej`],[`o dziesiątej`,`o jedenastej`,`o dwunastej`]])}
          <p><b>od</b> ósmej <b>do</b> szesnastej = from 8 to 16 (4 pm).</p>`)],words:`
        O której? | At what time?;What time? | ⏱️
        o szóstej | at six;at six o'clock | 🕕
        o siódmej | at seven;at seven o'clock | 🕖
        o ósmej | at eight;at eight o'clock | 🕗
        o dziewiątej | at nine;at nine o'clock | 🕘
        o dziesiątej | at ten;at ten o'clock | 🕙
        o dwunastej | at twelve;at noon | 🕛
        od… do… | from… to…;from… until… | ↔️
      `,sentences:`
        O której zaczynasz pracę? — O dziewiątej. | What time do you start work? — At nine.
        Pracuję od ósmej do szesnastej. | I work from eight to four.;I work from 8 to 16.
        Lekcja jest o dziesiątej trzydzieści. | The lesson is at ten thirty.
        O siódmej jem śniadanie. | At seven I eat breakfast.;I have breakfast at seven.
      `,fills:`
        Wstaję o ___. (6) | szóstej | szósta;sześć | I get up at six.
        Film jest o ___. (8) | ósmej | ósma;osiem | The film is at eight.
        ___ której jest koncert? | O | W;Na | What time is the concert?
        Sklep jest otwarty ___ dziewiątej do dwudziestej. | od | o;do | The shop is open from nine to eight pm.
      `}),o(`9-4`,`😊`,`Can, want, must — advice`,`móc, chcieć, musieć + infinitive`,{tips:[i(`Modal verbs + infinitive`,`${l(nt,rt)}
          <p><b>Mogę</b> pływać. (I can swim.) · <b>Chcę</b> spać. (I want to sleep.) · <b>Muszę</b> pracować. (I have to work.)</p>
          <p>Giving advice: <b>Musisz więcej spać!</b> · <b>Możesz chodzić na spacery.</b></p>
          <p>🧭 Summary of present tense groups: <b>-m/-sz</b> (czytam) · <b>-ę/-isz</b> (lubię) · <b>-ę/-esz</b> (piszę).</p>`)],words:`
        mogę | I can;I may | 💪
        możesz | you can;you may | 👉
        chcę | I want | 🙏
        chcesz | you want;do you want | ❔
        szczęśliwy | happy | 😃
        więcej | more | ➕
        mniej | less;fewer | ➖
        rada | advice;tip | 💡
      `,conj:[nt,rt],sentences:`
        Co robić, żeby być szczęśliwym? | What to do to be happy?;What should you do to be happy?
        Musisz więcej spać i mniej pracować. | You must sleep more and work less.;You have to sleep more and work less.
        Czy mogę otworzyć okno? | Can I open the window?;May I open the window?
        Chcemy iść na spacer. | We want to go for a walk.
        Nie mogę dzisiaj, muszę pracować. | I can't today, I have to work.
      `,fills:`
        Czy ___ mi pomóc? (móc, ty) | możesz | mogę;może | Can you help me?
        Oni ___ jechać do Gdańska. (chcieć) | chcą | chce;chcecie | They want to go to Gdańsk.
        My nie ___ dzisiaj przyjść. (móc) | możemy | mogą;możecie | We can’t come today.
        Co ___ robić w weekend? (chcieć, ty) | chcesz | chcę;chce | What do you want to do at the weekend?
      `,dialogues:[r(`Tired friend`,`
          Marek: Jestem bardzo zmęczony. Wstaję o piątej i pracuję do dwudziestej. | I’m very tired. I get up at five and work until eight pm.
          ?Ty: Musisz więcej spać! | You must sleep more! # Musisz mniej spać! # Możesz wstawać o czwartej.
          Marek: Ale nie mogę, mam dużo pracy. | But I can’t, I have a lot of work.
          ?Ty: A możesz czasem pracować z domu? | And can you sometimes work from home? # Mogę pracuję w domu. # Chcesz pracować więcej?
          Marek: Dobry pomysł! Dzięki. | Good idea! Thanks.
        `)]})],story:a(`Dzień pani Nowak`,`
      Pani Nowak codziennie wstaje o szóstej. | Mrs Nowak gets up at six every day.
      Najpierw bierze prysznic, potem pije kawę i je śniadanie. | First she takes a shower, then she drinks coffee and eats breakfast.
      O siódmej trzydzieści jedzie autobusem do pracy. | At seven thirty she goes to work by bus.
      Pracuje od ósmej do szesnastej. | She works from eight to four.
      Wieczorem czyta książkę albo ogląda film. | In the evening she reads a book or watches a film.
      Kładzie się spać o dwudziestej drugiej. | She goes to bed at ten pm.
    `,`
      + Pani Nowak wstaje o szóstej. | Mrs Nowak gets up at six.
      - Pani Nowak idzie do pracy pieszo. | Mrs Nowak walks to work.
      + Pani Nowak pracuje osiem godzin. | Mrs Nowak works eight hours.
      - Pani Nowak kładzie się spać o północy. | Mrs Nowak goes to bed at midnight.
    `)}],at=n(`kochać`,`to love`,`kocham, kochasz, kocha, kochamy, kochacie, kochają`),ot=n(`kupować`,`to buy`,`kupuję, kupujesz, kupuje, kupujemy, kupujecie, kupują`),st=n(`pić`,`to drink`,`piję, pijesz, pije, pijemy, pijecie, piją`),ct=n(`woleć`,`to prefer`,`wolę, wolisz, woli, wolimy, wolicie, wolą`),lt=n(`potrzebować`,`to need`,`potrzebuję, potrzebujesz, potrzebuje, potrzebujemy, potrzebujecie, potrzebują`),ut=n(`bać się`,`to be afraid`,`boję się, boisz się, boi się, boimy się, boicie się, boją się`),dt=n(`piec`,`to bake`,`piekę, pieczesz, piecze, pieczemy, pieczecie, pieką`),en=[{n:10,pl:`To jest moja rodzina`,en:`My family`,color:`#a560e8`,icon:`👨‍👩‍👧`,tools:[`bignumbers`],can:[`Name family members and describe them`,`Use big numbers and say your age: rok / lata / lat`,`Use the accusative: Mam brata i siostrę`],lessons:[o(`10-1`,`👨‍👩‍👧`,`Family members`,`Name the people in your family`,{words:`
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
      `,sentences:`
        To jest moja rodzina. | This is my family.
        To są moi rodzice. | These are my parents.
        Moja siostra ma na imię Ola. | My sister's name is Ola.
        Mój dziadek jest bardzo miły. | My grandfather is very nice.;My grandpa is very kind.
        Czy masz dzieci? | Do you have children?;Have you got children?
      `,fills:`
        Mama mojej mamy to moja ___. | babcia | ciocia;siostra | My mum’s mum is my grandma.
        Syn moich rodziców to mój ___. | brat | dziadek;mąż | My parents’ son is my brother.
        To jest ___ mąż. (my) | mój | moja;moje | This is my husband.
        To jest ___ żona. (my) | moja | mój;moje | This is my wife.
      `}),o(`10-2`,`🎂`,`Big numbers & age`,`Hundreds, thousands — and how old you are`,{tips:[i(`Ile masz lat? — rok, lata or lat?`,`${s([`number`,`word`,`example`],[[`1`,`<b>rok</b>`,`Mam rok.`],[`2, 3, 4 · 22, 23, 24 · 32…`,`<b>lata</b>`,`Mam dwadzieścia dwa lata.`],[`5–21 · 25–31 · 35…`,`<b>lat</b>`,`Mam dwadzieścia lat. Mam dwanaście lat.`]])}
          <p>The rule: if the number <b>ends in 2, 3 or 4</b> (but not 12, 13, 14) → <b>lata</b>; otherwise → <b>lat</b>. The same rule works for money (złote / złotych) — you’ll see it soon!</p>
          ${s([``,``],[[`200 dwieście`,`300 trzysta`],[`400 czterysta`,`500 pięćset`],[`1000 tysiąc`,`2000 dwa tysiące`],[`5000 pięć tysięcy`,`1 000 000 milion`]])}`)],words:`
        Ile masz lat? | How old are you? | 🎂
        rok | year;one year | 1️⃣
        lata | years (2–4) | 2️⃣
        lat | years (5+) | 5️⃣
        dwieście | two hundred | 💯
        pięćset | five hundred | 💯
        tysiąc | thousand;one thousand | 🔢
        milion | million;one million | 💰
      `,sentences:`
        Ile masz lat? — Mam dwadzieścia trzy lata. | How old are you? — I am twenty-three.;How old are you? — I am twenty-three years old.
        Mój brat ma dwadzieścia pięć lat. | My brother is twenty-five.;My brother is twenty-five years old.
        Ile lat ma twoja babcia? — Osiemdziesiąt dwa lata. | How old is your grandma? — Eighty-two.;How old is your grandmother? — Eighty-two years old.
        Mój dziadek ma sto lat! | My grandfather is a hundred years old!;My grandpa is one hundred!
      `,fills:`
        Mam dwadzieścia cztery ___. | lata | lat;rok | I’m 24.
        Mam trzydzieści ___. | lat | lata;rok | I’m 30.
        Ona ma dwanaście ___. | lat | lata;rok | She’s 12.
        Moja córka ma jeden ___. | rok | lata;lat | My daughter is one.
        Mama ma czterdzieści trzy ___. | lata | lat;roku | Mum is 43.
      `}),o(`10-3`,`🐱`,`Accusative: Mam brata`,`Use the accusative after mieć, kochać, znać…`,{tips:[i(`Biernik (accusative) — the “object” case`,`<p>After verbs like <b>mieć, kochać, znać, lubić, odwiedzać</b> the object changes:</p>
          ${s([``,`nominative`,`accusative`],[[`♀ -a → -ę`,`siostra, mama, dobra kawa`,`siostr<b>ę</b>, mam<b>ę</b>, dobr<b>ą</b> kaw<b>ę</b>`],[`♂ living → -a`,`brat, kot, pies, dobry kolega`,`brat<b>a</b>, kot<b>a</b>, ps<b>a</b>, dobr<b>ego</b> koleg<b>ę</b>`],[`♂ things`,`dom, telefon`,`dom, telefon (no change)`],[`⚪ neuter`,`dziecko, okno`,`dziecko, okno (no change)`]])}
          <p>Pronouns: <b>mnie, cię, go, ją, nas, was, ich</b> — <i>Kocham cię!</i> (I love you!) · <i>Znam go.</i> (I know him.)</p>
          ${l(at)}`)],words:`
        kot | cat | 🐱
        pies | dog | 🐶
        mam brata | I have a brother | 👦
        mam siostrę | I have a sister | 👧
        kochać | to love | ❤️
        odwiedzać | to visit | 🚪
        Kocham cię. | I love you. | 💕
        go | him;it | 👨
        ją | her;it | 👩
      `,conj:[at],sentences:`
        Mam brata i siostrę. | I have a brother and a sister.
        Mam psa, ale nie mam kota. | I have a dog, but I don't have a cat.
        Kocham moją mamę. | I love my mum.;I love my mother.;I love my mom.
        W niedzielę odwiedzam babcię. | On Sunday I visit grandma.;On Sunday I visit my grandmother.
        Znasz Marka? — Tak, znam go. | Do you know Marek? — Yes, I know him.
      `,fills:`
        Mam ___. (siostra) | siostrę | siostra;siostry | I have a sister.
        Mam ___. (brat) | brata | brat;bratem | I have a brother.
        Mam ___. (kot) | kota | kot;kotem | I have a cat.
        Mam nowy ___. (telefon) | telefon | telefonu;telefona | I have a new phone.
        Kocham ___. (mama) | mamę | mama;mamą | I love my mum.
        Znasz Annę? — Tak, znam ___. | ją | go;ich | Do you know Anna? — Yes, I know her.
      `}),o(`10-4`,`👓`,`Describing family`,`Looks, age and job`,{words:`
        Jak wygląda? | What does he look like?;What does she look like? | 👀
        włosy | hair | 💇
        długie | long | 📏
        krótkie | short | ✂️
        ciemne | dark | 🌑
        oczy | eyes | 👀
        nosić okulary | to wear glasses | 👓
        broda | beard | 🧔
        Jaki ma zawód? | What is his job?;What does he do?;What is her job? | 💼
      `,sentences:`
        Moja siostra ma długie, ciemne włosy. | My sister has long, dark hair.
        Mój tata nosi okulary i ma brodę. | My dad wears glasses and has a beard.
        Babcia ma niebieskie oczy. | Grandma has blue eyes.;My grandmother has blue eyes.
        Jak wygląda twój brat? — Jest wysoki i ma krótkie włosy. | What does your brother look like? — He is tall and has short hair.
        Jaki zawód ma twoja mama? — Jest lekarką. | What is your mum's job? — She is a doctor.
      `,fills:`
        On ma krótkie ___. | włosy | oczy;broda | He has short hair.
        Ona ___ okulary. | nosi | nosisz;ma się | She wears glasses.
        Mój dziadek ma długą ___. | brodę | broda;brody | My grandpa has a long beard.
      `,dialogues:[r(`Family photo`,`
          Kasia: Kto to jest? | Who is this?
          ?Ty: To jest mój brat. Ma dwadzieścia pięć lat. | This is my brother. He is 25. # To jest moja brat. Ma dwadzieścia pięć lata. # To jest mój brat. Jest dwadzieścia pięć.
          Kasia: Jaki ma zawód? | What does he do?
          ?Ty: Jest inżynierem. Pracuje w Warszawie. | He’s an engineer. He works in Warsaw. # Jest inżynier. Pracuję w Warszawa. # Ma inżyniera.
          Kasia: A kto to jest? | And who is this?
          ?Ty: To moja babcia. Kocham ją! | That’s my grandma. I love her! # To mój babcia. Kocham go! # To moja babcia. Kocham babcia!
        `)]})],story:a(`Rodzina Kowalskich`,`
      To jest rodzina Kowalskich. | This is the Kowalski family.
      Pan Adam ma czterdzieści osiem lat i jest lekarzem. | Mr Adam is forty-eight and is a doctor.
      Jego żona, pani Ewa, ma czterdzieści dwa lata. Jest nauczycielką. | His wife, Mrs Ewa, is forty-two. She is a teacher.
      Mają syna i córkę. | They have a son and a daughter.
      Syn, Kuba, ma dwanaście lat i ma psa. | Their son, Kuba, is twelve and has a dog.
      Córka, Zosia, ma długie włosy i nosi okulary. | Their daughter, Zosia, has long hair and wears glasses.
    `,`
      + Pan Adam jest lekarzem. | Mr Adam is a doctor.
      - Pani Ewa ma czterdzieści osiem lat. | Mrs Ewa is forty-eight.
      + Kowalscy mają dwoje dzieci. | The Kowalskis have two children.
      - Kuba ma kota. | Kuba has a cat.
    `)},{n:11,pl:`Lubię owoce`,en:`Food & shopping`,color:`#58cc02`,icon:`🍎`,tools:[],can:[`Name fruit, vegetables and basic products`,`Say what you like and buy: Lubię banany, kupuję chleb`,`Ask about prices: Ile kosztuje? — złoty / złote / złotych`,`Order a pizza and talk about meals`],lessons:[o(`11-1`,`🍎`,`Fruit`,`Name your favourite fruit`,{words:`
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
      `,sentences:`
        Moje ulubione owoce to truskawki i banany. | My favourite fruits are strawberries and bananas.;My favorite fruits are strawberries and bananas.
        Lubię jabłka, ale wolę gruszki. | I like apples, but I prefer pears.
        Latem jem dużo arbuzów. | In summer I eat a lot of watermelons.;In summer I eat lots of watermelon.
        Czy lubisz cytryny? | Do you like lemons?
      `,fills:`
        jedno jabłko → dwa ___ | jabłka | jabłki;jabłek | one apple → two apples
        jeden banan → trzy ___ | banany | banani;banane | one banana → three bananas
        jedna truskawka → cztery ___ | truskawki | truskawky;truskawke | one strawberry → four strawberries
      `}),o(`11-2`,`🥕`,`Vegetables`,`Name vegetables`,{words:`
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
      `,sentences:`
        Kupuję pomidory, ogórki i cebulę. | I am buying tomatoes, cucumbers and an onion.;I buy tomatoes, cucumbers and onion.
        Polacy jedzą dużo ziemniaków. | Poles eat a lot of potatoes.
        Nie lubię czosnku. | I don't like garlic.
        Marchewki są zdrowe. | Carrots are healthy.
      `,fills:`
        Lubię ___. (pomidory) | pomidory | pomidorów;pomidorach | I like tomatoes.
        Kupuję ___. (cebula) | cebulę | cebula;cebuli | I’m buying an onion.
        Te ogórki ___ świeże. | są | jest;jesteś | These cucumbers are fresh.
      `}),o(`11-3`,`🥛`,`Bread, dairy, drinks & meat`,`More food words — and plurals that stay the same`,{tips:[i(`Plural = accusative (for things)`,`<p>For things and animals, the plural accusative is the same as the plural nominative. So once you know the plural, you can say what you like, buy, eat or order:</p>
          <p><b>To są banany.</b> → <b>Lubię banany.</b> · <b>To są kanapki.</b> → <b>Jem kanapki.</b> · <b>To są lody.</b> → <b>Zamawiam lody.</b></p>
          <p>Feminine singular still changes <b>-a → -ę</b>: <b>Poproszę kawę, wodę, bułkę.</b></p>
          ${l(st,ct)}`)],words:`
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
      `,conj:[st,ct],sentences:`
        Na śniadanie jem chleb z masłem i ser. | For breakfast I eat bread with butter and cheese.
        Wolisz kawę czy herbatę? | Do you prefer coffee or tea?;Would you prefer coffee or tea?
        Poproszę wodę i sok. | Water and juice, please.;I'd like water and juice, please.
        Rano piję mleko. | In the morning I drink milk.
        Nie jem mięsa, ale jem ryby. | I don't eat meat, but I eat fish.
      `,fills:`
        Poproszę ___. (kawa) | kawę | kawa;kawy | A coffee, please.
        Piję ___. (herbata) | herbatę | herbata;herbatą | I drink tea.
        On ___ herbatę. (woleć) | woli | wolę;wolisz | He prefers tea.
        Oni ___ dużo wody. (pić) | piją | pije;pijecie | They drink a lot of water.
        Jem ___. (bułka) | bułkę | bułka;bułki | I’m eating a roll.
      `}),o(`11-4`,`💸`,`Shops & prices`,`Ile kosztuje? — złoty, złote, złotych`,{tips:[i(`Money follows the age rule`,`${s([`number`,`złoty (PLN)`,`grosz (1/100)`],[[`1`,`<b>złoty</b>`,`<b>grosz</b>`],[`2–4, 22–24…`,`<b>złote</b>`,`<b>grosze</b>`],[`5–21, 25–31…`,`<b>złotych</b>`,`<b>groszy</b>`]])}
          <p><b>Ile kosztuje</b> chleb? (one thing) — <b>Ile kosztują</b> jabłka? (more than one)</p>
          <p>Shops: <b>piekarnia</b> (bakery) · <b>warzywniak</b> (greengrocer) · <b>sklep spożywczy</b> (grocery) · <b>apteka</b> (pharmacy).</p>`)],words:`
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
      `,conj:[ot],sentences:`
        Ile kosztuje ten chleb? — Pięć złotych. | How much is this bread? — Five zlotys.;How much does this bread cost? — Five zloty.
        Ile kosztują pomidory? — Osiem złotych za kilogram. | How much are the tomatoes? — Eight zlotys per kilo.;How much do tomatoes cost? — Eight zloty a kilogram.
        Ta kawa kosztuje dwadzieścia dwa złote. | This coffee costs twenty-two zlotys.
        Kupuję bułki w piekarni. | I buy rolls at the bakery.
        Gdzie jest sklep spożywczy? | Where is the grocery shop?;Where is the grocery store?
      `,fills:`
        Ile ___ ten ser? | kosztuje | kosztują;kosztujesz | How much is this cheese?
        Ile ___ te jabłka? | kosztują | kosztuje;kosztujemy | How much are these apples?
        To kosztuje trzy ___. | złote | złotych;złoty | It costs three zlotys.
        To kosztuje dziesięć ___. | złotych | złote;złoty | It costs ten zlotys.
        To kosztuje jeden ___. | złoty | złote;złotych | It costs one zloty.
      `}),o(`11-5`,`🍕`,`Meals & ordering pizza`,`Breakfast, lunch, dinner — and a phone order`,{tips:[i(`Polish meal times`,`<p>🥣 <b>śniadanie</b> — breakfast · 🥪 <b>drugie śniadanie</b> — a snack at school/work · 🍲 <b>obiad</b> — the main hot meal (often 2–5 pm!) · 🥗 <b>kolacja</b> — supper.</p>
          <p><b>Co jesz na śniadanie?</b> = What do you eat <i>for</i> breakfast? (<b>na</b> + meal)</p>`)],words:`
        śniadanie | breakfast | 🥣
        obiad | lunch;dinner;main meal | 🍲
        kolacja | supper;dinner;evening meal | 🥗
        kanapka | sandwich | 🥪
        zupa | soup | 🍜
        pizza | pizza | 🍕
        zamawiać | to order | 📞
        poproszę | I'd like…;… please;can I have | 🙏
      `,sentences:`
        Na śniadanie jem kanapki. | For breakfast I eat sandwiches.;I eat sandwiches for breakfast.
        Na obiad jest zupa. | For lunch there is soup.;There is soup for dinner.
        Często zamawiam pizzę. | I often order pizza.
        Poproszę dużą pizzę z grzybami. | A large pizza with mushrooms, please.;I'd like a large pizza with mushrooms, please.
        Co jesz na kolację? | What do you eat for supper?;What do you have for dinner?
      `,fills:`
        Na ___ jem jajka. | śniadanie | śniadaniu;śniadania | For breakfast I eat eggs.
        Zamawiam ___. (pizza) | pizzę | pizza;pizzy | I’m ordering a pizza.
        ___ dużą kawę. | Poproszę | Proszę się;Zamawia | A large coffee, please.
      `,dialogues:[r(`Ordering pizza`,`
          Pizzeria: Pizzeria Roma, dzień dobry! | Pizzeria Roma, hello!
          ?Ty: Dzień dobry, chcę zamówić pizzę. | Hello, I want to order a pizza. # Dobranoc, jem pizza. # Cześć, pizzeria!
          Pizzeria: Jaką pizzę? | Which pizza?
          ?Ty: Poproszę dużą pizzę z grzybami i serem. | A large pizza with mushrooms and cheese, please. # Poproszę duża pizza z grzyby. # Proszę pizzy duży.
          Pizzeria: Coś do picia? | Something to drink?
          ?Ty: Tak, poproszę sok pomarańczowy. Ile płacę? | Yes, an orange juice please. How much do I pay? # Tak, piję. Ile kosztuję? # Nie, dziękuję, poproszę.
          Pizzeria: Pięćdziesiąt dwa złote. | Fifty-two zlotys.
        `)]})],story:a(`Na targu`,`
      W sobotę rano Gloria idzie na targ. | On Saturday morning Gloria goes to the market.
      Kupuje jabłka, truskawki i pomidory. | She buys apples, strawberries and tomatoes.
      Truskawki kosztują dwanaście złotych za kilogram. | Strawberries cost twelve zlotys per kilo.
      Potem idzie do piekarni i kupuje chleb i bułki. | Then she goes to the bakery and buys bread and rolls.
      Na śniadanie je bułkę z masłem i pije kawę z mlekiem. | For breakfast she eats a roll with butter and drinks coffee with milk.
    `,`
      + Gloria kupuje truskawki. | Gloria buys strawberries.
      - Truskawki kosztują dwa złote. | Strawberries cost two zlotys.
      + Gloria kupuje chleb w piekarni. | Gloria buys bread at the bakery.
      - Gloria pije herbatę na śniadanie. | Gloria drinks tea for breakfast.
    `)},{n:12,pl:`Nie lubię szpinaku`,en:`At the restaurant · the genitive`,color:`#1cb0f6`,icon:`🍽️`,tools:[],can:[`Name tableware and describe how food tastes`,`Use the genitive after negation: Nie jem mięsa`,`Order a meal in a restaurant and ask for the bill`,`Say “with” and “without”: kawa z mlekiem, herbata bez cukru`],lessons:[o(`12-1`,`🍴`,`Plates & cutlery`,`Name things on the table`,{words:`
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
      `,sentences:`
        Proszę talerz i widelec. | A plate and a fork, please.
        Jem zupę łyżką. | I eat soup with a spoon.
        Czy mogę prosić szklankę wody? | Can I have a glass of water?;May I ask for a glass of water?
        Na stole jest nóż, widelec i serwetka. | On the table there is a knife, a fork and a napkin.;There is a knife, a fork and a napkin on the table.
      `,fills:`
        Herbatę piję ze ___. | szklanki | talerza;widelca | I drink tea from a glass.
        Kawę piję z ___. | filiżanki | noża;łyżki | I drink coffee from a cup.
        Zupę jem ___. | łyżką | nożem;szklanką | I eat soup with a spoon.
      `}),o(`12-2`,`😋`,`How does it taste?`,`Sweet, salty, spicy, delicious`,{words:`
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
      `,sentences:`
        Ta zupa jest bardzo smaczna! | This soup is very tasty!
        Cytryna jest kwaśna. | Lemon is sour.;The lemon is sour.
        Ta pizza jest za ostra. | This pizza is too spicy.;This pizza is too hot.
        Lubię słodkie ciasto i gorzką kawę. | I like sweet cake and bitter coffee.
        Czy ta ryba jest świeża? | Is this fish fresh?
      `,fills:`
        Ta czekolada jest ___. (słodki) | słodka | słodki;słodkie | This chocolate is sweet.
        Ten ser jest ___. (słony) | słony | słona;słone | This cheese is salty.
        To ciasto jest ___! (pyszny) | pyszne | pyszna;pyszny | This cake is delicious!
      `}),o(`12-3`,`🚫`,`Nie lubię szpinaku`,`The genitive after negation`,{tips:[i(`Negation → genitive (dopełniacz)`,`<p>When you <b>negate</b> a verb that normally takes the accusative, the object goes into the <b>genitive</b>:</p>
          <p><b>Lubię kawę.</b> → <b>Nie lubię kaw<u>y</u>.</b> · <b>Jem mięso.</b> → <b>Nie jem mięs<u>a</u>.</b> · <b>Mam czas.</b> → <b>Nie mam czas<u>u</u>.</b></p>
          ${s([`gender`,`genitive ending`,`examples`],[[`♀`,`<b>-y / -i</b>`,`kawy, herbaty, wody, ryby, czekolady, książki`],[`⚪`,`<b>-a</b>`,`mięsa, mleka, piwa, wina`],[`♂ (people, animals, many things)`,`<b>-a</b>`,`brata, psa, sera, chleba`],[`♂ (many things, abstract)`,`<b>-u</b>`,`szpinaku, soku, cukru, czasu`]])}
          <p>Also after <b>szukać</b> (look for) and <b>potrzebować</b> (need): <b>Szukam pracy. Potrzebuję pomocy.</b></p>
          ${l(lt)}`)],words:`
        szpinak | spinach | 🥬
        mięso | meat | 🥩
        nie lubię szpinaku | I don't like spinach | 🙅
        nie jem mięsa | I don't eat meat | 🥦
        nie piję kawy | I don't drink coffee | 🚫
        nie mam czasu | I don't have time;I have no time | ⏳
        szukać | to look for;to search | 🔍
        potrzebować | to need | 🆘
      `,conj:[lt],sentences:`
        Nie lubię szpinaku. | I don't like spinach.
        Jestem wegetarianką, nie jem mięsa. | I am a vegetarian, I don't eat meat.
        Nie piję kawy wieczorem. | I don't drink coffee in the evening.
        Szukam dobrej restauracji. | I am looking for a good restaurant.
        Przepraszam, nie mam czasu. | Sorry, I don't have time.;Sorry, I have no time.
      `,fills:`
        Nie lubię ___. (herbata) | herbaty | herbatę;herbata | I don’t like tea.
        Nie piję ___. (mleko) | mleka | mleko;mlekiem | I don’t drink milk.
        Nie jem ___. (ser) | sera | ser;serem | I don’t eat cheese.
        Nie mam ___. (brat) | brata | brat;bratem | I don’t have a brother.
        Szukam ___. (praca) | pracy | praca;pracę | I’m looking for a job.
        Lubię ___, ale nie lubię herbaty. (kawa) | kawę | kawy;kawa | I like coffee, but not tea.
      `}),o(`12-4`,`🧾`,`At the restaurant`,`Order food and pay`,{tips:[i(`z + instrumental · bez + genitive`,`<p><b>z</b> (with) + instrumental: kawa <b>z mlekiem</b>, herbata <b>z cytryną</b>, pierogi <b>z mięsem</b>.</p>
          <p><b>bez</b> (without) + genitive: herbata <b>bez cukru</b>, pizza <b>bez sera</b>, kawa <b>bez mleka</b>.</p>
          <p>Before eating, Poles say <b>Smacznego!</b> (Enjoy your meal!)</p>`)],words:`
        karta;menu | menu | 📜
        rachunek | bill;check | 🧾
        napiwek | tip | 💵
        danie główne | main course | 🍛
        deser | dessert | 🍰
        z mlekiem | with milk | 🥛
        bez cukru | without sugar;no sugar | 🚫
        Smacznego! | Enjoy your meal!;Bon appétit! | 😋
        Czy mogę zapłacić kartą? | Can I pay by card? | 💳
      `,sentences:`
        Poproszę kartę. | The menu, please.;Can I have the menu, please?
        Na danie główne poproszę kurczaka z ryżem. | For the main course I'd like chicken with rice, please.;For the main course, chicken with rice, please.
        Poproszę herbatę z cytryną, bez cukru. | Tea with lemon, without sugar, please.;I'd like tea with lemon and no sugar, please.
        Poproszę rachunek. | The bill, please.;The check, please.;Can I have the bill, please?
        Czy mogę zapłacić kartą? | Can I pay by card?
      `,fills:`
        Kawa z ___. (mleko) | mlekiem | mleka;mleko | Coffee with milk.
        Herbata bez ___. (cukier) | cukru | cukrem;cukier | Tea without sugar.
        Pizza bez ___. (ser) | sera | serem;ser | Pizza without cheese.
        Herbata z ___. (cytryna) | cytryną | cytryny;cytrynę | Tea with lemon.
      `,dialogues:[r(`Dinner at a restaurant`,`
          Kelner: Dobry wieczór! Co dla pana? | Good evening! What can I get you?
          ?Ty: Poproszę zupę pomidorową i pierogi. | Tomato soup and pierogi, please. # Proszę zupa i pierogami. # Nie lubię zupy pomidorowa.
          Kelner: Coś do picia? | Something to drink?
          ?Ty: Herbatę z cytryną, bez cukru. | Tea with lemon, without sugar. # Herbata z cytryna, bez cukier. # Herbatę bez cytryną.
          Kelner: Proszę bardzo. Smacznego! | Here you are. Enjoy your meal!
          ?Ty: Dziękuję! Poproszę rachunek. Czy mogę zapłacić kartą? | Thank you! The bill, please. Can I pay by card? # Dziękuję, smacznego karta! # Rachunek płacę kartę?
          Kelner: Oczywiście. | Of course.
        `)]})],story:a(`W restauracji`,`
      Pedro i Gloria są w restauracji. | Pedro and Gloria are in a restaurant.
      Gloria jest wegetarianką, więc nie je mięsa. | Gloria is a vegetarian, so she doesn’t eat meat.
      Zamawia pierogi z serem i ziemniakami. | She orders pierogi with cheese and potatoes.
      Pedro nie lubi zupy, więc zamawia kurczaka z ryżem. | Pedro doesn’t like soup, so he orders chicken with rice.
      Na deser jedzą sernik i piją kawę z mlekiem. | For dessert they eat cheesecake and drink coffee with milk.
      Pedro płaci kartą i zostawia napiwek. | Pedro pays by card and leaves a tip.
    `,`
      - Gloria je kurczaka. | Gloria eats chicken.
      + Gloria nie je mięsa. | Gloria doesn’t eat meat.
      - Pedro zamawia zupę. | Pedro orders soup.
      + Pedro płaci kartą. | Pedro pays by card.
    `)},{n:13,pl:`Chcę schudnąć!`,en:`Healthy eating & recipes`,color:`#ff9600`,icon:`🥗`,tools:[],can:[`Talk about healthy and unhealthy food`,`Use quantities with the genitive plural: dużo warzyw, mało słodyczy`,`Use verbs that need the genitive: unikać, bać się, słuchać`,`Explain a simple recipe`],lessons:[o(`13-1`,`🥗`,`Healthy or not?`,`Talk about diet`,{words:`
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
      `,sentences:`
        Chcę schudnąć! | I want to lose weight!
        Warzywa są zdrowe, a fast food jest niezdrowy. | Vegetables are healthy, and fast food is unhealthy.;Vegetables are healthy, but fast food is unhealthy.
        Jestem na diecie. | I am on a diet.;I'm on a diet.
        Mój brat jest wegetarianinem. | My brother is a vegetarian.
        Codziennie ćwiczę. | I exercise every day.;I work out every day.
      `,fills:`
        Owoce są ___. (zdrowy) | zdrowe | zdrowy;zdrowa | Fruit is healthy.
        Ona jest ___. (wegetarianka) | wegetarianką | wegetarianka;wegetarianinem | She is a vegetarian.
        Chcę ___, więc jem mniej. | schudnąć | przytyć;ćwiczę | I want to lose weight, so I eat less.
      `}),o(`13-2`,`⚖️`,`A lot, a little`,`dużo / mało + genitive plural`,{tips:[i(`Quantity words + genitive`,`<p><b>dużo</b> (a lot) · <b>mało</b> (little) · <b>trochę</b> (a bit) · <b>więcej</b> (more) · <b>mniej</b> (less) · <b>za dużo</b> (too much) — all take the <b>genitive</b>.</p>
          ${s([`plural`,`genitive plural`],[[`owoce, pomidory, ziemniaki`,`owoc<b>ów</b>, pomidor<b>ów</b>, ziemniak<b>ów</b>`],[`warzywa, jabłka, truskawki`,`warzyw, jabł<b>e</b>k, truskaw<b>e</b>k (ending drops!)`],[`słodycze`,`słodycz<b>y</b>`]])}
          <p>Uncountable stuff uses the singular genitive: <b>dużo wody, trochę cukru, mało mięsa</b>.</p>`)],words:`
        dużo | a lot;a lot of;lots;much;many | 📈
        mało | little;few;not much | 📉
        za dużo | too much;too many | ⚠️
        dużo warzyw | a lot of vegetables;lots of vegetables | 🥦
        dużo owoców | a lot of fruit;lots of fruit | 🍎
        mało słodyczy | few sweets;not many sweets | 🍬
        dużo wody | a lot of water;lots of water | 💧
        trochę cukru | a bit of sugar;a little sugar | 🍚
      `,sentences:`
        Jem dużo warzyw i owoców. | I eat a lot of vegetables and fruit.;I eat lots of vegetables and fruit.
        Piję dużo wody. | I drink a lot of water.;I drink lots of water.
        Jem za dużo słodyczy. | I eat too many sweets.;I eat too much candy.
        Musisz jeść mniej mięsa i więcej ryb. | You must eat less meat and more fish.;You have to eat less meat and more fish.
        Poproszę kawę i trochę cukru. | A coffee and a bit of sugar, please.;Coffee and a little sugar, please.
      `,fills:`
        Jem dużo ___. (owoce) | owoców | owoce;owocami | I eat a lot of fruit.
        Piję mało ___. (woda) | wody | woda;wodę | I drink little water.
        Kupuję dużo ___. (jabłka) | jabłek | jabłka;jabłków | I buy a lot of apples.
        Za dużo ___! (cukier) | cukru | cukier;cukrem | Too much sugar!
        Jem mało ___. (ziemniaki) | ziemniaków | ziemniaki;ziemniak | I eat few potatoes.
      `}),o(`13-3`,`😨`,`Verbs with the genitive`,`unikać, bać się, słuchać, szukać, używać`,{tips:[i(`Verbs that always want the genitive`,`<p><b>unikać</b> (avoid) · <b>bać się</b> (be afraid of) · <b>słuchać</b> (listen to) · <b>szukać</b> (look for) · <b>potrzebować</b> (need) · <b>używać</b> (use)</p>
          <p><i>Unikam cukru. Boję się psów. Słucham muzyki. Używam soli.</i></p>
          ${l(ut)}`)],words:`
        unikać | to avoid | 🙅
        bać się | to be afraid;to fear | 😨
        używać | to use | 🧰
        unikam cukru | I avoid sugar | 🚫
        boję się psów | I'm afraid of dogs;I am afraid of dogs | 🐕
        słucham muzyki | I listen to music;I'm listening to music | 🎧
        sól | salt | 🧂
        pomoc | help | 🆘
      `,conj:[ut],sentences:`
        Unikam cukru i fast foodu. | I avoid sugar and fast food.
        Moja siostra boi się pająków. | My sister is afraid of spiders.
        Wieczorem słucham muzyki. | In the evening I listen to music.
        Nie używam soli. | I don't use salt.
        Potrzebuję pomocy! | I need help!
      `,fills:`
        Unikam ___. (mięso) | mięsa | mięso;mięsem | I avoid meat.
        On się ___ psów. (bać się) | boi | boję;boją | He’s afraid of dogs.
        Słucham ___. (radio) | radia | radio;radiem | I listen to the radio.
        Używam ___. (sól) | soli | sól;solą | I use salt.
      `}),o(`13-4`,`👩‍🍳`,`My favourite recipe`,`Ingredients and cooking verbs`,{tips:[i(`zupa z pomidorów = zupa pomidorowa`,`<p><b>z</b> + genitive = “made from”: <b>zupa z pomidorów</b> (soup from tomatoes) = <b>zupa pomidorowa</b>; <b>dżem z truskawek</b> = <b>dżem truskawkowy</b>.</p>
          <p>Telling a recipe: <b>Najpierw</b> kroję cebulę, <b>potem</b> smażę ją na patelni, <b>na końcu</b> dodaję sól.</p>
          ${l(dt)}`)],words:`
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
      `,sentences:`
        To jest przepis na zupę pomidorową. | This is a recipe for tomato soup.
        Najpierw kroję cebulę i czosnek. | First I chop the onion and garlic.;First I cut onion and garlic.
        Potem smażę cebulę na patelni. | Then I fry the onion in a frying pan.;Then I fry the onion in a pan.
        Dodaję sól i pieprz i mieszam. | I add salt and pepper and stir.;I add salt and pepper and mix.
        W niedzielę piekę ciasto. | On Sunday I bake a cake.
      `,fills:`
        Dżem z ___. (truskawki) | truskawek | truskawki;truskawkami | Strawberry jam.
        Zupa z ___. (pomidory) | pomidorów | pomidory;pomidorami | Tomato soup.
        Najpierw kroję cebulę, ___ ją smażę. | potem | najpierw;żeby | First I chop the onion, then I fry it.
        Ja ___ ciasto. (piec) | piekę | pieczę;piecze | I’m baking a cake.
      `})],story:a(`Marek chce schudnąć`,`
      Marek chce schudnąć. | Marek wants to lose weight.
      Wcześniej jadł dużo fast foodu i słodyczy. | Before, he ate a lot of fast food and sweets.
      Teraz unika cukru i pije dużo wody. | Now he avoids sugar and drinks a lot of water.
      Je dużo warzyw, owoców i ryb. | He eats a lot of vegetables, fruit and fish.
      Trzy razy w tygodniu ćwiczy na siłowni. | Three times a week he works out at the gym.
      Jego ulubiony przepis to zupa z pomidorów. | His favourite recipe is tomato soup.
    `,`
      + Marek unika cukru. | Marek avoids sugar.
      - Marek pije mało wody. | Marek drinks little water.
      + Marek ćwiczy trzy razy w tygodniu. | Marek exercises three times a week.
      - Marek je dużo słodyczy. | Marek eats a lot of sweets.
    `)},{n:14,pl:`Organizuję imprezę urodzinową`,en:`A birthday party: quantities & dates`,color:`#ce82ff`,icon:`🎉`,tools:[],can:[`Use quantities and packaging: butelka wody, kilo jabłek`,`Name the months and say dates: piątego maja`,`Invite people to a party and give birthday wishes`,`Do your shopping at a market stall`],lessons:[o(`14-1`,`🛍️`,`Bottles, kilos & pieces`,`Packaging and quantities + genitive`,{tips:[i(`Container + genitive`,`<p>Just like <b>dużo</b>, containers and measures take the genitive:</p>
          <p><b>butelka</b> wod<b>y</b> · <b>puszka</b> col<b>i</b> · <b>paczka</b> herbat<b>y</b> · <b>słoik</b> dżem<b>u</b> · <b>kilogram</b> jabł<b>ek</b> · <b>litr</b> mlek<b>a</b> · <b>kawałek</b> ciast<b>a</b> · <b>tabliczka</b> czekolad<b>y</b></p>
          <p>Two of them: <b>dwie butelki</b>, <b>dwa kilogramy</b>. Five of them: <b>pięć butelek</b>.</p>`)],words:`
        butelka wody | a bottle of water;bottle of water | 🍾
        puszka coli | a can of cola;can of coke | 🥫
        paczka herbaty | a pack of tea;packet of tea | 📦
        słoik dżemu | a jar of jam | 🫙
        kilogram jabłek | a kilo of apples;a kilogram of apples | ⚖️
        pół kilo sera | half a kilo of cheese | 🧀
        litr mleka | a litre of milk;a liter of milk | 🥛
        kawałek ciasta | a piece of cake | 🍰
        tabliczka czekolady | a bar of chocolate;chocolate bar | 🍫
      `,sentences:`
        Poproszę dwie butelki wody. | Two bottles of water, please.
        Kupuję kilogram jabłek i litr mleka. | I am buying a kilo of apples and a litre of milk.;I buy a kilogram of apples and a liter of milk.
        Czy chcesz kawałek ciasta? | Do you want a piece of cake?;Would you like a piece of cake?
        Na imprezę kupujemy pięć butelek soku. | For the party we are buying five bottles of juice.
      `,fills:`
        butelka ___ (woda) | wody | woda;wodę | a bottle of water
        litr ___ (mleko) | mleka | mleko;mlekiem | a litre of milk
        kilogram ___ (pomidory) | pomidorów | pomidory;pomidorach | a kilo of tomatoes
        tabliczka ___ (czekolada) | czekolady | czekolada;czekoladę | a bar of chocolate
        dwie ___ wody | butelki | butelka;butelek | two bottles of water
      `}),o(`14-2`,`🗓️`,`Months`,`The twelve months of the year`,{tips:[i(`Months with a story`,`<p>Polish months come from nature, not Latin! 🌿</p>
          <p><b>luty</b> — “fierce” (cold) · <b>kwiecień</b> — flowers (kwiat) · <b>czerwiec</b> — red worms (czerwiec) · <b>lipiec</b> — linden (lipa) · <b>sierpień</b> — sickle (sierp) for harvest · <b>listopad</b> — leaves fall (liście padają)</p>
          <p>🧠 Linking a word to a vivid image (the “keyword method”) is one of the best-tested memory techniques.</p>
          <p>In a month: <b>w styczniu, w maju, w grudniu</b> (locative — learn as chunks).</p>`)],words:`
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
      `,sentences:`
        Mój ulubiony miesiąc to maj. | My favourite month is May.;My favorite month is May.
        W grudniu jest zimno. | In December it is cold.;It's cold in December.
        Wakacje są w lipcu i w sierpniu. | The summer holidays are in July and August.;Holidays are in July and August.
        Rok szkolny zaczyna się we wrześniu. | The school year starts in September.
      `,fills:`
        Po styczniu jest ___. | luty | marzec;grudzień | After January comes February.
        Po marcu jest ___. | kwiecień | maj;luty | After March comes April.
        Boże Narodzenie jest w ___. | grudniu | grudzień;listopadzie | Christmas is in December.
      `}),o(`14-3`,`📆`,`Dates`,`Którego jest dzisiaj? — piątego maja`,{tips:[i(`Dates use the genitive`,`<p><b>Którego jest dzisiaj?</b> (What’s the date today?) — <b>Dzisiaj jest piątego maja.</b></p>
          <p>Day = ordinal in <b>-ego</b> + month in genitive:</p>
          ${s([`day`,`month (genitive)`],[[`pierwszego (1st)`,`stycznia, lutego, marca`],[`drugiego (2nd)`,`kwietnia, maja, czerwca`],[`trzeciego (3rd)`,`lipca, sierpnia, września`],[`piątego (5th) · dziesiątego (10th)`,`października, listopada, grudnia`],[`dwudziestego (20th)`,``]])}
          <p><b>Kiedy masz urodziny?</b> — <b>Piętnastego marca.</b></p>`)],words:`
        Którego jest dzisiaj? | What's the date today?;What is the date today? | 📆
        Kiedy masz urodziny? | When is your birthday? | 🎂
        pierwszego | on the first;the first | 1️⃣
        drugiego | on the second;the second | 2️⃣
        trzeciego | on the third;the third | 3️⃣
        piątego | on the fifth;the fifth | 5️⃣
        dziesiątego | on the tenth;the tenth | 🔟
        maja | of May;May | 🌸
        września | of September;September | 🍂
      `,sentences:`
        Dzisiaj jest piątego maja. | Today is the fifth of May.;Today is May fifth.
        Moje urodziny są dziesiątego września. | My birthday is on the tenth of September.;My birthday is on September tenth.
        Kiedy masz urodziny? — Trzeciego stycznia. | When is your birthday? — On the third of January.
        Impreza jest w sobotę, dziewiętnastego września. | The party is on Saturday, the nineteenth of September.
      `,fills:`
        Dzisiaj jest pierwszego ___. (maj) | maja | maj;maju | Today is the 1st of May.
        Urodziny mam drugiego ___. (luty) | lutego | luty;lutym | My birthday is on the 2nd of February.
        ___ jest dzisiaj? | Którego | Która;Kiedy | What’s the date today?
      `}),o(`14-4`,`🎂`,`Birthday party`,`Invite, wish and celebrate`,{tips:[i(`Polish birthday culture`,`<p>🎶 Poles sing <b>„Sto lat!”</b> — “(may you live) a hundred years!”</p>
          <p>Wishes: <b>Wszystkiego najlepszego!</b> (All the best!) · <b>Życzę ci zdrowia i szczęścia!</b> (I wish you health and happiness! — <b>życzyć</b> + genitive).</p>
          <p>Inviting: <b>Zapraszam cię na imprezę urodzinową!</b></p>`)],words:`
        urodziny | birthday | 🎂
        impreza | party | 🎉
        prezent | present;gift | 🎁
        tort | birthday cake;cake | 🎂
        goście | guests | 👥
        Zapraszam cię! | I invite you!;You're invited! | 💌
        Wszystkiego najlepszego! | All the best!;Happy birthday! | 🥳
        Sto lat! | Happy birthday!;A hundred years! | 🎶
        zdrowia i szczęścia | health and happiness | 🍀
      `,sentences:`
        Organizuję imprezę urodzinową. | I am organising a birthday party.;I'm organizing a birthday party.
        Zapraszam cię na urodziny w sobotę! | I invite you to my birthday on Saturday!;You're invited to my birthday on Saturday!
        Wszystkiego najlepszego! Mam dla ciebie prezent. | All the best! I have a present for you.;Happy birthday! I have a gift for you.
        Życzę ci zdrowia i szczęścia! | I wish you health and happiness!
        Ilu gości zapraszasz? | How many guests are you inviting?
      `,fills:`
        Życzę ci ___! (zdrowie) | zdrowia | zdrowie;zdrowiem | I wish you health!
        Zapraszam cię ___ imprezę. | na | do;w | I invite you to a party.
        Wszystkiego ___! | najlepszego | najlepszy;dobrego | All the best!
      `,dialogues:[r(`An invitation`,`
          Andrzej: Hej! Organizuję imprezę urodzinową w sobotę. Zapraszam cię! | Hey! I’m organising a birthday party on Saturday. You’re invited!
          ?Ty: Super, dziękuję! O której? | Great, thanks! What time? # Wszystkiego najlepszego wczoraj! # Nie lubię soboty imprezy.
          Andrzej: O dziewiętnastej. | At seven pm.
          ?Ty: Co mam przynieść? | What should I bring? # Którego jest godzina? # Ile masz lata?
          Andrzej: Może butelkę soku? | Maybe a bottle of juice?
          ?Ty: Dobrze! Do soboty! | OK! See you on Saturday! # Butelka sok, dobranoc! # Sto lat, do widzenia!
        `)]}),o(`14-5`,`🧺`,`At the market`,`A full shopping conversation`,{words:`
        Coś jeszcze? | Anything else? | ➕
        To wszystko. | That's all.;That is all. | ✅
        Ile płacę? | How much do I pay?;How much is it? | 💳
        Czy są…? | Are there any…?;Do you have…? | ❔
        reszta | change (money);rest | 🪙
        torba | bag | 🛍️
        paragon | receipt | 🧾
      `,sentences:`
        Poproszę kilo jabłek i pół kilo sera. | A kilo of apples and half a kilo of cheese, please.
        Czy są świeże truskawki? | Are there fresh strawberries?;Do you have fresh strawberries?
        Coś jeszcze? — Nie, dziękuję. To wszystko. | Anything else? — No, thank you. That's all.
        Ile płacę? — Trzydzieści dwa złote. | How much do I pay? — Thirty-two zlotys.;How much is it? — Thirty-two zloty.
        Proszę paragon i resztę. | Here's the receipt and your change.
      `,fills:`
        Poproszę dwa ___ ziemniaków. | kilo | kilogram;kilogramów | Two kilos of potatoes, please.
        Coś ___? — Nie, to wszystko. | jeszcze | wszystko;płacę | Anything else? — No, that’s all.
        Ile ___? | płacę | płaci;płacisz się | How much do I pay?
      `,dialogues:[r(`At the market stall`,`
          Sprzedawczyni: Dzień dobry! Co podać? | Hello! What can I get you?
          ?Ty: Dzień dobry! Poproszę kilo jabłek. | Hello! A kilo of apples, please. # Poproszę kilo jabłka. # Cześć! Daj jabłko.
          Sprzedawczyni: Coś jeszcze? | Anything else?
          ?Ty: Czy są świeże pomidory? | Are there fresh tomatoes? # Czy jest świeży pomidorów? # Ile pomidory są?
          Sprzedawczyni: Tak, bardzo świeże. Ile? | Yes, very fresh. How many?
          ?Ty: Pół kilo. To wszystko. Ile płacę? | Half a kilo. That’s all. How much do I pay? # Pół kilo pomidory. Ile płacisz? # Dużo. Wszystko płacę.
          Sprzedawczyni: Czternaście złotych. | Fourteen zlotys.
        `)]})],story:a(`Urodziny Andrzeja`,`
      Andrzej ma urodziny dziewiętnastego września. | Andrzej’s birthday is on the nineteenth of September.
      Organizuje imprezę i zaprasza dziesięć osób. | He is organising a party and invites ten people.
      Kupuje pięć butelek soku, dwa kilo owoców i tort czekoladowy. | He buys five bottles of juice, two kilos of fruit and a chocolate cake.
      Goście przynoszą prezenty i śpiewają „Sto lat!”. | The guests bring presents and sing “Sto lat!”.
      Gloria mówi: „Wszystkiego najlepszego! Życzę ci zdrowia i szczęścia!” | Gloria says: “All the best! I wish you health and happiness!”
    `,`
      + Andrzej ma urodziny we wrześniu. | Andrzej’s birthday is in September.
      - Andrzej zaprasza pięć osób. | Andrzej invites five people.
      + Andrzej kupuje tort. | Andrzej buys a cake.
      - Goście śpiewają „Dobranoc”. | The guests sing “Good night”.
    `)}],tn=n(`жить`,`to live`,`живу, живёшь, живёт, живём, живёте, живут`),nn=n(`говорить`,`to speak`,`говорю, говоришь, говорит, говорим, говорите, говорят`),rn=n(`знать`,`to know`,`знаю, знаешь, знает, знаем, знаете, знают`),an=n(`понимать`,`to understand`,`понимаю, понимаешь, понимает, понимаем, понимаете, понимают`),on=n(`изучать`,`to study (a subject)`,`изучаю, изучаешь, изучает, изучаем, изучаете, изучают`),sn=n(`работать`,`to work`,`работаю, работаешь, работает, работаем, работаете, работают`),cn=[{n:1,pl:`Давайте познакомимся`,en:`Let’s get to know each other`,color:`#58cc02`,icon:`👋`,tools:[`alphabet`,`numbers`],can:[`Read Cyrillic and say hello and goodbye, formally and informally`,`Ask and answer: name, where you are from, where you live`,`Count from 0 to 100 and give your phone number and address`],lessons:[o(`1-1`,`👋`,`Hello & goodbye`,`Greet people at any time of day`,{tips:[i(`ты or вы?`,`<p>Russian has two ways to say <i>you</i>. <b>ты</b> is for friends, family and children. <b>вы</b> is for strangers, teachers, older people — and for more than one person.</p>
          <p>So: <b>Привет!</b> (hi) to a friend, but <b>Здравствуйте!</b> (hello) to a teacher or a shop assistant.</p>
          <p>🔤 New to Cyrillic? Open the <b>Alphabet &amp; sounds</b> gym below this unit — tap any letter to hear it.</p>`)],words:`
        здравствуйте | hello (formal); hello | 🙂 | formal, to anyone you call вы
        привет | hi; hello (informal) | 👋 | informal: friends, family
        доброе утро | good morning | 🌅
        добрый день | good afternoon; good day | 🌞
        добрый вечер | good evening | 🌆
        до свидания | goodbye | 🚪 | neutral and polite
        пока | bye; see you | ✌️ | informal
        спокойной ночи | good night | 🌙 | before sleep
      `,sentences:`
        Здравствуйте, Анна Петровна! | Hello, Anna Petrovna!;Hello, Anna!
        Привет, Максим! | Hi, Maxim!;Hello, Maxim!
        Добрый вечер! | Good evening!
        До свидания! Пока! | Goodbye! Bye!
        Доброе утро, мама! | Good morning, mum!;Good morning, mom!
      `,fills:`
        Утром я говорю: «___!» | Доброе утро | Спокойной ночи;Добрый вечер | In the morning I say: “Good morning!”
        Вечером в ресторане: «___!» | Добрый вечер | Доброе утро;Пока | In the evening in a restaurant: “Good evening!”
        Я иду спать. «___!» | Спокойной ночи | Здравствуйте;Добрый день | I’m going to bed. “Good night!”
      `,dialogues:[r(`Morning at the university`,`
          Анна Петровна: Здравствуйте! | Hello!
          ?Вы: Здравствуйте! | Hello! # Спокойной ночи! # Пока!
          Анна Петровна: До свидания! | Goodbye!
          ?Вы: До свидания! | Goodbye! # Добрый вечер! # Привет!
        `)]}),o(`1-2`,`🙏`,`Magic words`,`Please, thank you, sorry, yes and no`,{tips:[i(`Пожалуйста — please & you’re welcome`,`<p><b>Пожалуйста</b> means <i>please</i>, <i>here you are</i> and <i>you’re welcome</i> (after <b>спасибо</b>).</p>
          <p>Answer <b>Извините</b> (sorry) with <b>Ничего</b> (it’s nothing / no problem). Don’t say the silent <b>в</b> in здра(в)ствуйте!</p>`)],words:`
        спасибо | thank you; thanks | 🙏
        пожалуйста | please; you're welcome; here you are | 🤲
        извините | sorry; excuse me | 😅
        ничего | no problem; it's nothing; never mind | 👌
        да | yes | ✅
        нет | no | ❌
        до завтра | see you tomorrow; until tomorrow | 📅
        большое спасибо | thank you very much; thanks a lot | 💐
      `,sentences:`
        Большое спасибо! | Thank you very much!;Thanks a lot!
        Извините! — Ничего. | Sorry! — No problem.;Excuse me! — Never mind.
        Да, пожалуйста. | Yes, please.
        Нет, спасибо. | No, thank you.;No, thanks.
        До завтра! | See you tomorrow!;Until tomorrow!
      `,fills:`
        — Спасибо! — ___! | Пожалуйста | Извините;Пока | — Thank you! — You’re welcome!
        — Извините! — ___. | Ничего | Спасибо;Да | — Sorry! — No problem.
        — Чай? — Да, ___. | пожалуйста | нет;извините | — Tea? — Yes, please.
      `,dialogues:[r(`Bumping into someone`,`
          Иван: Ой, извините! | Oops, sorry!
          ?Вы: Ничего. | No problem. # Большое спасибо. # Спокойной ночи.
          Иван: Спасибо. До свидания! | Thanks. Goodbye!
          ?Вы: До свидания! | Goodbye! # Доброе утро! # Пожалуйста!
        `)]}),o(`1-3`,`🪪`,`What’s your name?`,`Introduce yourself and ask someone’s name`,{tips:[i(`Меня зовут… — “they call me…”`,`<p>Russians don’t say “my name is”. They say <b>Меня зовут Анна</b> — literally “me (they) call Anna”.</p>
          <p>Asking: <b>Как тебя зовут?</b> (to a friend) — <b>Как вас зовут?</b> (polite).</p>
          <p>💡 Russian has <b>no “am / is / are” in the present</b>: <b>Я Анна</b> = I am Anna. <b>Это Иван</b> = This is Ivan.</p>`)],words:`
        имя | first name; name | 🏷️
        фамилия | surname; last name | 📛
        Как тебя зовут? | What is your name?;What's your name? | 🙋
        Меня зовут… | My name is…;I am called… | 🙂
        Как вас зовут? | What is your name? (formal);What is your name? | 🪪
        а ты? | and you?;what about you? | 👉
        очень приятно | nice to meet you;pleased to meet you | 🤝
        я | I | 🙋‍♂️
      `,sentences:`
        Меня зовут Катя. А тебя? | My name is Katya. And you?;My name is Katya. And yours?
        Как вас зовут? — Меня зовут Иван Петров. | What is your name? — My name is Ivan Petrov.
        Я Максим. Очень приятно! | I am Maxim. Nice to meet you!;I'm Maxim. Nice to meet you!
        Моё имя Анна, а фамилия Смирнова. | My first name is Anna, and my surname is Smirnova.
        Это Пабло. | This is Pablo.
      `,fills:`
        Как тебя ___? | зовут | зовёт;имя | What’s your name?
        ___ зовут Ольга. | Меня | Я;Мой | My name is Olga.
        Как ___ зовут? (formal) | вас | ты;вы | What is your name?
        Очень ___! | приятно | спасибо;привет | Nice to meet you!
      `,dialogues:[r(`First day in class`,`
          Катя: Привет! Как тебя зовут? | Hi! What’s your name?
          ?Вы: Меня зовут Пабло. А тебя? | My name is Pablo. And you? # Я зовут Пабло. # Тебя зовут Пабло.
          Катя: Меня зовут Катя. Очень приятно! | My name is Katya. Nice to meet you!
          ?Вы: Очень приятно! | Nice to meet you! # Спокойной ночи! # Извините!
        `)]}),o(`1-4`,`🌍`,`Where are you from?`,`Say where you are from and where you live`,{tips:[i(`Я из… — I am from…`,`<p>After <b>из</b> (from) the place changes its ending (that’s the genitive case — you’ll meet it later). Learn these as chunks:</p>
          ${s([`Place`,`I am from…`],[[`Россия`,`из России`],[`Англия`,`из Англии`],[`Испания`,`из Испании`],[`Германия`,`из Германии`],[`Польша`,`из Польши`],[`Москва`,`из Москвы`]])}
          <p>Where you live: <b>Я живу в Москве</b>, <b>в Петербурге</b>, <b>в России</b>.</p>`),i(`Verb: жить (to live)`,d(tn))],words:`
        Откуда ты? | Where are you from? | 🧭
        Я из России. | I am from Russia.;I'm from Russia. | 🇷🇺
        из Англии | from England | 🇬🇧
        из Испании | from Spain | 🇪🇸
        из Германии | from Germany | 🇩🇪
        из Польши | from Poland | 🇵🇱
        Где ты живёшь? | Where do you live? | 🏠
        сейчас | now; right now | ⏰
        Я живу в Москве. | I live in Moscow. | 🏙️
      `,conj:[tn],sentences:`
        Откуда вы? | Where are you from?
        Я из Испании, а она из Германии. | I am from Spain, and she is from Germany.;I'm from Spain and she is from Germany.
        Сейчас я живу в Москве. | Now I live in Moscow.;I live in Moscow now.
        Где вы сейчас живёте? | Where do you live now?
        Мы живём в Петербурге. | We live in Petersburg.;We live in Saint Petersburg.
        Ты из Польши? | Are you from Poland?
      `,fills:`
        Где ты ___? | живёшь | живу;живут | Where do you live?
        Мы ___ в Москве. | живём | живёте;живёт | We live in Moscow.
        Они ___ в Казани. | живут | живёт;живём | They live in Kazan.
        Я ___ Англии. | из | в;на | I am from England.
      `,dialogues:[r(`In the dormitory`,`
          Лиза: Привет! Откуда ты? | Hi! Where are you from?
          ?Вы: Я из Англии. А ты? | I’m from England. And you? # Я живу из Англии. # Ты из Англии.
          Лиза: Я из Новосибирска. Где ты сейчас живёшь? | I’m from Novosibirsk. Where do you live now?
          ?Вы: Сейчас я живу в Москве. | Now I live in Moscow. # Сейчас я живёт Москва. # Ты живёшь в Москве.
        `)]}),o(`1-5`,`🔢`,`Numbers 0–20`,`Count from zero to twenty`,{tips:[i(`Patterns that help`,`<p>11–19 all end in <b>-надцать</b> (“on ten”): один → один<b>надцать</b>, два → две<b>надцать</b>, пять → пят<b>надцать</b>.</p>
          <p>Practise as much as you like in the <b>Number trainer</b> gym.</p>`)],words:`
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
      `,sentences:`
        Один, два, три! | One, two, three!
        Пять плюс пять — десять. | Five plus five is ten.;Five plus five equals ten.
        Мне восемнадцать. | I am eighteen.;I'm eighteen.
        Номер семь. | Number seven.
        Двенадцать минус два — десять. | Twelve minus two is ten.
      `,fills:`
        Два плюс два — ___. | четыре | пять;три | Two plus two is four.
        Десять плюс один — ___. | одиннадцать | двенадцать;десять | Ten plus one is eleven.
        Шесть плюс семь — ___. | тринадцать | двенадцать;четырнадцать | Six plus seven is thirteen.
        Десять плюс десять — ___. | двадцать | двенадцать;девятнадцать | Ten plus ten is twenty.
      `}),o(`1-6`,`📞`,`Phone & address`,`Numbers to 100, phone numbers and addresses`,{tips:[i(`Tens`,`${s([``,``],[[`20 двадцать`,`60 шестьдесят`],[`30 тридцать`,`70 семьдесят`],[`40 <b>сорок</b>`,`80 восемьдесят`],[`50 пятьдесят`,`90 <b>девяносто</b>`]])}
          <p>Then just add: 25 = <b>двадцать пять</b>, 99 = <b>девяносто девять</b>. 100 = <b>сто</b>.</p>
          <p>Russians read phone numbers in groups: 495-123-45-67 → <i>четыреста девяносто пять, сто двадцать три, сорок пять, шестьдесят семь</i>.</p>`)],words:`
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
      `,sentences:`
        Какой у тебя номер телефона? | What is your phone number?;What's your phone number?
        Какой у вас адрес? | What is your address?
        Я живу на улице Пушкина, дом десять. | I live on Pushkin Street, number ten.;I live at 10 Pushkin Street.
        Квартира сорок пять. | Flat forty-five.;Apartment forty-five.
        Мой номер — восемьдесят девять, тридцать три. | My number is eighty-nine, thirty-three.
      `,fills:`
        Сорок плюс десять — ___. | пятьдесят | шестьдесят;сорок | Forty plus ten is fifty.
        Девяносто плюс десять — ___. | сто | девяносто;восемьдесят | Ninety plus ten is a hundred.
        Какой у тебя ___ телефона? | номер | адрес;улица | What’s your phone number?
        Я живу на ___ Ленина. | улице | квартире;номер | I live on Lenin Street.
      `,dialogues:[r(`New friend`,`
          Максим: Какой у тебя номер телефона? | What’s your phone number?
          ?Вы: Восемь, девятьсот шестнадцать, сорок, двадцать два. | Eight, nine hundred sixteen, forty, twenty-two. # Меня зовут восемь. # Я из номера.
          Максим: Спасибо! А какой у тебя адрес? | Thanks! And what’s your address?
          ?Вы: Улица Гагарина, дом пять, квартира тридцать. | Gagarin Street, building five, flat thirty. # Я улица Гагарина. # Спокойной ночи, квартира.
        `)]})],story:a(`Пабло и Лиза`,`
      Это Пабло. | This is Pablo.
      Он из Испании. | He is from Spain.
      Сейчас он живёт в России, в Москве. | Now he lives in Russia, in Moscow.
      Это Лиза. Она из Новосибирска. | This is Liza. She is from Novosibirsk.
      Лиза тоже живёт в Москве. | Liza also lives in Moscow.
      Её адрес — улица Пушкина, дом двенадцать. | Her address is 12 Pushkin Street.
      Пабло живёт в общежитии, в комнате номер сорок. | Pablo lives in a dormitory, in room number forty.
    `,`
      + Пабло из Испании. | Pablo is from Spain.
      - Лиза из Германии. | Liza is from Germany.
      + Пабло и Лиза живут в Москве. | Pablo and Liza live in Moscow.
      - Пабло живёт в комнате номер двенадцать. | Pablo lives in room number twelve.
    `)},{n:2,pl:`Мы говорим по-русски`,en:`We speak Russian`,color:`#1cb0f6`,icon:`💬`,tools:[],can:[`Ask how someone is and answer`,`Understand your teacher and ask for help`,`Say which languages you speak and why you learn Russian`],lessons:[o(`2-1`,`😊`,`How are you?`,`Ask and answer “How are you?”`,{tips:[i(`Как дела?`,`<p><b>Как дела?</b> (literally “how are things?”) is the everyday question. Polite version: <b>Как у вас дела?</b></p>
          <p>Answers from 😀 to 😞: <b>отлично</b> → <b>хорошо</b> → <b>нормально</b> → <b>так себе</b> → <b>плохо</b>. Then ask back: <b>А у тебя?</b> / <b>А у вас?</b></p>`)],words:`
        Как дела? | How are you?;How are things? | 😊
        отлично | great; excellent | 🤩
        хорошо | good; well; fine | 🙂
        нормально | okay; all right; fine | 😐
        так себе | so-so | 🤷
        плохо | bad; badly | 😞
        А у тебя? | And you?;And how are you? | 👉
        тоже | also; too | ➕
      `,sentences:`
        Привет! Как дела? | Hi! How are you?;Hi! How are things?
        Спасибо, хорошо. А у тебя? | Fine, thanks. And you?;Good, thank you. And you?
        У меня тоже всё хорошо. | I am fine too.;Everything is good with me too.
        Как у вас дела? | How are you?
        Так себе. | So-so.
      `,fills:`
        Как ___? | дела | дело;хорошо | How are you?
        Спасибо, ___. А у тебя? | хорошо | плохой;привет | Fine, thanks. And you?
        У меня ___ хорошо. | тоже | тебя;как | I am fine too.
      `,dialogues:[r(`Meeting a friend`,`
          Ира: Привет! Как дела? | Hi! How are you?
          ?Вы: Отлично, спасибо! А у тебя? | Great, thanks! And you? # Меня зовут отлично. # До свидания, дела.
          Ира: Так себе. | So-so.
          ?Вы: Почему? | Why? # Пожалуйста! # Очень приятно!
        `)]}),o(`2-2`,`🏫`,`In the classroom`,`Understand your teacher and ask for help`,{tips:[i(`Survival phrases`,`<p>These phrases keep any conversation going. Learn them as whole chunks:</p>
          <p><b>Я не понимаю.</b> — <b>Повторите, пожалуйста.</b> — <b>Говорите медленнее, пожалуйста.</b> — <b>Как по-русски…?</b></p>`)],words:`
        Я не понимаю. | I don't understand.;I do not understand. | 🤔
        Повторите, пожалуйста. | Please repeat.;Repeat, please.;Could you repeat, please? | 🔁
        Говорите медленнее. | Speak more slowly.;Speak slower. | 🐢
        Как по-русски…? | How do you say … in Russian?;What is … in Russian? | 🗣️
        Что это значит? | What does it mean?;What does this mean? | ❓
        Я не знаю. | I don't know.;I do not know. | 🤷‍♀️
        правильно | correct; right | ✔️
        ещё раз | once more; again | 🔄
      `,conj:[an],sentences:`
        Извините, я не понимаю. | Sorry, I don't understand.;Excuse me, I don't understand.
        Повторите, пожалуйста, ещё раз. | Please repeat once more.;Please repeat again.
        Как по-русски «apple»? | How do you say “apple” in Russian?;What is “apple” in Russian?
        Что значит «дом»? | What does “дом” mean?
        Правильно! Очень хорошо! | Correct! Very good!;Right! Very good!
      `,fills:`
        Я не ___. | понимаю | понимает;понимаешь | I don’t understand.
        ___, пожалуйста. | Повторите | Повторить;Повторю | Please repeat.
        Говорите ___, пожалуйста. | медленнее | медленно;быстро | Speak more slowly, please.
        Вы ___? — Да, понимаем. | понимаете | понимаю;понимают | Do you understand? — Yes, we do.
      `,dialogues:[r(`At the lesson`,`
          Преподаватель: Откройте книгу на странице десять. | Open the book at page ten.
          ?Вы: Извините, я не понимаю. Повторите, пожалуйста. | Sorry, I don’t understand. Please repeat. # Я не знаю, спасибо. # Очень приятно, пожалуйста.
          Преподаватель: Страница десять. | Page ten.
          ?Вы: Спасибо! | Thank you! # Ничего! # Пока!
        `)]}),o(`2-3`,`🗣️`,`Languages`,`Say which languages you know and speak`,{tips:[i(`говорить по-русски`,`<p>With <b>говорить</b> (to speak) and <b>понимать</b> (to understand) use <b>по-</b>…<b>-ски</b>: <b>по-русски</b>, <b>по-английски</b>, <b>по-испански</b>.</p>
          <p>With <b>знать</b> and <b>изучать</b> use the language name: <b>Я знаю английский язык. Я изучаю русский язык.</b></p>`),i(`Verbs: говорить & знать`,d(nn,rn))],words:`
        по-русски | in Russian; Russian | 🇷🇺
        по-английски | in English; English | 🇬🇧
        по-испански | in Spanish; Spanish | 🇪🇸
        по-немецки | in German; German | 🇩🇪
        по-французски | in French; French | 🇫🇷
        язык | language; tongue | 👅
        немного | a little; a bit | 🤏
        хорошо говорю | I speak well | 🗣️
      `,conj:[nn,rn],sentences:`
        Ты говоришь по-русски? | Do you speak Russian?
        Я немного говорю по-русски. | I speak a little Russian.;I speak Russian a little.
        Она хорошо говорит по-английски. | She speaks English well.;She speaks good English.
        Мы знаем английский язык. | We know English.;We know the English language.
        Какие языки вы знаете? | What languages do you know?;Which languages do you know?
      `,fills:`
        Ты ___ по-английски? | говоришь | говорю;говорят | Do you speak English?
        Они хорошо ___ по-испански. | говорят | говорит;говорим | They speak Spanish well.
        Я ___ немецкий язык. | знаю | знает;знают | I know German.
        Вы ___ по-французски? | говорите | говорим;говоришь | Do you speak French?
      `,dialogues:[r(`At a party`,`
          Олег: Ты говоришь по-русски? | Do you speak Russian?
          ?Вы: Да, немного. Я говорю по-английски и по-испански. | Yes, a little. I speak English and Spanish. # Да, я говорит по-русски. # Нет, по-русски зовут.
          Олег: Здорово! А я говорю по-немецки. | Great! And I speak German.
          ?Вы: Я не говорю по-немецки. | I don’t speak German. # Я не говорить немецки. # Ты не говоришь по-немецки.
        `)]}),o(`2-4`,`🎯`,`Why Russian?`,`Give reasons with “потому что” and “чтобы”`,{tips:[i(`потому что / чтобы`,`<p><b>Почему?</b> (why?) → <b>потому что</b> (because) + a sentence: <i>Я изучаю русский, <b>потому что</b> у меня друг в Москве.</i></p>
          <p><b>Зачем?</b> (what for?) → <b>чтобы</b> (in order to) + infinitive: <i>Я изучаю русский, <b>чтобы</b> работать в России.</i></p>`),i(`Verbs: изучать & работать`,d(on,sn))],words:`
        почему? | why? | ❓
        потому что | because | 💡
        чтобы | in order to; so that | 🎯
        работать | to work | 💼
        интересно | interesting; it's interesting | 🤓
        трудно | difficult; it's hard | 😓
        легко | easy; it's easy | 😎
        красивый язык | a beautiful language | 🌹
      `,conj:[on,sn],sentences:`
        Почему ты изучаешь русский язык? | Why are you studying Russian?;Why do you study Russian?
        Потому что это интересно. | Because it is interesting.;Because it's interesting.
        Я изучаю русский, чтобы работать в Москве. | I study Russian to work in Moscow.;I am studying Russian in order to work in Moscow.
        Русский язык трудный, но красивый. | Russian is difficult but beautiful.;The Russian language is hard but beautiful.
        Мы работаем в Петербурге. | We work in Petersburg.;We work in Saint Petersburg.
      `,fills:`
        Я изучаю русский, ___ это красивый язык. | потому что | чтобы;почему | I study Russian because it’s a beautiful language.
        Она изучает русский, ___ работать в России. | чтобы | потому что;почему | She studies Russian in order to work in Russia.
        Где ты ___? | работаешь | работаю;работают | Where do you work?
        Мы ___ русский язык. | изучаем | изучаю;изучают | We study Russian.
      `,dialogues:[r(`Why Russian?`,`
          Олег: Почему ты изучаешь русский? | Why are you studying Russian?
          ?Вы: Потому что это очень интересно. | Because it’s very interesting. # Чтобы это интересно. # Почему интересно.
          Олег: А русский язык трудный? | And is Russian difficult?
          ?Вы: Да, трудный, но красивый. | Yes, it’s difficult, but beautiful. # Да, я трудно. # Нет, спасибо.
        `)]})],story:a(`Пабло изучает русский`,`
      Пабло из Испании. | Pablo is from Spain.
      Он знает испанский, английский и немного русский. | He knows Spanish, English and a little Russian.
      Он изучает русский язык, потому что хочет работать в Москве. | He studies Russian because he wants to work in Moscow.
      Лиза говорит по-русски и по-английски. | Liza speaks Russian and English.
      Она немного понимает по-испански. | She understands a little Spanish.
      Пабло говорит, что русский язык трудный, но интересный. | Pablo says that Russian is difficult but interesting.
    `,`
      + Пабло знает английский. | Pablo knows English.
      - Пабло изучает русский, чтобы учиться в университете. | Pablo studies Russian in order to study at university.
      - Лиза не говорит по-английски. | Liza doesn’t speak English.
      + Лиза немного понимает по-испански. | Liza understands a little Spanish.
    `)},{n:3,pl:`Что это? Кто это?`,en:`What is it? Who is it?`,color:`#ce82ff`,icon:`📦`,tools:[],can:[`Name everyday objects and people`,`Tell masculine, feminine and neuter nouns apart`,`Name jobs and make simple plurals`],lessons:[o(`3-1`,`📦`,`What is it?`,`Name objects with “Это…”`,{tips:[i(`Это… — this is…`,`<p><b>Что это?</b> — What is it? → <b>Это книга.</b> — It’s a book.</p>
          <p>Russian has <b>no articles</b> (no “a” or “the”) and no “is”: <b>Это стол</b> = This is a table.</p>`)],words:`
        Что это? | What is it?;What is this? | ❓
        книга | book | 📕
        ручка | pen | 🖊️
        стол | table; desk | 🪑
        стул | chair | 💺
        окно | window | 🪟
        телефон | phone; telephone | 📱
        сумка | bag; handbag | 👜
        ключ | key | 🔑
      `,sentences:`
        Что это? — Это книга. | What is it? — It's a book.;What is this? — This is a book.
        Это мой телефон. | This is my phone.
        Это стол, а это стул. | This is a table, and this is a chair.
        Где ключ? | Where is the key?
        Это не ручка, это карандаш. | It's not a pen, it's a pencil.;This is not a pen, this is a pencil.
      `,fills:`
        Что ___? — Это сумка. | это | кто;где | What is it? — It’s a bag.
        Это не стол, это ___. | стул | ключ;окно | It’s not a table, it’s a chair.
        ___ ключ? — Вот он. | Где | Что;Кто | Where’s the key? — Here it is.
      `,dialogues:[r(`Lost and found`,`
          Ира: Что это? | What is it?
          ?Вы: Это мой телефон. Спасибо! | It’s my phone. Thanks! # Это мой кто. # Я телефон.
          Ира: А это? Это твоя сумка? | And this? Is it your bag?
          ?Вы: Нет, это не моя сумка. | No, it’s not my bag. # Да, нет сумка. # Это сумка не я.
        `)]}),o(`3-2`,`🧑‍🤝‍🧑`,`Who is it?`,`Name people with “Кто это?”`,{tips:[i(`Кто? — Что?`,`<p>Ask <b>Кто это?</b> for people <i>and animals</i>, <b>Что это?</b> for things.</p>
          <p>Many nouns have a male and a female form: <b>студент</b> / <b>студентка</b>, <b>друг</b> / <b>подруга</b>.</p>`)],words:`
        Кто это? | Who is it?;Who is this? | 🧐
        друг | friend (male) | 👨
        подруга | friend (female) | 👩
        студент | student (male) | 🧑‍🎓
        студентка | student (female) | 👩‍🎓
        преподаватель | teacher (at university); lecturer | 👨‍🏫
        мужчина | man | 🧔
        женщина | woman | 👩‍🦰
        ребёнок | child; kid | 🧒
      `,sentences:`
        Кто это? — Это мой друг Максим. | Who is it? — It's my friend Maxim.;Who is this? — This is my friend Maxim.
        Это Ольга, моя подруга. | This is Olga, my friend.
        Она студентка, а он преподаватель. | She is a student, and he is a teacher.
        Кто это? — Это кот. | Who is it? — It's a cat.
        Этот мужчина — врач. | This man is a doctor.
      `,fills:`
        ___ это? — Это Иван. | Кто | Что;Где | Who is it? — It’s Ivan.
        Анна — ___. | студентка | студент;друг | Anna is a student.
        Это Ольга, моя ___. | подруга | друг;мужчина | This is Olga, my friend.
      `,dialogues:[r(`Photos`,`
          Лиза: Кто это? | Who is this?
          ?Вы: Это мой друг Пабло. Он студент. | This is my friend Pablo. He’s a student. # Что это Пабло. # Это моя подруга Пабло.
          Лиза: А кто эта женщина? | And who is this woman?
          ?Вы: Это мой преподаватель, Анна Петровна. | It’s my teacher, Anna Petrovna. # Это мой мужчина. # Это что Анна.
        `)]}),o(`3-3`,`⚧`,`He, she, it: gender`,`Recognise masculine, feminine and neuter nouns`,{tips:[i(`Look at the ending`,`${s([`он (masc.)`,`она (fem.)`,`оно (neut.)`],[[`consonant: <b>дом</b>, стол`,`<b>-а</b>: мама, книга`,`<b>-о</b>: окно, письмо`],[`<b>-й</b>: музей`,`<b>-я</b>: неделя`,`<b>-е</b>: море`],[`<b>-ь</b>: словарь`,`<b>-ь</b>: тетрадь`,`<b>-мя</b>: имя`]])}
          <p>⚠️ Words in <b>-ь</b> can be either — learn them with <b>он</b> or <b>она</b>. <b>папа</b> and <b>мужчина</b> are masculine despite <b>-а</b>.</p>`)],words:`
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
      `,sentences:`
        Где словарь? — Вот он. | Where is the dictionary? — Here it is.
        Где машина? — Вот она. | Where is the car? — Here it is.
        Это окно. Оно большое. | This is a window. It is big.;It's a window. It's big.
        Это дом, а там море. | This is a house, and there is the sea.
        Где тетрадь? — Она здесь. | Where is the notebook? — It is here.;Where is the notebook? — It's here.
      `,fills:`
        Где письмо? — Вот ___. | оно | он;она | Where’s the letter? — Here it is.
        Где дом? — Вот ___. | он | она;оно | Where’s the house? — Here it is.
        Где сумка? — Вот ___. | она | он;оно | Where is the bag? — Here it is.
        Это словарь. ___ новый. | Он | Она;Оно | It’s a dictionary. It’s new.
      `}),o(`3-4`,`👩‍⚕️`,`Jobs`,`Name jobs in male and female forms`,{tips:[i(`Кто он по профессии?`,`<p>Ask: <b>Кто вы по профессии?</b> — What do you do? Answer with no verb: <b>Я врач.</b></p>
          <p>Some jobs have a female form (<b>учитель → учительница</b>, <b>журналист → журналистка</b>). Others are the same for everyone: <b>врач</b>, <b>инженер</b>, <b>программист</b>.</p>`)],words:`
        врач | doctor | 🧑‍⚕️
        учитель | teacher (male, at school) | 👨‍🏫
        учительница | teacher (female, at school) | 👩‍🏫
        инженер | engineer | 👷
        программист | programmer; developer | 👩‍💻
        журналист | journalist (male) | 🎤
        журналистка | journalist (female) | 📰
        продавец | shop assistant; seller | 🛒
        повар | cook; chef | 👨‍🍳
      `,sentences:`
        Кто вы по профессии? — Я инженер. | What do you do? — I am an engineer.;What is your profession? — I'm an engineer.
        Моя мама — врач. | My mum is a doctor.;My mother is a doctor.
        Он программист, а она журналистка. | He is a programmer, and she is a journalist.
        Мой друг работает поваром. | My friend works as a cook.;My friend works as a chef.
        Ты учитель? — Нет, я студент. | Are you a teacher? — No, I am a student.
      `,fills:`
        Анна — ___. Она работает в школе. | учительница | учитель;повар | Anna is a teacher. She works at a school.
        Иван — ___. Он пишет статьи. | журналист | журналистка;врач | Ivan is a journalist. He writes articles.
        Кто вы по ___? | профессии | работа;имя | What is your profession?
      `,dialogues:[r(`Small talk`,`
          Олег: Кто вы по профессии? | What do you do?
          ?Вы: Я программист. А вы? | I’m a programmer. And you? # Я по профессии зовут. # Вы программист.
          Олег: Я врач. Я работаю в больнице. | I’m a doctor. I work in a hospital.
          ?Вы: Интересно! | Interesting! # Извините, нет. # Спокойной ночи!
        `)]}),o(`3-5`,`📚`,`Это… — plurals`,`Talk about more than one thing`,{tips:[i(`Making plurals`,`${s([`Singular`,`Plural`,`Rule`],[[`стол, студент`,`стол<b>ы</b>, студент<b>ы</b>`,`+ ы`],[`книга, машина`,`книг<b>и</b>, машин<b>ы</b>`,`а → ы / и`],[`окно, письмо`,`окн<b>а</b>, письм<b>а</b>`,`о → а`],[`словарь, неделя`,`словар<b>и</b>, недел<b>и</b>`,`ь / я → и`]])}
          <p>✏️ Spelling rule: after <b>г к х ж ш щ ч</b> write <b>и</b>, never ы: книг<b>и</b>, ручк<b>и</b>, ключ<b>и</b>.</p>
          <p>Irregular: <b>друг → друзья</b>, <b>ребёнок → дети</b>, <b>человек → люди</b>.</p>`)],words:`
        книги | books | 📚
        столы | tables | 🪑
        окна | windows | 🪟
        ручки | pens | 🖊️
        студенты | students | 🧑‍🎓
        друзья | friends | 👫
        дети | children; kids | 👧
        люди | people | 👥
      `,sentences:`
        Это мои книги. | These are my books.
        Где ручки? — Вот они. | Where are the pens? — Here they are.
        Это мои друзья. | These are my friends.
        Дети дома. | The children are at home.;The kids are at home.
        Там студенты и преподаватели. | There are students and teachers there.
      `,fills:`
        Это стол, а это ___. | столы | столи;стола | This is a table, and these are tables.
        Это книга, а это ___. | книги | книгы;книга | This is a book, and these are books.
        Это ребёнок, а это ___. | дети | ребёнки;ребёнокы | This is a child, and these are children.
        Это друг, а это ___. | друзья | други;друга | This is a friend, and these are friends.
      `})],story:a(`В классе`,`
      Это класс. Здесь окна, столы и стулья. | This is a classroom. There are windows, tables and chairs here.
      Это наш преподаватель. Её зовут Анна Петровна. | This is our teacher. Her name is Anna Petrovna.
      Это студенты: Пабло, Лиза и Том. | These are the students: Pablo, Liza and Tom.
      Пабло — программист, а Том — журналист. | Pablo is a programmer, and Tom is a journalist.
      На столе книги, тетради и ручки. | On the table there are books, notebooks and pens.
      А что это? Это телефон Тома! | And what is this? It’s Tom’s phone!
    `,`
      + Преподавателя зовут Анна Петровна. | The teacher’s name is Anna Petrovna.
      - Том — программист. | Tom is a programmer.
      + На столе ручки. | There are pens on the table.
      - Это телефон Лизы. | It’s Liza’s phone.
    `)},{n:4,pl:`Какой он?`,en:`What is he like?`,color:`#ff9600`,icon:`🎨`,tools:[],can:[`Name colours and match adjectives to nouns`,`Describe things and people`,`Say whose something is`],lessons:[o(`4-1`,`🎨`,`Colours`,`Name colours and use them with nouns`,{tips:[i(`Adjectives agree`,`<p>An adjective changes its ending to match the noun:</p>
          ${s([`он`,`она`,`оно`,`они`],[[`красн<b>ый</b> дом`,`красн<b>ая</b> машина`,`красн<b>ое</b> окно`,`красн<b>ые</b> ручки`],[`син<b>ий</b> стол`,`син<b>яя</b> сумка`,`син<b>ее</b> море`,`син<b>ие</b> книги`]])}
          <p>Ask: <b>Какой?</b> (m) <b>Какая?</b> (f) <b>Какое?</b> (n) <b>Какие?</b> (pl).</p>`)],words:`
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
      `,sentences:`
        Какая это машина? — Красная. | What car is it? — A red one.;What kind of car is it? — Red.
        У меня чёрная сумка. | I have a black bag.
        Небо голубое, а море синее. | The sky is light blue, and the sea is dark blue.
        Это зелёное яблоко. | This is a green apple.;It's a green apple.
        Мои любимые цвета — белый и жёлтый. | My favourite colours are white and yellow.
      `,fills:`
        Это красн___ машина. | ая | ый;ое | This is a red car.
        Это бел___ дом. | ый | ая;ое | This is a white house.
        Это зелён___ окно. | ое | ый;ая | This is a green window.
        Это чёрн___ ручки. | ые | ая;ый | These are black pens.
      `}),o(`4-2`,`⚖️`,`Opposites`,`Big/small, new/old, cheap/expensive`,{tips:[i(`Stressed ending -ой`,`<p>Some adjectives end in a stressed <b>-ой</b> in the masculine: <b>большой</b>, <b>дорогой</b>, <b>молодой</b>. The other forms are as usual: больш<b>ая</b>, больш<b>ое</b>, больш<b>ие</b>.</p>`)],words:`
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
      `,sentences:`
        Это большой дом. | This is a big house.;It's a big house.
        Моя машина старая, но хорошая. | My car is old but good.
        Телефон дорогой? — Нет, дешёвый. | Is the phone expensive? — No, it's cheap.
        Это интересная книга. | This is an interesting book.;It's an interesting book.
        Фильм скучный. | The film is boring.;The movie is boring.
      `,fills:`
        Слон большой, а мышь ___. | маленькая | маленький;большая | An elephant is big, and a mouse is small.
        Мой телефон не новый, он ___. | старый | старая;старое | My phone isn’t new, it’s old.
        Это ___ книга. | интересная | интересный;интересное | This is an interesting book.
        Кофе здесь ___. | дешёвый | дешёвая;дешёвое | The coffee here is cheap.
      `}),o(`4-3`,`🧑`,`Describing people`,`Talk about character and appearance`,{tips:[i(`Какой он?`,`<p><b>Какой он?</b> — What is he like? <b>Какая она?</b> — What is she like?</p>
          <p>Remember to match the ending: <b>Он весёлый.</b> — <b>Она весёлая.</b> — <b>Они весёлые.</b></p>`)],words:`
        высокий | tall; high | 🦒
        низкий | short; low | 🐧
        молодой | young | 🧒
        красивый | beautiful; handsome; pretty | 🌹
        симпатичный | nice; likeable; good-looking | 😊
        добрый | kind; good-natured | 🤗
        умный | clever; smart; intelligent | 🧠
        весёлый | cheerful; fun; merry | 😄
        серьёзный | serious | 🧐
      `,sentences:`
        Какой он? — Он высокий и симпатичный. | What is he like? — He is tall and nice.;What is he like? — He's tall and good-looking.
        Моя подруга очень умная. | My friend is very clever.;My friend is very smart.
        Наш преподаватель добрый, но серьёзный. | Our teacher is kind but serious.
        Дети весёлые. | The children are cheerful.;The kids are cheerful.
        Она молодая и красивая. | She is young and beautiful.
      `,fills:`
        Максим высокий, а Ольга ___. | низкая | низкий;низкое | Maxim is tall, and Olga is short.
        Моя бабушка очень ___. | добрая | добрый;доброе | My grandmother is very kind.
        Какой он? — Он ___. | умный | умная;умные | What is he like? — He’s clever.
        Студенты ___. | весёлые | весёлый;весёлая | The students are cheerful.
      `,dialogues:[r(`A new colleague`,`
          Ира: Какой твой новый коллега? | What is your new colleague like?
          ?Вы: Он очень симпатичный и умный. | He’s very nice and clever. # Она очень симпатичный. # Он умная.
          Ира: А он весёлый? | And is he fun?
          ?Вы: Нет, он серьёзный. | No, he’s serious. # Нет, он серьёзная. # Да, весёлые она.
        `)]}),o(`4-4`,`🔑`,`Whose is it?`,`Possessives: my, your, our, their`,{tips:[i(`Чей? Чья? Чьё? Чьи?`,`${s([``,`он`,`она`,`оно`,`они`],[[`my`,`мой`,`моя`,`моё`,`мои`],[`your (ты)`,`твой`,`твоя`,`твоё`,`твои`],[`our`,`наш`,`наша`,`наше`,`наши`],[`your (вы)`,`ваш`,`ваша`,`ваше`,`ваши`]])}
          <p><b>его</b> (his), <b>её</b> (her) and <b>их</b> (their) never change: <b>его машина</b>, <b>его дом</b>, <b>их дети</b>.</p>`)],words:`
        мой | my (masc.) | ☝️
        моя | my (fem.) | ☝️
        твой | your (masc., informal) | 👉
        наш | our (masc.) | 👨‍👩‍👧
        ваш | your (masc., formal or plural) | 🫵
        его | his | 👨
        её | her | 👩
        их | their | 👥
        Чей это? | Whose is it?;Whose is this? | 🤔
      `,sentences:`
        Чей это телефон? — Мой. | Whose phone is it? — Mine.;Whose phone is this? — It's mine.
        Чья это сумка? — Это её сумка. | Whose bag is it? — It is her bag.;Whose bag is this? — It's her bag.
        Это наш дом. | This is our house.;It's our house.
        Где ваша машина? | Where is your car?
        Это его книги, а это их ключи. | These are his books, and these are their keys.
      `,fills:`
        Это ___ сумка. (my) | моя | мой;моё | This is my bag.
        ___ это ключ? — Мой. | Чей | Чья;Чьё | Whose key is it? — Mine.
        Где ___ телефон? (your, ты) | твой | твоя;твоё | Where is your phone?
        Это ___ квартира. (our) | наша | наш;наше | This is our flat.
      `,dialogues:[r(`Whose is it?`,`
          Лиза: Чья это ручка? | Whose pen is this?
          ?Вы: Это моя ручка. Спасибо! | It’s my pen. Thanks! # Это мой ручка. # Чья моя.
          Лиза: А чей это словарь? | And whose dictionary is this?
          ?Вы: Это его словарь. Это словарь Пабло. | It’s his dictionary. It’s Pablo’s dictionary. # Это её словарь Пабло. # Это их мой.
        `)]})],story:a(`Мой друг Максим`,`
      Это мой друг Максим. | This is my friend Maxim.
      Он высокий и симпатичный. | He is tall and nice.
      Максим — программист. Он очень умный. | Maxim is a programmer. He is very clever.
      У него новая машина. Она красная. | He has a new car. It’s red.
      Его подруга Оля — журналистка. | His girlfriend Olya is a journalist.
      Оля весёлая и добрая. | Olya is cheerful and kind.
    `,`
      + Максим высокий. | Maxim is tall.
      - Машина Максима старая. | Maxim’s car is old.
      + Оля — журналистка. | Olya is a journalist.
      - Оля серьёзная. | Olya is serious.
    `)}],ln=n(`интересоваться`,`to be interested in`,`интересуюсь, интересуешься, интересуется, интересуемся, интересуетесь, интересуются`),un=n(`заниматься`,`to do (a sport, an activity)`,`занимаюсь, занимаешься, занимается, занимаемся, занимаетесь, занимаются`),dn=n(`читать`,`to read`,`читаю, читаешь, читает, читаем, читаете, читают`),er=n(`слушать`,`to listen (to)`,`слушаю, слушаешь, слушает, слушаем, слушаете, слушают`),tr=n(`делать`,`to do; to make`,`делаю, делаешь, делает, делаем, делаете, делают`),nr=n(`играть`,`to play`,`играю, играешь, играет, играем, играете, играют`),rr=n(`любить`,`to love; to like`,`люблю, любишь, любит, любим, любите, любят`),ir=n(`смотреть`,`to watch; to look`,`смотрю, смотришь, смотрит, смотрим, смотрите, смотрят`),ar=n(`готовить`,`to cook; to prepare`,`готовлю, готовишь, готовит, готовим, готовите, готовят`),or=n(`ходить`,`to go (on foot, regularly)`,`хожу, ходишь, ходит, ходим, ходите, ходят`),sr=n(`писать`,`to write`,`пишу, пишешь, пишет, пишем, пишете, пишут`),cr=n(`идти`,`to go (on foot, now)`,`иду, идёшь, идёт, идём, идёте, идут`),lr=n(`ехать`,`to go (by transport, now)`,`еду, едешь, едет, едем, едете, едут`),ur=n(`хотеть`,`to want`,`хочу, хочешь, хочет, хотим, хотите, хотят`),dr=n(`вставать`,`to get up`,`встаю, встаёшь, встаёт, встаём, встаёте, встают`),ei=n(`мочь`,`can; to be able`,`могу, можешь, может, можем, можете, могут`),ti=[{n:5,pl:`Я иностранец`,en:`I am a foreigner`,color:`#ff4b4b`,icon:`🗺️`,tools:[],can:[`Name countries and nationalities`,`Say where something is: в Москве, в России`,`Talk about your interests`],lessons:[o(`5-1`,`🗺️`,`Countries & continents`,`Name countries and continents`,{tips:[i(`Countries`,`<p>Most countries are feminine and end in <b>-ия</b>: Росс<b>ия</b>, Герман<b>ия</b>, Франц<b>ия</b>, Итал<b>ия</b>, Испан<b>ия</b>.</p>
          <p>Russians often say <b>Америка</b> for the USA (officially <b>США</b>).</p>`)],words:`
        страна | country | 🗺️
        Россия | Russia | 🇷🇺
        Франция | France | 🇫🇷
        Италия | Italy | 🇮🇹
        Китай | China | 🇨🇳
        Япония | Japan | 🇯🇵
        Америка | America; the USA | 🇺🇸
        Европа | Europe | 🇪🇺
        Азия | Asia | 🌏
      `,sentences:`
        Россия — большая страна. | Russia is a big country.
        Франция и Италия — это Европа. | France and Italy are in Europe.;France and Italy are Europe.
        Китай и Япония — это Азия. | China and Japan are in Asia.;China and Japan are Asia.
        Какая это страна? | What country is it?;What country is this?
      `,fills:`
        Париж — это ___. | Франция | Италия;Китай | Paris is in France.
        Рим — это ___. | Италия | Япония;Франция | Rome is in Italy.
        Токио — это ___. | Япония | Китай;Европа | Tokyo is in Japan.
      `}),o(`5-2`,`🧑‍🤝‍🧑`,`Nationalities`,`Say what nationality someone is`,{tips:[i(`He / she`,`${s([`Country`,`он`,`она`],[[`Россия`,`русский`,`русская`],[`Германия`,`немец`,`немка`],[`Франция`,`француз`,`француженка`],[`Италия`,`итальянец`,`итальянка`],[`Испания`,`испанец`,`испанка`],[`Америка`,`американец`,`американка`],[`Англия`,`англичанин`,`англичанка`]])}
          <p>⚠️ <b>русский</b> is an adjective, so the woman is <b>русская</b>. Nationalities are written with a small letter.</p>`)],words:`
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
      `,sentences:`
        Кто вы по национальности? — Я русский. | What is your nationality? — I am Russian.
        Он немец, а она итальянка. | He is German, and she is Italian.
        Мой друг — американец. | My friend is American.;My friend is an American.
        Ты англичанка? — Да. | Are you English? — Yes.
      `,fills:`
        Андреа из Италии. Она ___. | итальянка | итальянец;русская | Andrea is from Italy. She is Italian.
        Ганс из Германии. Он ___. | немец | немка;американец | Hans is from Germany. He is German.
        Маша из России. Она ___. | русская | русский;немка | Masha is from Russia. She is Russian.
        Джон из Лондона. Он ___. | англичанин | англичанка;итальянец | John is from London. He is English.
      `,dialogues:[r(`At the hostel`,`
          Марко: Привет! Я Марко, я итальянец. А ты? | Hi! I’m Marco, I’m Italian. And you?
          ?Вы: Я англичанка. Я из Лондона. | I’m English. I’m from London. # Я англичанин из Лондон. # Ты итальянка.
          Марко: А это твоя подруга? Она тоже англичанка? | And is that your friend? Is she English too?
          ?Вы: Нет, она немка. | No, she’s German. # Нет, она немец. # Да, он немка.
        `)]}),o(`5-3`,`📍`,`Где? — в Москве`,`Say where something is (prepositional case)`,{tips:[i(`в / на + -е`,`<p>To say <i>where</i>, use <b>в</b> (in) or <b>на</b> (on/at) and change the ending — usually to <b>-е</b>:</p>
          ${s([`Где?`,``],[[`Москва → в Москв<b>е</b>`,`город → в город<b>е</b>`],[`Россия → в Росси<b>и</b>`,`университет → в университет<b>е</b>`],[`работа → на работ<b>е</b>`,`улица → на улиц<b>е</b>`]])}
          <p>Words in <b>-ия</b> take <b>-ии</b>. And <b>дома</b> (at home) needs no preposition.</p>`)],words:`
        в Москве | in Moscow | 🏙️
        в России | in Russia | 🇷🇺
        в городе | in the city; in town | 🌆
        в университете | at university; at the university | 🎓
        на работе | at work | 💼
        на улице | outside; on the street | 🛣️
        дома | at home | 🏡
        в магазине | in the shop; at the store | 🏪
      `,sentences:`
        Где ты? — Я на работе. | Where are you? — I am at work.;Where are you? — I'm at work.
        Мой брат живёт в Москве. | My brother lives in Moscow.
        Мы учимся в университете. | We study at university.;We study at the university.
        Дети на улице. | The children are outside.;The kids are outside.
        Мама дома. | Mum is at home.;Mom is at home.
      `,fills:`
        Я живу в ___. (Москва) | Москве | Москва;Москву | I live in Moscow.
        Она сейчас на ___. (работа) | работе | работа;работу | She is at work now.
        Они живут в ___. (Россия) | России | Россие;Россия | They live in Russia.
        Где папа? — Он ___. | дома | дом;доме | Where’s dad? — He’s at home.
      `,dialogues:[r(`On the phone`,`
          Мама: Где ты сейчас? | Where are you now?
          ?Вы: Я в университете. | I’m at university. # Я в университет. # Ты в университете.
          Мама: А где Пабло? | And where is Pablo?
          ?Вы: Он в магазине. | He’s in the shop. # Он в магазин. # Он магазине.
        `)]}),o(`5-4`,`🎸`,`Interests`,`Talk about what you are interested in`,{tips:[i(`интересоваться + чем?`,`<p><b>Я интересуюсь музыкой.</b> — I’m interested in music. After <b>интересоваться</b> and <b>заниматься</b> the noun takes the instrumental case:</p>
          ${s([``,`чем?`],[[`музыка`,`музык<b>ой</b>`],[`история`,`истори<b>ей</b>`],[`спорт`,`спорт<b>ом</b>`],[`кино`,`кино (never changes)`]])}`),i(`Verbs ending in -ся`,d(ln,un))],words:`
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
      `,conj:[ln,un],sentences:`
        Чем ты интересуешься? | What are you interested in?
        Я интересуюсь музыкой и кино. | I am interested in music and cinema.;I'm interested in music and films.
        Она занимается спортом. | She does sport.;She plays sports.
        Мы интересуемся историей. | We are interested in history.
        Мой друг любит путешествия. | My friend loves travelling.;My friend likes travel.
      `,fills:`
        Я интересуюсь ___. | музыкой | музыка;музыку | I’m interested in music.
        Он занимается ___. | спортом | спорт;спорта | He does sport.
        Чем ты ___? | интересуешься | интересуюсь;интересуется | What are you interested in?
        Мы ___ спортом. | занимаемся | занимаюсь;занимаются | We do sport.
      `})],story:a(`Иностранцы в Москве`,`
      Марко — итальянец. Он из Рима. | Marco is Italian. He is from Rome.
      Сейчас он живёт в Москве и учится в университете. | Now he lives in Moscow and studies at university.
      Марко интересуется историей и искусством. | Marco is interested in history and art.
      Его подруга Джейн — американка. | His friend Jane is American.
      Джейн работает в Москве. Она журналистка. | Jane works in Moscow. She is a journalist.
      Она занимается спортом и любит фотографию. | She does sport and loves photography.
    `,`
      + Марко из Италии. | Marco is from Italy.
      - Марко работает в Москве. | Marco works in Moscow.
      + Джейн — журналистка. | Jane is a journalist.
      - Джейн интересуется политикой. | Jane is interested in politics.
    `)},{n:6,pl:`Вечером я читаю книгу`,en:`In the evening I read a book`,color:`#2b70c9`,icon:`📖`,tools:[`conjugation`],can:[`Name the days of the week and parts of the day`,`Conjugate verbs like читать`,`Say what you play and who with`],lessons:[o(`6-1`,`📅`,`Days of the week`,`Name the days and say “on Monday”`,{tips:[i(`в понедельник — on Monday`,`<p>Days are written with a small letter. “On Monday” = <b>в</b> + the day: <b>в понедельник</b>, <b>во вторник</b>, <b>в четверг</b>.</p>
          <p>Feminine days change <b>-а → -у</b>: <b>в сред<u>у</u></b>, <b>в пятниц<u>у</u></b>, <b>в суббот<u>у</u></b>.</p>`)],words:`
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
      `,sentences:`
        Какой сегодня день? — Сегодня среда. | What day is it today? — Today is Wednesday.;What day is today? — It's Wednesday.
        Завтра суббота! | Tomorrow is Saturday!
        В понедельник я работаю. | On Monday I work.;I work on Monday.
        В субботу мы отдыхаем. | On Saturday we rest.;We relax on Saturday.
        Во вторник у меня урок. | On Tuesday I have a lesson.;I have a lesson on Tuesday.
      `,fills:`
        После понедельника — ___. | вторник | среда;воскресенье | After Monday comes Tuesday.
        Я работаю в ___. (среда) | среду | среда;среде | I work on Wednesday.
        ___ вторник у нас тест. | Во | В;На | On Tuesday we have a test.
        Сегодня пятница, а завтра ___. | суббота | воскресенье;четверг | Today is Friday, and tomorrow is Saturday.
      `}),o(`6-2`,`🌅`,`Parts of the day`,`Morning, afternoon, evening and night`,{tips:[i(`утро → утром`,`<p>To say <i>when</i>, use the instrumental form — no preposition: <b>утро → утром</b> (in the morning), <b>день → днём</b>, <b>вечер → вечером</b>, <b>ночь → ночью</b>.</p>`)],words:`
        утро | morning | 🌅
        день | day; afternoon | 🌞
        вечер | evening | 🌆
        ночь | night | 🌌
        утром | in the morning | ☕
        днём | in the afternoon; during the day | 🏙️
        вечером | in the evening | 🛋️
        ночью | at night | 😴
      `,sentences:`
        Утром я пью кофе. | In the morning I drink coffee.;I drink coffee in the morning.
        Днём мы работаем. | In the afternoon we work.;We work during the day.
        Что ты делаешь вечером? | What are you doing in the evening?;What do you do in the evening?
        Ночью я сплю. | At night I sleep.;I sleep at night.
      `,fills:`
        ___ я пью кофе. | Утром | Утро;Утра | In the morning I drink coffee.
        Что ты делаешь ___? | вечером | вечер;вечера | What are you doing in the evening?
        ___ все спят. | Ночью | Ночь;Ночи | At night everyone sleeps.
      `}),o(`6-3`,`🎧`,`Free time: -ю, -ешь verbs`,`Conjugate verbs like читать`,{tips:[i(`The first conjugation`,`<p>Most verbs in <b>-ать</b> drop <b>-ть</b> and add these endings:</p>
          ${d(dn,er)}
          <p>Pattern: <b>-ю, -ешь, -ет, -ем, -ете, -ют</b>. Objects take the accusative: feminine <b>-а → -у</b>: <i>читаю книг<b>у</b>, слушаю музык<b>у</b></i>.</p>`)],words:`
        читать | to read | 📖
        слушать | to listen; to listen to | 🎧
        делать | to do; to make | 🛠️
        отдыхать | to rest; to relax | 🛋️
        гулять | to go for a walk; to walk | 🚶
        газета | newspaper | 📰
        журнал | magazine | 📔
        свободное время | free time; spare time | ⏳
      `,conj:[dn,er,tr],sentences:`
        Что ты делаешь в свободное время? | What do you do in your free time?
        Я читаю книгу. | I am reading a book.;I read a book.
        Мы слушаем музыку. | We are listening to music.;We listen to music.
        Вечером они гуляют в парке. | In the evening they walk in the park.;They go for a walk in the park in the evening.
        Папа читает газету. | Dad is reading the newspaper.;Dad reads the newspaper.
      `,fills:`
        Я ___ журнал. | читаю | читает;читают | I’m reading a magazine.
        Что вы ___ вечером? | делаете | делаем;делают | What do you do in the evening?
        Она ___ музыку. | слушает | слушаю;слушают | She listens to music.
        Мы ___ в субботу. | отдыхаем | отдыхаете;отдыхают | We rest on Saturday.
        Я читаю ___. (книга) | книгу | книга;книге | I’m reading a book.
      `,dialogues:[r(`Weekend chat`,`
          Ира: Что ты делаешь в субботу? | What are you doing on Saturday?
          ?Вы: Утром я читаю, а вечером гуляю. | In the morning I read, and in the evening I go for a walk. # Утро я читать. # Ты читаешь утром.
          Ира: А в воскресенье? | And on Sunday?
          ?Вы: В воскресенье я отдыхаю дома. | On Sunday I relax at home. # В воскресенье я отдыхает дом. # Воскресенье дома.
        `)]}),o(`6-4`,`🎻`,`Playing & who with`,`играть в / играть на and с кем?`,{tips:[i(`играть в / на`,`<p>Games and sports: <b>играть в</b> + accusative — <b>в футбол</b>, <b>в теннис</b>, <b>в шахматы</b>.</p>
          <p>Instruments: <b>играть на</b> + prepositional — <b>на гитаре</b>, <b>на пианино</b>.</p>
          <p>With whom? <b>с</b> + instrumental: <b>с другом</b>, <b>с подругой</b>, <b>с братом</b>, <b>с мамой</b>.</p>`)],words:`
        играть | to play | 🎮
        в футбол | football; soccer | ⚽
        в теннис | tennis | 🎾
        в шахматы | chess | ♟️
        на гитаре | the guitar; guitar | 🎸
        на пианино | the piano; piano | 🎹
        с другом | with a friend | 🧑‍🤝‍🧑
        с подругой | with a (female) friend; with a girlfriend | 👭
      `,conj:[nr],sentences:`
        Я играю в футбол с другом. | I play football with a friend.;I play soccer with my friend.
        Она играет на гитаре. | She plays the guitar.
        Ты играешь в шахматы? | Do you play chess?
        В пятницу мы играем в теннис. | On Friday we play tennis.;We play tennis on Friday.
        Он играет на пианино с мамой. | He plays the piano with his mum.;He plays the piano with mom.
      `,fills:`
        Я играю ___ футбол. | в | на;с | I play football.
        Она играет ___ гитаре. | на | в;с | She plays the guitar.
        Мы гуляем ___ другом. | с | в;на | We go for a walk with a friend.
        Вы ___ в теннис? | играете | играешь;играют | Do you play tennis?
      `})],story:a(`Неделя Лизы`,`
      В понедельник, во вторник и в среду Лиза работает. | On Monday, Tuesday and Wednesday Liza works.
      В четверг она играет в теннис с подругой. | On Thursday she plays tennis with a friend.
      В пятницу вечером Лиза слушает музыку и отдыхает. | On Friday evening Liza listens to music and relaxes.
      В субботу утром она гуляет в парке. | On Saturday morning she walks in the park.
      В воскресенье она читает книгу дома. | On Sunday she reads a book at home.
    `,`
      + Лиза работает в среду. | Liza works on Wednesday.
      - В четверг Лиза играет в футбол. | On Thursday Liza plays football.
      + В субботу Лиза гуляет. | On Saturday Liza goes for a walk.
      - В воскресенье Лиза работает. | On Sunday Liza works.
    `)},{n:7,pl:`Я часто хожу в кино`,en:`I often go to the cinema`,color:`#00cd9c`,icon:`🎬`,tools:[`conjugation`],can:[`Say how often you do things`,`Conjugate verbs like любить and смотреть`,`Say where you are going and what you must do`],lessons:[o(`7-1`,`🔁`,`How often?`,`Frequency words`,{tips:[i(`никогда не…`,`<p>From most to least: <b>всегда → обычно → часто → иногда → редко → никогда</b>.</p>
          <p>⚠️ Russian uses a double negative: <b>Я никогда не</b> смотрю телевизор. — I never watch TV.</p>`)],words:`
        всегда | always | ♾️
        обычно | usually | 🔄
        часто | often | 🔁
        иногда | sometimes | 🎲
        редко | rarely; seldom | 🐌
        никогда не | never | 🚫
        каждый день | every day | 📆
        раз в неделю | once a week | 1️⃣
      `,sentences:`
        Я всегда пью кофе утром. | I always drink coffee in the morning.
        Мы часто гуляем в парке. | We often walk in the park.;We often go for a walk in the park.
        Она никогда не читает газеты. | She never reads newspapers.
        Иногда я играю в теннис. | Sometimes I play tennis.;I sometimes play tennis.
        Раз в неделю он играет в футбол. | Once a week he plays football.;He plays football once a week.
      `,fills:`
        Я ___ не смотрю телевизор. | никогда | всегда;часто | I never watch TV.
        Он ___ читает: каждый день! | часто | редко;никогда | He reads often: every day!
        Мы гуляем ___ день. | каждый | раз;всегда | We go for a walk every day.
      `}),o(`7-2`,`❤️`,`I like: -ю, -ишь verbs`,`Conjugate любить, смотреть, готовить`,{tips:[i(`The second conjugation`,`<p>Verbs in <b>-ить</b> (and some in -еть) have endings <b>-ю/-у, -ишь, -ит, -им, -ите, -ят/-ат</b>.</p>
          ${d(rr,ir)}
          <p>⚠️ <b>любить</b> adds an <b>л</b> only in the я-form: <b>люблю</b>. <b>Я люблю</b> + infinitive = I like doing: <i>Я люблю готовить.</i></p>`)],words:`
        любить | to love; to like | ❤️
        смотреть | to watch; to look | 👀
        готовить | to cook; to prepare | 🍳
        телевизор | television; TV | 📺
        фильм | film; movie | 🎞️
        сериал | TV series; series | 🍿
        Я люблю… | I like…;I love… | 😍
        Я не люблю… | I don't like… | 🙅
      `,conj:[rr,ir,ar],sentences:`
        Я люблю смотреть фильмы. | I like watching films.;I love watching movies.
        Ты любишь готовить? | Do you like cooking?;Do you like to cook?
        Вечером мы смотрим сериал. | In the evening we watch a series.;We watch a TV series in the evening.
        Она не любит телевизор. | She doesn't like TV.;She does not like television.
        Мама готовит ужин. | Mum is cooking dinner.;Mom is making dinner.
      `,fills:`
        Я ___ музыку. | люблю | любит;любишь | I love music.
        Что вы ___? — Фильм. | смотрите | смотрим;смотрят | What are you watching? — A film.
        Он хорошо ___. | готовит | готовлю;готовят | He cooks well.
        Они ___ сериалы. | смотрят | смотрит;смотрите | They watch series.
      `,dialogues:[r(`Likes`,`
          Олег: Ты любишь готовить? | Do you like cooking?
          ?Вы: Да, очень люблю! А ты? | Yes, I love it! And you? # Да, я любит готовит. # Ты любишь.
          Олег: Нет, я не люблю готовить. Я люблю смотреть фильмы. | No, I don’t like cooking. I like watching films.
          ?Вы: Я тоже люблю фильмы! | I like films too! # Я тоже люблю фильмом. # Ты тоже любишь.
        `)]}),o(`7-3`,`🎭`,`Where to?`,`ходить в… / на…`,{tips:[i(`Где? vs Куда?`,`<p><b>Где?</b> (where — location) → в / на + <i>prepositional</i>: <b>в кино, в театре, на концерте</b>.</p>
          <p><b>Куда?</b> (where to — direction) → в / на + <i>accusative</i>: <b>в театр, в школу, на концерт, на работу</b>.</p>
          <p><b>ходить</b> = to go (on foot) regularly: <b>Я часто хожу в кино.</b> Home: <b>домой</b> (to home) vs <b>дома</b> (at home).</p>`),i(`Verb: ходить`,d(or))],words:`
        Куда? | Where to?;Where? | 🧭
        ходить | to go (on foot, regularly) | 🚶
        в кино | to the cinema; to the movies | 🎬
        в театр | to the theatre; to the theater | 🎭
        в парк | to the park | 🌳
        в бассейн | to the swimming pool; to the pool | 🏊
        на концерт | to a concert; to the concert | 🎤
        на работу | to work | 💼
        домой | home (direction) | 🏠
      `,conj:[or],sentences:`
        Куда ты идёшь? — В кино. | Where are you going? — To the cinema.;Where are you going? — To the movies.
        Я часто хожу в бассейн. | I often go to the pool.;I often go to the swimming pool.
        Мы редко ходим в театр. | We rarely go to the theatre.;We seldom go to the theater.
        В субботу они ходят на концерт. | On Saturday they go to a concert.
        Вечером я иду домой. | In the evening I go home.;In the evening I'm going home.
      `,fills:`
        Я хожу ___ бассейн. | в | на;с | I go to the pool.
        Мы ходим ___ концерт. | на | в;с | We go to a concert.
        ___ ты идёшь? — В парк. | Куда | Где;Когда | Where are you going? — To the park.
        Вечером он идёт ___. | домой | дома;дом | In the evening he goes home.
      `}),o(`7-4`,`💭`,`Must & opinions`,`надо, должен, “Я думаю, что…”`,{tips:[i(`Must`,`<p><b>Мне надо</b> / <b>мне нужно</b> + infinitive = I need to / I have to: <i>Мне надо работать.</i></p>
          <p><b>должен</b> (m) / <b>должна</b> (f) / <b>должны</b> (pl) + infinitive = must: <i>Я должна идти.</i></p>
          <p>Opinions: <b>Я думаю, что</b>… — I think that… Purpose: <b>Зачем?</b> — <b>Чтобы</b>…</p>`)],words:`
        надо | it is necessary; need to | ❗
        мне надо | I need to; I have to | 📌
        должен | must (masc.); have to | ☝️
        должна | must (fem.); have to | ☝️
        думать | to think | 💭
        Я думаю, что… | I think that…;I think… | 🤔
        зачем? | what for?; why? | 🎯
        конечно | of course; certainly | 👌
      `,sentences:`
        Мне надо работать. | I have to work.;I need to work.
        Ты должен читать каждый день. | You must read every day.;You have to read every day.
        Я думаю, что это интересно. | I think that it is interesting.;I think it's interesting.
        Зачем ты ходишь в бассейн? — Чтобы плавать. | Why do you go to the pool? — To swim.
        Конечно! | Of course!
      `,fills:`
        Анна, ты ___ отдыхать. | должна | должен;должны | Anna, you must rest.
        Мы ___ работать завтра. | должны | должен;должна | We must work tomorrow.
        ___ надо идти. | Мне | Я;Меня | I have to go.
        Я думаю, ___ это хороший фильм. | что | чтобы;потому | I think that it’s a good film.
      `})],story:a(`Что любит Оля`,`
      Оля очень любит кино. | Olya loves the cinema very much.
      Она часто ходит в кино с подругой. | She often goes to the cinema with a friend.
      Иногда она ходит в театр, но редко. | Sometimes she goes to the theatre, but rarely.
      Каждый день Оля ходит в бассейн. | Every day Olya goes to the pool.
      Она никогда не смотрит телевизор. | She never watches TV.
      Оля думает, что сериалы скучные. | Olya thinks that series are boring.
    `,`
      + Оля часто ходит в кино. | Olya often goes to the cinema.
      - Оля часто ходит в театр. | Olya often goes to the theatre.
      + Оля каждый день плавает. | Olya swims every day.
      - Оля любит сериалы. | Olya loves series.
    `)},{n:8,pl:`В выходные я хочу отдыхать`,en:`At the weekend I want to rest`,color:`#ffc800`,icon:`🏖️`,tools:[`conjugation`],can:[`Conjugate писать, идти, ехать and хотеть`,`Talk about weekend plans`,`Describe your flat and link ideas with и, а, но, поэтому`],lessons:[o(`8-1`,`✍️`,`Verbs that change`,`писать, идти, ехать`,{tips:[i(`Stem changes`,`<p>Some verbs change their stem. Learn the <b>я</b> and <b>ты</b> forms — the rest follow <b>ты</b>:</p>
          ${d(sr,cr,lr)}
          <p><b>идти</b> = to go on foot (now), <b>ехать</b> = to go by transport (now): <i>Я иду в парк. Я еду в Москву.</i></p>`)],words:`
        писать | to write | ✍️
        идти | to go (on foot); to walk | 🚶‍♀️
        ехать | to go (by transport); to drive; to ride | 🚌
        на автобусе | by bus | 🚌
        на метро | by metro; by underground; by subway | 🚇
        на машине | by car | 🚗
        пешком | on foot | 👟
      `,conj:[sr,cr,lr],sentences:`
        Что ты пишешь? — Письмо. | What are you writing? — A letter.
        Я иду в магазин. | I am going to the shop.;I'm walking to the store.
        Мы едем на работу на метро. | We go to work by metro.;We are going to work by subway.
        Они едут в Москву на машине. | They are going to Moscow by car.;They drive to Moscow.
        Сегодня я иду домой пешком. | Today I'm walking home.;Today I go home on foot.
      `,fills:`
        Куда ты ___? (идти) | идёшь | иду;идут | Where are you going?
        Мы ___ в Петербург. (ехать) | едем | едете;едут | We are going to Petersburg.
        Она ___ письмо. | пишет | пишу;пишут | She is writing a letter.
        Я еду ___ автобусе. | на | в;с | I’m going by bus.
      `}),o(`8-2`,`🗓️`,`Weekend plans`,`хотеть / планировать + infinitive`,{tips:[i(`хотеть — irregular!`,`${d(ur)}
          <p>Singular forms have <b>ч</b> (хочу, хочешь, хочет), plural forms have <b>т</b> (хотим, хотите, хотят).</p>
          <p>Plans: <b>Я хочу</b> / <b>Я планирую</b> + infinitive. Weekend: <b>в выходные</b>.</p>`)],words:`
        хотеть | to want | 🙋
        планировать | to plan | 🗓️
        в выходные | at the weekend; on the weekend | 🏖️
        выходные | weekend; days off | 🎉
        в гости | to visit (someone); to see friends | 🏘️
        на дачу | to the dacha; to the country house | 🏡
        за город | out of town; to the countryside | 🌲
        спать | to sleep | 😴
      `,conj:[ur],sentences:`
        Что ты хочешь делать в выходные? | What do you want to do at the weekend?;What do you want to do on the weekend?
        Я хочу спать и отдыхать. | I want to sleep and rest.
        Мы планируем ехать на дачу. | We are planning to go to the dacha.;We plan to go to the country house.
        Они хотят пойти в гости. | They want to visit friends.;They want to go visiting.
        В субботу мы едем за город. | On Saturday we are going out of town.;We go to the countryside on Saturday.
      `,fills:`
        Я ___ отдыхать. | хочу | хочет;хотим | I want to rest.
        Вы ___ в кино? | хотите | хочешь;хотят | Do you want to go to the cinema?
        Мы ___ ехать на дачу. | хотим | хочем;хотят | We want to go to the dacha.
        Он ___ спать. | хочет | хочу;хотят | He wants to sleep.
      `,dialogues:[r(`Plans`,`
          Ира: Что ты планируешь делать в выходные? | What are you planning to do at the weekend?
          ?Вы: Я хочу ехать за город. А ты? | I want to go out of town. And you? # Я хочет ехать за город. # Ты хочешь за город.
          Ира: Мы едем на дачу. Хочешь с нами? | We’re going to the dacha. Do you want to come with us?
          ?Вы: Конечно, хочу! Спасибо! | Of course I do! Thanks! # Конечно, хочет! # Нет, хочу.
        `)]}),o(`8-3`,`🏠`,`Living with a flatmate`,`Rooms and chores`,{tips:[i(`Rooms`,`<p>Most room names are feminine: <b>кухня</b>, <b>комната</b>, <b>спальня</b>. <b>ванная</b> and <b>гостиная</b> look like adjectives because they are (“bath room”, “guest room”).</p>`)],words:`
        комната | room | 🚪
        кухня | kitchen | 🍳
        спальня | bedroom | 🛏️
        ванная | bathroom | 🛁
        гостиная | living room | 🛋️
        убирать | to clean; to tidy up | 🧹
        мыть посуду | to wash the dishes; to do the dishes | 🍽️
        сосед по квартире | flatmate; roommate | 🧑‍🤝‍🧑
      `,sentences:`
        У нас большая кухня и маленькая ванная. | We have a big kitchen and a small bathroom.
        Мой сосед по квартире часто убирает. | My flatmate often cleans.;My roommate often tidies up.
        Кто моет посуду? — Я! | Who washes the dishes? — Me!;Who does the dishes? — I do!
        В гостиной мы смотрим фильмы. | In the living room we watch films.;We watch movies in the living room.
        Моя комната светлая. | My room is bright.
      `,fills:`
        Мы готовим на ___. | кухне | кухня;кухню | We cook in the kitchen.
        Я сплю в ___. | спальне | спальня;спальню | I sleep in the bedroom.
        Сегодня я ___ квартиру. | убираю | убирает;убирают | Today I’m cleaning the flat.
      `}),o(`8-4`,`🔗`,`Linking words`,`и, а, но, поэтому, или, ни… ни`,{tips:[i(`и / а / но`,`<p><b>и</b> — and (adding): <i>Я читаю и пишу.</i></p>
          <p><b>а</b> — and / whereas (contrast): <i>Я читаю, а он пишет.</i></p>
          <p><b>но</b> — but: <i>Я устал, но работаю.</i></p>
          <p><b>поэтому</b> — so / therefore. <b>или</b> — or. <b>ни… ни…</b> — neither… nor (with <b>не</b>).</p>`)],words:`
        и | and | ➕
        а | and; whereas; while | ↔️
        но | but | ⚠️
        поэтому | so; therefore; that's why | ➡️
        или | or | 🔀
        ни… ни… | neither… nor… | 🚫
        потому что | because | 💡
      `,sentences:`
        Я люблю чай, а он любит кофе. | I like tea, and he likes coffee.;I like tea, whereas he likes coffee.
        Я устал, поэтому я иду домой. | I am tired, so I am going home.;I'm tired, so I'm going home.
        Ты хочешь чай или кофе? | Do you want tea or coffee?;Would you like tea or coffee?
        Он не пьёт ни чай, ни кофе. | He drinks neither tea nor coffee.
        Квартира маленькая, но красивая. | The flat is small but beautiful.;The apartment is small but nice.
      `,fills:`
        Я читаю, ___ он смотрит телевизор. | а | но;или | I’m reading, and he’s watching TV.
        Идёт дождь, ___ мы дома. | поэтому | но;или | It’s raining, so we’re at home.
        Это дорого, ___ хорошо. | но | или;поэтому | It’s expensive, but good.
        Чай ___ кофе? | или | а;но | Tea or coffee?
      `})],story:a(`Мой сосед по квартире`,`
      Меня зовут Том. Я живу в Москве с соседом. | My name is Tom. I live in Moscow with a flatmate.
      Его зовут Дима. У нас две комнаты, кухня и ванная. | His name is Dima. We have two rooms, a kitchen and a bathroom.
      Дима любит готовить, а я мою посуду. | Dima likes cooking, and I wash the dishes.
      В субботу мы убираем квартиру. | On Saturday we clean the flat.
      В выходные Дима обычно едет на дачу, но я хочу спать! | At the weekend Dima usually goes to the dacha, but I want to sleep!
    `,`
      + Том живёт в Москве. | Tom lives in Moscow.
      - В квартире три комнаты. | There are three rooms in the flat.
      + Дима любит готовить. | Dima likes cooking.
      - Том в выходные едет на дачу. | Tom goes to the dacha at the weekend.
    `)},{n:9,pl:`Каждый день я встаю в семь`,en:`Every day I get up at seven`,color:`#ff86d0`,icon:`⏰`,tools:[`clock`,`conjugation`],can:[`Describe your daily routine`,`Tell the time and say at what time you do things`,`Use мочь, хотеть and должен`],lessons:[o(`9-1`,`🛏️`,`My daily routine`,`Describe a normal day`,{tips:[i(`вставать`,`${d(dr)}
          <p>Verbs in <b>-авать</b> lose <b>-ва-</b> in the present: встава́ть → <b>встаю</b>. Meals have verbs: <b>завтракать</b> (have breakfast), <b>обедать</b> (have lunch), <b>ужинать</b> (have dinner).</p>`)],words:`
        вставать | to get up | ⏰
        завтракать | to have breakfast | 🥐
        обедать | to have lunch | 🍲
        ужинать | to have dinner; to have supper | 🍝
        принимать душ | to take a shower; to have a shower | 🚿
        ложиться спать | to go to bed | 🛌
        потом | then; later; after that | ➡️
        после работы | after work | 🏁
      `,conj:[dr],sentences:`
        Я встаю рано. | I get up early.
        Потом я принимаю душ и завтракаю. | Then I take a shower and have breakfast.
        Мы обедаем на работе. | We have lunch at work.
        После работы я ужинаю дома. | After work I have dinner at home.
        Я ложусь спать поздно. | I go to bed late.
      `,fills:`
        Я ___ рано. (вставать) | встаю | вставаю;встаёт | I get up early.
        Во сколько ты ___? (вставать) | встаёшь | встаю;встают | What time do you get up?
        Утром мы ___. | завтракаем | ужинаем;обедаем | In the morning we have breakfast.
        Вечером они ___. | ужинают | завтракают;встают | In the evening they have dinner.
      `}),o(`9-2`,`🕐`,`What time is it?`,`Tell the time`,{tips:[i(`час, часа, часов`,`<p><b>Который час?</b> or <b>Сколько времени?</b> — What time is it?</p>
          ${s([``,``],[[`1:00`,`<b>час</b>`],[`2:00 – 4:00`,`два / три / четыре <b>часа</b>`],[`5:00 – 12:00`,`пять … двенадцать <b>часов</b>`]])}
          <p>Everyday style looks <i>forward</i> to the next hour: 8:30 = <b>половина девятого</b> (“half of the ninth”), 8:15 = <b>четверть девятого</b>, 8:45 = <b>без четверти девять</b>. Train it in the <b>Clock trainer</b>!</p>`)],words:`
        Который час? | What time is it? | 🕐
        Сколько времени? | What time is it?;What's the time? | ⌚
        час | one o'clock; hour | 🕐
        два часа | two o'clock | 🕑
        пять часов | five o'clock | 🕔
        половина | half; half past | 🕧
        четверть | quarter; a quarter past | 🕒
        без четверти | a quarter to | 🕤
        минута | minute | ⏱️
      `,sentences:`
        Который час? — Три часа. | What time is it? — Three o'clock.;What time is it? — It's three o'clock.
        Сейчас семь часов. | It is seven o'clock now.;It's seven o'clock.
        Сейчас половина девятого. | It is half past eight.;It's half past eight.
        Сейчас без четверти десять. | It is a quarter to ten.;It's a quarter to ten.
        Сейчас десять минут третьего. | It is ten past two.;It's ten past two.
      `,fills:`
        Сейчас два ___. | часа | часов;час | It’s two o’clock.
        Сейчас шесть ___. | часов | часа;час | It’s six o’clock.
        8:30 — половина ___. | девятого | восьмого;девять | It’s half past eight.
        9:45 — без четверти ___. | десять | девять;десятого | It’s a quarter to ten.
      `}),o(`9-3`,`⏱️`,`At what time?`,`Во сколько? — в семь часов`,{tips:[i(`в + time`,`<p><b>Во сколько?</b> — At what time? → <b>в</b> + time: <b>в семь часов</b>, <b>в час</b>, <b>в десять</b>.</p>
          <p>Half past: <b>в половине восьмого</b> (at 7:30). Approximate time: put the number <i>after</i> “часов”: <b>часов в семь</b> = at about seven.</p>`)],words:`
        Во сколько? | At what time?;What time? | ⏰
        в семь часов | at seven o'clock; at seven | 7️⃣
        в час | at one o'clock; at one | 1️⃣
        в половине восьмого | at half past seven | 🕢
        рано | early | 🌄
        поздно | late | 🌃
        урок | lesson; class | 📚
        начинаться | to start; to begin | ▶️
      `,sentences:`
        Во сколько ты встаёшь? — В семь часов. | What time do you get up? — At seven o'clock.;At what time do you get up? — At seven.
        Урок начинается в девять. | The lesson starts at nine.;The class begins at nine.
        Мы обедаем в час. | We have lunch at one.;We have lunch at one o'clock.
        Фильм начинается в половине восьмого. | The film starts at half past seven.;The movie starts at 7:30.
        Я ложусь спать поздно, в двенадцать. | I go to bed late, at twelve.
      `,fills:`
        ___ сколько начинается урок? | Во | В;На | What time does the lesson start?
        Я встаю ___ шесть часов. | в | во;на | I get up at six o’clock.
        Фильм начинается в ___ восьмого. | половине | половина;половину | The film starts at half past seven.
        Урок ___ в девять. | начинается | начинаю;начинаемся | The lesson starts at nine.
      `,dialogues:[r(`Making plans`,`
          Олег: Во сколько начинается фильм? | What time does the film start?
          ?Вы: В половине восьмого. | At half past seven. # Половина восьмого в. # В семь половина.
          Олег: А во сколько ты заканчиваешь работу? | And what time do you finish work?
          ?Вы: В шесть часов. | At six o’clock. # В шесть часа. # Шесть в часов.
        `)]}),o(`9-4`,`😊`,`Can, want, must`,`мочь, хотеть, должен + infinitive`,{tips:[i(`мочь — can`,`${d(ei)}
          <p>Note the switch <b>г → ж</b> in the middle forms. <b>Можно?</b> = May I? / Is it allowed? <b>Нельзя</b> = it’s not allowed.</p>
          <p>Advice: <b>Тебе надо больше спать.</b> — You need to sleep more.</p>`)],words:`
        мочь | can; to be able | 💪
        Можно? | May I?;Can I? | 🙋
        нельзя | not allowed; you can't; it's forbidden | ⛔
        больше | more | ➕
        меньше | less | ➖
        устал | tired (masc.) | 🥱
        устала | tired (fem.) | 🥱
        Ты можешь…? | Can you…? | ❓
      `,conj:[ei],sentences:`
        Ты можешь прийти завтра? | Can you come tomorrow?
        Можно? — Да, конечно. | May I? — Yes, of course.;Can I? — Yes, of course.
        Здесь нельзя курить. | You can't smoke here.;Smoking is not allowed here.
        Я устала, я хочу спать. | I am tired, I want to sleep.;I'm tired, I want to sleep.
        Тебе надо меньше работать. | You need to work less.
      `,fills:`
        Я не ___ сегодня. | могу | может;можешь | I can’t today.
        Вы ___ говорить медленнее? | можете | можем;могут | Can you speak more slowly?
        Они не ___ прийти. | могут | может;можем | They can’t come.
        Здесь ___ курить. | нельзя | можно;надо | You can’t smoke here.
      `})],story:a(`День Ивана`,`
      Иван — врач. Он встаёт очень рано, в шесть часов. | Ivan is a doctor. He gets up very early, at six o’clock.
      Он принимает душ и завтракает. | He takes a shower and has breakfast.
      В половине восьмого он едет на работу на метро. | At half past seven he goes to work by metro.
      Иван обедает в час. | Ivan has lunch at one.
      После работы он ужинает дома и смотрит фильм. | After work he has dinner at home and watches a film.
      Он ложится спать в одиннадцать. Он очень устал! | He goes to bed at eleven. He is very tired!
    `,`
      + Иван встаёт в шесть часов. | Ivan gets up at six o’clock.
      - Иван едет на работу на машине. | Ivan goes to work by car.
      + Иван обедает в час. | Ivan has lunch at one.
      - Иван ложится спать в десять. | Ivan goes to bed at ten.
    `)}],ni=n(`есть`,`to eat`,`ем, ешь, ест, едим, едите, едят`),ri=n(`пить`,`to drink`,`пью, пьёшь, пьёт, пьём, пьёте, пьют`),ii=n(`покупать`,`to buy`,`покупаю, покупаешь, покупает, покупаем, покупаете, покупают`),ai=n(`бояться`,`to be afraid of`,`боюсь, боишься, боится, боимся, боитесь, боятся`),oi=n(`искать`,`to look for; to search`,`ищу, ищешь, ищет, ищем, ищете, ищут`),si=n(`приглашать`,`to invite`,`приглашаю, приглашаешь, приглашает, приглашаем, приглашаете, приглашают`),ci=n(`поздравлять`,`to congratulate; to wish happy…`,`поздравляю, поздравляешь, поздравляет, поздравляем, поздравляете, поздравляют`),li=[{n:10,pl:`Это моя семья`,en:`This is my family`,color:`#a560e8`,icon:`👨‍👩‍👧`,tools:[`bignumbers`],can:[`Name your family members`,`Count to a million and say your age`,`Say what you have: у меня есть…`],lessons:[o(`10-1`,`👨‍👩‍👧`,`Family members`,`Name the people in your family`,{tips:[i(`Семья`,`<p><b>мама / папа</b> are everyday words, <b>мать / отец</b> are more formal. <b>дочь</b> (daughter) is feminine even though it ends in <b>-ь</b>.</p>
          <p>Russians often add a diminutive: <b>бабушка</b>, <b>дедушка</b>, <b>сестрёнка</b> (little sister).</p>`)],words:`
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
      `,sentences:`
        Это моя семья. | This is my family.
        Мой папа — инженер, а мама — врач. | My dad is an engineer, and my mum is a doctor.;My father is an engineer and my mother is a doctor.
        Моя сестра живёт в Казани. | My sister lives in Kazan.
        Бабушка и дедушка живут на даче. | Grandma and grandpa live at the dacha.;My grandparents live in the country house.
        Это мой муж и наш сын. | This is my husband and our son.
      `,fills:`
        Мама моей мамы — моя ___. | бабушка | сестра;дочь | My mum’s mum is my grandmother.
        Сын моих родителей — мой ___. | брат | муж;дедушка | My parents’ son is my brother.
        Это мой ___, а это моя жена. | муж | брат;сын | This is my husband, and this is my wife.
      `}),o(`10-2`,`🎂`,`Big numbers & age`,`Hundreds, thousands — and how old you are`,{tips:[i(`Сколько тебе лет?`,`<p>Age uses the dative: <b>Мне двадцать лет</b> — literally “to me twenty years”.</p>
          ${s([`Number ends in…`,`Word`,`Example`],[[`1 (not 11)`,`<b>год</b>`,`двадцать один год`],[`2, 3, 4 (not 12–14)`,`<b>года</b>`,`двадцать два года`],[`5–20, 0`,`<b>лет</b>`,`тридцать лет`]])}
          <p>Big numbers: <b>двести</b> (200), <b>пятьсот</b> (500), <b>тысяча</b> (1000), <b>две тысячи</b>, <b>пять тысяч</b>, <b>миллион</b>. Practise in the <b>Big numbers</b> gym.</p>`)],words:`
        двести | two hundred | 💯
        триста | three hundred | 💯
        пятьсот | five hundred | 💯
        тысяча | a thousand; one thousand | 🔢
        миллион | a million; one million | 💰
        Сколько тебе лет? | How old are you? | 🎂
        Мне двадцать лет. | I am twenty years old.;I'm twenty.;I am twenty. | 🎉
        год | year | 📅
      `,sentences:`
        Сколько тебе лет? — Мне двадцать один год. | How old are you? — I am twenty-one.;How old are you? — I'm twenty-one years old.
        Моей бабушке восемьдесят лет. | My grandmother is eighty years old.;My grandmother is eighty.
        Брату три года. | My brother is three years old.;My brother is three.
        Сколько лет твоему папе? | How old is your dad?;How old is your father?
        В Москве двенадцать миллионов человек. | There are twelve million people in Moscow.
      `,fills:`
        Мне двадцать два ___. | года | лет;год | I’m twenty-two.
        Ему тридцать один ___. | год | года;лет | He is thirty-one.
        Ей двадцать пять ___. | лет | года;год | She is twenty-five.
        ___ тебе лет? | Сколько | Как;Какой | How old are you?
      `}),o(`10-3`,`🐱`,`У меня есть…`,`Say what you have — and use the accusative`,{tips:[i(`У меня есть брат`,`<p>Russian has no common verb “to have”. Say <b>У меня есть</b> + nominative — “at me there is”:</p>
          ${s([``,``],[[`у меня есть`,`I have`],[`у тебя есть`,`you have`],[`у него / у неё есть`,`he / she has`],[`у нас / у вас / у них есть`,`we / you / they have`]])}
          <p>Objects of verbs like <b>любить</b>, <b>знать</b>, <b>видеть</b> take the accusative: feminine <b>-а → -у</b>: <i>Я люблю мам<b>у</b>.</i> Living masculine nouns add <b>-а</b>: <i>Я знаю брат<b>а</b>.</i></p>`)],words:`
        У меня есть… | I have… | 🙋
        У тебя есть…? | Do you have…?;Have you got…? | ❓
        у него | he has (у него есть) | 👨
        у неё | she has (у неё есть) | 👩
        собака | dog | 🐶
        кошка | cat | 🐱
        кот | cat (male); tomcat | 🐈
        видеть | to see | 👁️
      `,sentences:`
        У меня есть брат и сестра. | I have a brother and a sister.
        У тебя есть собака? — Нет, у меня есть кошка. | Do you have a dog? — No, I have a cat.
        У неё есть муж и сын. | She has a husband and a son.
        Я очень люблю маму. | I love my mum very much.;I love mom very much.
        Ты знаешь моего брата? | Do you know my brother?
      `,fills:`
        У ___ есть сестра. (я) | меня | я;мне | I have a sister.
        У ___ есть машина? (ты) | тебя | ты;тебе | Do you have a car?
        Я люблю ___. (мама) | маму | мама;маме | I love my mum.
        Ты знаешь ___? (Иван) | Ивана | Иван;Ивану | Do you know Ivan?
      `,dialogues:[r(`Family photos`,`
          Лиза: У тебя есть брат или сестра? | Do you have a brother or a sister?
          ?Вы: У меня есть брат. Его зовут Том. | I have a brother. His name is Tom. # Я есть брат. # У меня есть брата.
          Лиза: А у тебя есть собака? | And do you have a dog?
          ?Вы: Нет, но у меня есть кошка. | No, but I have a cat. # Нет, но я кошка. # Да, у тебя кошка.
        `)]}),o(`10-4`,`👓`,`Describing family`,`Looks, age and character`,{tips:[i(`Глаза и волосы`,`<p><b>У неё голубые глаза и светлые волосы.</b> — She has blue eyes and fair hair. <b>глаза</b> and <b>волосы</b> are plural, so the adjective ends in <b>-ые / -ие</b>.</p>
          <p><b>похож на</b> + accusative = looks like: <b>Он похож на папу.</b> (She: <b>похожа</b>.)</p>`)],words:`
        глаза | eyes | 👀
        волосы | hair | 💇
        светлые волосы | fair hair; blond hair | 👱
        тёмные волосы | dark hair | 🧑‍🦱
        борода | beard | 🧔
        очки | glasses | 👓
        похож на… | looks like…;similar to… | 🪞
        старший брат | older brother; elder brother | 👦
        младшая сестра | younger sister; little sister | 👧
      `,sentences:`
        У моей сестры зелёные глаза. | My sister has green eyes.
        У папы борода и очки. | Dad has a beard and glasses.;My father has a beard and glasses.
        Мой старший брат похож на маму. | My older brother looks like mum.;My elder brother looks like our mother.
        У неё длинные тёмные волосы. | She has long dark hair.
        Моя младшая сестра очень весёлая. | My younger sister is very cheerful.
      `,fills:`
        У него голуб___ глаза. | ые | ой;ая | He has blue eyes.
        Он ___ на папу. | похож | похожа;похожи | He looks like his dad.
        Она похожа на ___. (мама) | маму | мама;мамой | She looks like her mum.
        У дедушки ___ и очки. | борода | бороду;бороды | Grandpa has a beard and glasses.
      `})],story:a(`Семья Ольги`,`
      Меня зовут Ольга. Мне двадцать пять лет. | My name is Olga. I am twenty-five.
      У меня большая семья. | I have a big family.
      Мой папа — инженер, ему пятьдесят лет. У него борода и очки. | My dad is an engineer, he is fifty. He has a beard and glasses.
      Моя мама — учительница. Я похожа на маму. | My mum is a teacher. I look like my mum.
      У меня есть старший брат и младшая сестра. | I have an older brother and a younger sister.
      А ещё у нас есть собака Шарик! | And we also have a dog, Sharik!
    `,`
      + Ольге двадцать пять лет. | Olga is twenty-five.
      - Папа Ольги — врач. | Olga’s dad is a doctor.
      + Ольга похожа на маму. | Olga looks like her mum.
      - У Ольги есть кошка. | Olga has a cat.
    `)},{n:11,pl:`Я люблю фрукты`,en:`I like fruit`,color:`#58cc02`,icon:`🍎`,tools:[],can:[`Name fruit, vegetables and basic food`,`Ask about prices and pay in roubles`,`Talk about meals and order food`],lessons:[o(`11-1`,`🍎`,`Fruit`,`Name your favourite fruit`,{tips:[i(`Plural fruit`,`<p>Talking in general, Russians use the plural: <b>Я люблю яблоки, бананы и апельсины.</b></p>
          <p><b>виноград</b> (grapes) and <b>клубника</b> (strawberries) are collective — they stay singular: <b>Я люблю клубнику.</b></p>`)],words:`
        фрукты | fruit; fruits | 🍓
        яблоко | apple | 🍎
        банан | banana | 🍌
        апельсин | orange | 🍊
        груша | pear | 🍐
        виноград | grapes | 🍇
        клубника | strawberries; strawberry | 🍓
        лимон | lemon | 🍋
        арбуз | watermelon | 🍉
      `,sentences:`
        Я люблю яблоки и груши. | I like apples and pears.;I love apples and pears.
        Это мой любимый фрукт — банан. | This is my favourite fruit — banana.
        Летом мы едим арбуз. | In summer we eat watermelon.
        Ты любишь клубнику? | Do you like strawberries?
        Чай с лимоном, пожалуйста. | Tea with lemon, please.
      `,fills:`
        Жёлтый и кислый фрукт — это ___. | лимон | банан;арбуз | A yellow, sour fruit is a lemon.
        Большой, зелёный, а внутри красный — это ___. | арбуз | яблоко;груша | Big and green, red inside — a watermelon.
        Я люблю ___. (клубника) | клубнику | клубника;клубнике | I like strawberries.
      `}),o(`11-2`,`🥕`,`Vegetables`,`Name vegetables`,{words:`
        овощи | vegetables | 🥗
        картошка | potatoes; potato | 🥔
        помидор | tomato | 🍅
        огурец | cucumber | 🥒
        морковь | carrots; carrot | 🥕
        лук | onion; onions | 🧅
        капуста | cabbage | 🥬
        перец | pepper | 🫑
        чеснок | garlic | 🧄
      `,tips:[i(`Borscht ingredients`,`<p>Many classic Russian dishes are vegetable-based. <b>Борщ</b>: свёкла (beetroot), капуста, картошка, морковь, лук. <b>Салат</b>: помидоры, огурцы, лук.</p>
          <p><b>картошка</b>, <b>морковь</b> and <b>лук</b> are usually used in the singular for the food: <i>Я люблю картошку.</i></p>`)],sentences:`
        Я люблю овощи. | I like vegetables.;I love vegetables.
        В салате помидоры и огурцы. | There are tomatoes and cucumbers in the salad.
        Мама готовит картошку. | Mum is cooking potatoes.;Mom is making potatoes.
        Я не люблю лук. | I don't like onions.;I do not like onion.
        Морковь полезная. | Carrots are healthy.;Carrot is healthy.
      `,fills:`
        Красный овощ в салате — это ___. | помидор | огурец;лук | The red vegetable in a salad is a tomato.
        Зелёный и длинный — это ___. | огурец | помидор;чеснок | Green and long — it’s a cucumber.
        Я люблю ___. (картошка) | картошку | картошка;картошке | I like potatoes.
      `}),o(`11-3`,`🥛`,`Bread, dairy, drinks & meat`,`More food words — and eating & drinking`,{tips:[i(`есть & пить — irregular`,`${d(ni,ri)}
          <p>⚠️ <b>есть</b> (to eat) looks like <b>есть</b> (there is) — context tells them apart. <b>кофе</b> is masculine: <b>чёрный кофе</b>.</p>`)],words:`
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
      `,conj:[ni,ri],sentences:`
        Утром я пью кофе с молоком. | In the morning I drink coffee with milk.
        Ты ешь мясо? — Нет, я ем рыбу. | Do you eat meat? — No, I eat fish.
        Мы едим хлеб с сыром. | We eat bread with cheese.
        Дети пьют сок. | The children drink juice.;The kids are drinking juice.
        Дайте, пожалуйста, воду. | Water, please.;Give me some water, please.
      `,fills:`
        Я ___ чай. (пить) | пью | пьёт;пьют | I drink tea.
        Что ты ___? (есть) | ешь | ем;едят | What are you eating?
        Они ___ рыбу. (есть) | едят | ест;едим | They eat fish.
        Мы ___ кофе. (пить) | пьём | пью;пьют | We drink coffee.
      `}),o(`11-4`,`💸`,`Shops & prices`,`Сколько стоит? — рубль, рубля, рублей`,{tips:[i(`рубль, рубля, рублей`,`<p>Same rule as with age:</p>
          ${s([`Ends in…`,``,`Example`],[[`1`,`<b>рубль</b>`,`двадцать один рубль`],[`2, 3, 4`,`<b>рубля</b>`,`три рубля`],[`5–20, 0`,`<b>рублей</b>`,`сто рублей`]])}
          <p><b>Сколько стоит?</b> (one thing) — <b>Сколько стоят?</b> (several). Polite request: <b>Дайте, пожалуйста…</b></p>`),i(`Verb: покупать`,d(ii))],words:`
        Сколько стоит? | How much is it?;How much does it cost? | 💰
        рубль | rouble; ruble | 🪙
        магазин | shop; store | 🏪
        рынок | market | 🧺
        дорого | expensive; it's expensive | 💸
        дёшево | cheap; it's cheap | 🏷️
        Дайте, пожалуйста… | Please give me…;Could I have…, please? | 🤲
        покупать | to buy | 🛍️
      `,conj:[ii],sentences:`
        Сколько стоит хлеб? — Пятьдесят рублей. | How much is the bread? — Fifty roubles.;How much does the bread cost? — Fifty rubles.
        Сколько стоят яблоки? | How much are the apples?;How much do the apples cost?
        Это дорого! | It's expensive!;That's expensive!
        Дайте, пожалуйста, молоко и сыр. | Milk and cheese, please.;Please give me milk and cheese.
        Мы покупаем овощи на рынке. | We buy vegetables at the market.
      `,fills:`
        Сыр стоит триста ___. | рублей | рубля;рубль | The cheese costs three hundred roubles.
        Хлеб стоит сорок три ___. | рубля | рублей;рубль | The bread costs forty-three roubles.
        Сколько ___ бананы? | стоят | стоит;стою | How much are the bananas?
        Я ___ хлеб в магазине. | покупаю | покупает;покупают | I buy bread at the shop.
      `,dialogues:[r(`At the corner shop`,`
          Продавец: Здравствуйте! Что вы хотите? | Hello! What would you like?
          ?Вы: Дайте, пожалуйста, хлеб и молоко. | Bread and milk, please. # Дай хлеб молоко. # Я хлеб, спасибо.
          Продавец: Пожалуйста. Сто двадцать рублей. | Here you are. A hundred and twenty roubles.
          ?Вы: Вот, пожалуйста. Спасибо! | Here you are. Thank you! # Это дёшево, извините! # Сколько стоит?
        `)]}),o(`11-5`,`🍕`,`Meals & ordering`,`Breakfast, lunch, dinner — and a phone order`,{tips:[i(`на завтрак`,`<p><b>завтрак</b> (breakfast), <b>обед</b> (lunch — the main meal), <b>ужин</b> (dinner).</p>
          <p>“For breakfast” = <b>на завтрак</b>: <i>На завтрак я ем кашу.</i> To order: <b>Я хочу заказать…</b> — I’d like to order…</p>`)],words:`
        завтрак | breakfast | 🍳
        обед | lunch | 🍲
        ужин | dinner; supper | 🍝
        на завтрак | for breakfast | ☀️
        каша | porridge; kasha | 🥣
        пицца | pizza | 🍕
        заказать | to order | 📲
        доставка | delivery | 🛵
      `,sentences:`
        Что ты ешь на завтрак? | What do you eat for breakfast?;What do you have for breakfast?
        На завтрак я ем кашу и пью чай. | For breakfast I eat porridge and drink tea.
        Обед в два часа. | Lunch is at two o'clock.;Lunch is at two.
        Я хочу заказать пиццу. | I would like to order a pizza.;I want to order pizza.
        Доставка бесплатная. | Delivery is free.
      `,fills:`
        На ___ я ем кашу. | завтрак | завтраке;завтрака | For breakfast I eat porridge.
        Я хочу ___ пиццу. | заказать | заказ;закажу | I’d like to order a pizza.
        Вечером у нас ___. | ужин | завтрак;обед | In the evening we have dinner.
      `,dialogues:[r(`Ordering pizza`,`
          Оператор: Пиццерия «Мама Миа», здравствуйте! | “Mama Mia” pizzeria, hello!
          ?Вы: Здравствуйте! Я хочу заказать пиццу. | Hello! I’d like to order a pizza. # Привет, пицца хочу. # Я пицца заказать.
          Оператор: Какую пиццу? | Which pizza?
          ?Вы: Большую, с сыром и грибами. | A large one, with cheese and mushrooms. # Большая сыр. # С пиццей, пожалуйста.
          Оператор: Ваш адрес? | Your address?
          ?Вы: Улица Пушкина, дом пять, квартира двенадцать. | Pushkin Street, building five, flat twelve. # Меня зовут улица. # Сколько стоит адрес?
        `)]})],story:a(`На рынке`,`
      В субботу Лиза идёт на рынок. | On Saturday Liza goes to the market.
      Там овощи и фрукты дешёвые. | There vegetables and fruit are cheap.
      Она покупает картошку, помидоры и огурцы. | She buys potatoes, tomatoes and cucumbers.
      Ещё она покупает яблоки и клубнику. | She also buys apples and strawberries.
      Клубника стоит триста рублей. Это дорого, но очень вкусно! | The strawberries cost three hundred roubles. It’s expensive, but very tasty!
      Вечером Лиза готовит салат на ужин. | In the evening Liza makes a salad for dinner.
    `,`
      + Лиза идёт на рынок в субботу. | Liza goes to the market on Saturday.
      - Лиза покупает мясо. | Liza buys meat.
      + Клубника стоит триста рублей. | The strawberries cost three hundred roubles.
      - На ужин Лиза готовит пиццу. | Liza makes pizza for dinner.
    `)},{n:12,pl:`Без сахара, пожалуйста`,en:`No sugar, please`,color:`#1cb0f6`,icon:`🍽️`,tools:[],can:[`Name things on the table and describe taste`,`Say what there isn’t: нет + genitive`,`Order and pay in a restaurant`],lessons:[o(`12-1`,`🍴`,`Plates & cutlery`,`Name things on the table`,{words:`
        тарелка | plate | 🍽️
        вилка | fork | 🍴
        нож | knife | 🔪
        ложка | spoon | 🥄
        чашка | cup | ☕
        стакан | glass | 🥛
        салфетка | napkin; serviette | 🧻
        стол | table | 🪑
      `,tips:[i(`Чем? — with what?`,`<p>We eat <i>with</i> something using the instrumental, without a preposition: <b>Я ем суп ложкой</b> (with a spoon), <b>вилкой</b> (with a fork).</p>`)],sentences:`
        На столе тарелки, вилки и ножи. | On the table there are plates, forks and knives.
        Дайте, пожалуйста, ложку. | A spoon, please.;Could I have a spoon, please?
        Можно ещё одну чашку? | Can I have one more cup?;May I have another cup?
        Где салфетки? | Where are the napkins?
        Я ем суп ложкой. | I eat soup with a spoon.
      `,fills:`
        Суп едят ___. | ложкой | вилкой;ножом | You eat soup with a spoon.
        Чай пьют из ___. | чашки | тарелки;вилки | You drink tea from a cup.
        Хлеб режут ___. | ножом | ложкой;чашкой | You cut bread with a knife.
      `}),o(`12-2`,`😋`,`How does it taste?`,`Sweet, salty, spicy, delicious`,{tips:[i(`вкусный / вкусно`,`<p>Adjective with a noun: <b>вкусный суп</b>, <b>вкусная пицца</b>. On its own, as a comment: <b>Вкусно!</b> (It’s tasty!)</p>`)],words:`
        вкусный | tasty; delicious | 😋
        невкусный | not tasty; bland | 😖
        сладкий | sweet | 🍬
        солёный | salty | 🧂
        острый | spicy; hot; sharp | 🌶️
        кислый | sour | 🍋
        горький | bitter | ☕
        свежий | fresh | 🌿
        Вкусно! | Delicious!;It's tasty! | 🤤
      `,sentences:`
        Этот суп очень вкусный! | This soup is very tasty!;This soup is delicious!
        Торт слишком сладкий. | The cake is too sweet.
        Ты любишь острую еду? | Do you like spicy food?
        Лимон кислый, а кофе горький. | Lemon is sour, and coffee is bitter.
        Хлеб свежий? | Is the bread fresh?
      `,fills:`
        Шоколад ___. | сладкий | солёный;кислый | Chocolate is sweet.
        Лимон ___. | кислый | сладкий;горький | Lemon is sour.
        Это очень ___ пицца! | вкусная | вкусный;вкусное | This is a very tasty pizza!
        Перец ___. | острый | сладкая;кислое | The pepper is spicy.
      `}),o(`12-3`,`🚫`,`нет + genitive`,`Say what there isn’t and what is without`,{tips:[i(`нет чего?`,`<p>To say there <i>isn’t</i> something, use <b>нет</b> + genitive. Also after <b>без</b> (without):</p>
          ${s([``,`genitive`],[[`сахар, сыр (m)`,`нет сахар<b>а</b>, без сыр<b>а</b>`],[`молоко, мясо (n)`,`нет молок<b>а</b>, без мяс<b>а</b>`],[`вода, рыба (f)`,`нет вод<b>ы</b>, без рыб<b>ы</b>`],[`курица, вилка (f)`,`нет куриц<b>ы</b>, нет вилк<b>и</b>`]])}
          <p>The same after a negated verb is common too: <b>Я не ем мяса.</b></p>`)],words:`
        нет | there is no; there isn't | 🚫
        без | without | ➖
        сахар | sugar | 🍬
        соль | salt | 🧂
        нет сахара | there is no sugar; no sugar | ❌
        без мяса | without meat; meat-free | 🥗
        с | with | ➕
        вегетарианец | vegetarian (man) | 🌱
      `,sentences:`
        Кофе без сахара, пожалуйста. | Coffee without sugar, please.;Coffee with no sugar, please.
        Дома нет молока. | There is no milk at home.;There's no milk at home.
        Я вегетарианец, я не ем мяса. | I am a vegetarian, I don't eat meat.
        Чай с сахаром или без сахара? | Tea with sugar or without sugar?
        У нас нет хлеба. | We have no bread.;We don't have any bread.
      `,fills:`
        Дома нет ___. (молоко) | молока | молоко;молоку | There’s no milk at home.
        Кофе без ___, пожалуйста. (сахар) | сахара | сахар;сахаром | Coffee without sugar, please.
        В холодильнике нет ___. (рыба) | рыбы | рыба;рыбу | There’s no fish in the fridge.
        Суп без ___. (мясо) | мяса | мясо;мясом | Soup without meat.
      `}),o(`12-4`,`🧾`,`At the restaurant`,`Order food and pay`,{tips:[i(`Я буду…`,`<p>To order, Russians say <b>Я буду</b> + the dish (“I will have…”): <b>Я буду суп и салат.</b></p>
          <p>Call the waiter politely: <b>Извините!</b> Ask for the bill: <b>Счёт, пожалуйста.</b></p>`)],words:`
        ресторан | restaurant | 🍽️
        меню | menu | 📜
        официант | waiter | 🤵
        суп | soup | 🍜
        салат | salad | 🥗
        десерт | dessert | 🍰
        Я буду… | I'll have…;I will have… | 🙋
        Счёт, пожалуйста. | The bill, please.;Check, please. | 🧾
      `,sentences:`
        Можно меню, пожалуйста? | Can I have the menu, please?;May I have the menu, please?
        Что вы будете? — Я буду борщ. | What will you have? — I'll have borscht.
        Я буду салат и рыбу. | I'll have a salad and fish.;I will have salad and fish.
        На десерт — торт. | For dessert — cake.
        Счёт, пожалуйста. | The bill, please.;Check, please.
      `,fills:`
        Что вы ___? — Я буду суп. | будете | будешь;буду | What will you have? — I’ll have soup.
        ___, пожалуйста. Мы хотим платить. | Счёт | Меню;Салат | The bill, please. We want to pay.
        На ___ — мороженое. | десерт | десерта;десертом | For dessert — ice cream.
      `,dialogues:[r(`Dinner out`,`
          Официант: Добрый вечер! Вот меню. | Good evening! Here’s the menu.
          ?Вы: Спасибо. Я буду борщ и курицу. | Thank you. I’ll have borscht and chicken. # Я есть борщ курица. # Спасибо, вы будете.
          Официант: Что будете пить? | What will you drink?
          ?Вы: Воду без газа, пожалуйста. | Still water, please. # Вода без газом. # Я пью вилку.
          Официант: Десерт? | Dessert?
          ?Вы: Нет, спасибо. Счёт, пожалуйста. | No, thanks. The bill, please. # Да, счёт десерт. # Нет, меню, пока.
        `)]})],story:a(`В ресторане`,`
      Пабло и Лиза в ресторане. | Pablo and Liza are at a restaurant.
      Официант даёт меню. | The waiter gives them the menu.
      Лиза вегетарианка, поэтому она не ест мяса. | Liza is a vegetarian, so she doesn’t eat meat.
      Она будет салат и суп без мяса. | She’ll have a salad and a soup without meat.
      Пабло будет борщ и курицу. | Pablo will have borscht and chicken.
      Борщ очень вкусный, но немного солёный. | The borscht is very tasty, but a bit salty.
      Потом они пьют чай без сахара. | Then they drink tea without sugar.
    `,`
      + Лиза не ест мяса. | Liza doesn’t eat meat.
      - Пабло будет рыбу. | Pablo will have fish.
      + Борщ немного солёный. | The borscht is a bit salty.
      - Они пьют чай с сахаром. | They drink tea with sugar.
    `)},{n:13,pl:`Я хочу похудеть!`,en:`I want to lose weight!`,color:`#ff9600`,icon:`🥗`,tools:[],can:[`Talk about healthy food and diets`,`Use много / мало / сколько + genitive`,`Use verbs like бояться and искать and follow a recipe`],lessons:[o(`13-1`,`🥗`,`Healthy or not?`,`Talk about diet`,{tips:[i(`полезно / вредно`,`<p><b>полезный</b> = good for you, <b>вредный</b> = bad for you. As a comment: <b>Это полезно. Это вредно.</b></p>
          <p><b>похудеть</b> = to lose weight, <b>поправиться</b> = to put on weight.</p>`)],words:`
        здоровый | healthy | 💪
        полезный | healthy; good for you; useful | ✅
        вредный | unhealthy; bad for you; harmful | ⚠️
        диета | diet | 🥦
        похудеть | to lose weight | ⚖️
        фастфуд | fast food | 🍔
        сладкое | sweets; sweet things | 🍩
        здоровье | health | ❤️
      `,sentences:`
        Овощи — это полезно. | Vegetables are healthy.;Vegetables are good for you.
        Фастфуд очень вредный. | Fast food is very unhealthy.;Fast food is very bad for you.
        Я хочу похудеть, поэтому я на диете. | I want to lose weight, so I am on a diet.
        Он не ест сладкое. | He doesn't eat sweets.
        Спорт — это здоровье! | Sport is health!
      `,fills:`
        Фрукты ___. | полезные | вредные;вредный | Fruit is healthy.
        Я на ___. | диете | диета;диету | I’m on a diet.
        Я хочу ___. | похудеть | похудею;худой | I want to lose weight.
      `}),o(`13-2`,`⚖️`,`A lot, a little`,`много / мало + genitive`,{tips:[i(`много чего?`,`<p>After <b>много</b> (a lot), <b>мало</b> (little), <b>немного</b> (a bit) and <b>сколько</b> (how much/many) use the genitive.</p>
          <p>Things you can’t count stay singular: <b>много сахара, мало воды</b>. Countable things go genitive plural: <b>много овощей, мало фруктов, сколько яблок?</b></p>`)],words:`
        много | a lot; much; many | 📈
        мало | little; few; not much | 📉
        сколько | how much; how many | ❓
        много воды | a lot of water | 💧
        мало сахара | little sugar; not much sugar | 🍬
        много овощей | a lot of vegetables; lots of vegetables | 🥦
        мало фруктов | few fruits; not much fruit | 🍏
        слишком | too | 😬
      `,sentences:`
        Я пью много воды. | I drink a lot of water.;I drink lots of water.
        Ты ешь слишком мало овощей. | You eat too few vegetables.;You don't eat enough vegetables.
        В торте много сахара. | There is a lot of sugar in the cake.
        Сколько яблок ты хочешь? | How many apples do you want?
        Он ест мало мяса. | He eats little meat.;He doesn't eat much meat.
      `,fills:`
        Я ем много ___. (овощи) | овощей | овощи;овощам | I eat a lot of vegetables.
        Пей больше ___! (вода) | воды | вода;воду | Drink more water!
        В чае мало ___. (сахар) | сахара | сахар;сахаром | There’s little sugar in the tea.
        ___ стоит торт? | Сколько | Много;Как | How much is the cake?
      `}),o(`13-3`,`😨`,`Verbs to know`,`бояться, искать, хотеть + genitive / accusative`,{tips:[i(`бояться + genitive`,`<p><b>бояться</b> (to be afraid of) takes the genitive: <b>Я боюсь собак</b> (dogs), <b>боюсь темноты</b> (the dark).</p>
          <p><b>искать</b> (to look for) changes <b>ск → щ</b>: <b>ищу, ищешь</b>…</p>
          ${d(ai,oi)}`)],words:`
        бояться | to be afraid; to fear | 😨
        искать | to look for; to search | 🔍
        Я боюсь… | I'm afraid of…;I am afraid of… | 😱
        собак | (of) dogs | 🐕
        пауков | (of) spiders | 🕷️
        Что ты ищешь? | What are you looking for? | 🔎
        рецепт | recipe | 📋
      `,conj:[ai,oi],sentences:`
        Я боюсь собак. | I am afraid of dogs.;I'm scared of dogs.
        Моя сестра боится пауков. | My sister is afraid of spiders.
        Что ты ищешь? — Я ищу ключи. | What are you looking for? — I'm looking for my keys.
        Мы ищем хороший рецепт. | We are looking for a good recipe.
        Не бойся! | Don't be afraid!
      `,fills:`
        Я ___ пауков. | боюсь | боится;боятся | I’m afraid of spiders.
        Он ___ рецепт. | ищет | ищу;ищут | He’s looking for a recipe.
        Ты ___ собак? | боишься | боюсь;боится | Are you afraid of dogs?
        Мы ___ ключи. | ищем | ищете;ищут | We’re looking for the keys.
      `}),o(`13-4`,`👩‍🍳`,`My favourite recipe`,`Ingredients and cooking verbs`,{tips:[i(`Recipe imperatives`,`<p>Recipes give orders with <b>-те</b>: <b>Нарежьте</b> (cut) — <b>Варите</b> (boil) — <b>Добавьте</b> (add) — <b>Посолите</b> (salt) — <b>Перемешайте</b> (stir).</p>`)],words:`
        резать | to cut; to slice | 🔪
        варить | to boil; to cook | 🍲
        жарить | to fry | 🍳
        добавить | to add | ➕
        кастрюля | pot; saucepan | 🥘
        сковорода | frying pan; pan | 🍳
        Добавьте соль. | Add salt.;Add some salt. | 🧂
        минут | minutes | ⏲️
      `,sentences:`
        Нарежьте картошку и лук. | Cut the potatoes and the onion.;Slice the potatoes and onion.
        Варите суп сорок минут. | Boil the soup for forty minutes.;Cook the soup for forty minutes.
        Жарьте мясо на сковороде. | Fry the meat in a frying pan.;Fry the meat in a pan.
        Добавьте соль и перец. | Add salt and pepper.
        Положите овощи в кастрюлю. | Put the vegetables in the pot.;Put the vegetables in the saucepan.
      `,fills:`
        Суп варят в ___. | кастрюле | сковороде;чашке | Soup is boiled in a pot.
        Мясо жарят на ___. | сковороде | кастрюле;тарелке | Meat is fried in a frying pan.
        ___ соль. | Добавьте | Добавить;Добавка | Add salt.
      `,dialogues:[r(`Cooking together`,`
          Бабушка: Сначала нарежь картошку. | First cut the potatoes.
          ?Вы: Хорошо. А потом? | OK. And then? # Хорошо, а нож потом. # Нарежу я.
          Бабушка: Потом вари её двадцать минут. | Then boil them for twenty minutes.
          ?Вы: Добавить соль? | Shall I add salt? # Соль добавляю минут. # Сколько соль?
          Бабушка: Да, немного соли. | Yes, a little salt.
        `)]})],story:a(`Диета Максима`,`
      Максим хочет похудеть. | Maxim wants to lose weight.
      Раньше он ел много фастфуда и сладкого. | Before, he ate a lot of fast food and sweets.
      Теперь он ест много овощей и фруктов. | Now he eats a lot of vegetables and fruit.
      Он пьёт много воды и кофе без сахара. | He drinks a lot of water and coffee without sugar.
      Каждый день Максим ищет новый рецепт. | Every day Maxim looks for a new recipe.
      Он боится только одного — торта на дне рождения! | He is afraid of only one thing — the birthday cake!
    `,`
      + Максим хочет похудеть. | Maxim wants to lose weight.
      - Теперь Максим ест много фастфуда. | Now Maxim eats a lot of fast food.
      + Максим пьёт кофе без сахара. | Maxim drinks coffee without sugar.
      - Максим боится собак. | Maxim is afraid of dogs.
    `)},{n:14,pl:`Я организую день рождения`,en:`I’m organising a birthday party`,color:`#ce82ff`,icon:`🎂`,tools:[],can:[`Buy quantities: a bottle of…, a kilo of…`,`Name the months and say dates`,`Invite people, give wishes and shop at the market`],lessons:[o(`14-1`,`🛍️`,`Bottles, kilos & pieces`,`Packaging and quantities + genitive`,{tips:[i(`бутылка чего?`,`<p>Containers and amounts take the genitive: <b>бутылка воды</b>, <b>пачка чая</b>, <b>килограмм яблок</b>, <b>литр молока</b>, <b>кусок торта</b>.</p>
          <p>Ask for them in the accusative: <b>Дайте, пожалуйста, бутылк<u>у</u> воды.</b></p>`)],words:`
        бутылка | bottle | 🍾
        пачка | packet; pack | 📦
        банка | jar; can | 🫙
        килограмм | kilogram; kilo | ⚖️
        литр | litre; liter | 🧴
        кусок | piece; slice | 🍰
        бутылка воды | a bottle of water | 💧
        килограмм яблок | a kilo of apples | 🍎
      `,sentences:`
        Дайте, пожалуйста, бутылку воды. | A bottle of water, please.;Please give me a bottle of water.
        Я покупаю килограмм яблок и пачку чая. | I am buying a kilo of apples and a packet of tea.
        Нам нужен литр молока. | We need a litre of milk.;We need a liter of milk.
        Хочешь кусок торта? | Do you want a piece of cake?
        Банка огурцов стоит сто рублей. | A jar of cucumbers costs a hundred roubles.
      `,fills:`
        Бутылка ___. (вода) | воды | вода;воду | A bottle of water.
        Килограмм ___. (яблоки) | яблок | яблоки;яблоков | A kilo of apples.
        Литр ___. (молоко) | молока | молоко;молоку | A litre of milk.
        Дайте, пожалуйста, ___ чая. | пачку | пачка;пачки | A packet of tea, please.
      `}),o(`14-2`,`🗓️`,`Months`,`The twelve months of the year`,{tips:[i(`в январе — in January`,`<p>Months are masculine and written with a small letter. “In January” = <b>в</b> + prepositional: <b>в январ<u>е</u>, в ма<u>е</u>, в август<u>е</u></b>.</p>
          <p>Seasons: <b>зимой</b> (in winter), <b>весной</b> (in spring), <b>летом</b> (in summer), <b>осенью</b> (in autumn).</p>`)],words:`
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
      `,sentences:`
        Мой любимый месяц — май. | My favourite month is May.
        В декабре очень холодно. | It is very cold in December.;It's very cold in December.
        В июле мы едем на море. | In July we go to the seaside.;In July we are going to the sea.
        Новый год в январе. | New Year is in January.
        Летом я отдыхаю. | In summer I rest.;In summer I have a holiday.
      `,fills:`
        После марта — ___. | апрель | май;февраль | After March comes April.
        Я родился в ___. (май) | мае | май;мая | I was born in May.
        Новый год — в ___. (январь) | январе | январь;января | New Year is in January.
        Последний месяц года — ___. | декабрь | январь;ноябрь | The last month of the year is December.
      `}),o(`14-3`,`📆`,`Dates`,`Какое сегодня число? — пятое мая`,{tips:[i(`Dates use ordinal numbers`,`<p><b>Какое сегодня число?</b> — What’s the date today? → <b>Сегодня пятое мая.</b> (neuter ordinal + month in the genitive).</p>
          <p>“On a date” uses the genitive: <b>Когда у тебя день рождения? — Пятого мая.</b></p>
          ${s([``,`Сегодня…`,`Когда?`],[[`1`,`первое`,`первого`],[`2`,`второе`,`второго`],[`3`,`третье`,`третьего`],[`5`,`пятое`,`пятого`],[`10`,`десятое`,`десятого`],[`20`,`двадцатое`,`двадцатого`]])}`)],words:`
        Какое сегодня число? | What is the date today?;What's the date today? | 📅
        число | date; number | 🔢
        первое | the first | 1️⃣
        второе | the second | 2️⃣
        третье | the third | 3️⃣
        пятое | the fifth | 5️⃣
        десятое | the tenth | 🔟
        день рождения | birthday | 🎂
      `,sentences:`
        Какое сегодня число? — Сегодня первое марта. | What is the date today? — Today is the first of March.;What's the date today? — It's the first of March.
        Когда у тебя день рождения? — Пятого мая. | When is your birthday? — On the fifth of May.;When is your birthday? — On May fifth.
        Сегодня третье сентября. | Today is the third of September.;It's the third of September today.
        Концерт десятого июня. | The concert is on the tenth of June.
      `,fills:`
        Сегодня ___ мая. (5) | пятое | пятого;пять | Today is the fifth of May.
        Мой день рождения ___ января. (2) | второго | второе;два | My birthday is on the second of January.
        Какое сегодня ___? | число | день;месяц | What’s the date today?
        Сегодня первое ___. (март) | марта | март;марте | Today is the first of March.
      `}),o(`14-4`,`🎂`,`Birthday party`,`Invite, wish and celebrate`,{tips:[i(`С днём рождения!`,`<p><b>С днём рождения!</b> — Happy birthday! <b>Поздравляю!</b> — Congratulations!</p>
          <p>Inviting: <b>Приглашаю тебя на день рождения</b> (на + accusative). Wishing: <b>Желаю тебе счастья и здоровья!</b></p>`),i(`Verbs`,d(si,ci))],words:`
        С днём рождения! | Happy birthday! | 🥳
        Поздравляю! | Congratulations! | 🎉
        подарок | present; gift | 🎁
        торт | cake | 🎂
        свечи | candles | 🕯️
        гости | guests | 👥
        приглашать | to invite | ✉️
        праздник | holiday; celebration; party | 🎊
      `,conj:[si,ci],sentences:`
        Приглашаю тебя на день рождения! | I invite you to my birthday party!;I'm inviting you to my birthday!
        С днём рождения! Это подарок для тебя. | Happy birthday! This is a present for you.
        На торте двадцать свечей. | There are twenty candles on the cake.
        Гости приходят в семь часов. | The guests are coming at seven o'clock.
        Поздравляю! Желаю счастья! | Congratulations! I wish you happiness!
      `,fills:`
        Я ___ тебя на праздник. | приглашаю | приглашает;приглашают | I’m inviting you to the party.
        Мы ___ тебя с днём рождения! | поздравляем | поздравляю;поздравляют | We wish you a happy birthday!
        С днём ___! | рождения | рождение;праздник | Happy birthday!
        Это ___ для тебя. | подарок | торт;гости | This is a present for you.
      `,dialogues:[r(`An invitation`,`
          Лиза: Пабло, в субботу у меня день рождения. Приглашаю тебя! | Pablo, on Saturday it’s my birthday. I’m inviting you!
          ?Вы: Спасибо! С удовольствием! Во сколько? | Thanks! With pleasure! What time? # Спасибо, я приглашаю. # С днём рождения, суббота.
          Лиза: В семь часов. | At seven o’clock.
          ?Вы: Отлично! Что тебе подарить? | Great! What should I get you? # Отлично, подарок мне! # Семь часов торт.
        `)]}),o(`14-5`,`🧺`,`At the market`,`A full shopping conversation`,{tips:[i(`Market phrases`,`<p><b>Почём…?</b> — colloquial “how much (per kilo)?”. <b>Взвесьте, пожалуйста…</b> — please weigh… <b>Это всё.</b> — That’s all. <b>Сдачи не надо.</b> — Keep the change.</p>`)],words:`
        Почём? | How much (per kilo)?;How much? | 🏷️
        Взвесьте, пожалуйста. | Please weigh it.;Weigh it, please. | ⚖️
        Это всё. | That's all.;That is all. | ✅
        Что ещё? | Anything else?;What else? | ➕
        сдача | change (money) | 🪙
        наличными | in cash; cash | 💵
        картой | by card | 💳
      `,sentences:`
        Почём помидоры? — Двести рублей килограмм. | How much are the tomatoes? — Two hundred roubles a kilo.
        Взвесьте, пожалуйста, два килограмма картошки. | Please weigh two kilos of potatoes.
        Что ещё? — Это всё, спасибо. | Anything else? — That's all, thank you.
        Можно картой? — Нет, только наличными. | Can I pay by card? — No, cash only.
        Вот ваша сдача. | Here is your change.;Here's your change.
      `,fills:`
        ___ яблоки? — Сто рублей. | Почём | Сколько;Как | How much are the apples? — A hundred roubles.
        Это ___, спасибо. | всё | все;весь | That’s all, thank you.
        Можно заплатить ___? | картой | карта;карту | Can I pay by card?
      `,dialogues:[r(`At the market`,`
          Продавщица: Здравствуйте! Что вам? | Hello! What can I get you?
          ?Вы: Почём клубника? | How much are the strawberries? # Сколько клубника есть? # Клубника почему?
          Продавщица: Четыреста рублей килограмм. | Four hundred roubles a kilo.
          ?Вы: Взвесьте, пожалуйста, килограмм. И два лимона. | Please weigh a kilo. And two lemons. # Взвесьте килограмма лимон. # Я весы, пожалуйста.
          Продавщица: Что ещё? | Anything else?
          ?Вы: Это всё. Можно картой? | That’s all. Can I pay by card? # Это все. Картой можно нет. # Ещё всё, наличными картой.
          Продавщица: Можно. С вас четыреста пятьдесят рублей. | Yes. That’s four hundred and fifty roubles.
        `)]})],story:a(`День рождения Лизы`,`
      Пятого мая у Лизы день рождения. | On the fifth of May it is Liza’s birthday.
      Она приглашает друзей в субботу в семь часов. | She invites her friends for Saturday at seven o’clock.
      Утром Лиза идёт на рынок. | In the morning Liza goes to the market.
      Она покупает килограмм клубники, бутылку сока и торт. | She buys a kilo of strawberries, a bottle of juice and a cake.
      Вечером приходят гости: Пабло, Максим и Оля. | In the evening the guests come: Pablo, Maxim and Olya.
      Пабло дарит ей книгу. Все поздравляют Лизу: «С днём рождения!» | Pablo gives her a book. Everyone says to Liza: “Happy birthday!”
    `,`
      + День рождения Лизы пятого мая. | Liza’s birthday is on the fifth of May.
      - Гости приходят в шесть часов. | The guests come at six o’clock.
      + Лиза покупает клубнику на рынке. | Liza buys strawberries at the market.
      - Пабло дарит Лизе цветы. | Pablo gives Liza flowers.
    `)}],ui=`pp-course`,b=function(){try{let e=localStorage.getItem(ui);if(e===`pl`||e===`ru`)return e}catch{}return/pp-course=(pl|ru)/.exec(window.name||``)?.[1]??`pl`}(),di={pl:{code:`pl`,bcp:`pl-PL`,name:`Polish`,native:`polski`,flag:`🇵🇱`,mascot:`🦬`,logo:[`pan`,`polski`],book:`Pan Polski`,saveKey:`panpolski-a1-v1`,persons:[`ja`,`ty`,`on / ona / ono`,`my`,`wy`,`oni / one`],personsShort:[`ja`,`ty`,`on / ona`,`my`,`wy`,`oni / one`],keys:[`ą`,`ć`,`ę`,`ł`,`ń`,`ó`,`ś`,`ź`,`ż`],sample:`Dzień dobry! Jak się masz? Szczęśliwego nowego roku!`},ru:{code:`ru`,bcp:`ru-RU`,name:`Russian`,native:`русский`,flag:`🇷🇺`,mascot:`🐻`,logo:[`po-`,`russki`],book:`Russian A1`,saveKey:`russian-a1-v1`,persons:[`я`,`ты`,`он / она / оно`,`мы`,`вы`,`они`],personsShort:[`я`,`ты`,`он / она`,`мы`,`вы`,`они`],keys:`абвгдеёжзийклмнопрстуфхцчшщъыьэюя`.split(``),sample:`Здравствуйте! Как дела? С Новым годом!`}},x=di[b],S=b===`ru`?{morning:`Доброе утро! ☀️`,day:`Добрый день! 👋`,evening:`Добрый вечер! 🌙`,praise:[[`Отлично!`,`Excellent!`],[`Молодец!`,`Well done!`],[`Супер!`,`Super!`],[`Прекрасно!`,`Wonderful!`],[`Хорошо!`,`Good!`],[`Здорово!`,`Awesome!`],[`Правильно!`,`That’s right!`],[`Браво!`,`Bravo!`]],comfort:[[`Почти!`,`Almost!`],[`Ничего!`,`No worries!`],[`Не сдавайся!`,`Don’t give up!`]],perfect:`Идеально!`,great:`Отличная работа!`,lessonDone:`Урок пройден!`,storyDone:`Прочитано!`,unitDone:e=>`Модуль ${e} пройден!`,congrats:`Поздравляем!`,notYet:`Ещё не совсем…`,reviewDone:`Повторение готово!`}:{morning:`Dzień dobry! ☀️`,day:`Cześć! 👋`,evening:`Dobry wieczór! 🌙`,praise:[[`Świetnie!`,`Great!`],[`Brawo!`,`Well done!`],[`Doskonale!`,`Excellent!`],[`Super!`,`Super!`],[`Dobrze!`,`Good!`],[`Ekstra!`,`Awesome!`],[`Wspaniale!`,`Wonderful!`],[`Tak jest!`,`That’s it!`]],comfort:[[`Prawie!`,`Almost!`],[`Nie szkodzi!`,`No worries!`],[`Głowa do góry!`,`Chin up!`]],perfect:`Perfekcyjnie!`,great:`Świetna robota!`,lessonDone:`Lekcja ukończona!`,storyDone:`Przeczytane!`,unitDone:e=>`Unit ${e} zaliczony!`,congrats:`Gratulacje!`,notYet:`Jeszcze nie…`,reviewDone:`Powtórka zrobiona!`};try{document.title=b===`ru`?`Russian A1 · Learning Path`:`Pan Polski A1 · Learning Path`}catch{}var ea=6;function ta(e,t){let n=Array.from({length:t},()=>[]);return e.forEach((r,i)=>n[Math.floor(i*t/e.length)].push(r)),n}function na(e){let t=Math.ceil(e.words.length/ea);if(t<=1)return[e];let n=ta(e.words,t),r=ta(e.sentences,t),i=ta(e.fills,t),a=e.tips.length<=1;return n.map((n,o)=>({...e,id:`${e.id}${`abcd`[o]}`,title:`${e.title} (${o+1}/${t})`,words:n,sentences:r[o],fills:i[o],tips:o===t-1?e.tips.slice(o):e.tips[o]?[e.tips[o]]:[],conj:(a?o===0:o===t-1)?e.conj:[],dialogues:o===t-1?e.dialogues:[]}))}var C=(b===`ru`?[...cn,...ti,...li]:[...re,...it,...en]).map(e=>({...e,lessons:e.lessons.flatMap(na)})),w=new Map,ra=new Map,ia=new Map,T=new Map,aa=new Map,E=[],oa=[];for(let e of C)for(let t of e.lessons){aa.set(t.id,{unit:e,lesson:t});for(let n of t.words)w.has(n.id)||(w.set(n.id,{...n,unit:e,lesson:t}),E.push(n));for(let n of t.sentences)ra.has(n.id)||(ra.set(n.id,{...n,unit:e,lesson:t}),oa.push(n));t.fills.forEach((n,r)=>ia.set(sa(t.id,r),{fill:n,idx:r,unit:e,lesson:t}));for(let n of t.conj)T.has(D(n))||T.set(D(n),{...n,unit:e,lesson:t})}function sa(e,t){return`f:${e}:${t}`}function D(e){return`c:${e.verb}`}function ca(e){return e.lessons.flatMap(e=>e.words)}var la=[`I`,`you`,`he/she/it`,`we`,`you (pl.)`,`they`],ua=new Map(Object.entries(b===`ru`?{и:`and`,а:`and / but / while`,но:`but`,в:`in / to`,во:`in / to`,на:`on / at / to`,с:`with / from`,со:`with`,к:`to (someone)`,у:`at / by (у меня = I have)`,из:`from`,о:`about`,об:`about`,по:`along / in (a language)`,для:`for`,без:`without`,это:`this / it is`,не:`not`,нет:`no / there is no`,да:`yes`,как:`how`,что:`what / that`,кто:`who`,где:`where`,куда:`where to`,откуда:`where from`,когда:`when`,почему:`why`,потому:`because (потому что)`,очень:`very`,тоже:`also / too`,ещё:`still / more`,я:`I`,ты:`you`,он:`he`,она:`she`,оно:`it`,мы:`we`,вы:`you (pl. / formal)`,они:`they`,меня:`me`,тебя:`you`,его:`him / his`,её:`her`,нас:`us`,вас:`you`,их:`them / their`,мне:`to me`,тебе:`to you`,мой:`my`,моя:`my`,моё:`my`,мои:`my`,твой:`your`,твоя:`your`,наш:`our`,наша:`our`,ваш:`your`,ваша:`your`,сегодня:`today`,завтра:`tomorrow`,вчера:`yesterday`,сейчас:`now`,здесь:`here`,тут:`here`,там:`there`,есть:`there is / to eat`,много:`a lot`,мало:`little`,немного:`a bit`,пожалуйста:`please`,спасибо:`thank you`,любимый:`favourite`,любимая:`favourite`,любимое:`favourite`,часто:`often`,никогда:`never`,всегда:`always`,иногда:`sometimes`,утром:`in the morning`,вечером:`in the evening`,днём:`in the afternoon`,ночью:`at night`,всё:`everything`,все:`everyone`,уже:`already`,только:`only`,или:`or`,если:`if`,чтобы:`in order to`,так:`so`,хорошо:`well / good`,плохо:`badly`,русски:`Russian (по-русски)`,русский:`Russian`,этот:`this (m.)`,эта:`this (f.)`,эти:`these`}:{i:`and`,a:`and / while`,ale:`but`,w:`in`,we:`in`,z:`from / with`,ze:`from / with`,na:`on / to / for`,do:`to`,to:`this / it`,nie:`no / not`,tak:`yes`,czy:`question word / or`,jak:`how`,co:`what`,kto:`who`,gdzie:`where`,skąd:`where from`,się:`oneself (reflexive)`,bardzo:`very`,też:`also / too`,on:`he`,ona:`she`,ono:`it`,my:`we`,wy:`you (plural)`,oni:`they (m.)`,one:`they`,ja:`I`,ty:`you`,moja:`my`,moje:`my`,mój:`my`,moi:`my`,twoja:`your`,twoje:`your`,twój:`your`,jego:`his`,jej:`her`,nasz:`our`,nasza:`our`,nasze:`our`,ich:`their`,dla:`for`,bez:`without`,po:`after / in (a language)`,od:`from`,o:`at / about`,za:`too / for / behind`,więc:`so`,że:`that`,żeby:`in order to`,bo:`because`,dzisiaj:`today`,jutro:`tomorrow`,teraz:`now`,tu:`here`,tam:`there`,pan:`sir / you (m.)`,pani:`madam / you (f.)`,państwo:`ladies and gentlemen`,jest:`is`,są:`are`,ten:`this (m.)`,ta:`this (f.)`,te:`these`,tamten:`that`,dużo:`a lot`,mało:`little`,trochę:`a bit`,może:`maybe / can`,proszę:`please`,dziękuję:`thank you`,ulubiony:`favourite`,ulubiona:`favourite`,ulubione:`favourite`,mam:`I have`,masz:`you have`,ma:`has`,imię:`first name`,rano:`in the morning`,wieczorem:`in the evening`,często:`often`,nigdy:`never`,zawsze:`always`,jeszcze:`still / more`,raz:`once`,razy:`times`,polsku:`Polish (po polsku)`,polskiego:`Polish (genitive)`,ulica:`street`,numer:`number`,lekcję:`lesson (acc.)`,mamy:`we have / mum’s`,wszystko:`everything`}));function da(e,t){let n=e.toLowerCase();ua.has(n)||ua.set(n,t)}for(let e of E)for(let t of e.pl){let n=t.replace(/[?.!…,]/g,``).trim().toLowerCase();n.includes(` `)||da(n,e.en[0])}for(let e of T.values())e.forms.forEach((t,n)=>{da(t.split(` `)[0],`${la[n]} — ${e.en.replace(/^to /,``)} (${e.verb})`)});var eo=x.saveKey,to=864e5,no=[0,1,2,4,8,16,35,70];function ro(){return{version:1,xp:0,daily:{},streak:0,bestStreak:0,lastDay:null,lessons:{},units:{},stories:{},items:{},answers:{total:0,correct:0},seconds:0,settings:{sound:!0,rate:.9,speaking:!0,unlockAll:!1,dailyGoal:30,autoplay:!0}}}var O=function(){try{let e=localStorage.getItem(eo);if(!e)return ro();let t=JSON.parse(e),n=ro();return{...n,...t,settings:{...n.settings,...t.settings}}}catch{return ro()}}(),io=new Set;function k(){try{localStorage.setItem(eo,JSON.stringify(O))}catch{}io.forEach(e=>e())}function A(e=new Date){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function ao(){return O.daily[A()]??0}function oo(){if(!O.lastDay)return 0;let e=A(),t=A(new Date(Date.now()-to));return O.lastDay===e||O.lastDay===t?O.streak:0}function j(e){let t=A(),n=A(new Date(Date.now()-to));O.lastDay!==t&&(O.streak=O.lastDay===n?O.streak+1:1,O.lastDay=t,O.bestStreak=Math.max(O.bestStreak,O.streak)),O.xp+=e,O.daily[t]=(O.daily[t]??0)+e,k()}function so(e){return O.items[e]}function co(e,t){let n=Date.now(),r=O.items[e]??{box:0,due:0,seen:0,right:0,wrong:0,last:0};r.seen++,O.answers.total++,t?(r.right++,O.answers.correct++,n>=r.due&&(r.box=Math.min(r.box+1,no.length-1),r.due=n+no[r.box]*to-36e5)):(r.wrong++,r.box=Math.max(0,r.box-2),r.due=n),r.last=n,O.items[e]=r}function lo(e=Date.now()){return Object.entries(O.items).filter(([,t])=>t.due<=e).sort((e,t)=>e[1].box-t[1].box||e[1].due-t[1].due).map(([e])=>e)}function uo(e){return Object.entries(O.items).sort((e,t)=>e[1].box-t[1].box||t[1].wrong/(t[1].seen||1)-e[1].wrong/(e[1].seen||1)).slice(0,e).map(([e])=>e)}function es(e){if(JSON.parse(e).version!==1)throw Error(`Unknown save format`);localStorage.setItem(eo,e),location.reload()}var ts=null;function ns(){if(!rs())return;let e=speechSynthesis.getVoices().filter(e=>e.lang.toLowerCase().startsWith(b));ts=e.find(e=>/natural|online|neural/i.test(e.name))??e.find(e=>/google/i.test(e.name))??e[0]??null}try{rs()&&(ns(),speechSynthesis.addEventListener?.(`voiceschanged`,ns))}catch{}function rs(){return`speechSynthesis`in window&&typeof window.SpeechSynthesisUtterance==`function`}function is(){try{`speechSynthesis`in window&&window.speechSynthesis.cancel()}catch{}}function M(e,t=!1){return new Promise(n=>{if(!rs())return n();try{speechSynthesis.cancel();let r=new SpeechSynthesisUtterance(e);r.lang=x.bcp,ts&&(r.voice=ts),r.rate=t?Math.max(.45,O.settings.rate*.6):O.settings.rate,r.onend=()=>n(),r.onerror=()=>n(),speechSynthesis.speak(r)}catch{return n()}setTimeout(n,8e3)})}var as=null;function N(e,t,n,r=`sine`,i=.12){let a=as??=new AudioContext,o=a.createOscillator(),s=a.createGain();o.type=r,o.frequency.value=e,s.gain.setValueAtTime(0,a.currentTime+t),s.gain.linearRampToValueAtTime(i,a.currentTime+t+.01),s.gain.exponentialRampToValueAtTime(1e-4,a.currentTime+t+n),o.connect(s).connect(a.destination),o.start(a.currentTime+t),o.stop(a.currentTime+t+n+.05)}function P(e){if(O.settings.sound)try{e===`right`?(N(660,0,.12,`triangle`),N(990,.1,.22,`triangle`)):e===`wrong`?(N(220,0,.18,`sawtooth`,.06),N(180,.12,.25,`sawtooth`,.06)):e===`done`?[523,659,784,1047].forEach((e,t)=>N(e,t*.11,.3,`triangle`)):e===`pop`?N(880,0,.08,`sine`,.08):N(500,0,.05,`sine`,.05)}catch{}}function os(){let e=window;return e.SpeechRecognition??e.webkitSpeechRecognition??null}function ss(){return!!os()}function cs(){return new Promise((e,t)=>{let n=os();if(!n)return t(Error(`Speech recognition is not supported in this browser.`));let r=new n;r.lang=x.bcp,r.interimResults=!1,r.maxAlternatives=5;let i=!1;r.onresult=t=>{i=!0;let n=[],r=t.results[0];for(let e=0;e<r.length;e++)n.push(r[e].transcript);e(n)},r.onerror=e=>{i=!0,t(Error(e.error))},r.onend=()=>{i||e([])},r.start(),setTimeout(()=>r.stop(),7e3)})}function F(e,t,...n){let r=document.createElement(e);if(t){for(let[e,n]of Object.entries(t))if(n!=null&&n!==!1){if(e===`class`)r.className=String(n);else if(e===`html`)r.innerHTML=String(n);else if(e===`style`&&typeof n==`object`)for(let[e,t]of Object.entries(n))e.startsWith(`--`)?r.style.setProperty(e,t):r.style[e]=t;else e.startsWith(`on`)&&typeof n==`function`?r.addEventListener(e.slice(2),n):e in r&&typeof n!=`string`?r[e]=n:r.setAttribute(e,n===!0?``:String(n))}}return ls(r,n),r}function ls(e,t){for(let n of t)n!=null&&n!==!1&&(Array.isArray(n)?ls(e,n):e.append(n instanceof Node?n:String(n)))}function us(e=document.body){let t=[`#58cc02`,`#1cb0f6`,`#ffc800`,`#ff4b4b`,`#ce82ff`,`#ff9600`];for(let n=0;n<90;n++){let r=F(`div`,{class:`confetti`});r.style.left=Math.random()*100+`vw`,r.style.background=t[n%t.length],r.style.animationDelay=Math.random()*.6+`s`,r.style.animationDuration=1.8+Math.random()*1.6+`s`,r.style.transform=`rotate(${Math.random()*360}deg)`,e.append(r),setTimeout(()=>r.remove(),4200)}}function ds(e,t=`Yes`,n=`Cancel`){return new Promise(r=>{let i=e=>{a.remove(),r(e)},a=F(`div`,{class:`overlay`,onclick:e=>e.target===a&&i(!1)},F(`div`,{class:`flash-wrap`},F(`p`,{style:{fontSize:`1.1rem`}},e),F(`div`,{class:`row center`},F(`button`,{class:`btn ghost`,onclick:()=>i(!1)},n),F(`button`,{class:`btn danger`,onclick:()=>i(!0)},t))));document.body.append(a)})}function I(e){let t=F(`div`,{class:`toast`},e);document.body.append(t),setTimeout(()=>t.classList.add(`show`),10),setTimeout(()=>{t.classList.remove(`show`),setTimeout(()=>t.remove(),300)},2400)}function ec(e){try{let t=localStorage.getItem(di[e].saveKey);return t&&Number(JSON.parse(t).xp)||0}catch{return 0}}var tc={pl:`Guided path through Pan Polski, lessons 1–14`,ru:`Same method for Russian: Cyrillic, greetings to birthdays`};function nc(){let e=()=>t.remove(),t=F(`div`,{class:`overlay`,onclick:n=>n.target===t&&e()},F(`div`,{class:`flash-wrap course-picker`},F(`h2`,null,`Choose your course`),F(`p`,{class:`small muted`},`Each language keeps its own progress, streak and reviews.`),Object.keys(di).map(t=>{let n=di[t],r=t===b,i=ec(t);return F(`button`,{class:`course-option`+(r?` active`:``),onclick:()=>r?e():function(e){try{localStorage.setItem(ui,e)}catch{}window.name=(window.name||``).replace(/pp-course=(pl|ru);?/,``)+`pp-course=${e};`,location.hash=`#learn`,location.reload()}(t)},F(`span`,{class:`course-flag`},n.flag),F(`span`,{class:`course-text`},F(`b`,null,`${n.name} A1`),F(`span`,{class:`small muted`},tc[t]),F(`span`,{class:`small`},r?`✓ Current course`:i?`⚡ ${i} XP saved`:`Not started yet`)))}),F(`button`,{class:`btn ghost wide`,onclick:e},`Close`)));document.body.append(t)}var rc={ą:`a`,ć:`c`,ę:`e`,ł:`l`,ń:`n`,ó:`o`,ś:`s`,ź:`z`,ż:`z`},ic=[[/\bi'm\b/g,`i am`],[/\byou're\b/g,`you are`],[/\bwe're\b/g,`we are`],[/\bthey're\b/g,`they are`],[/\b(he|she|it|that|what|who|where|how|there)'s\b/g,`$1 is`],[/\b(do|does|is|are|was|were|have|has)n't\b/g,`$1 not`],[/\bcan't\b/g,`cannot`],[/\bcan not\b/g,`cannot`],[/\bwon't\b/g,`will not`],[/\bi'd\b/g,`i would`],[/\bi've\b/g,`i have`],[/\bi'll\b/g,`i will`],[/\blet's\b/g,`let us`]];function ac(e){return e.replace(/[ąćęłńóśźż]/g,e=>rc[e]??e)}var oc={а:`a`,б:`b`,в:`v`,г:`g`,д:`d`,е:`e`,ё:`e`,ж:`zh`,з:`z`,и:`i`,й:`y`,к:`k`,л:`l`,м:`m`,н:`n`,о:`o`,п:`p`,р:`r`,с:`s`,т:`t`,у:`u`,ф:`f`,х:`h`,ц:`c`,ч:`ch`,ш:`sh`,щ:`sh`,ъ:``,ы:`y`,ь:``,э:`e`,ю:`yu`,я:`ya`};function sc(e){return e.replace(/[а-яё]/g,e=>oc[e]??e).replace(/['`]/g,``).replace(/shch|sch/g,`sh`).replace(/kh|x/g,`h`).replace(/tz|ts/g,`c`).replace(/j/g,`y`).replace(/w/g,`v`).replace(/yo|ye/g,`e`).replace(/iy|ii|yy/g,`y`).replace(/([aeiouy])i(?![aeiouy])/g,`$1y`).replace(/\s+/g,` `).trim()}function L(e,t){let n=e.toLowerCase().replace(/[’‘`]/g,`'`).replace(/ё/g,`е`).replace(/\u0301/g,``);if(t===`en`)for(let[e,t]of ic)n=n.replace(e,t);return n=n.replace(/[.,!?;:„”"“()¿¡…–—\-/]/g,` `),t===`en`&&(n=n.replace(/'/g,``),n=n.replace(/\b(a|an|the)\b/g,` `)),n.replace(/\s+/g,` `).trim()}function cc(e,t){if(e===t)return 0;let n=e.length,r=t.length;if(!n)return r;if(!r)return n;let i=Array.from({length:r+1},(e,t)=>t);for(let a=1;a<=n;a++){let n=[a];for(let o=1;o<=r;o++)n[o]=Math.min(i[o]+1,n[o-1]+1,i[o-1]+(e[a-1]===t[o-1]?0:1));i=n}return i[r]}function R(e,t,n){let r=L(e,n),i=t[0];if(!r)return{ok:!1,best:i};for(let e of t)if(L(e,n)===r)return{ok:!0,best:e};for(let e of t)if(ac(L(e,n))===ac(r))return{ok:!0,best:e,note:`Mind the Polish letters: “${e}”`};if(n===`pl`&&/[a-z]/.test(r)&&t.some(e=>/[а-я]/.test(e))){for(let e of t)if(sc(L(e,n))===sc(r))return{ok:!0,best:e,note:`Accepted. In Cyrillic: “${e}”`}}if(n===`en`)for(let e of t){let t=L(e,n),i=t.length>=12?2:+(t.length>=5);if(i&&cc(t,r)<=i)return{ok:!0,best:e,note:`Small typo — it's “${e}”`}}return{ok:!1,best:i}}function lc(e,t){let n=ac(L(e,`pl`)),r=ac(L(t,`pl`)),i=Math.max(n.length,r.length)||1;return 1-cc(n,r)/i}function uc(e){return e.replace(/[.,!?;:„”"…]/g,``).split(/\s+/).filter(Boolean)}function z(e){let t=e.slice();for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function B(e,t){return z(e).slice(0,t)}function V(e){return e[Math.floor(Math.random()*e.length)]}function dc(e,t,n,r,i=!1){let a=new Set([e[r][0].toLowerCase()]),o=[];for(let s of t)for(let t of z(s)){if(o.length>=n)return o;let s=t[r][0].toLowerCase();a.has(s)||t.id===e.id||(!i||t.emoji&&t.emoji!==e.emoji)&&(a.add(s),o.push(t))}return o}function H(e,t,n){return{kind:`mcq`,mode:n,word:e,options:z([e,...dc(e,t,3,n===`pl2en`?`en`:`pl`)])}}function el(e,t){if(!e.emoji)return null;let n=dc(e,t,3,`pl`,!0);return n.length<3?null:{kind:`image`,word:e,options:z([e,...n])}}function U(e,t){return{kind:`listen`,word:e,options:z([e,...dc(e,t,3,`pl`)])}}var tl=e=>e.pl[0].length<=22;function nl(e,t){let n=t===`pl2en`?`en`:`pl`,r=uc(e[n][0]),i=new Set(r.map(e=>e.toLowerCase())),a=[];if(n===`pl`)for(let e of r)for(let t of T.values()){let n=t.forms.findIndex(t=>t.split(` `)[0]===e.toLowerCase());if(n>=0){let e=t.forms[(n+1+Math.floor(Math.random()*5))%6].split(` `)[0];i.has(e)||a.push(e);break}}let o=z(oa.filter(t=>t.id!==e.id)).slice(0,6);for(let e of o)for(let t of uc(e[n][0])){let e=t.toLowerCase();if(!i.has(e)&&!a.includes(e)){a.push(n===`en`?t:e);break}}let s=Math.min(r.length<=3?3:4,a.length);return z([...r,...z(a).slice(0,s)])}function rl(e,t){return{kind:`build`,mode:t,s:e,bank:nl(e,t)}}function il(e,t){let n=z([0,1,2,3,4,5]);return t===0?[{kind:`conjMatch`,c:e},{kind:`conjPick`,c:e,person:n[0]},{kind:`conjPick`,c:e,person:n[1]}]:t===1?[{kind:`conjPick`,c:e,person:n[0]},{kind:`conjType`,c:e,person:n[1]},{kind:`conjType`,c:e,person:n[2]}]:n.slice(0,3).map(t=>({kind:`conjType`,c:e,person:t}))}function al(e,t){let n=[];for(let r=0;r<e.length;r+=t)n.push(e.slice(r,r+t));return n}function ol(e){let t=e.map(e=>e.slice()).filter(e=>e.length),n=[];for(;t.some(e=>e.length);)for(let e of t)e.length&&n.push(e.shift());return n}function sl(e,t,n){let r=function(e,t){return[e.words,ca(t),E]}(t,e),i=[],a=O.settings.speaking;if(n===0){t.tips.slice(0,1).forEach(e=>i.push({kind:`tip`,tip:e}));let e=al(t.words,3),n=[];e.forEach((e,t)=>{e.forEach(e=>i.push({kind:`teach`,word:e})),z(e).forEach(e=>i.push(el(e,r)??H(e,r,`pl2en`))),n.push(...e),t>0&&t%2==1&&i.push({kind:`match`,words:B(n,Math.min(5,n.length))})}),t.words.length>=4&&i.push({kind:`match`,words:B(t.words,Math.min(5,t.words.length))}),t.tips.slice(1).forEach(e=>i.push({kind:`tip`,tip:e}));let o=[...t.conj.flatMap(e=>il(e,0)),...t.fills.map((e,n)=>({kind:`fill`,fill:e,lessonId:t.id,idx:n}))],s=[...B(t.words,2).map(e=>U(e,r)),...B(t.words,2).map(e=>H(e,r,`en2pl`)),...B(t.words.filter(tl),1).map(e=>({kind:`type`,word:e}))],c=t.sentences.map((e,t)=>rl(e,t%3==2?`listen`:t%2==0?`pl2en`:`en2pl`));return i.push(...ol([o,c,s])),i.push(...t.dialogues.map(e=>({kind:`dialogue`,d:e}))),a&&t.sentences.length&&i.push({kind:`speak`,s:V(t.sentences)}),i}if(n===1){t.words.filter(e=>!so(e.id)).forEach(e=>i.push({kind:`teach`,word:e}));let e=[{kind:`match`,words:B(t.words,Math.min(5,t.words.length))},...z(t.words).map((e,t)=>t%3==0?H(e,r,`en2pl`):t%3==1?U(e,r):{kind:`type`,word:e})],n=[...t.conj.flatMap(e=>il(e,1)),...t.fills.map((e,n)=>({kind:`fill`,fill:e,lessonId:t.id,idx:n}))],o=t.sentences.map((e,t)=>t%3==2?{kind:`typeSentence`,mode:`en2pl`,s:e}:rl(e,t%2?`listen`:`en2pl`));return i.push(...ol([e,o,n])),i.push(...t.dialogues.map(e=>({kind:`dialogue`,d:e}))),a&&t.sentences.length&&i.push({kind:`speak`,s:V(t.sentences)}),i}let o=z(t.words).map((e,t)=>t%2?{kind:`listenType`,word:e}:{kind:`type`,word:e}),s=[...t.conj.flatMap(e=>il(e,2)),...t.fills.map((e,n)=>({kind:`fill`,fill:e,lessonId:t.id,idx:n}))],c=t.sentences.map((e,t)=>({kind:`typeSentence`,mode:t%2?`dictation`:`en2pl`,s:e}));return i.push(...ol([o,c,s])),a&&t.sentences.length&&i.push({kind:`speak`,s:V(t.sentences)}),i}function cl(e){let t=ca(e),n=[t,E],r=e.lessons.flatMap(e=>e.sentences),i=e.lessons.flatMap(e=>e.fills.map((t,n)=>({kind:`fill`,fill:t,lessonId:e.id,idx:n}))),a=e.lessons.flatMap(e=>e.conj);return z([...B(t,3).map(e=>H(e,n,`en2pl`)),...B(t,2).map(e=>U(e,n)),...B(t.filter(tl),3).map(e=>({kind:`type`,word:e})),...B(r,2).map(e=>rl(e,`en2pl`)),...B(r,1).map(e=>rl(e,`listen`)),...B(r,1).map(e=>({kind:`typeSentence`,mode:`en2pl`,s:e})),...B(i,3),...B(a,2).map(e=>({kind:`conjType`,c:e,person:Math.floor(Math.random()*6)}))])}function ll(e,t=16){let n=e.slice(0,t),r=[],i=[];for(let e of n){let t=so(e)?.box??0;if(e.startsWith(`w:`)){let n=w.get(e);if(!n)continue;i.push(n);let a=[ca(n.unit),E];t<=1?r.push(Math.random()<.5?U(n,a):el(n,a)??H(n,a,`pl2en`)):t<=3?r.push(Math.random()<.5?H(n,a,`en2pl`):U(n,a)):r.push(Math.random()<.5||!tl(n)?{kind:`listenType`,word:n}:{kind:`type`,word:n})}else if(e.startsWith(`s:`)){let n=ra.get(e);if(!n)continue;r.push(t<=2?rl(n,Math.random()<.5?`en2pl`:`listen`):{kind:`typeSentence`,mode:Math.random()<.5?`en2pl`:`dictation`,s:n})}else if(e.startsWith(`f:`)){let t=ia.get(e);t&&r.push({kind:`fill`,fill:t.fill,lessonId:t.lesson.id,idx:t.idx})}else if(e.startsWith(`c:`)){let n=T.get(e);n&&r.push({kind:t<=1?`conjPick`:`conjType`,c:n,person:Math.floor(Math.random()*6)})}}let a=z(r);return i.length>=4&&a.unshift({kind:`match`,words:B(i,Math.min(5,i.length))}),a}function ul(e){let t=[];for(let n of e){let r=[e,E];t.push(V([H(n,r,`en2pl`),U(n,r),{kind:`type`,word:n}]))}return z(t)}function dl(e){return C.find(t=>t.n===e)}var eu=x.personsShort;function W(e,t={}){let n=F(`span`,{class:`speakers`}),r=F(`button`,{class:`speak-btn`+(t.big?` big`:``),title:`Listen`,onclick:t=>{t.stopPropagation(),r.classList.add(`playing`),M(e).then(()=>r.classList.remove(`playing`))}},`🔊`);return n.append(r),t.slow!==!1&&t.big&&n.append(F(`button`,{class:`speak-btn slow`,title:`Listen slowly`,onclick:t=>{t.stopPropagation(),M(e,!0)}},`🐢`)),n}function tu(e){let t=F(`span`,{class:`hinted`});return e.split(/(\s+)/).forEach(e=>{if(/^\s+$/.test(e))return t.append(e);let n=function(e){let t=e.replace(/[?.!…,„”"():;«»]/g,``).toLowerCase();return ua.get(t)}(e);if(!n)return t.append(F(`span`,{class:`tok`},e));let r=F(`span`,{class:`tok has-hint`,tabindex:`0`},e,F(`span`,{class:`hint`},n));r.addEventListener(`click`,e=>{e.stopPropagation(),r.classList.toggle(`open`)}),t.append(r)}),t}function G(e,t){return F(`div`,{class:`ex-title`},F(`h2`,null,e),t?F(`p`,{class:`ex-sub`},t):null)}function K(e,t){return F(`div`,{class:`mascot-row`},F(`div`,{class:`mascot`},x.mascot),F(`div`,{class:`bubble`},t?W(t):null,e))}function q(e){O.settings.autoplay&&setTimeout(()=>M(e),250)}var nu=x.keys,ru=!1;function iu(e,t,n=!1){let r=n?F(`textarea`,{class:`answer-input`,rows:2,placeholder:t,spellcheck:!1,autocapitalize:`off`}):F(`input`,{class:`answer-input`,placeholder:t,spellcheck:!1,autocomplete:`off`,autocapitalize:`off`});r.addEventListener(`input`,()=>e.setReady(r.value.trim().length>0)),r.addEventListener(`keydown`,t=>{t.key===`Enter`&&(t.preventDefault(),t.stopPropagation(),r.value.trim()&&e.submit())});let i=F(`div`,{class:`pl-keys`},nu.map(t=>F(`button`,{class:`pl-key`,tabindex:`-1`,onmousedown:e=>e.preventDefault(),onclick:()=>{let n=r.selectionStart??r.value.length,i=r.selectionEnd??n;r.value=r.value.slice(0,n)+t+r.value.slice(i),r.selectionStart=r.selectionEnd=n+1,r.focus(),e.setReady(!0)}},t)));if(b===`ru`){i.classList.add(`cyr`),i.style.display=ru?``:`none`;let e=F(`button`,{class:`kb-toggle`,tabindex:`-1`,onmousedown:e=>e.preventDefault(),onclick:()=>{ru=i.style.display===`none`,i.style.display=ru?``:`none`,e.textContent=ru?`⌨ Hide АБВ`:`⌨ АБВ keyboard`}},ru?`⌨ Hide АБВ`:`⌨ АБВ keyboard`);return{input:r,el:F(`div`,{class:`input-wrap`},r,F(`div`,{class:`kb-row`},e,F(`span`,{class:`small muted`},`Latin letters work too: privet = привет`)),i)}}return{input:r,el:F(`div`,{class:`input-wrap`},r,i)}}function au(e,t,n,r=`choices`){let i=-1,a=e.map((e,n)=>F(`button`,{class:`choice`,onclick:()=>o(n)},F(`span`,{class:`kbd`},String(n+1)),...t(e,n)));function o(t){i=t,a.forEach((e,n)=>e.classList.toggle(`selected`,n===t)),P(`tap`),n(e[t],t)}return{el:F(`div`,{class:r},a),get selected(){return i},select:o,mark(e){a.forEach((t,n)=>{t.disabled=!0,n===e?t.classList.add(`right`):n===i&&t.classList.add(`wrong`)})},onKey(t){let n=Number(t.key);return n>=1&&n<=e.length&&(o(n-1),!0)}}}function ou(e,t){return[{id:e.id,ok:t}]}function su(e){let t=e.pl[0].toLowerCase().replace(/[?.!…]/g,``);if(!(t.length<3))return oa.find(e=>e.pl[0].toLowerCase().includes(t))}function cu(e,t){switch(e.kind){case`tip`:return{mode:`info`,el:F(`div`,{class:`ex tip-card`},F(`div`,{class:`tip-badge`},`💡 Grammar spotlight`),F(`h2`,null,e.tip.title),F(`div`,{class:`tip-body`,html:e.tip.html})),check:()=>({correct:!0,items:[]})};case`teach`:{let t=e.word,n=su(t);return q(t.pl[0]),{mode:`info`,el:F(`div`,{class:`ex teach`},F(`div`,{class:`new-badge`},`✨ New word`),F(`div`,{class:`teach-card`},t.emoji?F(`div`,{class:`teach-emoji`},t.emoji):null,F(`div`,{class:`teach-pl`},t.pl[0],W(t.pl[0],{big:!0})),t.pl.length>1?F(`div`,{class:`teach-alt`},`also: `+t.pl.slice(1).join(`, `)):null,F(`div`,{class:`teach-en`},t.en[0]),t.en.length>1?F(`div`,{class:`teach-alt`},t.en.slice(1,3).join(` · `)):null,t.note?F(`div`,{class:`teach-note`},`ℹ️ `+t.note):null,n?F(`div`,{class:`teach-example`},F(`div`,null,W(n.pl[0]),` `,tu(n.pl[0])),F(`div`,{class:`muted`},n.en[0])):null),F(`p`,{class:`muted center small`},`🗣️ Say it out loud — producing the sound helps memory.`)),check:()=>({correct:!0,items:[]})}}case`mcq`:{let n=e.word,r=e.mode===`pl2en`;r&&q(n.pl[0]);let i=au(e.options,e=>[F(`span`,null,r?e.en[0]:e.pl[0])],e=>{t.setReady(!0),r||M(e.pl[0])});return{mode:`graded`,el:F(`div`,{class:`ex`},G(r?`What does this mean?`:`How do you say “${n.en[0]}”?`),r?K(tu(n.pl[0]),n.pl[0]):K(n.emoji?`${n.emoji}  ${n.en[0]}`:n.en[0]),i.el),onKey:e=>i.onKey(e),check:()=>{let t=e.options[i.selected].id===n.id;return i.mark(e.options.indexOf(n)),{correct:t,answer:`${n.pl[0]} = ${n.en[0]}`,answerAudio:n.pl[0],items:ou(n,t)}}}}case`image`:{let n=e.word,r=au(e.options,e=>[F(`span`,{class:`img-emoji`},e.emoji??`❔`),F(`span`,{class:`img-label`},e.pl[0])],e=>{t.setReady(!0),M(e.pl[0])},`choices images`);return{mode:`graded`,el:F(`div`,{class:`ex`},G(`Which one is “${n.en[0]}”?`),r.el),onKey:e=>r.onKey(e),check:()=>{let t=e.options[r.selected].id===n.id;return r.mark(e.options.indexOf(n)),{correct:t,answer:`${n.pl[0]} = ${n.en[0]}`,answerAudio:n.pl[0],items:ou(n,t)}}}}case`listen`:{let n=e.word;q(n.pl[0]);let r=au(e.options,e=>[F(`span`,null,e.pl[0])],()=>t.setReady(!0));return{mode:`graded`,el:F(`div`,{class:`ex`},G(`What do you hear?`),F(`div`,{class:`center big-speaker`},W(n.pl[0],{big:!0})),r.el),onKey:e=>r.onKey(e),check:()=>{let t=e.options[r.selected].id===n.id;return r.mark(e.options.indexOf(n)),{correct:t,answer:`${n.pl[0]} = ${n.en[0]}`,answerAudio:n.pl[0],items:ou(n,t)}}}}case`listenType`:{let n=e.word;q(n.pl[0]);let r=iu(t,`Type in ${x.name}…`);return{mode:`graded`,el:F(`div`,{class:`ex`},G(`Type what you hear`),F(`div`,{class:`center big-speaker`},W(n.pl[0],{big:!0})),r.el),focus:()=>r.input.focus(),check:()=>{let e=R(r.input.value,n.pl,`pl`);return r.input.disabled=!0,{correct:e.ok,note:e.note,answer:`${n.pl[0]} = ${n.en[0]}`,answerAudio:n.pl[0],items:ou(n,e.ok)}}}}case`type`:{let n=e.word,r=iu(t,`Type in ${x.name}…`);return{mode:`graded`,el:F(`div`,{class:`ex`},G(`Write this in ${x.name}`),K(n.emoji?`${n.emoji}  ${n.en[0]}`:n.en[0]),r.el),focus:()=>r.input.focus(),check:()=>{let e=R(r.input.value,n.pl,`pl`);return r.input.disabled=!0,{correct:e.ok,note:e.note,answer:n.pl[0],answerAudio:n.pl[0],items:ou(n,e.ok)}}}}case`match`:return uu(e.words.map(e=>({id:e.id,left:e.pl[0],right:e.en[0]})),t,`Tap the matching pairs`);case`conjMatch`:return uu(e.c.forms.map((t,n)=>({id:D(e.c),left:eu[n],right:t,speakRight:!0})),t,`Match the forms of “${e.c.verb}” (${e.c.en})`,!0);case`conjPick`:{let n=e.c,r=n.forms[e.person],i=z([r,...z(n.forms.filter(e=>e!==r)).slice(0,3)]),a=au(i,e=>[F(`span`,null,e)],e=>{t.setReady(!0),M(e)});return{mode:`graded`,el:F(`div`,{class:`ex`},G(`Choose the right form`,`${n.verb} — ${n.en}`),F(`div`,{class:`conj-prompt`},F(`span`,{class:`pron`},eu[e.person]),F(`span`,{class:`blank`},`____`)),a.el),onKey:e=>a.onKey(e),check:()=>{let t=i[a.selected]===r;return a.mark(i.indexOf(r)),{correct:t,answer:`${eu[e.person]} ${r}`,answerAudio:r,explain:lu(n),items:[{id:D(n),ok:t}]}}}}case`conjType`:{let n=e.c,r=n.forms[e.person],i=iu(t,`Type the verb form…`);return{mode:`graded`,el:F(`div`,{class:`ex`},G(`Conjugate the verb`,`${n.verb} — ${n.en}`),F(`div`,{class:`conj-prompt`},F(`span`,{class:`pron`},eu[e.person]),F(`span`,{class:`blank`},`____`),F(`span`,{class:`muted`},` (${n.verb})`)),i.el),focus:()=>i.input.focus(),check:()=>{let t=R(i.input.value,[r],`pl`);return t.ok||(t=R(L(i.input.value,`pl`).replace(/^(ja|ty|on|ona|ono|my|wy|oni|one|я|ты|он|она|оно|мы|вы|они)\s+/,``),[r,r.replace(` się`,``)],`pl`)),i.input.disabled=!0,{correct:t.ok,note:t.note,answer:`${eu[e.person]} ${r}`,answerAudio:r,explain:lu(n),items:[{id:D(n),ok:t.ok}]}}}}case`fill`:{let n=e.fill,[r,i]=n.text.split(`___`),a=F(`span`,{class:`fill-blank`},`\xA0`),o=z(n.options),s=au(o,e=>[F(`span`,null,e)],e=>{a.textContent=e,a.classList.add(`filled`),t.setReady(!0)}),c=n.text.replace(`___`,n.answer).replace(/\s*\([^)]*\)\s*$/,``);return{mode:`graded`,el:F(`div`,{class:`ex`},G(`Fill in the blank`),F(`div`,{class:`fill-sentence`},r,a,i??``),n.en?F(`p`,{class:`muted center`},`💬 `+n.en):null,s.el),onKey:e=>s.onKey(e),check:()=>{let t=o[s.selected]===n.answer;return s.mark(o.indexOf(n.answer)),{correct:t,answer:c,answerAudio:c,items:[{id:sa(e.lessonId,e.idx),ok:t}]}}}}case`build`:return du(e.s,e.mode,e.bank,t);case`typeSentence`:{let n=e.s,r=e.mode===`dictation`;r&&q(n.pl[0]);let i=iu(t,`Type in ${x.name}…`,!0);return{mode:`graded`,el:F(`div`,{class:`ex`},G(r?`Type what you hear`:`Translate into ${x.name}`),r?F(`div`,{class:`center big-speaker`},W(n.pl[0],{big:!0})):K(n.en[0]),i.el),focus:()=>i.input.focus(),check:()=>{let e=R(i.input.value,n.pl,`pl`);return i.input.disabled=!0,{correct:e.ok,note:e.note,answer:n.pl[0],answerAudio:n.pl[0],explain:r?n.en[0]:void 0,items:[{id:n.id,ok:e.ok}]}}}}case`dialogue`:return ed(e,t);case`speak`:return td(e.s,t);case`story`:{let t=e.story,n=t.lines.map(e=>{let t=F(`div`,{class:`story-en`},e.en);return F(`div`,{class:`story-line`,onclick:()=>t.classList.toggle(`show`)},W(e.pl),F(`div`,null,tu(e.pl),t))}),r=!1,i=F(`button`,{class:`btn secondary small`,onclick:async()=>{if(!r){r=!0;for(let[e,r]of t.lines.entries())n[e].classList.add(`reading`),await M(r.pl),n[e].classList.remove(`reading`);r=!1}}},`▶ Read it to me`);return{mode:`info`,el:F(`div`,{class:`ex story`},F(`div`,{class:`tip-badge`},`📖 Story`),F(`h2`,null,t.title),F(`p`,{class:`muted small`},`Read slowly. Tap a line to see its translation, tap a word for a hint. Try to understand first, then check.`),i,F(`div`,{class:`story-lines`},n)),check:()=>({correct:!0,items:[]})}}case`truefalse`:{let n=e.story.checks[e.idx],r=au([!0,!1],e=>[F(`span`,null,e?`✅ Prawda (true)`:`❌ Fałsz (false)`)],()=>t.setReady(!0),`choices two`);return{mode:`graded`,el:F(`div`,{class:`ex`},G(`Prawda czy fałsz?`,`About “${e.story.title}”`),K(tu(n.pl),n.pl),r.el),onKey:e=>r.onKey(e),check:()=>{let e=r.selected===0===n.answer;return r.mark(+!n.answer),{correct:e,answer:`${n.answer?`Prawda`:`Fałsz`} — “${n.en}”`,items:[]}}}}}}function lu(e){return`${e.verb}: ${e.forms.map((e,t)=>`${eu[t].split(` `)[0]} ${e}`).join(` · `)}`}function uu(e,t,n,r=!1){let i=new Set,a=-1,o=-1,s=0,c=z(e.map((e,t)=>t)),l=z(e.map((e,t)=>t)),u=[],d=[];function f(){if(a<0||o<0)return;let n=u[a],r=d[o];a===o||e[a].right===e[o].right?(P(`pop`),[n,r].forEach(e=>{e.classList.remove(`selected`),e.classList.add(`matched`),e.disabled=!0}),++s===e.length&&(P(`right`),t.setReady(!0))):(P(`wrong`),i.add(a),[n,r].forEach(e=>{e.classList.add(`shake`,`wrong`),setTimeout(()=>e.classList.remove(`shake`,`wrong`,`selected`),450)})),a=o=-1}return e.forEach((e,t)=>{u[t]=F(`button`,{class:`choice match-btn`,onclick:()=>{a=t,u.forEach((e,n)=>e.classList.toggle(`selected`,n===t)),r||M(e.left),f()}},e.left),d[t]=F(`button`,{class:`choice match-btn`,onclick:()=>{o=t,d.forEach((e,n)=>e.classList.toggle(`selected`,n===t)),r&&M(e.right),f()}},e.right)}),{mode:`self`,el:F(`div`,{class:`ex`},G(n),F(`div`,{class:`match-grid`},F(`div`,{class:`match-col`},l.map(e=>u[e])),F(`div`,{class:`match-col`},c.map(e=>d[e])))),check:()=>{let t=new Set,n=[];return e.forEach((e,r)=>{let a=!i.has(r);t.has(e.id)?a||n.forEach(t=>t.id===e.id&&(t.ok=!1)):(t.add(e.id),n.push({id:e.id,ok:a}))}),{correct:i.size===0,items:n}}}}function du(e,t,n,r){let i=t===`pl2en`?`en`:`pl`,a=F(`div`,{class:`build-answer`}),o=F(`div`,{class:`build-bank`}),s=[],c=n.map((e,t)=>{let n=F(`button`,{class:`chip`},e);return n.addEventListener(`click`,()=>{if(n.disabled)return;let r=s.indexOf(t);P(`tap`),r>=0?s.splice(r,1):(s.push(t),i===`pl`&&M(e)),u()}),n}),l=n.map(e=>F(`span`,{class:`chip ghost`},e));function u(){a.replaceChildren(...s.map(e=>c[e])),o.replaceChildren(...n.map((e,t)=>s.includes(t)?l[t]:c[t])),r.setReady(s.length>0)}u(),t!==`en2pl`&&q(e.pl[0]);let d=t===`pl2en`?K(tu(e.pl[0]),e.pl[0]):t===`en2pl`?K(e.en[0]):F(`div`,{class:`center big-speaker`},W(e.pl[0],{big:!0}));return{mode:`graded`,el:F(`div`,{class:`ex`},G(t===`listen`?`Tap what you hear`:t===`pl2en`?`Translate into English`:`Translate into ${x.name}`),d,a,o),onKey:e=>e.key===`Backspace`&&s.length?(s.pop(),u(),!0):!1,check:()=>{let r=R(s.map(e=>n[e]).join(` `),e[i],i);return c.forEach(e=>e.disabled=!0),{correct:r.ok,note:r.note,answer:e[i][0],answerAudio:e.pl[0],explain:t===`listen`?e.en[0]:void 0,items:[{id:e.id,ok:r.ok}]}}}}function ed(e,t){let n=e.d,r=0,i=F(`div`,{class:`chat`}),a=F(`div`,{class:`chat-options`}),o=[...new Set(n.lines.map(e=>e.who))],s=e=>e===`Ty`?`🧑`:[`👩`,`👨`,`🧑‍🦱`,`👵`][o.indexOf(e)%4];function c(e){let t=e.who===`Ty`,n=F(`div`,{class:`bubble-en`},e.en),r=F(`div`,{class:`chat-row`+(t?` me`:``)},F(`div`,{class:`chat-avatar`},s(e.who)),F(`div`,{class:`chat-bubble`,onclick:()=>n.classList.toggle(`show`)},F(`div`,{class:`chat-who`},t?`You`:e.who),F(`div`,null,W(e.pl),` `,e.pl),n));i.append(r),r.scrollIntoView({block:`nearest`,behavior:`smooth`})}async function l(e){if(e>=n.lines.length){a.replaceChildren(F(`div`,{class:`muted center`},`🎉 Conversation complete! Tap any bubble to see its translation.`)),t.setReady(!0);return}let i=n.lines[e];if(!i.wrong)return c(i),await M(i.pl),l(e+1);let o=z([i.pl,...i.wrong]);a.replaceChildren(F(`div`,{class:`muted small`},`Your turn — choose what to say:`),...o.map(t=>F(`button`,{class:`choice`,onclick:async n=>{let o=n.currentTarget;t===i.pl?(P(`right`),a.replaceChildren(),c(i),await M(i.pl),l(e+1)):(r++,P(`wrong`),o.classList.add(`shake`,`wrong`),o.disabled=!0,o.append(F(`span`,{class:`hint-inline`},` — not quite`)))}},t)))}return setTimeout(()=>l(0),200),{mode:`self`,el:F(`div`,{class:`ex`},G(`Conversation`,n.title),i,a),check:()=>({correct:r===0,items:[]})}}function td(e,t){let n=e.pl[0],r=e.en[0],i={correct:!0,items:[],skipped:!0},a=F(`div`,{class:`speak-status muted`}),o=ss(),s=F(`button`,{class:`mic-btn`,onclick:async()=>{if(o){s.classList.add(`listening`),a.textContent=`Listening… speak now 🎙️`;try{let e=await cs();if(s.classList.remove(`listening`),!e.length){a.textContent=`I didn’t catch that. Try again!`;return}Math.max(...e.map(e=>lc(e,n)))>=.75?(P(`right`),a.innerHTML=`✅ Great pronunciation! I heard: “${e[0]}”`,i={correct:!0,items:[]},t.setReady(!0)):(P(`wrong`),a.innerHTML=`I heard: “${e[0]}”. Listen again (🐢 helps) and retry.`)}catch(e){s.classList.remove(`listening`),a.textContent=`Microphone problem: `+e.message+`. You can skip this one.`}}}},`🎤`),c=F(`button`,{class:`btn ghost small`,onclick:()=>{i={correct:!0,items:[],skipped:!0},t.setReady(!0),t.submit()}},o?`Can’t speak now`:`I said it out loud ✓`);return q(n),{mode:`self`,el:F(`div`,{class:`ex`},G(`Speak this sentence`,o?`Listen, then tap the microphone and say it.`:`Your browser can’t check speech — listen and repeat aloud (shadowing).`),K(tu(n),n),F(`p`,{class:`muted center`},r),o?F(`div`,{class:`center`},s):null,a,F(`div`,{class:`center`},c)),check:()=>i}}function J(e){return O.lessons[e]??{level:0,best:0}}function nd(e){return!!O.units[e.n]?.passed}function rd(e){if(O.settings.unlockAll||e.n===C[0].n)return!0;let t=C[C.indexOf(e)-1];return!!t&&nd(t)}function id(e,t){if(!rd(e))return!1;if(O.settings.unlockAll)return!0;let n=e.lessons.indexOf(t);return n===0||J(e.lessons[n-1].id).level>=1}function ad(e){return rd(e)&&(O.settings.unlockAll||e.lessons.every(e=>J(e.id).level>=1))}function od(){for(let e of C){if(!rd(e))return null;for(let t of e.lessons)if(J(t.id).level<1)return{unit:e,kind:`lesson`,lesson:t};if(e.story&&!O.stories[e.n])return{unit:e,kind:`story`};if(!nd(e))return{unit:e,kind:`checkpoint`}}return null}function sd(e){let t=e.lessons.length+ +!!e.story+1;return(e.lessons.filter(e=>J(e.id).level>=1).length+(e.story&&O.stories[e.n]?1:0)+ +!!nd(e))/t}var cd=[`zero`,`jeden`,`dwa`,`trzy`,`cztery`,`pięć`,`sześć`,`siedem`,`osiem`,`dziewięć`,`dziesięć`,`jedenaście`,`dwanaście`,`trzynaście`,`czternaście`,`piętnaście`,`szesnaście`,`siedemnaście`,`osiemnaście`,`dziewiętnaście`],ld=[``,``,`dwadzieścia`,`trzydzieści`,`czterdzieści`,`pięćdziesiąt`,`sześćdziesiąt`,`siedemdziesiąt`,`osiemdziesiąt`,`dziewięćdziesiąt`],ud=[``,`sto`,`dwieście`,`trzysta`,`czterysta`,`pięćset`,`sześćset`,`siedemset`,`osiemset`,`dziewięćset`];function dd(e){let t=[],n=Math.floor(e/100),r=e%100;return n&&t.push(ud[n]),r>=20?(t.push(ld[Math.floor(r/10)]),r%10&&t.push(cd[r%10])):(r>0||!t.length)&&t.push(cd[r]),t.join(` `)}function ef(e,t,n,r){if(e===1)return t;let i=e%10,a=e%100;return i>=2&&i<=4&&!(a>=12&&a<=14)?n:r}function tf(e){if(e===1e6)return`milion`;if(e<1e3)return dd(e);let t=Math.floor(e/1e3),n=e%1e3,r=t===1?`tysiąc`:`${dd(t)} ${ef(t,`tysiąc`,`tysiące`,`tysięcy`)}`;return n?`${r} ${dd(n)}`:r}var nf=[``,`pierwsza`,`druga`,`trzecia`,`czwarta`,`piąta`,`szósta`,`siódma`,`ósma`,`dziewiąta`,`dziesiąta`,`jedenasta`,`dwunasta`,`trzynasta`,`czternasta`,`piętnasta`,`szesnasta`,`siedemnasta`,`osiemnasta`,`dziewiętnasta`,`dwudziesta`,`dwudziesta pierwsza`,`dwudziesta druga`,`dwudziesta trzecia`],rf=[``,`pierwszej`,`drugiej`,`trzeciej`,`czwartej`,`piątej`,`szóstej`,`siódmej`,`ósmej`,`dziewiątej`,`dziesiątej`,`jedenastej`,`dwunastej`];function af(e){let t=e%12;return t===0?12:t}function of(e,t){let n=(e%12+t/60)*30,r=t*6,i=Array.from({length:12},(e,t)=>{let n=t*30*Math.PI/180;return`<line x1="${50+38*Math.sin(n)}" y1="${50-38*Math.cos(n)}" x2="${50+43*Math.sin(n)}" y2="${50-43*Math.cos(n)}" stroke="currentColor" stroke-width="${t%3?1.5:3}" stroke-linecap="round"/>`}).join(``),a=F(`div`,{class:`clock`});return a.innerHTML=`<svg viewBox="0 0 100 100" width="180" height="180"><circle cx="50" cy="50" r="47" fill="var(--card)" stroke="currentColor" stroke-width="3"/>${i}
    <line x1="50" y1="50" x2="${50+24*Math.sin(n*Math.PI/180)}" y2="${50-24*Math.cos(n*Math.PI/180)}" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
    <line x1="50" y1="50" x2="${50+36*Math.sin(r*Math.PI/180)}" y2="${50-36*Math.cos(r*Math.PI/180)}" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
    <circle cx="50" cy="50" r="3.5" fill="var(--accent)"/></svg>`,a}var sf=[`ноль`,`один`,`два`,`три`,`четыре`,`пять`,`шесть`,`семь`,`восемь`,`девять`,`десять`,`одиннадцать`,`двенадцать`,`тринадцать`,`четырнадцать`,`пятнадцать`,`шестнадцать`,`семнадцать`,`восемнадцать`,`девятнадцать`],cf=[``,``,`двадцать`,`тридцать`,`сорок`,`пятьдесят`,`шестьдесят`,`семьдесят`,`восемьдесят`,`девяносто`],lf=[``,`сто`,`двести`,`триста`,`четыреста`,`пятьсот`,`шестьсот`,`семьсот`,`восемьсот`,`девятьсот`];function uf(e,t,n,r){let i=e%10,a=e%100;return i===1&&a!==11?t:i>=2&&i<=4&&!(a>=12&&a<=14)?n:r}function df(e,t=!1){let n=[],r=Math.floor(e/100),i=e%100;if(r&&n.push(lf[r]),i>=20?(n.push(cf[Math.floor(i/10)]),i%10&&n.push(sf[i%10])):(i>0||!n.length)&&n.push(sf[i]),t){let e=n.length-1;n[e]===`один`&&(n[e]=`одна`),n[e]===`два`&&(n[e]=`две`)}return n.join(` `)}function ep(e){if(e===1e6)return`миллион`;if(e<1e3)return df(e);let t=Math.floor(e/1e3),n=e%1e3,r=t===1?`тысяча`:`${df(t,!0)} ${uf(t,`тысяча`,`тысячи`,`тысяч`)}`;return n?`${r} ${df(n)}`:r}var tp=[``,`первого`,`второго`,`третьего`,`четвёртого`,`пятого`,`шестого`,`седьмого`,`восьмого`,`девятого`,`десятого`,`одиннадцатого`,`двенадцатого`];function np(e){return e===1?`час`:`${ep(e)} ${uf(e,`час`,`часа`,`часов`)}`}function rp(e,t){let n=af(e),r=af(e+1);return t===0?np(n):t===15?`четверть ${tp[r]}`:t===30?`половина ${tp[r]}`:t===45?`без четверти ${r===1?`час`:ep(r)}`:null}var ip=[[`А а`,`мама`,`like a in “father”`],[`Б б`,`банан`,``],[`В в`,`вода`,`v, as in “very”`],[`Г г`,`город`,`always hard, as in “go”`],[`Д д`,`дом`,``],[`Е е`,`еда`,`“ye” as in “yes”`],[`Ё ё`,`ёлка`,`“yo” as in “yogurt”; always stressed`],[`Ж ж`,`журнал`,`like s in “pleasure”`],[`З з`,`зима`,`z`],[`И и`,`идея`,`like ee in “see”`],[`Й й`,`чай`,`short y, as in “boy”`],[`К к`,`кот`,``],[`Л л`,`лампа`,``],[`М м`,`молоко`,``],[`Н н`,`нос`,`n (not h!)`],[`О о`,`окно`,`o when stressed, a when not`],[`П п`,`папа`,``],[`Р р`,`рыба`,`rolled r (not p!)`],[`С с`,`сок`,`s (not k!)`],[`Т т`,`такси`,``],[`У у`,`утро`,`like oo in “book”`],[`Ф ф`,`фото`,``],[`Х х`,`хлеб`,`like ch in “loch”`],[`Ц ц`,`цирк`,`“ts” as in “cats”`],[`Ч ч`,`чай`,`like ch in “church”`],[`Ш ш`,`шапка`,`hard “sh”`],[`Щ щ`,`борщ`,`long soft “sh”`],[`Ъ ъ`,`объект`,`hard sign: a tiny pause`],[`Ы ы`,`сыр`,`“i” with the tongue pulled back`],[`Ь ь`,`мать`,`soft sign: softens the consonant before it`],[`Э э`,`это`,`like e in “bet”`],[`Ю ю`,`юбка`,`“yu” as in “you”`],[`Я я`,`яблоко`,`“ya” as in “yard”`]],ap=[[`В в`,`вино`,`looks like B, sounds V`],[`Н н`,`нет`,`looks like H, sounds N`],[`Р р`,`рот`,`looks like P, sounds R`],[`С с`,`сон`,`looks like C, sounds S`],[`У у`,`ум`,`looks like y, sounds OO`],[`Х х`,`хор`,`looks like X, sounds like “loch”`],[`Е е`,`нет`,`looks like E, sounds YE`]],op=[[`был`,`бил`],[`мыло`,`мило`],[`брат`,`брать`],[`угол`,`уголь`],[`полка`,`полька`],[`шест`,`шесть`],[`лук`,`люк`],[`рад`,`ряд`],[`нос`,`нёс`],[`дочка`,`точка`],[`жар`,`шар`],[`ваш`,`наш`],[`суп`,`зуб`],[`мал`,`мял`],[`дом`,`дым`]],Y=b===`ru`,sp=e=>Y?ep(e):tf(e),cp=(e,t)=>Y?function(e,t){return t===0?np(e):`${ep(e)} ${t<10?`ноль `+sf[t]:ep(t)}`}(e,t):function(e,t){let n=nf[e===0?12:e];return t===0?n:`${n} ${t<10?`zero `+cd[t]:tf(t)}`}(e,t),lp=(e,t)=>Y?rp(e,t):function(e,t){let n=af(e),r=af(e+1);return t===0?nf[n]:t===15?`kwadrans po ${rf[n]}`:t===30?`wpół do ${rf[r]}`:t===45?`za kwadrans ${nf[r]}`:null}(e,t),up=Y?`Сейчас `:`Jest `,X={alphabet:{icon:`🔤`,name:`Alphabet & sounds`,desc:`Hear every ${x.name} letter and train your ear on tricky sound pairs.`},numbers:{icon:`🔢`,name:`Number trainer 0–100`,desc:`Listen and type, or read and choose. Unlimited practice.`},bignumbers:{icon:`💯`,name:`Big numbers`,desc:`Hundreds, thousands, prices and years up to a million.`},clock:{icon:`🕰️`,name:`Clock trainer`,desc:Y?`Который час? Read clocks the everyday and the official way.`:`Która jest godzina? Read clocks in official and informal Polish.`},conjugation:{icon:`🧩`,name:`Conjugation gym`,desc:`Fill in whole verb tables. Every verb from the course.`}};function dp(e,t){let n=X[t],r=F(`div`,{class:`tool-body`});e.replaceChildren(F(`div`,{class:`page`},F(`a`,{class:`back`,href:`#tools`},`← All tools`),F(`h1`,null,`${n.icon} ${n.name}`),F(`p`,{class:`muted`},n.desc),r)),t===`alphabet`?im(r):t===`numbers`?om(r,100):t===`bignumbers`?om(r,1e6):t===`clock`?sm(r):cm(r)}function em(){let e=0,t=0,n=F(`div`,{class:`tool-score`}),r=()=>n.textContent=t?`✅ ${e} / ${t}`:`Score: —`;return r(),{el:n,add(n){t++,n&&e++,r(),n&&e%5==0&&(j(2),I(`+2 XP — keep going!`))}}}var tm=[[`A a`,`autobus`,`like a in “father”`],[`Ą ą`,`wąsy`,`nasal “on”`],[`B b`,`banan`,``],[`C c`,`cytryna`,`“ts” as in “cats”`],[`Ć ć`,`ćwiczenie`,`soft “ch” (= ci)`],[`D d`,`dom`,``],[`E e`,`ekran`,`like e in “bed”`],[`Ę ę`,`męski`,`nasal “en”`],[`F f`,`film`,``],[`G g`,`grupa`,`always hard, as in “go”`],[`H h`,`herbata`,`like ch in “loch” (= ch)`],[`I i`,`imię`,`like ee in “see”`],[`J j`,`jajko`,`like y in “yes”`],[`K k`,`kawa`,``],[`L l`,`lampa`,``],[`Ł ł`,`łatwy`,`like w in “water”`],[`M m`,`mama`,``],[`N n`,`noc`,``],[`Ń ń`,`słońce`,`like ny in “canyon” (= ni)`],[`O o`,`okno`,`like o in “pot”`],[`Ó ó`,`samochód`,`same as u`],[`P p`,`plan`,``],[`R r`,`rower`,`rolled r`],[`S s`,`sens`,``],[`Ś ś`,`śnieg`,`soft “sh” (= si)`],[`T t`,`trzy`,``],[`U u`,`ulica`,`like oo in “book”`],[`W w`,`woda`,`like v in “very”`],[`Y y`,`syn`,`like i in “bit”`],[`Z z`,`zegar`,`like z in “zoo”`],[`Ź ź`,`źle`,`soft “zh” (= zi)`],[`Ż ż`,`żona`,`like s in “pleasure” (= rz)`]],nm=[[`ch`,`chleb`,`= h`],[`cz`,`czekolada`,`like ch in “church”`],[`sz`,`szampon`,`like sh in “shop”`],[`rz`,`rzeka`,`= ż`],[`dz`,`dzwonek`,`like ds in “kids”`],[`dź`,`dziękuję`,`soft “j” (= dzi)`],[`dż`,`dżem`,`like j in “jam”`]],rm=[[`dziewięć`,`dziesięć`],[`uszy`,`uczy`],[`pisać`,`pytać`],[`sześć`,`cześć`],[`kasa`,`Kasia`],[`oko`,`okno`],[`nowy`,`nowe`],[`pić`,`bić`],[`ładny`,`łatwy`],[`jedzą`,`jadą`],[`dobry`,`dobrze`],[`pełny`,`pewny`],[`kasza`,`kasa`],[`czasem`,`czasie`],[`szyje`,`sieje`],[`może`,`morze`]];function im(e){let t=([e,t,n])=>F(`button`,{class:`letter`,onclick:()=>M(t)},F(`div`,{class:`letter-big`},e),F(`div`,{class:`letter-ex`},t),n?F(`div`,{class:`letter-tip`},n):null),n=em(),r=F(`div`,{class:`card quiz`});function i(){let[e,t]=V(Y?op:rm),a=Math.random()<.5?e:t,o=z([e,t]),s=!1;r.replaceChildren(F(`h3`,null,`Which word do you hear?`),F(`div`,{class:`center`},W(a,{big:!0})),F(`div`,{class:`choices two`},o.map(e=>F(`button`,{class:`choice`,onclick:t=>{if(s)return;s=!0;let r=e===a;P(r?`right`:`wrong`),n.add(r),t.currentTarget.classList.add(r?`right`:`wrong`),setTimeout(i,r?700:1600)}},e)))),setTimeout(()=>M(a),300)}e.append(F(`h2`,null,`Letters — tap to hear an example`),F(`div`,{class:`letters`},(Y?ip:tm).map(t)),F(`h2`,null,Y?`Look-alikes: letters that fool you`:`Letter pairs (digraphs)`),F(`div`,{class:`letters`},(Y?ap:nm).map(t)),F(`div`,{class:`card info`},F(`b`,null,`Stress rule: `),Y?`Russian stress can fall on any syllable, so learn it with each word: mo-lo-KO, GO-rod, pri-VET. An unstressed о sounds like а: молоко ≈ “malako”.`:`Polish words are almost always stressed on the second-to-last syllable: po-ZNA-je-my, KO-le-ga, u-ni-WER-sy-tet.`),F(`h2`,null,`👂 Ear training: minimal pairs`),F(`p`,{class:`muted`},Y?`Hearing hard vs soft consonants (брат/брать) and ы vs и (был/бил) is the first step to pronouncing them.`:`Hearing the difference between similar sounds (sz/ś, cz/ć, ł/w…) is the first step to pronouncing them.`),n.el,r),i()}function am(e){if(e<=100)return Math.floor(Math.random()*101);let t=Math.random();return t<.3?100*(1+Math.floor(Math.random()*9))+Math.floor(Math.random()*100):t<.6?1e3*(1+Math.floor(Math.random()*9))+(Math.random()<.5?0:Math.floor(Math.random()*1e3)):t<.9?1900+Math.floor(Math.random()*130):Math.random()<.5?1e6:1e4*(1+Math.floor(Math.random()*99))}function om(e,t){let n=em(),r=F(`div`,{class:`card quiz`}),i=`listen`,a=F(`div`,{class:`tabs`},F(`button`,{class:`tab active`,onclick:e=>o(`listen`,e)},`👂 Listen & type`),F(`button`,{class:`tab`,onclick:e=>o(`read`,e)},`👀 Read & choose`));function o(e,t){i=e,a.querySelectorAll(`.tab`).forEach(e=>e.classList.toggle(`active`,e===t.currentTarget)),s()}function s(){let e=am(t),a=sp(e);if(i===`listen`){let t=F(`input`,{class:`answer-input`,inputmode:`numeric`,placeholder:`Type the digits…`}),i=F(`div`,{class:`tool-fb`}),o=()=>{if(!t.value.trim())return;let r=Number(t.value.replace(/\s/g,``))===e;P(r?`right`:`wrong`),n.add(r),i.className=`tool-fb `+(r?`ok`:`bad`),i.textContent=`${r?`✔`:`✖`} ${e.toLocaleString(x.bcp)} = ${a}`,t.disabled=!0,setTimeout(s,r?1200:2800)};t.addEventListener(`keydown`,e=>e.key===`Enter`&&o()),r.replaceChildren(F(`h3`,null,`Which number is it?`),F(`div`,{class:`center`},W(a,{big:!0})),t,F(`button`,{class:`btn primary`,onclick:o},`Check`),i),setTimeout(()=>{M(a),t.focus()},300)}else{let i=new Set([e]);for(;i.size<4;){let n=Math.random()<.6?e+(Math.floor(Math.random()*3)+1)*(Math.random()<.5?-1:1)*(e>1e3?100:e>100?10:1):am(t);n>=0&&n<=t&&i.add(n)}let o=!1;r.replaceChildren(F(`h3`,null,`How do you say this number?`),F(`div`,{class:`big-number`},e.toLocaleString(x.bcp)),F(`div`,{class:`choices`},z([...i]).map(t=>F(`button`,{class:`choice`,onclick:r=>{if(o)return;o=!0;let i=t===e;P(i?`right`:`wrong`),n.add(i),r.currentTarget.classList.add(i?`right`:`wrong`),M(a),setTimeout(s,i?1300:2600)}},sp(t)))))}}let c=t>100?Y?F(`div`,{class:`card info`},F(`b`,null,`Remember: `),`тысяча (1000) · две/три/четыре тысячи · пять тысяч · миллион. Years: 2024 = две тысячи двадцать четыре.`):F(`div`,{class:`card info`},F(`b`,null,`Remember: `),`tysiąc (1000) · dwa/trzy/cztery tysiące · pięć tysięcy · milion. Years: 2024 = dwa tysiące dwadzieścia cztery.`):Y?F(`div`,{class:`card info`},F(`b`,null,`Pattern: `),`11–19 end in -надцать · 20, 30 end in -дцать · 40 = сорок · 50–80 end in -десят · 90 = девяносто.`):F(`div`,{class:`card info`},F(`b`,null,`Pattern: `),`11–19 end in -naście · 20, 30, 40 end in -dzieści · 50–90 end in -dziesiąt.`);e.append(a,c,n.el,r),s()}function sm(e){let t=em(),n=F(`div`,{class:`card quiz`}),r=`informal`,i=F(`div`,{class:`tabs`},F(`button`,{class:`tab active`,onclick:e=>a(`informal`,e)},Y?`🗣️ Everyday (четверть, половина)`:`🗣️ Informal (kwadrans, wpół do)`),F(`button`,{class:`tab`,onclick:e=>a(`official`,e)},`🚉 Official (timetables)`));function a(e,t){r=e,i.querySelectorAll(`.tab`).forEach(e=>e.classList.toggle(`active`,e===t.currentTarget)),c()}function o(){return r===`informal`?[1+Math.floor(Math.random()*12),V([0,15,30,45])]:[Math.floor(Math.random()*23)+1,Math.floor(Math.random()*12)*5]}let s=(e,t)=>r===`informal`?lp(e,t):cp(e,t);function c(){let[e,r]=o(),i=s(e,r),a=new Set([i]);for(;a.size<4;){let[t,n]=Math.random()<.5?[e,V([0,15,30,45])]:o();a.add(s(t,n))}let l=!1;n.replaceChildren(F(`h3`,null,Y?`Который час?`:`Która jest godzina?`),F(`div`,{class:`clock-row`},of(e,r),F(`div`,{class:`digital`},`${e}:${String(r).padStart(2,`0`)}`)),F(`div`,{class:`choices`},z([...a]).map(e=>F(`button`,{class:`choice`,onclick:r=>{if(l)return;l=!0;let a=e===i;P(a?`right`:`wrong`),t.add(a),r.currentTarget.classList.add(a?`right`:`wrong`),M(up+i),a||n.append(F(`div`,{class:`tool-fb bad`},`${up}${i}.`)),setTimeout(c,a?1500:3e3)}},up+e))))}e.append(i,Y?F(`div`,{class:`card info`},F(`b`,null,`Everyday: `),`четверть девятого (8:15) · половина девятого (8:30!) · без четверти девять (8:45). `,F(`b`,null,`Official: `),`hour + minutes — восемнадцать сорок (18:40).`):F(`div`,{class:`card info`},F(`b`,null,`Informal: `),`kwadrans po ósmej (8:15) · wpół do dziewiątej (8:30!) · za kwadrans dziewiąta (8:45). `,F(`b`,null,`Official: `),`hour + minutes — osiemnasta czterdzieści (18:40).`),t.el,n),c()}function cm(e){let t=[...T.values()],n=F(`select`,{class:`select`},t.map((e,t)=>F(`option`,{value:String(t)},`${e.verb} — ${e.en}`))),r=F(`div`,{class:`card quiz`}),i=x.persons;function a(){let e=t[Number(n.value)],o=e.forms.map(()=>F(`input`,{class:`answer-input small`,autocomplete:`off`,spellcheck:!1,autocapitalize:`off`})),s=F(`div`,{class:`tool-fb`}),c=()=>{let t=0;o.forEach((n,r)=>{let i=R(n.value,[e.forms[r],e.forms[r].replace(` się`,``)],`pl`);n.classList.toggle(`ok`,i.ok),n.classList.toggle(`bad`,!i.ok),i.ok||(n.value=`${n.value} → ${e.forms[r]}`),i.ok&&t++});let n=t===6;co(D(e),n),k(),P(n?`right`:`wrong`),n&&j(3),s.className=`tool-fb `+(n?`ok`:`bad`),s.textContent=n?`✔ Perfect table! +3 XP`:`${t}/6 correct — look at the corrections, then try again.`};o.forEach((e,t)=>e.addEventListener(`keydown`,e=>{e.key===`Enter`&&(t<5?o[t+1].focus():c())})),r.replaceChildren(F(`h3`,null,`${e.verb} `,F(`span`,{class:`muted`},`(${e.en})`)),F(`div`,{class:`conj-grid`},i.map((t,n)=>[F(`label`,null,t),o[n],F(`span`,null,W(e.forms[n]))])),F(`div`,{class:`row`},F(`button`,{class:`btn primary`,onclick:c},`Check`),F(`button`,{class:`btn ghost`,onclick:a},`Reset`),F(`button`,{class:`btn ghost`,onclick:()=>{n.value=String(Math.floor(Math.random()*t.length)),a()}},`🎲 Random verb`)),s),o[0].focus()}n.addEventListener(`change`,a),e.append(F(`div`,{class:`row`},F(`label`,null,`Verb: `),n),r),a()}var Z=e=>location.hash=e;function lm(e){let t=od(),n=lo().length,r=O.settings.dailyGoal,i=ao(),a=F(`div`,{class:`page path-page`});a.append(F(`div`,{class:`hero`},F(`div`,{class:`hero-mascot`},x.mascot),F(`div`,null,F(`h1`,null,function(){let e=new Date().getHours();return e<12?S.morning:e<18?S.day:S.evening}()),F(`p`,{class:`muted`},t?`Next up: Unit ${t.unit.n} · ${t.lesson?.title??(t.kind===`story`?`Story`:`Unit checkpoint`)}`:`You have finished the A1 path! Keep your memory fresh with reviews.`),F(`div`,{class:`goal`},F(`div`,{class:`goal-bar`},F(`div`,{class:`goal-fill`,style:{width:`${Math.min(100,i/r*100)}%`}})),F(`span`,{class:`small muted`},`Daily goal: ${i}/${r} XP`))))),n>0&&a.append(F(`button`,{class:`review-callout`,onclick:()=>Z(`#review-start`)},F(`span`,{class:`rc-icon`},`🧠`),F(`span`,null,F(`b`,null,`${n} item${n>1?`s`:``} ready for review`),F(`br`),F(`span`,{class:`small`},`Reviewing right before you forget is the fastest way to remember for good.`)),F(`span`,{class:`rc-go`},`Review →`)));for(let e of C)a.append(um(e,t));e.replaceChildren(a),setTimeout(()=>{let e=a.querySelector(`.node.current`);e&&e.getBoundingClientRect().top>window.innerHeight*.75&&e.scrollIntoView({block:`center`,behavior:`smooth`})},100)}function um(e,t){let n=rd(e),r=sd(e),i=F(`div`,{class:`unit-banner`,style:{background:e.color}},F(`div`,null,F(`div`,{class:`unit-label`},b===`ru`?`UNIT ${e.n} · урок ${e.n}`:`UNIT ${e.n} · Pan Polski lekcja ${e.n}`),F(`h2`,null,e.pl),F(`div`,{class:`unit-en`},e.en),F(`div`,{class:`unit-prog`},F(`div`,{style:{width:`${r*100}%`}}))),F(`button`,{class:`guide-btn`,onclick:()=>Z(`#guide-${e.n}`)},`📘 Guidebook`)),a=F(`div`,{class:`nodes`}),o=[];for(let n of e.lessons){let r=J(n.id);o.push({icon:n.icon,label:n.title,sub:n.goal,state:id(e,n)?r.level>=1?`done`:`open`:`locked`,level:r.level,href:`#lesson-${n.id}`,current:t?.kind===`lesson`&&t.lesson===n,kind:`lesson`})}e.story&&o.push({icon:`📖`,label:`Story: ${e.story.title}`,sub:`Read a short text and answer true/false questions`,state:ad(e)?O.stories[e.n]?`done`:`open`:`locked`,href:`#story-${e.n}`,current:t?.kind===`story`&&t.unit===e,kind:`story`}),o.push({icon:`🏆`,label:`Unit checkpoint`,sub:`Mixed test of the whole unit — score 80% to unlock the next unit`,state:function(e){return ad(e)}(e)?nd(e)?`done`:`open`:`locked`,href:`#checkpoint-${e.n}`,current:t?.kind===`checkpoint`&&t.unit===e,kind:`checkpoint`}),o.forEach((e,t)=>{let n=Math.round(Math.sin(t*.95)*70),r=e.kind===`lesson`&&e.level?`👑`.repeat(Math.min(3,e.level)):``,i=F(`div`,{class:`node-pop`},F(`b`,null,e.label),F(`div`,{class:`small`},e.sub),e.state===`locked`?F(`div`,{class:`small`},`🔒 Complete the previous step first`):F(`button`,{class:`btn white`,onclick:()=>Z(e.href)},e.state===`done`?e.kind===`lesson`?e.level>=3?`Practise again (+XP)`:`Level up → ${[``,`Practice`,`Mastery`][Math.min(2,e.level)]}`:`Do it again`:`Start`),e.kind===`lesson`&&e.state!==`locked`?F(`div`,{class:`small`},`Level ${Math.min(3,e.level??0)}/3 — Learn → Practice → Mastery`):null),o=F(`div`,{class:`node-wrap`,style:{transform:`translateX(${n}px)`}},e.current?F(`div`,{class:`start-tag`},`START`):null,F(`button`,{class:`node ${e.state} ${e.kind}`+(e.current?` current`:``),title:e.label,onclick:e=>{e.stopPropagation(),document.querySelectorAll(`.node-wrap.open`).forEach(e=>e!==o&&e.classList.remove(`open`)),o.classList.toggle(`open`),P(`tap`)}},F(`span`,null,e.state===`locked`?`🔒`:e.icon),r?F(`span`,{class:`crowns`},r):null),F(`div`,{class:`node-label`},e.label),i);a.append(o)});let s=e.tools.length?F(`div`,{class:`unit-tools`},F(`span`,{class:`small muted`},`Bonus practice:`),e.tools.map(e=>F(`a`,{class:`tool-chip`,href:`#tool-${e}`},`${X[e].icon} ${X[e].name}`))):null;return F(`section`,{class:`unit`+(n?``:` locked`),style:{"--unit":e.color}},i,s,a)}document.addEventListener(`click`,()=>document.querySelectorAll(`.node-wrap.open`).forEach(e=>e.classList.remove(`open`)));function dm(e){let t=lo(),n=Object.keys(O.items).length,r=no.map((e,t)=>Object.values(O.items).filter(e=>e.box===t).length),i=Math.max(1,...r),a=[`new / missed`,`1 day`,`2 days`,`4 days`,`8 days`,`16 days`,`5 weeks`,`10 weeks`];e.replaceChildren(F(`div`,{class:`page`},F(`h1`,null,`🧠 Review`),F(`p`,{class:`muted`},`Spaced repetition: each time you remember something, the gap before you see it again grows (1 → 2 → 4 → 8 days…). Miss it, and it comes back soon. Reviews mix words from all units — this “interleaving” makes memories more flexible.`),F(`div`,{class:`review-cards`},eh(`⏰`,`Due now`,`${t.length} item(s)`,`Start review`,t.length>0,()=>Z(`#review-start`)),eh(`🎯`,`Weakest items`,`Your trickiest words & forms`,`Practise`,n>0,()=>Z(`#review-weak`)),eh(`🔀`,`Mixed practice`,`Random items you have learned`,`Shuffle`,n>0,()=>Z(`#review-mixed`))),F(`h2`,null,`Memory strength`),n?F(`div`,{class:`boxes`},r.map((e,t)=>F(`div`,{class:`box-col`},F(`div`,{class:`box-bar-wrap`},F(`div`,{class:`box-bar`,style:{height:`${e/i*100}%`}})),F(`div`,{class:`box-n`},String(e)),F(`div`,{class:`box-label`},a[t])))):F(`p`,{class:`muted`},`Finish your first lesson to start building memories.`),F(`p`,{class:`small muted`},`${n} items tracked · ${r.slice(4).reduce((e,t)=>e+t,0)} in long-term memory (8+ day interval)`)))}function eh(e,t,n,r,i,a){return F(`div`,{class:`card review-card`},F(`div`,{class:`rc-big`},e),F(`h3`,null,t),F(`p`,{class:`muted small`},n),F(`button`,{class:`btn primary`,disabled:!i,onclick:a},r))}function th(e){let t=0,n=``,r=new Set,i=F(`div`,{class:`word-list`}),a=F(`button`,{class:`btn primary`,onclick:function(){let e=[...r].map(e=>w.get(e)).filter(Boolean);if(e.length<2)return I(`Select at least 2 words`);nh=e.map(e=>e.id),Z(`#practice`)}},`Practise selected`),o=F(`button`,{class:`btn secondary`,onclick:()=>rh(s())},`🃏 Flashcards`);function s(){let e=n.toLowerCase();return E.filter(n=>{let r=w.get(n.id);return t&&r.unit.n!==t||!O.settings.unlockAll&&!rd(r.unit)?!1:!e||n.pl.some(t=>t.toLowerCase().includes(e))||n.en.some(t=>t.toLowerCase().includes(e))})}function c(){let e=s();i.replaceChildren(...e.map(e=>{let t=function(e){let t=O.items[e];return t?Math.max(.08,t.box/(no.length-1)):0}(e.id),n=F(`input`,{type:`checkbox`,checked:r.has(e.id)});return n.addEventListener(`change`,()=>{n.checked?r.add(e.id):r.delete(e.id),a.textContent=`Practise selected (${r.size})`}),F(`label`,{class:`word-row`},n,F(`span`,{class:`w-emoji`},e.emoji??`•`),F(`span`,{class:`w-pl`},e.pl[0]),W(e.pl[0]),F(`span`,{class:`w-en muted`},e.en.slice(0,2).join(`, `)),F(`span`,{class:`strength`,title:so(e.id)?`Memory strength ${Math.round(t*100)}%`:`Not learned yet`},F(`span`,{style:{width:`${t*100}%`,background:t>.6?`var(--green)`:t>.3?`var(--yellow)`:`var(--red)`}})))})),e.length||i.append(F(`p`,{class:`muted`},`Nothing here yet — unlock more units on the path.`))}let l=F(`input`,{class:`search`,placeholder:`🔎 Search ${x.name} or English…`});l.addEventListener(`input`,()=>{n=l.value,c()});let u=F(`select`,{class:`select`},F(`option`,{value:`0`},`All units`),C.map(e=>F(`option`,{value:String(e.n)},`Unit ${e.n}: ${e.en}`)));u.addEventListener(`change`,()=>{t=Number(u.value),c()}),e.replaceChildren(F(`div`,{class:`page`},F(`h1`,null,`📚 Words`),F(`p`,{class:`muted`},`Every word from the path, with its memory strength. Tap 🔊 to hear it. Select words to build your own practice set, or flip through flashcards.`),F(`div`,{class:`row wrap`},l,u,o,a),i)),c()}var nh=[];function rh(e){if(!e.length)return I(`No words to show`);let t=z(e),n=0,r=0,i=`en2pl`,a=F(`div`,{class:`overlay`});function o(){a.remove(),k(),document.removeEventListener(`keydown`,s)}function s(e){e.key===`Escape`&&o(),e.key===` `&&(e.preventDefault(),a.querySelector(`.flash`)?.click()),(e.key===`ArrowRight`||e.key===`2`)&&c(!0),(e.key===`ArrowLeft`||e.key===`1`)&&c(!1)}function c(e){a.querySelector(`.flash`)?.classList.contains(`flipped`)&&(co(t[n].id,e),e&&r++,n++,l())}function l(){if(n>=t.length){a.replaceChildren(F(`div`,{class:`flash-wrap`},F(`h2`,null,`Done! ${r}/${t.length} known`),F(`p`,{class:`muted`},`Your answers updated the review schedule.`),F(`button`,{class:`btn primary`,onclick:o},`Close`)));return}let e=t[n],s=i===`en2pl`?F(`div`,null,F(`div`,{class:`flash-emoji`},e.emoji??``),F(`div`,{class:`flash-text`},e.en[0])):F(`div`,null,F(`div`,{class:`flash-text`},e.pl[0])),u=F(`div`,null,F(`div`,{class:`flash-emoji`},e.emoji??``),F(`div`,{class:`flash-text`},e.pl[0]),F(`div`,{class:`muted`},e.en.slice(0,2).join(` · `))),d=F(`div`,{class:`flash`,tabindex:`0`},F(`div`,{class:`flash-face`},s,F(`div`,{class:`small muted`},`Say the answer in your head, then tap to flip`)));d.addEventListener(`click`,()=>{d.classList.contains(`flipped`)||(d.classList.add(`flipped`),d.replaceChildren(F(`div`,{class:`flash-face`},u)),M(e.pl[0]),f.style.visibility=`visible`)}),i===`pl2en`&&setTimeout(()=>M(e.pl[0]),200);let f=F(`div`,{class:`row center`,style:{visibility:`hidden`}},F(`button`,{class:`btn danger`,onclick:()=>c(!1)},`✖ Didn’t know (1)`),F(`button`,{class:`btn primary`,onclick:()=>c(!0)},`✔ Knew it (2)`));a.replaceChildren(F(`div`,{class:`flash-wrap`},F(`div`,{class:`row spread`},F(`span`,{class:`muted`},`${n+1} / ${t.length}`),F(`button`,{class:`btn ghost small`,onclick:()=>{i=i===`en2pl`?`pl2en`:`en2pl`,l()}},i===`en2pl`?`EN → PL`:`PL → EN`),F(`button`,{class:`icon-btn`,onclick:o},`✕`)),d,f))}document.addEventListener(`keydown`,s),document.body.append(a),l()}function ih(e,t){if(!t){e.replaceChildren(F(`div`,{class:`page`},F(`h1`,null,`📘 Guidebook`),F(`p`,{class:`muted`},`Grammar explanations and word lists for every unit — your quick reference`+(b===`ru`?`.`:`, mirroring the “Wyjaśniamy gramatykę” boxes in Pan Polski.`)),F(`div`,{class:`guide-grid`},C.map(e=>F(`a`,{class:`guide-card`,href:`#guide-${e.n}`,style:{borderColor:e.color}},F(`div`,{class:`gc-icon`},e.icon),F(`b`,null,`${e.n}. ${e.pl}`),F(`div`,{class:`small muted`},e.en))))));return}let n=C.find(e=>e.n===t);if(!n)return Z(`#guide`);e.replaceChildren(F(`div`,{class:`page guide`},F(`a`,{class:`back`,href:`#guide`},`← All units`),F(`div`,{class:`unit-banner`,style:{background:n.color}},F(`div`,null,F(`div`,{class:`unit-label`},`UNIT ${n.n}`),F(`h2`,null,n.pl),F(`div`,{class:`unit-en`},n.en))),F(`h2`,null,`✅ By the end of this unit you can…`),F(`ul`,{class:`can-do`},n.can.map(e=>F(`li`,null,e))),...n.lessons.map(e=>F(`section`,{class:`card guide-lesson`},F(`h2`,null,`${e.icon} ${e.title}`),F(`p`,{class:`muted`},e.goal),...e.tips.map(e=>F(`div`,{class:`guide-tip`},F(`h3`,null,`💡 `+e.title),F(`div`,{html:e.html}))),F(`table`,{class:`vocab`},F(`tbody`,null,e.words.map(e=>F(`tr`,null,F(`td`,null,e.emoji??``),F(`td`,null,F(`b`,null,e.pl[0]),` `,W(e.pl[0])),F(`td`,{class:`muted`},e.en.slice(0,2).join(`, `)))))),id(n,e)?F(`a`,{class:`btn secondary small`,href:`#lesson-${e.id}`},J(e.id).level?`Practise this lesson`:`Start this lesson`):null))))}function ah(e){e.replaceChildren(F(`div`,{class:`page`},F(`h1`,null,`🧰 Practice gym`),F(`p`,{class:`muted`},`Unlimited, low-pressure drills for the skills that need lots of repetition.`),F(`div`,{class:`guide-grid`},Object.keys(X).map(e=>F(`a`,{class:`guide-card`,href:`#tool-${e}`},F(`div`,{class:`gc-icon`},X[e].icon),F(`b`,null,X[e].name),F(`div`,{class:`small muted`},X[e].desc))))))}function oh(e){let t=Array.from({length:14},(e,t)=>{let n=new Date(Date.now()-(13-t)*864e5);return{d:n,xp:O.daily[A(n)]??0}}),n=Math.max(O.settings.dailyGoal,...t.map(e=>e.xp)),r=Object.values(O.items),i=Object.entries(O.items).filter(([e,t])=>e.startsWith(`w:`)&&t.right>0).length,a=r.filter(e=>e.box>=4).length,o=O.answers.total?Math.round(O.answers.correct/O.answers.total*100):0,s=Math.round(O.seconds/60);e.replaceChildren(F(`div`,{class:`page`},F(`h1`,null,`📈 Your progress`),F(`div`,{class:`stat-grid`},Q(`🔥`,String(oo()),`day streak`),Q(`🏅`,String(O.bestStreak),`best streak`),Q(`⚡`,String(O.xp),`total XP`),Q(`📚`,`${i}/${E.length}`,`words learned`),Q(`🧠`,String(a),`in long-term memory`),Q(`🎯`,`${o}%`,`accuracy`),Q(`⏱️`,`${s} min`,`time studied`),Q(`🏆`,`${C.filter(nd).length}/${C.length}`,`units passed`)),F(`h2`,null,`XP — last 14 days`),F(`div`,{class:`xp-chart`},t.map(({d:e,xp:t})=>F(`div`,{class:`xp-col`,title:`${t} XP`},F(`div`,{class:`xp-val small`},t?String(t):``),F(`div`,{class:`xp-bar-wrap`},F(`div`,{class:`xp-bar`+(t>=O.settings.dailyGoal?` met`:``),style:{height:`${t/n*100}%`}})),F(`div`,{class:`xp-day small muted`},(b===`ru`?[`вс`,`пн`,`вт`,`ср`,`чт`,`пт`,`сб`]:[`nd`,`pn`,`wt`,`śr`,`cz`,`pt`,`sb`])[e.getDay()])))),F(`p`,{class:`small muted`},b===`ru`?`Day labels are Russian abbreviations: пн = понедельник, вт = вторник, ср = среда, чт = четверг, пт = пятница, сб = суббота, вс = воскресенье.`:`Day labels are Polish abbreviations: pn = poniedziałek, wt = wtorek, śr = środa, cz = czwartek, pt = piątek, sb = sobota, nd = niedziela.`),F(`h2`,null,`Units`),F(`div`,{class:`unit-progress-list`},C.map(e=>F(`div`,{class:`upl`},F(`span`,null,`${e.icon} ${e.n}. ${e.pl}`),F(`div`,{class:`upl-bar`},F(`div`,{style:{width:`${sd(e)*100}%`,background:e.color}})),F(`span`,{class:`small muted`},O.units[e.n]?.passed?`✅ ${Math.round(O.units[e.n].score*100)}%`:``))))))}function Q(e,t,n){return F(`div`,{class:`card stat-card`},F(`div`,{class:`sc-icon`},e),F(`div`,{class:`sc-val`},t),F(`div`,{class:`sc-label muted small`},n))}function sh(e){let t=[[`🔁`,`Spaced repetition`,`Every word, sentence, verb table and grammar item gets its own review schedule (1, 2, 4, 8, 16, 35, 70 days). Reviewing just before you would forget produces far better long-term retention than cramming (Ebbinghaus; Cepeda et al., 2006).`],[`🧪`,`Retrieval practice (the testing effect)`,`Almost every screen asks you to recall something rather than re-read it. Actively pulling information out of memory strengthens it more than studying it again (Roediger & Karpicke, 2006).`],[`🔀`,`Interleaving`,`Lessons and reviews mix vocabulary, grammar and sentences, and reviews mix all units. Mixing makes practice feel harder but improves long-term learning and transfer (Rohrer & Taylor, 2007).`],[`🪜`,`Small chunks & low cognitive load`,`New words arrive three at a time, each immediately followed by a quick check. Grammar is introduced one pattern per lesson, with a “spotlight” card before practice (Sweller’s cognitive load theory; Miller’s “chunking”).`],[`📈`,`Desirable difficulty: recognise → recall → produce`,`Level 1 is mostly recognition (multiple choice, pictures), level 2 adds recall (word banks, typing), level 3 “Mastery” is production (typing, dictation). Effortful generation boosts memory (Bjork, 1994; the generation effect).`],[`🖼️`,`Dual coding`,`Words are paired with pictures (emoji) and sound. Encoding information both visually and verbally creates more retrieval paths (Paivio).`],[`👂`,`Audio first & shadowing`,`Every ${x.name} word and sentence can be heard (with a slow 🐢 mode). Speaking exercises ask you to repeat aloud, and ear-training games target hard sound contrasts like ${b===`ru`?`ы/и or hard/soft consonants`:`sz/ś or cz/ć`}.`],[`⚡`,`Immediate, explanatory feedback`,`You instantly see whether you were right, the correct answer, and often the full verb table. Mistakes come back at the end of the lesson and sooner in your reviews (error-correction feedback, Hattie & Timperley, 2007).`],[`📖`,`Comprehensible input`,`Each unit ends with a short story using only what you have learned (+ a little more), with tap-to-translate support — reading just above your level drives acquisition (Krashen’s i+1).`],[`🎯`,`Mastery learning`,`A checkpoint at the end of each unit (80% to pass) makes sure the foundation is solid before you build on it (Bloom, 1968).`],[`🗣️`,`Chunks before rules`,(b===`ru`?`Phrases like “У меня есть” or “Меня зовут” are taught`:`Phrases like “Jestem z Polski” or “na basen” are taught`)+` as ready-to-use chunks before the grammar behind them — the way native speakers actually store language (lexical approach).`],[`🔥`,`Habit & motivation`,`Short sessions, a daily goal, streaks and XP make a little practice every day easy. Frequent short sessions beat rare long ones (distributed practice).`]];e.replaceChildren(F(`div`,{class:`page`},F(`h1`,null,`🔬 How this course works`),F(`p`,{class:`muted`},(b===`ru`?`This path covers Russian at A1 level in 14 units, built the same way as the Polish course.`:`This path follows the A1 part of Pan Polski (lessons 1–14).`)+` Its exercises are built around learning techniques with strong research support:`),F(`div`,{class:`science`},t.map(([e,t,n])=>F(`div`,{class:`card sci`},F(`div`,{class:`sci-icon`},e),F(`div`,null,F(`h3`,null,t),F(`p`,null,n))))),F(`div`,{class:`card info`},F(`h3`,null,`💡 Tips for best results`),F(`ul`,null,F(`li`,null,`Do a little every day (10–15 minutes) rather than a lot once a week.`),F(`li`,null,`Clear your Review queue before starting a new lesson.`),F(`li`,null,`Always say words out loud — even when the app does not ask you to.`),F(`li`,null,`Take each lesson to Mastery (👑👑👑) before the unit checkpoint if it felt hard.`),b===`ru`?F(`li`,null,`Learn the stress of each word with it: listen with 🐢 and copy the rhythm.`):F(`li`,null,`Use the book alongside: listen to the Pan Polski recordings and do its exercises after the matching unit here.`)))))}function ch(e){let t=O.settings,n=(e,n,r)=>{let i=F(`input`,{type:`checkbox`,checked:t[n]});return i.addEventListener(`change`,()=>{t[n]=i.checked,k()}),F(`label`,{class:`setting`},F(`div`,null,F(`b`,null,e),F(`div`,{class:`small muted`},r)),i)},r=F(`input`,{type:`range`,min:`0.5`,max:`1.2`,step:`0.05`,value:String(t.rate)}),i=F(`span`,null,`${t.rate.toFixed(2)}×`);r.addEventListener(`input`,()=>{t.rate=Number(r.value),i.textContent=`${t.rate.toFixed(2)}×`,k()});let a=F(`select`,{class:`select`},[10,20,30,50,80].map(e=>F(`option`,{value:String(e),selected:t.dailyGoal===e},`${e} XP / day — ${{10:`casual`,20:`regular`,30:`serious`,50:`intense`,80:`insane`}[e]}`)));a.addEventListener(`change`,()=>{t.dailyGoal=Number(a.value),k()});let o=F(`textarea`,{class:`answer-input small`,rows:4,style:{display:`none`,marginTop:`10px`}}),s=F(`input`,{type:`file`,accept:`.json`,style:{display:`none`}});s.addEventListener(`change`,async()=>{let e=s.files?.[0];if(e)try{es(await e.text())}catch(e){I(`Import failed: `+e.message)}});let c=rs()?ts?`✅ A ${x.name} voice is available.`:`⚠️ No ${x.name} voice found — audio may sound wrong. On Android: Settings → Text-to-speech → Google → install ${x.name}. On Windows: Settings → Time & language → Speech → Add voices → ${x.name}.`:`❌ This browser has no speech synthesis.`;e.replaceChildren(F(`div`,{class:`page`},F(`h1`,null,`⚙️ Settings`),F(`div`,{class:`card`},F(`h3`,null,`🌍 Course`),F(`p`,{class:`small`},`You are learning ${x.flag} ${x.name}. Each course keeps its own progress.`),F(`button`,{class:`btn secondary small`,onclick:nc},`Switch course`)),F(`div`,{class:`card`},F(`h3`,null,`🔊 Audio`),F(`p`,{class:`small`},c),F(`button`,{class:`btn secondary small`,onclick:()=>M(x.sample)},`Test voice`),F(`label`,{class:`setting`},F(`div`,null,F(`b`,null,`Speech speed`),F(`div`,{class:`small muted`},`Slower helps at the start. The 🐢 button is always slower still.`)),F(`div`,null,r,` `,i)),n(`Auto-play audio`,`autoplay`,`Play ${x.name} automatically when a word or sentence appears.`),n(`Sound effects`,`sound`,`Dings and pops for right and wrong answers.`),n(`Speaking exercises`,`speaking`,ss()?`Use your microphone to practise pronunciation.`:`Your browser can’t recognise speech, so these become “repeat aloud” exercises (try Chrome or Edge).`)),F(`div`,{class:`card`},F(`h3`,null,`🎯 Goals`),F(`label`,{class:`setting`},F(`div`,null,F(`b`,null,`Daily goal`)),a),n(`Unlock everything`,`unlockAll`,`Skip the order — useful if you already studied some units in class.`)),F(`div`,{class:`card`},F(`h3`,null,`💾 Your data`),F(`p`,{class:`small muted`},`Progress is saved on this device only. To move it between your phone and computer, tap Copy progress, send the text to yourself, then Paste progress on the other device.`),F(`div`,{class:`row wrap`},F(`button`,{class:`btn secondary small`,onclick:async()=>{o.value=JSON.stringify(O),o.style.display=`block`;try{await navigator.clipboard.writeText(o.value),I(`Progress copied — paste it on your other device`)}catch{o.select(),I(`Copy the text in the box below`)}}},`📋 Copy progress`),F(`button`,{class:`btn secondary small`,onclick:()=>{if(o.style.display!==`block`||!o.value.trim())o.value=``,o.style.display=`block`,o.placeholder=`Paste copied progress here, then tap “Paste progress” again`,o.focus();else try{es(o.value.trim())}catch(e){I(`Import failed: `+e.message)}}},`📥 Paste progress`),F(`button`,{class:`btn ghost small`,onclick:()=>s.click()},`📂 Import file`),F(`button`,{class:`btn danger small`,onclick:async()=>await ds(`Delete ALL progress? This cannot be undone.`,`Delete everything`)&&function(){try{localStorage.removeItem(eo)}catch{}location.reload()}()},`🗑 Reset everything`),s),o)))}var lh=S.praise,uh=S.comfort,dh=new Set([`type`,`fill`,`conjPick`,`conjType`,`image`]);function eg(e,t){let n=t.exercises.slice(),r=n.length,i=new Map,a=new Set,o=0,s=0,c=0,l=0,u=0,d=0,f=Date.now(),p=null,m=`answer`,h=!1,ee=F(`div`,{class:`progress-fill`}),te=F(`div`,{class:`combo`}),ne=F(`div`,{class:`session-top`},F(`button`,{class:`icon-btn`,title:`Quit`,onclick:async function(){(s===0||await ds(`Quit this session? Words you already answered stay saved for review.`,`Quit`,`Keep going`))&&(document.removeEventListener(`keydown`,v),is(),k(),t.exit())}},`✕`),F(`div`,{class:`progress`},ee),te),re=F(`div`,{class:`stage`}),ie=F(`div`,{class:`feedback`}),g=F(`button`,{class:`btn ghost`,onclick:function(){s++,o++,y()}},`Skip`),_=F(`button`,{class:`btn primary`,onclick:le},`Check`),ae=F(`div`,{class:`session-footer`},F(`div`,{class:`footer-inner`},ie,F(`div`,{class:`footer-btns`},g,_))),oe=F(`div`,{class:`session`},ne,re,ae);t.color&&oe.style.setProperty(`--unit`,t.color),e.replaceChildren(oe);let v=e=>{if(!document.body.contains(oe))return document.removeEventListener(`keydown`,v);let t=e.target.tagName;e.key===`Enter`&&t!==`TEXTAREA`&&t!==`INPUT`?(e.preventDefault(),_.disabled||le()):t!==`INPUT`&&t!==`TEXTAREA`&&m===`answer`&&p?.onKey?.(e)&&e.preventDefault()};document.addEventListener(`keydown`,v);function se(){ee.style.width=`${Math.min(100,s/r*100)}%`,te.textContent=u>=3?`🔥 ${u}`:``,te.classList.toggle(`hot`,u>=3)}function y(){if(o>=n.length)return et();let e=n[o];m=`answer`,h=!1,ie.replaceChildren(),ae.className=`session-footer`,p=cu(e,{setReady:e=>{h=e,ce()},submit:()=>{h&&le()}}),re.replaceChildren(p.el),p.el.classList.add(`enter`),re.scrollTop=0,g.style.display=p.mode===`graded`&&/listen|build|typeSentence|speak/.test(e.kind)?``:`none`,e.kind===`build`&&e.mode!==`listen`&&(g.style.display=`none`),e.kind===`typeSentence`&&e.mode!==`dictation`&&(g.style.display=`none`),g.textContent=`Can’t listen now`,ce(),setTimeout(()=>p?.focus?.(),50),se()}function ce(){p&&(m===`feedback`||p.mode===`info`?(_.textContent=`Continue`,_.disabled=!1):p.mode===`self`?(_.textContent=`Continue`,_.disabled=!h):(_.textContent=`Check`,_.disabled=!h))}function le(){if(!p)return;if(m===`feedback`||p.mode===`info`)return o++,m!==`feedback`&&s++,y();if(p.mode===`self`){let e=p.check();return ue(e),e.skipped||(c++,e.correct&&l++),s++,o++,y()}if(!h)return;let e=n[o],t=p.check();ue(t);let r=i.has(e);if(r||(c++,t.correct&&l++),t.correct)u++,d=Math.max(d,u),s++,P(`right`);else{u=0,P(`wrong`),t.items.forEach(e=>a.add(e.id));let r=i.get(e)??0;r<1?(i.set(e,r+1),n.push(e)):s++}t.answerAudio&&(!t.correct||dh.has(e.kind)||e.kind===`mcq`&&e.mode===`en2pl`||e.kind===`build`&&e.mode===`en2pl`||e.kind===`typeSentence`&&e.mode===`en2pl`)&&setTimeout(()=>M(t.answerAudio),150),de(t,!t.correct&&(i.get(e)??0)===1&&!r),m=`feedback`,ce(),se(),g.style.display=`none`}function ue(e){for(let t of e.items)co(t.id,t.ok);k()}function de(e,t){ae.className=`session-footer `+(e.correct?`ok`:`bad`);let[n,r]=e.correct?V(lh):V(uh);ie.replaceChildren(F(`div`,{class:`fb`},F(`div`,{class:`fb-icon`},e.correct?`✔`:`✖`),F(`div`,null,F(`div`,{class:`fb-head`},n,F(`span`,{class:`fb-en`},` ${r}`)),!e.correct&&e.answer?F(`div`,{class:`fb-answer`},F(`b`,null,`Correct answer: `),e.answer):null,e.correct&&e.note?F(`div`,{class:`fb-note`},e.note):null,e.correct&&!e.note&&e.answer&&u%4==0?F(`div`,{class:`fb-note`},e.answer):null,e.explain?F(`div`,{class:`fb-explain`},e.explain):null,t?F(`div`,{class:`fb-explain`},`🔁 We’ll come back to this one at the end.`):null)))}function et(){document.removeEventListener(`keydown`,v);let n=Math.round((Date.now()-f)/1e3);O.seconds+=n;let r={graded:c,firstTryRight:l,accuracy:c?l/c:1,maxCombo:d,seconds:n,missed:[...a]},i=t.finish(r);k(),P(`done`),i.passed!==!1&&us();let o=Math.floor(n/60),s=n%60;e.replaceChildren(F(`div`,{class:`session-end`},F(`div`,{class:`end-mascot bounce`},i.passed===!1?x.mascot+`💪`:x.mascot+`🎉`),F(`h1`,null,i.heading),F(`p`,{class:`muted`},i.message),F(`div`,{class:`end-stats`},tg(`⚡`,`+${i.xp}`,`XP`),tg(`🎯`,`${Math.round(r.accuracy*100)}%`,`accuracy`),tg(`⏱️`,`${o}:${String(s).padStart(2,`0`)}`,`time`),tg(`🔥`,String(d),`best combo`)),r.missed.length?F(`p`,{class:`muted small`},`🧠 ${r.missed.length} item(s) you missed will come back sooner in your Review — that’s spaced repetition at work.`):null,F(`button`,{class:`btn primary wide`,onclick:()=>t.done()},`Continue`)))}y()}function tg(e,t,n){return F(`div`,{class:`end-stat`},F(`div`,{class:`end-stat-icon`},e),F(`div`,{class:`end-stat-val`},t),F(`div`,{class:`end-stat-label`},n))}var ng=document.getElementById(`app`),rg=[[`#learn`,`🗺️`,`Learn`],[`#review`,`🧠`,`Review`],[`#words`,`📚`,`Words`],[`#guide`,`📘`,`Guide`],[`#tools`,`🧰`,`Gym`],[`#stats`,`📈`,`Progress`],[`#science`,`🔬`,`Method`],[`#prefs`,`⚙️`,`Settings`]],ig=F(`div`,{class:`top-stats`}),ag=F(`nav`,{class:`nav`}),og=F(`main`,{class:`main`}),sg=F(`div`,{class:`shell`},F(`aside`,{class:`sidebar`},F(`a`,{class:`logo`,href:`#learn`},F(`span`,{class:`logo-icon`},x.mascot),F(`span`,null,x.logo[0],F(`b`,null,x.logo[1]),F(`small`,null,` A1`))),F(`button`,{class:`course-switch`,onclick:nc},`${x.flag} ${x.name} · switch course`),ag),F(`div`,{class:`content`},F(`header`,{class:`topbar`},F(`a`,{class:`logo mobile-only`,href:`#learn`},x.mascot),ig),og));function cg(){let e=lo().length,t=O.settings.dailyGoal,n=ao(),r=Math.min(1,n/t),i=oo(),a=`conic-gradient(var(--yellow) ${r*360}deg, var(--line) 0)`;ig.replaceChildren(F(`button`,{class:`ts flag`,title:`${x.name} A1 — tap to switch course`,onclick:nc},x.flag,F(`span`,{class:`caret`},`▾`)),F(`span`,{class:`ts`+(i?` fire`:``),title:`Day streak`},`🔥 `,String(i)),F(`span`,{class:`ts xp`,title:`Total XP`},`⚡ `,String(O.xp)),F(`span`,{class:`ts goal-ring`,title:`Daily goal ${n}/${t} XP`,style:{background:a}},F(`span`,null,r>=1?`✓`:`🎯`)),F(`a`,{class:`ts review-badge`+(e?` has`:``),href:`#review`,title:`Items due for review`},`🧠 `,String(e)));let o=location.hash||`#learn`;ag.replaceChildren(...rg.map(([e,t,n])=>F(`a`,{class:`nav-item`+((e===`#learn`?o===`#learn`||o===``:o.startsWith(e))?` active`:``),href:e},F(`span`,{class:`nav-icon`},t),F(`span`,{class:`nav-label`},n))))}{let e=cg;io.add(e)}function lg(){return ng.replaceChildren(F(`div`,{class:`session-root`})),ng.firstElementChild}function $(){return ng.firstElementChild!==sg&&ng.replaceChildren(sg),cg(),og.scrollTop=0,window.scrollTo(0,0),og}function ug(e){let t=aa.get(e);if(!t)return location.hash=`#learn`;let{unit:n,lesson:r}=t,i=J(e),a=Math.min(i.level,2);eg(lg(),{title:r.title,color:n.color,exercises:sl(n,r,a),finish:t=>{let n=Math.min(3,i.level+1);O.lessons[e]={level:n,best:Math.max(i.best,t.accuracy)};let o=10+a*3+(t.accuracy===1?5:0);return j(o),{xp:o,heading:t.accuracy===1?`${S.perfect} Perfect lesson!`:t.accuracy>.8?`${S.great} Great job!`:`${S.lessonDone} Lesson complete!`,message:`“${r.title}” — ${[``,`Learned`,`Practised`,`Mastered`][n]} ${`👑`.repeat(n)}${n<3?` · Do it again later to level up.`:``}`}},done:()=>location.hash=`#learn`,exit:()=>location.hash=`#learn`})}function dg(e){let t=dl(e);if(!t?.story)return location.hash=`#learn`;eg(lg(),{title:t.story.title,color:t.color,exercises:function(e){return e.story?[{kind:`story`,story:e.story},...e.story.checks.map((t,n)=>({kind:`truefalse`,story:e.story,idx:n}))]:[]}(t),finish:n=>{O.stories[e]=!0;let r=10+Math.round(n.accuracy*5);return j(r),{xp:r,heading:`${S.storyDone} Story complete!`,message:`You understood ${n.firstTryRight}/${n.graded} statements about “${t.story.title}”.`}},done:()=>location.hash=`#learn`,exit:()=>location.hash=`#learn`})}function e_(e){let t=dl(e);if(!t)return location.hash=`#learn`;eg(lg(),{title:`Unit ${e} checkpoint`,color:t.color,exercises:cl(t),finish:t=>{let n=t.accuracy>=.8,r=O.units[e];O.units[e]={passed:n||!!r?.passed,score:Math.max(r?.score??0,t.accuracy)};let i=n?25:8;return j(i),k(),n?{xp:i,passed:n,heading:`${S.unitDone(e)} 🏆`,message:e<14?`You scored ${Math.round(t.accuracy*100)}%. Unit ${e+1} is now unlocked.`:`You have completed the whole A1 path. ${S.congrats}`}:{xp:i,passed:n,heading:`${S.notYet} Not yet!`,message:`You scored ${Math.round(t.accuracy*100)}% (80% needed). Revise the lessons you found hard (look for the 🧠 review), then try again — every attempt strengthens your memory.`}},done:()=>location.hash=`#learn`,exit:()=>location.hash=`#learn`})}function t_(e){let t=e===`words`?ul(nh.map(e=>w.get(e)).filter(Boolean)):e===`weak`?ll(uo(14),14):e===`mixed`?ll(z(Object.keys(O.items)),15):ll(lo(),16);if(!t.length)return location.hash=`#review`;eg(lg(),{title:`Review`,exercises:t,finish:e=>{let t=Math.max(3,e.firstTryRight);return j(t),{xp:t,heading:`${S.reviewDone} Review done!`,message:`${e.firstTryRight}/${e.graded} correct on the first try. Your review schedule has been updated.`}},done:()=>location.hash=e===`words`?`#words`:`#review`,exit:()=>location.hash=e===`words`?`#words`:`#review`})}function n_(){is();let e=location.hash.slice(1),t=e.indexOf(`-`),n=t<0?e:e.slice(0,t),r=t<0?``:e.slice(t+1);switch(n){case``:case`learn`:return lm($());case`lesson`:return ug(r);case`story`:return dg(Number(r));case`checkpoint`:return e_(Number(r));case`review`:return r?t_(r):dm($());case`practice`:return t_(`words`);case`words`:return th($());case`guide`:return ih($(),r?Number(r):void 0);case`tools`:return ah($());case`tool`:return r in X?dp($(),r):ah($());case`stats`:return oh($());case`science`:return sh($());case`prefs`:return ch($());default:location.hash=`#learn`}}window.addEventListener(`hashchange`,n_),n_();var r_=!1;try{let e=b===`pl`?`panpolski-welcomed`:`welcomed-${b}`;r_=!!localStorage.getItem(e),localStorage.setItem(e,`1`)}catch{}if(!r_){let e=F(`div`,{class:`overlay`},F(`div`,{class:`flash-wrap welcome`},F(`div`,{class:`end-mascot bounce`},x.mascot),F(`h1`,null,b===`ru`?`Привет! Welcome!`:`Witaj! Welcome!`),b===`ru`?F(`p`,null,`This is a guided `,F(`b`,null,`Russian A1`),` path in 14 units, from the Cyrillic alphabet to birthday parties. Small steps, lots of practice, and smart reviews.`):F(`p`,null,`This is a guided A1 path through `,F(`b`,null,`Pan Polski`),` (lessons 1–14). Small steps, lots of practice, and smart reviews.`),F(`p`,{class:`small muted`},`Tap the ${x.flag} flag at the top any time to switch between Polish and Russian.`),F(`ul`,{class:`welcome-list`},F(`li`,null,`🗺️ Follow the path: lessons → story → checkpoint`),F(`li`,null,`👑 Replay lessons to level them up: Learn → Practice → Mastery`),F(`li`,null,`🧠 Come back daily for your Review — it’s where words stick`),F(`li`,null,`🔊 Turn your sound on and repeat everything out loud`)),F(`button`,{class:`btn primary wide`,onclick:()=>e.remove()},b===`ru`?`Начинаем! Let’s start`:`Zaczynamy! Let’s start`)));document.body.append(e)}`serviceWorker`in navigator&&window.isSecureContext&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`./sw.js`).catch(()=>{})});