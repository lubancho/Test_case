{
const IMG={"logo": "assets/logo.png", "mark": "assets/mark.png", "b_tim": "assets/b_tim.png", "b_fox": "assets/b_fox.png", "b_boy": "assets/b_boy.png", "b_girl": "assets/b_girl.png", "b_cat": "assets/b_cat.png", "e_tim1": "assets/e_tim1.png", "e_tim2": "assets/e_tim2.png", "e_tim4": "assets/e_tim4.png", "e_tim5": "assets/e_tim5.png", "e_tim6": "assets/e_tim6.png", "e_boy5": "assets/e_boy5.png", "e_fox4": "assets/e_fox4.png", "e_cat4": "assets/e_cat4.png", "e_cat6": "assets/e_cat6.png", "i_next": "assets/i_next.png", "i_home": "assets/i_home.png", "i_hint": "assets/i_hint.png", "i_speak": "assets/i_speak.png", "i_lock": "assets/i_lock.png", "art_forest": "assets/art_forest.jpg"};
/* ===== Картинки (SVG 100×100) ===== */
const K={ink:'#101A36',blue:'#0868F8',vio:'#7848D8',teal:'#18A898',green:'#38A868',orange:'#F87818',yel:'#FFD36D',pink:'#FF9DB5',brown:'#8C6A4A',grey:'#8A94A6'};
const PIC={
'арбуз':`<circle cx="50" cy="52" r="36" fill="${K.green}"/><path d="M50 16C38 34 38 70 50 88M50 16C62 34 62 70 50 88M28 24C20 42 20 64 28 80M72 24C80 42 80 64 72 80" stroke="#1F7A48" stroke-width="5" fill="none"/>`,
'автобус':`<rect x="8" y="24" width="84" height="48" rx="10" fill="${K.orange}"/><rect x="16" y="32" width="18" height="16" rx="3" fill="#fff"/><rect x="40" y="32" width="18" height="16" rx="3" fill="#fff"/><rect x="64" y="32" width="18" height="16" rx="3" fill="#fff"/><circle cx="28" cy="74" r="9" fill="${K.ink}"/><circle cx="72" cy="74" r="9" fill="${K.ink}"/>`,
'аист':`<path d="M44 66L42 94M56 66L58 94" stroke="${K.orange}" stroke-width="4"/><path d="M66 56L70 28" stroke="${K.ink}" stroke-width="10" stroke-linecap="round"/><path d="M66 56L70 28" stroke="#fff" stroke-width="6" stroke-linecap="round"/><ellipse cx="50" cy="58" rx="26" ry="14" fill="#fff" stroke="${K.ink}" stroke-width="2"/><path d="M26 56Q38 72 60 66L52 54Z" fill="${K.ink}"/><circle cx="71" cy="24" r="9" fill="#fff" stroke="${K.ink}" stroke-width="2"/><circle cx="73" cy="22" r="2" fill="${K.ink}"/><path d="M79 22L97 27L79 28Z" fill="${K.orange}"/>`,
'апельсин':`<circle cx="50" cy="56" r="32" fill="${K.orange}"/><ellipse cx="62" cy="20" rx="12" ry="6" fill="${K.green}" transform="rotate(-25 62 20)"/><circle cx="40" cy="48" r="2" fill="#C85A0C"/><circle cx="58" cy="62" r="2" fill="#C85A0C"/><circle cx="46" cy="70" r="2" fill="#C85A0C"/>`,
'акула':`<path d="M8 56Q48 28 88 50Q48 76 8 56Z" fill="#6B7A99"/><path d="M44 38L54 16L60 42Z" fill="#6B7A99"/><path d="M14 56L2 40L4 70Z" fill="#6B7A99"/><circle cx="74" cy="50" r="3" fill="${K.ink}"/><path d="M60 60Q70 64 80 58" stroke="#fff" stroke-width="2" fill="none"/>`,
'ананас':`<path d="M50 30L40 8L50 22L56 4L58 24L70 10L60 32Z" fill="${K.green}"/><ellipse cx="50" cy="62" rx="24" ry="32" fill="${K.yel}"/><path d="M30 48L70 80M30 66L56 90M44 32L72 58M70 48L30 80M70 66L44 90M56 32L28 58" stroke="#D9A21B" stroke-width="2"/>`,
'утка':`<ellipse cx="46" cy="66" rx="32" ry="18" fill="${K.yel}"/><circle cx="68" cy="38" r="15" fill="${K.yel}"/><circle cx="72" cy="35" r="3" fill="${K.ink}"/><path d="M82 38L96 42L82 46Z" fill="${K.orange}"/>`,
'улитка':`<path d="M8 80H86Q94 80 92 70L84 64" fill="none" stroke="#C9A27A" stroke-width="10" stroke-linecap="round"/><circle cx="46" cy="52" r="26" fill="${K.orange}"/><path d="M46 52m-14 0a14 14 0 1 0 14-14a8 8 0 1 0 8 8" stroke="#C85A0C" stroke-width="4" fill="none"/><path d="M84 64L88 46M90 64L96 48" stroke="#C9A27A" stroke-width="3"/><circle cx="88" cy="45" r="3" fill="${K.ink}"/><circle cx="96" cy="47" r="3" fill="${K.ink}"/>`,
'удочка':`<path d="M14 92L74 10" stroke="${K.brown}" stroke-width="6" stroke-linecap="round"/><path d="M74 10Q86 40 80 70" stroke="${K.ink}" stroke-width="2" fill="none"/><circle cx="80" cy="74" r="6" fill="${K.orange}"/><circle cx="26" cy="76" r="7" fill="${K.grey}"/>`,
'утюг':`<path d="M10 74Q18 40 60 40H86V74Z" fill="${K.blue}"/><path d="M40 40Q44 22 66 24H80V40" stroke="${K.ink}" stroke-width="6" fill="none"/><rect x="8" y="74" width="80" height="8" rx="3" fill="#B8C0D0"/>`,
'окно':`<rect x="18" y="14" width="64" height="72" rx="6" fill="#fff" stroke="${K.brown}" stroke-width="7"/><path d="M50 14V86M18 50H82" stroke="${K.brown}" stroke-width="6"/><rect x="22" y="18" width="24" height="28" fill="#CDE6FF"/><rect x="54" y="18" width="24" height="28" fill="#CDE6FF"/><rect x="22" y="54" width="24" height="28" fill="#CDE6FF"/><rect x="54" y="54" width="24" height="28" fill="#CDE6FF"/>`,
'облако':`<path d="M24 70Q6 70 10 54Q14 40 30 44Q32 24 52 26Q70 26 72 44Q92 42 90 58Q88 72 72 70Z" fill="#fff" stroke="#9FC3F0" stroke-width="4"/>`,
'осёл':`<path d="M30 20L36 44M44 18L44 44" stroke="${K.grey}" stroke-width="9" stroke-linecap="round"/><ellipse cx="40" cy="56" rx="22" ry="26" fill="${K.grey}"/><ellipse cx="40" cy="74" rx="16" ry="12" fill="#D5DAE3"/><circle cx="33" cy="52" r="3" fill="${K.ink}"/><circle cx="47" cy="52" r="3" fill="${K.ink}"/><circle cx="35" cy="76" r="2" fill="${K.ink}"/><circle cx="45" cy="76" r="2" fill="${K.ink}"/><path d="M60 50Q80 40 88 56" stroke="${K.ink}" stroke-width="4" fill="none"/>`,
'огурец':`<path d="M14 70Q20 20 80 24Q92 30 84 40Q60 74 20 80Q10 80 14 70Z" fill="${K.green}"/><g fill="#1F7A48"><circle cx="40" cy="52" r="3"/><circle cx="58" cy="40" r="3"/><circle cx="30" cy="66" r="3"/><circle cx="70" cy="34" r="3"/></g>`,
'оса':`<ellipse cx="54" cy="56" rx="30" ry="18" fill="${K.yel}"/><path d="M44 40V72M58 38V74M70 42V70" stroke="${K.ink}" stroke-width="6"/><circle cx="24" cy="52" r="12" fill="${K.ink}"/><ellipse cx="48" cy="30" rx="12" ry="8" fill="#DDEBFF"/><ellipse cx="64" cy="28" rx="12" ry="8" fill="#DDEBFF"/><path d="M84 56L96 58L84 62Z" fill="${K.ink}"/>`,
'мост':`<path d="M4 60Q50 10 96 60" stroke="${K.brown}" stroke-width="10" fill="none"/><path d="M4 60H96" stroke="${K.brown}" stroke-width="8"/><path d="M24 40V60M50 30V60M76 40V60" stroke="${K.brown}" stroke-width="5"/><path d="M0 80Q25 70 50 80T100 80V100H0Z" fill="#9ED3F0"/>`,
'мыло':`<rect x="14" y="36" width="72" height="42" rx="16" fill="#FFB8D0"/><ellipse cx="44" cy="48" rx="16" ry="5" fill="#FFE3EE"/><circle cx="76" cy="22" r="9" fill="none" stroke="#9FC3F0" stroke-width="3"/><circle cx="60" cy="16" r="5" fill="none" stroke="#9FC3F0" stroke-width="3"/>`,
'муха':`<ellipse cx="34" cy="34" rx="16" ry="12" fill="#DDEBFF" transform="rotate(-25 34 34)"/><ellipse cx="66" cy="34" rx="16" ry="12" fill="#DDEBFF" transform="rotate(25 66 34)"/><ellipse cx="50" cy="60" rx="18" ry="24" fill="#3A4766"/><circle cx="50" cy="34" r="12" fill="#3A4766"/><circle cx="44" cy="32" r="5" fill="#E8667A"/><circle cx="56" cy="32" r="5" fill="#E8667A"/>`,
'морковь':`<path d="M50 94L32 34H68Z" fill="${K.orange}"/><path d="M50 34L40 6M50 34L50 4M50 34L62 8" stroke="${K.green}" stroke-width="7" stroke-linecap="round"/><path d="M40 50H50M46 66H56M44 80H52" stroke="#C85A0C" stroke-width="3"/>`,
'сок':`<rect x="28" y="22" width="44" height="68" rx="6" fill="${K.orange}"/><path d="M28 22L40 10H72V22" fill="#FFB067"/><rect x="34" y="44" width="32" height="24" rx="4" fill="#fff"/><circle cx="50" cy="56" r="8" fill="${K.orange}"/><path d="M60 10V0" stroke="${K.ink}" stroke-width="3"/>`,
'сыр':`<path d="M10 70L80 34L92 70Z" fill="${K.yel}"/><path d="M10 70H92V84H10Z" fill="#F2BE3C"/><circle cx="50" cy="60" r="6" fill="#F2BE3C"/><circle cx="72" cy="56" r="4" fill="#F2BE3C"/><circle cx="34" cy="76" r="4" fill="#E0A82A"/>`,
'сова':`<ellipse cx="50" cy="58" rx="30" ry="34" fill="${K.brown}"/><ellipse cx="50" cy="66" rx="18" ry="22" fill="#D8BC98"/><circle cx="38" cy="42" r="11" fill="#fff"/><circle cx="62" cy="42" r="11" fill="#fff"/><circle cx="38" cy="42" r="5" fill="${K.ink}"/><circle cx="62" cy="42" r="5" fill="${K.ink}"/><path d="M46 52L50 60L54 52Z" fill="${K.orange}"/><path d="M24 30L30 18L38 30M76 30L70 18L62 30" fill="${K.brown}"/>`,
'санки':`<path d="M10 56H84Q94 56 92 44" stroke="${K.blue}" stroke-width="5" fill="none"/><rect x="16" y="40" width="60" height="10" rx="3" fill="#E35B4A"/><path d="M24 50V66M68 50V66" stroke="${K.blue}" stroke-width="4"/><path d="M8 68H90Q96 68 96 60" stroke="${K.blue}" stroke-width="5" fill="none"/>`,
'слон':`<ellipse cx="54" cy="52" rx="34" ry="24" fill="${K.grey}"/><rect x="28" y="62" width="12" height="26" rx="4" fill="${K.grey}"/><rect x="64" y="62" width="12" height="26" rx="4" fill="${K.grey}"/><circle cx="24" cy="40" r="16" fill="${K.grey}"/><ellipse cx="34" cy="40" rx="10" ry="14" fill="#A6AFBF"/><path d="M12 46Q4 70 14 82" stroke="${K.grey}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="20" cy="36" r="3" fill="${K.ink}"/>`,
'сумка':`<path d="M34 34Q34 12 50 12Q66 12 66 34" stroke="${K.ink}" stroke-width="6" fill="none"/><rect x="18" y="32" width="64" height="54" rx="10" fill="${K.vio}"/><rect x="18" y="32" width="64" height="16" rx="8" fill="#9370E0"/><circle cx="50" cy="48" r="5" fill="${K.yel}"/>`,
'дым':`<rect x="32" y="56" width="22" height="40" fill="#B5553F"/><path d="M42 50Q30 38 42 30Q54 22 46 12" stroke="#B8C0D0" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="62" cy="24" r="10" fill="#D5DAE3"/><circle cx="76" cy="14" r="8" fill="#E3E7EE"/>`,
'мышь':`<ellipse cx="50" cy="62" rx="30" ry="20" fill="${K.grey}"/><circle cx="26" cy="46" r="12" fill="${K.grey}"/><circle cx="20" cy="36" r="8" fill="#FFB8D0"/><circle cx="20" cy="54" r="3" fill="${K.ink}"/><path d="M80 66Q96 70 92 86" stroke="#FFB8D0" stroke-width="4" fill="none"/>`,
'рыба':`<path d="M12 50Q46 20 78 50Q46 80 12 50Z" fill="${K.teal}"/><path d="M78 50L96 34V66Z" fill="${K.teal}"/><circle cx="30" cy="46" r="4" fill="#fff"/><circle cx="31" cy="46" r="2" fill="${K.ink}"/><path d="M46 36Q54 50 46 64" stroke="#0F7F72" stroke-width="3" fill="none"/>`,
'бык':`<path d="M14 30Q20 14 34 26M86 30Q80 14 66 26" stroke="#E8DCC4" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="50" rx="30" ry="28" fill="${K.brown}"/><ellipse cx="50" cy="66" rx="20" ry="12" fill="#D8BC98"/><circle cx="38" cy="44" r="4" fill="${K.ink}"/><circle cx="62" cy="44" r="4" fill="${K.ink}"/><circle cx="44" cy="66" r="3" fill="${K.ink}"/><circle cx="56" cy="66" r="3" fill="${K.ink}"/>`,
'кот':`<path d="M24 40L28 10L46 30ZM76 40L72 10L54 30Z" fill="${K.grey}"/><circle cx="50" cy="54" r="32" fill="${K.grey}"/><circle cx="38" cy="50" r="5" fill="${K.ink}"/><circle cx="62" cy="50" r="5" fill="${K.ink}"/><path d="M46 62L54 62L50 67Z" fill="${K.pink}"/><path d="M20 62H38M62 62H80M22 70H38M62 70H78" stroke="${K.ink}" stroke-width="2"/>`,
'дом':`<rect x="22" y="46" width="56" height="42" fill="${K.yel}"/><path d="M12 50L50 16L88 50Z" fill="${K.orange}"/><rect x="43" y="62" width="14" height="26" fill="${K.vio}"/>`,
'шар':`<ellipse cx="50" cy="40" rx="26" ry="30" fill="#E35B4A"/><path d="M50 70L46 76H54Z" fill="#E35B4A"/><path d="M50 76Q42 86 52 96" stroke="${K.ink}" stroke-width="2" fill="none"/><ellipse cx="40" cy="30" rx="6" ry="10" fill="#F28B7E"/>`,
'лук':`<path d="M50 6L46 26M50 6L56 26" stroke="${K.green}" stroke-width="4"/><path d="M50 24Q20 50 34 80Q50 92 66 80Q80 50 50 24Z" fill="#B57BD6"/>`,
'жук':`<ellipse cx="50" cy="58" rx="26" ry="30" fill="#2E9E5B"/><path d="M50 28V88" stroke="#1C6B3C" stroke-width="3"/><circle cx="50" cy="24" r="12" fill="${K.ink}"/><path d="M24 50L10 44M24 64L8 66M76 50L90 44M76 64L92 66" stroke="${K.ink}" stroke-width="3"/>`,
'сом':`<path d="M10 54Q40 30 76 46L94 36V72L76 62Q40 76 10 54Z" fill="#5E6E8C"/><circle cx="24" cy="50" r="3" fill="#fff"/><path d="M14 58Q4 66 6 78M18 60Q14 72 18 82" stroke="#5E6E8C" stroke-width="2" fill="none"/>`,
'усы':`<path d="M50 50Q34 34 16 44Q8 50 14 58Q30 54 50 58Q70 54 86 58Q92 50 84 44Q66 34 50 50Z" fill="#6B4A2E"/>`,
};
const pic=(n,s=96)=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100" role="img" aria-label="${n}">${PIC[n]||''}</svg>`;

/* ===== Буквы первого месяца (порядок методики: А У О М С Ы …) ===== */
const ORDER='А У О М С Ы Л Н Р Ш К Т П Х И З В Д Г Б Ж Э Я Е Ю Ь Ё Й Ч Ц Ф Щ Ъ'.split(' ');
const LET={
 'А':{snd:'а',low:'а',vowel:true,pos:'start',words:['арбуз','автобус','аист','апельсин','акула','ананас'],stretch:'ааарбуз',img:'Шалаш с перекладиной',art:'Рот широко открыт, как у доктора: ааа',similar:['Л','Д','Я']},
 'У':{snd:'у',low:'у',vowel:true,pos:'start',words:['утка','улитка','удочка','утюг'],stretch:'уууутка',img:'Сучок на дереве — как У',art:'Губы трубочкой вперёд: ууу',similar:['Ч','Х','Ц']},
 'О':{snd:'о',low:'о',vowel:true,pos:'start',words:['окно','облако','осёл','огурец','оса'],stretch:'ооокно',img:'Круглое колечко — это О',art:'Губы колечком: ооо',similar:['С','Ю','Э']},
 'М':{snd:'м',low:'м',pos:'start',words:['мост','мыло','муха','морковь'],stretch:'мммост',img:'Две горки рядом — буква М',art:'Губы сомкнуты, гудим: ммм',similar:['Л','Н','Ш']},
 'С':{snd:'с',low:'с',pos:'start',words:['сок','сыр','сова','санки','слон','сумка'],stretch:'сссок',img:'Надкусанная сушка — буква С',art:'Улыбка, кончик языка за нижними зубами, дуем холодный воздух: ссс',similar:['О','Е','Э']},
 'Ы':{snd:'ы',low:'ы',vowel:true,pos:'mid',words:['сыр','дым','мышь','рыба','бык'],stretch:'дыыым',img:'Палочка и колесо — буква Ы',art:'Как будто тянем тяжёлое: ыыы',similar:['Ь','Б','Ъ']},
};
const DISTRACT=['кот','дом','шар','лук','жук'];
const NOY=['кот','дом','шар','лук','жук','сок','сова','утка','окно','мост'];

/* ===== Истории: родитель выбирает, ребёнок проходит ===== */
const STORIES={
 forest:{title:'Лесная тропа',theme:'Животные',color:K.green,short:'Лисёнок ведёт ребёнка по лесной тропе к домику. Каждая миссия — новая точка на карте: поляна, озеро, мостик…',fits:'Любит животных и истории про них',what:'Поляна А, Озеро У, Мостик А и У — и дальше к Лесному дому. По пути встречаем Аиста, Утку, Ослика и других жителей',ex:'Украсить поляну картинками на звук [а] и собрать лесную открытку',
  items:{'А':'аист','У':'утка','О':'осёл','М':'мышь','С':'сова','Ы':'рыба'},
  names:{'А':'Аист','У':'Утка','О':'Ослик','М':'Мышонок','С':'Сова','Ы':'Рыбка'},
  goal:'разбудить', done:'снова говорит', place:'домик', start:'Лисёнок зовёт в путь по лесной тропе — к Лесному дому!',
  final:'Мы дошли до Лесного дома! Все жители встречают нас.'},
 workshop:{title:'Мастерская Тима',theme:'Конструирование',color:K.orange,short:'Ребёнок с Тимом строит игрушечный городок: каждая буква — новая постройка с табличкой.',fits:'Любит конструкторы, машинки, что-то строить',what:'Каждая новая буква — новая постройка в городке: автобус, мост, окно, санки',ex:'Собрать автобус и подписать его буквой А',
  items:{'А':'автобус','У':'удочка','О':'окно','М':'мост','С':'санки','Ы':'дым'},
  names:{'А':'Автобус','У':'Удочка','О':'Окно','М':'Мост','С':'Санки','Ы':'Дым из трубы'},
  goal:'собрать', done:'собрали', place:'постройка', start:'В мастерской Тима — детали для целого городка. Соберём его вместе?',
  final:'Городок построен: по мосту едет автобус, из трубы идёт дым!'},
 theatre:{title:'Сказочный театр',theme:'Сказки',color:K.vio,short:'Звери готовят спектакль: ребёнок находит актёров и угощения и подписывает афишу.',fits:'Любит сказки, переодевания, играть в роли',what:'Каждая новая буква зовёт на сцену актёра или реквизит: улитку, слона, облако',ex:'Позвать на сцену Улитку и подписать её место буквой У',
  items:{'А':'ананас','У':'улитка','О':'облако','М':'муха','С':'слон','Ы':'бык'},
  names:{'А':'Ананас для пира','У':'Улитка-актриса','О':'Облако-декорация','М':'Муха-певица','С':'Слон-силач','Ы':'Бычок-барабанщик'},
  goal:'позвать на сцену', done:'на сцене', place:'место на сцене', start:'Звери готовят сказочный спектакль, но актёры потерялись. Найдём их по звукам?',
  final:'Спектакль начинается — все актёры на сцене!'},
};

/* ===== Программа первого месяца группы 1 ===== */
const READ={
 'У':{syl:['АУ','УА'],words:[]},
 'О':{syl:['АУ','УА','ОУ'],words:[]},
 'М':{syl:['МА','МО','МУ','АМ','ОМ','УМ'],words:[]},
 'С':{syl:['СА','СО','СУ','АС','ОС','УС'],words:['ОСА','СОМ']},
 'Ы':{syl:['МЫ','СЫ','МА','СО','УМ'],words:['УСЫ','СОМ','ОСА']},
};
const WORDPIC={'ОСА':'оса','СОМ':'сом','УСЫ':'усы'};
function buildProgram(age){
  const P=[]; const L=['А','У','О','М','С','Ы'];
  L.forEach((l,i)=>{
    P.push({id:'new-'+l,kind:'new',L:l});
    P.push({id:'fix-'+l,kind:'fix',L:l});
    if(age===5 && i<3) P.push({id:'fix2-'+l,kind:'fix',L:l});
    if(READ[l]) P.push({id:'read-'+l,kind:'read',L:l});
  });
  return P;
}
const STAGES=['Слышу звуки','Звук и буква','Читаю слоги','Читаю слова','Читаю предложения','Читаю истории'];
const SYLL={'аист':'а-ист','утка':'ут-ка','осёл':'о-сёл','мышь':'мышь','сова':'со-ва','рыба':'ры-ба','автобус':'ав-то-бус','удочка':'у-доч-ка','окно':'ок-но','мост':'мост','санки':'сан-ки','дым':'дым','ананас':'а-на-нас','улитка':'у-лит-ка','облако':'об-ла-ко','муха':'му-ха','слон':'слон','бык':'бык'};
const PATHS={forest:['По мостику','Через поляну'],workshop:['Начнём с колёс','Начнём с крыши'],theatre:['Через кулисы','Через зрительный зал']};
const GOQ={
 forest:{q:{'А':'Как пойдём к Аисту?','У':'Как пойдём к Утке?','О':'Как пойдём к Ослику?','М':'Как пойдём к Мышонку?','С':'Как пойдём к Сове?','Ы':'Как пойдём к Рыбке?'},s:{'А':'Сегодня идём в гости к Аисту.','У':'Сегодня идём в гости к Утке.','О':'Сегодня идём в гости к Ослику.','М':'Сегодня идём в гости к Мышонку.','С':'Сегодня идём в гости к Сове.','Ы':'Сегодня идём в гости к Рыбке.'}},
 workshop:{q:{'А':'С чего начнём собирать автобус?','У':'С чего начнём делать удочку?','О':'С чего начнём строить окно?','М':'С чего начнём строить мост?','С':'С чего начнём мастерить санки?','Ы':'С чего начнём строить трубу для дыма?'},s:{'А':'Сегодня собираем автобус.','У':'Сегодня делаем удочку.','О':'Сегодня строим окно.','М':'Сегодня строим мост.','С':'Сегодня мастерим санки.','Ы':'Сегодня строим трубу, из которой пойдёт дым.'}},
 theatre:{q:{'А':'Как понесём ананас на пир?','У':'Как позовём Улитку на сцену?','О':'Как повесим облако над сценой?','М':'Как позовём Муху-певицу?','С':'Как позовём Слона-силача?','Ы':'Как позовём Бычка-барабанщика?'},s:{'А':'Сегодня готовим ананас для пира.','У':'Сегодня зовём на сцену Улитку-актрису.','О':'Сегодня вешаем облако-декорацию.','М':'Сегодня зовём на сцену Муху-певицу.','С':'Сегодня зовём на сцену Слона-силача.','Ы':'Сегодня зовём на сцену Бычка-барабанщика.'}}};
const PATHPIC={
 forest:['<svg width="150" height="100" viewBox="0 0 150 100" aria-hidden="true"><path d="M0 86 H150" stroke="#9ED3F0" stroke-width="16"/><path d="M10 70 Q75 20 140 70" stroke="#8C6A4A" stroke-width="10" fill="none"/><path d="M30 56v24M55 44v36M75 40v40M95 44v36M120 56v24" stroke="#8C6A4A" stroke-width="6"/></svg>','<svg width="150" height="100" viewBox="0 0 150 100" aria-hidden="true"><path d="M0 80 Q75 46 150 80 V100 H0Z" fill="#38A868"/><circle cx="40" cy="64" r="9" fill="#FFD36D"/><circle cx="78" cy="56" r="9" fill="#FF9DB5"/><circle cx="114" cy="66" r="9" fill="#7848D8"/><path d="M40 73v10M78 65v12M114 75v8" stroke="#2E8F57" stroke-width="3"/></svg>'],
 workshop:['<svg width="150" height="100" viewBox="0 0 150 100" aria-hidden="true"><circle cx="45" cy="55" r="28" fill="#101A36"/><circle cx="45" cy="55" r="12" fill="#B8C0D0"/><circle cx="108" cy="55" r="28" fill="#101A36"/><circle cx="108" cy="55" r="12" fill="#B8C0D0"/></svg>','<svg width="150" height="100" viewBox="0 0 150 100" aria-hidden="true"><path d="M15 70 L75 18 L135 70Z" fill="#F87818"/><rect x="30" y="70" width="90" height="10" rx="3" fill="#8C6A4A"/></svg>'],
 theatre:['<svg width="150" height="100" viewBox="0 0 150 100" aria-hidden="true"><path d="M10 6 H70 Q60 50 72 94 H10Z" fill="#E35B4A"/><path d="M140 6 H80 Q90 50 78 94 H140Z" fill="#C8432F"/><rect x="6" y="2" width="138" height="10" rx="4" fill="#FFD36D"/></svg>','<svg width="150" height="100" viewBox="0 0 150 100" aria-hidden="true"><rect x="14" y="24" width="26" height="18" rx="6" fill="#7848D8"/><rect x="46" y="24" width="26" height="18" rx="6" fill="#7848D8"/><rect x="78" y="24" width="26" height="18" rx="6" fill="#7848D8"/><rect x="110" y="24" width="26" height="18" rx="6" fill="#7848D8"/><rect x="14" y="48" width="26" height="18" rx="6" fill="#9B78EA"/><rect x="46" y="48" width="26" height="18" rx="6" fill="#9B78EA"/><rect x="78" y="48" width="26" height="18" rx="6" fill="#9B78EA"/><rect x="110" y="48" width="26" height="18" rx="6" fill="#9B78EA"/><rect x="14" y="72" width="26" height="18" rx="6" fill="#B79CF0"/><rect x="46" y="72" width="26" height="18" rx="6" fill="#B79CF0"/><rect x="78" y="72" width="26" height="18" rx="6" fill="#B79CF0"/><rect x="110" y="72" width="26" height="18" rx="6" fill="#B79CF0"/></svg>']};
/* ===== Иллюстрации историй ===== */
const SCENES={
forest:()=>`<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="180" fill="#CFEFE0"/><circle cx="268" cy="34" r="20" fill="#FFD36D"/><path d="M0 110 Q60 70 130 100 T320 90 V180 H0Z" fill="#7FCB9A"/><path d="M0 135 Q90 105 180 130 T320 120 V180 H0Z" fill="#38A868"/><ellipse cx="230" cy="150" rx="48" ry="12" fill="#9ED3F0"/>
${[[30,92,22],[62,84,17],[290,82,20],[262,96,15]].map(([x,y,r])=>`<rect x="${x-3}" y="${y}" width="6" height="22" fill="#8C6A4A"/><circle cx="${x}" cy="${y-6}" r="${r}" fill="#2E8F57"/>`).join('')}
<g transform="translate(108 92)"><rect x="0" y="18" width="40" height="30" rx="3" fill="#FFF6E0"/><path d="M-6 20 L20 0 L46 20Z" fill="#F87818"/><rect x="11" y="23" width="18" height="11" rx="3" fill="#fff" stroke="#DCE3F0"/><text x="20" y="32" text-anchor="middle" font-family="Andika" font-weight="700" font-size="10" fill="#101A36">А</text><rect x="15" y="36" width="10" height="12" fill="#8C6A4A"/></g>
<g transform="translate(160 100) scale(.42)">${PIC['аист']}</g><g transform="translate(196 118) scale(.32)">${PIC['утка']}</g><g transform="translate(60 112) scale(.34)">${PIC['сова']}</g></svg>`,
workshop:()=>`<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="180" fill="#FFE6CC"/><circle cx="54" cy="36" r="18" fill="#FFD36D"/>
${[[150,60,40,70,'#7848D8'],[196,40,46,90,'#0868F8'],[248,70,38,60,'#18A898'],[96,78,44,52,'#F87818']].map(([x,y,w,h,c])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/>${[0,1,2].map(i=>[0,1].map(j=>`<rect x="${x+7+j*(w/2-2)}" y="${y+8+i*16}" width="${w/2-12}" height="9" rx="2" fill="#fff" opacity=".85"/>`).join('')).join('')}`).join('')}
<path d="M0 132 H320 V180 H0Z" fill="#8A94A6"/><path d="M0 154 H320" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/><path d="M200 130 Q250 100 300 130" stroke="#8C6A4A" stroke-width="6" fill="none"/>
<g transform="translate(40 120) scale(.5)">${PIC['автобус']}</g><path d="M268 40 V10 H300" stroke="#101A36" stroke-width="4" fill="none"/><path d="M300 10 V30" stroke="#101A36" stroke-width="2"/><rect x="292" y="30" width="16" height="10" fill="#FFD36D"/><rect x="84" y="60" width="10" height="18" fill="#B5553F"/><path d="M90 56 Q82 46 92 40 Q102 34 94 24" stroke="#D5DAE3" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`,
theatre:()=>`<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="180" fill="#3A1F6B"/><path d="M60 0 L120 140 H200 L260 0Z" fill="#FFD36D" opacity=".18"/>
<path d="M0 0 H320 V22 Q300 34 280 22 Q260 34 240 22 Q220 34 200 22 Q180 34 160 22 Q140 34 120 22 Q100 34 80 22 Q60 34 40 22 Q20 34 0 22Z" fill="#E35B4A"/>
<path d="M0 0 H52 Q40 70 58 140 H0Z" fill="#C8432F"/><path d="M320 0 H268 Q280 70 262 140 H320Z" fill="#C8432F"/><rect x="0" y="138" width="320" height="42" fill="#8C5A3C"/><rect x="0" y="136" width="320" height="6" fill="#B07A52"/>
${[[70,10],[110,14],[150,8],[190,14],[230,10]].map(([x,y])=>`<circle cx="${x+20}" cy="${y+26}" r="4" fill="#FFD36D"/>`).join('')}
<g transform="translate(150 84) scale(.6)">${PIC['слон']}</g><g transform="translate(100 104) scale(.38)">${PIC['улитка']}</g><g transform="translate(206 70) scale(.36)">${PIC['облако']}</g></svg>`,
};
const STORYHERO={forest:'b_fox',workshop:'b_tim',theatre:'b_girl'};

/* ===== Дата ===== */
const pad=n=>String(n).padStart(2,'0');
const keyOf=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fromKey=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d);};
const addDays=(k,n)=>{const d=fromKey(k);d.setDate(d.getDate()+n);return keyOf(d);};
const today=()=>addDays(keyOf(new Date()),(ST&&ST.settings&&ST.settings.offset)||0);
const wd=k=>(fromKey(k).getDay()+6)%7; // 0 = Пн
const DN=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
const MONTHS=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const human=k=>{const d=fromKey(k);return `${DN[wd(k)]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=(a,n)=>shuffle(a).slice(0,n);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ===== Состояние и хранение ===== */
let ST=null;
const LSKEY='smekalyata-v1';
function fresh(){return {v:1,stage:'welcome',child:{name:'',age:6,months:0,kg:'',letters:'',naming:'',reads:'',sounds:[],logoped:'',hearing:'',device:'',mic:'',fam:'',priority:[],who:'',firstSnd:'',nameRead:'',concl:'',vision:'',att:'',err:'',hand:'',pencil:'',time:'',interests:[],prior:[],attitude:'',lang:''},auth:null,fstep:0,
 settings:{story:'forest',days:[0,1,3,4],free:true,limit:8,offset:0},
 entry:null,skills:{},pos:0,pending:[],lowStreak:0,sessions:[],screen:{},works:{},family:{},games:{},
 wallet:{coins:0,stars:0,day:{},log:[],starKeys:[],owned:[],hidden:[],outfit:{},gifts:[],album:[],games:{}},paused:null,bonus:{},pver:2,plan:{tariff:'',auto:true,pause:false,reminders:true}};}
function migrate(s){const f=fresh(); if(!s||typeof s!=='object') return f; for(const k in f){ if(s[k]===undefined||s[k]===null&&f[k]!==null) s[k]=f[k]; else if(f[k]&&typeof f[k]==='object'&&!Array.isArray(f[k])&&typeof s[k]==='object'){ for(const kk in f[k]) if(s[k][kk]===undefined) s[k][kk]=f[k][kk]; } } ['sounds','priority'].forEach(k=>{if(!Array.isArray(s.child[k])) s.child[k]=[];}); if(!Array.isArray(s.settings.days)) s.settings.days=[0,1,3,4]; return s;}
const Store={db:null,ref:null,timer:null,
 initLocal(){ try{const raw=localStorage.getItem(LSKEY); if(raw) ST=JSON.parse(raw);}catch(e){} ST=migrate(ST); setSync('Прогресс сохраняется в этом браузере'); },
 async initRemote(){
  try{ if(!(window.claude&&claude.use)) return false;
    const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
    if(!db||!user) return false; const id=await user.id(); if(!id) return false;
    this.db=db; this.ref=db.doc('data/users/'+id+'/state');
    const snap=await Promise.race([this.ref.get(),new Promise(r=>setTimeout(()=>r(null),8000))]);
    let changed=false;
    if(snap&&snap.exists){const d=snap.data(); if(d&&d.json){const remote=JSON.parse(d.json); if(!ST.savedAt||(remote.savedAt||0)>ST.savedAt){ST=migrate(remote);changed=true;}}}
    setSync('Прогресс сохраняется в вашем аккаунте'); return true;
  }catch(e){ return false; }
 },
 save(){ST.savedAt=Date.now(); try{localStorage.setItem(LSKEY,JSON.stringify(ST));}catch(e){}
  if(this.ref){clearTimeout(this.timer); this.timer=setTimeout(async()=>{try{await this.ref.set({json:JSON.stringify(ST),at:ST.savedAt});}catch(e){}},1200);}
 },
 reset(){ST=fresh(); this.save();}
};
let syncNote=''; function setSync(t){syncNote=t;}

/* ===== Умения ===== */
const STL={none:'Не проверено',learning:'Изучается',helped:'С помощью',prelim:'Освоено предварительно',confirmed:'Подтверждено',repeat:'Требуется повторение'};
function sk(k){return ST.skills[k]||(ST.skills[k]={st:'none',level:0,ok:0,err:0,checks:[],rev:[],revDone:[]});}
function letterState(L){const a=sk('snd:'+L).st,b=sk('let:'+L).st; const r=['repeat','none','learning','helped','prelim','confirmed'];
 if(a==='repeat'||b==='repeat') return 'repeat'; if(a==='confirmed'&&b==='confirmed') return 'confirmed';
 if((a==='prelim'||a==='confirmed')&&(b==='prelim'||b==='confirmed')) return 'prelim';
 if(a==='none'&&b==='none') return 'none'; return 'learning';}
function adjustLevel(k,ok,helped){const s=sk(k); if(ok&&!helped){s.ok++;s.err=0;if(s.ok>=2){s.level=Math.min(2,s.level+1);s.ok=0;}} else if(!ok){s.err++;s.ok=0;if(s.err>=2){s.level=Math.max(0,s.level-1);s.err=0;}}}
function scheduleReviews(k){const s=sk(k),t=today(); s.rev=[1,3,7,14].map(n=>addDays(t,n)); s.revDone=[]; s.prelimDay=t;}
function dueReviews(){const t=today(),out=[];Object.keys(ST.skills).forEach(k=>{const s=ST.skills[k];(s.rev||[]).forEach((d,i)=>{if(d<=t&&!(s.revDone||[]).includes(i)&&!out.find(o=>o.k===k))out.push({k,i,d});});});return out.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);}

/* ===== План: какой урок следующий ===== */
function program(){return buildProgram(ST.child.age);}
function nextLesson(){
 if(ST.pending.length) return ST.pending[0];
 const P=program(); if(ST.pos>=P.length) return {id:'done',kind:'end'};
 const l=P[ST.pos];
 if(l.kind==='new'&&ST.entry&&ST.entry.known&&ST.entry.known.includes(l.L)&&letterState(l.L)!=='prelim'&&letterState(l.L)!=='confirmed') return {...l,kind:'verify'};
 if(l.kind==='new'&&(letterState(l.L)==='prelim'||letterState(l.L)==='confirmed')) {ST.pos++; return nextLesson();}
 return l;
}
const KINDT={new:'Новая буква',fix:'Закрепление',verify:'Проверка знакомой буквы',read:'Читаем слоги',help:'Помощь: различаем звук',end:'Месяц пройден'};
function lessonTitle(l){if(l.kind==='end')return 'Первый месяц пройден';const S=STORIES[ST.settings.story];const pi=program().findIndex(p=>p.id===l.id); const nm=pi>=0&&typeof placeName==='function'?placeName(pi).replace(/ [А-ЯЁ]( и [А-ЯЁ])?$/,'').replace(/: читаем$/,''):S.names[l.L]; if(l.kind==='cons') return `${nm}: различаем ${l.L} и ${l.L2}`;
 switch(l.kind){case 'new':return `${nm}: звук [${LET[l.L].snd}] и буква ${l.L}`;case 'verify':return `${nm}: проверяем букву ${l.L}`;case 'fix':return `${nm}: закрепляем ${l.L}`;
 case 'read':return `Читаем слоги: ${READ[l.L].syl.slice(0,3).join(', ')}`;case 'help':return `Слушаем звук [${LET[l.L].snd}] ещё раз`;}return '';}
function isSchoolDay(k){k=k||today(); if(ST.plan&&ST.plan.pause) return false; if(!ST.sessions.length&&ST.entry&&k===today()) return true; return ST.settings.days.includes(wd(k));}
function sessionToday(){return ST.sessions.find(s=>s.date===today()&&s.complete);}
function usedSec(k){return ST.screen[k||today()]||0;}
function limitSec(){return (ST.settings.limit+((ST.bonus||{})[today()]||0))*60;}

/* ===== Задания ===== */
function sndTask(L,level,exclude=[]){
 const info=LET[L]; const n=[2,3,4][level];
 const target=pick(info.words.filter(w=>!exclude.includes(w)),1)[0]||pick(info.words,1)[0];
 const others=Object.keys(LET).filter(x=>x!==L).flatMap(x=>LET[x].words); const pool=(info.pos==='mid'?NOY:DISTRACT.concat(others)).filter(w=>info.pos==='mid'?!w.includes(info.snd):!w.startsWith(info.snd));
 const opts=shuffle([target,...pick(pool.filter(w=>w!==target),n-1)]);
 return {type:'snd',L,q:info.pos==='mid'?`В каком слове слышно [${info.snd}]?`:`Что начинается со звука [${info.snd}]?`,say:info.pos==='mid'?`В каком слове слышно ${info.snd}?`:`Что начинается со звука [${info.snd}]?`,opts,ans:target,skill:'snd:'+L,hint:info.pos==='mid'?`Слушай: ${target.replace(info.snd,info.snd+info.snd+info.snd)}`:`Слушай, как я тяну: ${info.snd}${info.snd}${target}`};
}
function letTask(L,level){
 const info=LET[L]; const n=[2,3,4][level];
 const far=['Ш','Ж','Ф','Т','Х','К','Б','Р'].filter(x=>!info.similar.includes(x)&&x!==L);
 let opts,q,ans=L,low=false;
 if(level===0){opts=shuffle([L,...pick(far,1)]);} else if(level===1){opts=shuffle([L,...pick(info.similar,2)]);} else {low=true;ans=info.low;opts=shuffle([info.low,...pick(info.similar.map(x=>x.toLowerCase()),2),pick(far,1)[0].toLowerCase()]);}
 q=low?`Где маленькая буква ${info.low}?`:`Где буква ${L}?`;
 return {type:'let',L,q,say:low?`Найди маленькую букву ${info.snd}.`:`Где буква ${info.snd}?`,opts:opts.slice(0,n),ans,skill:'let:'+L,hint:`Вспомни: ${info.img.toLowerCase()}.`};
}
function sylTask(L){const S=READ[L].syl;const t=pick(S,1)[0];const others=Object.values(READ).flatMap(r=>r.syl).filter(s=>s!==t);
 return {type:'syl',L,q:'Какой слог я сказал?',say:`Найди: ${t.toLowerCase()}`,opts:shuffle([t,...pick([...new Set(others)],2)]),ans:t,skill:'read:'+L,hint:`Слушай: ${t[0].toLowerCase()}${t[0].toLowerCase()}${t[0].toLowerCase()}-${t.slice(1).toLowerCase()}`};}
function aloudTask(L,item){return {type:'aloud',L,item,q:'Прочитай вслух',say:'Прочитай вслух. Взрослый отметит, как получилось.',skill:'read:'+L};}
function wordPickTask(w){const p=WORDPIC[w];return {type:'wordpick',q:'Прочитай слово и найди картинку',say:'Прочитай слово про себя или вслух и найди картинку.',word:w,opts:shuffle([p,...pick(Object.values(WORDPIC).filter(x=>x!==p).concat(['кот','дом']),2)]),ans:p,skill:'read:'+(w.includes('Ы')?'Ы':'С')};}

function buildMissionStd(l){
 const L=l.L, lv=k=>sk(k).level, k=l.kind;
 const M={lesson:l,steps:[],stars:0,res:{train:{ok:0,err:0,hints:0},check:[],aloud:[],review:[]}};
 // 0. Вход и повтор: герой напоминает прошлое, повторяем знакомое
 const due=dueReviews().slice(0,3);
 due.forEach(d=>{const [t,X]=d.k.split(':'); if(!LET[X])return; const task=t==='snd'?sndTask(X,1):t==='let'?letTask(X,1):sylTask(X); task.review=d; M.steps.push({part:0,kind:'task',mode:'review',task});});
 if(!due.length) M.steps.push({part:0,kind:'clap'});
 // 1. Объяснение: видео о звуке, повтор звука, видео о букве, обведение
 if(k==='new'){ M.steps.push({part:1,kind:'video',vt:'snd1'},{part:1,kind:'say'},{part:1,kind:'video',vt:'let1'},{part:1,kind:'trace'}); }
 else if(k==='help'){ M.steps.push({part:1,kind:'video',vt:'help'},{part:1,kind:'say'},{part:1,kind:'trace'}); }
 else if(k==='read'){ M.steps.push({part:1,kind:'video',vt:'blend'}); const sy=READ[L].syl; M.steps.push({part:1,kind:'say',item:sy.find(x=>x[0]===L)||sy[0]}); }
 else { M.steps.push({part:1,kind:'remind'}); if(k==='fix') M.steps.push({part:1,kind:'trace'}); }
 // 2. Тренировка: звук в словах, выбор задания (собрать букву / дорожка из букв), найти букву
 if(k==='read'){ [0,1,2].forEach(()=>M.steps.push({part:2,kind:'task',mode:'train',task:sylTask(L)})); }
 else if(k==='help'){ [0,1].forEach(()=>M.steps.push({part:2,kind:'task',mode:'train',task:sndTask(L,0)})); M.steps.push({part:2,kind:'build'}); }
 else if(k!=='verify'){ const used=[]; const t1=sndTask(L,lv('snd:'+L),used); used.push(t1.ans); M.steps.push({part:2,kind:'task',mode:'train',task:t1}); M.steps.push({part:2,kind:'choice'},{part:2,kind:'chosen'}); M.steps.push({part:2,kind:'task',mode:'train',task:letTask(L,lv('let:'+L))}); M.trainWords=used;}
 // 3. Применение в истории
 M.steps.push({part:3,kind:'apply'});
 // 4. Проверка без подсказок
 if(k==='read'){ const items=pick(READ[L].syl.slice(1),READ[L].words.length?3:4).concat(READ[L].words.length?pick(READ[L].words,1):[]);
   items.forEach(it=>M.steps.push({part:4,kind:'task',mode:'check',task:aloudTask(L,it)}));
   if(READ[L].words.length) M.steps.push({part:4,kind:'task',mode:'check',task:wordPickTask(pick(READ[L].words,1)[0])}); }
 else if(k==='help'){ [0,1,2].forEach(()=>M.steps.push({part:4,kind:'task',mode:'check',task:sndTask(L,0)})); }
 else { const used=(M.trainWords||[]).slice(); [0,1,2].forEach(()=>{const t=sndTask(L,1,used);used.push(t.ans);M.steps.push({part:4,kind:'task',mode:'check',task:t});}); [0,1,2].forEach(i=>M.steps.push({part:4,kind:'task',mode:'check',task:letTask(L,i===2?2:1)})); }
 M.steps.push({part:4,kind:'result'},{part:4,kind:'family'});
 return M;
}

/* ===== Итоги занятия ===== */
function finishMission(M){
 const l=M.lesson,L=l.L,t=today(); const R=M.res;
 const okN=R.check.filter(c=>c.ok).length, n=R.check.length;
 const aloudSam=R.aloud.filter(a=>a.mark==='sam').length, aloudN=R.aloud.length;
 let passed,score,total;
 if(l.kind==='read'){score=aloudSam+R.check.filter(c=>c.ok).length; total=aloudN+R.check.length; passed=score>=total-1;
   const s=sk('read:'+L); s.checks.push({d:t,ok:score,n:total}); if(passed){if(s.st==='prelim'&&s.prelimDay!==t)s.st='confirmed';else{s.st='prelim';scheduleReviews('read:'+L);}} else s.st=aloudSam>0?'helped':'learning';}
 else { score=okN; total=n; const sndOk=R.check.filter(c=>c.skill==='snd:'+L&&c.ok).length, sndN=R.check.filter(c=>c.skill==='snd:'+L).length, letOk=R.check.filter(c=>c.skill==='let:'+L&&c.ok).length, letN=R.check.filter(c=>c.skill==='let:'+L).length;
   passed = l.kind==='help' ? okN>=2 : okN>=Math.max(1,n-1);
   const keys=[...new Set(R.check.map(c=>c.skill))]; if(l.kind==='cons') passed=okN>=n-1;
   keys.map(k=>[k,R.check.filter(c=>c.skill===k&&c.ok).length,R.check.filter(c=>c.skill===k).length]).forEach(([k,o,nn])=>{if(!nn)return;const s=sk(k);s.checks.push({d:t,ok:o,n:nn});
     if(passed&&o>=nn-1){ if((s.st==='prelim')&&s.prelimDay&&s.prelimDay!==t) s.st='confirmed'; else if(s.st!=='confirmed'){s.st='prelim';scheduleReviews(k);} }
     else s.st = R.train.hints||R.train.err ? 'helped':'learning';});
 }
 // повторы из разминки
 R.review.forEach(r=>{const s=sk(r.k); s.revDone=s.revDone||[]; if(r.ok){s.revDone.push(r.i); if(s.st==='prelim'&&s.prelimDay!==t) s.st='confirmed';} else {s.st='repeat'; const X=r.k.split(':')[1]; if(!ST.pending.find(p=>p.L===X&&p.kind==='fix')) ST.pending.push({id:'rep-'+X+'-'+t,kind:'fix',L:X,from:'review'});}});
 // что дальше
 const fromPending=ST.pending.length&&ST.pending[0].id===l.id;
 if(fromPending) ST.pending.shift();
 if(passed){ ST.lowStreak=0; if(!fromPending){ ST.pos++; if(l.kind==='verify'){const P=program(); while(P[ST.pos]&&P[ST.pos].L===L&&P[ST.pos].kind==='fix') ST.pos++;} } else { const P=program(); const cur=P[ST.pos]; if(cur&&cur.L===L&&(cur.kind==='new'||cur.kind===l.kind)) ST.pos++; } }
 else { const low = total? score/total < 4/6 : true; ST.lowStreak = low ? ST.lowStreak+1 : 0;
   if(ST.lowStreak>=2){ ST.pending.unshift({id:'help-'+L+'-'+t,kind:'help',L}); ST.lowStreak=0; }
   else ST.pending.unshift({id:'fix-'+L+'-'+t,kind:l.kind==='read'?'read':'fix',L}); }
 if(l.kind==='new'||l.kind==='verify'||(l.kind==='fix'&&passed)) ST.works[L]=ST.works[L]||(passed?t:null);
 const sess={date:t,lesson:l,title:lessonTitle(l),kind:l.kind,L,score,total,passed,train:R.train,check:R.check.map(c=>({q:c.q,ok:c.ok,ans:c.ans,got:c.got,skill:c.skill})),aloud:R.aloud,review:R.review.map(r=>({k:r.k,ok:r.ok})),complete:true,sec:M.sec||0};
 sess.prev=l.prev||null; sess.L2=l.L2||null; sess.lid=l.id; ST.sessions.push(sess); Store.save(); return sess;
}
function nextAfterText(){const l=nextLesson(); return l.kind==='end'?'Первый месяц пройден — дальше буквы Л, Н, Р':lessonTitle(l);}
function familyCardStd(s){ if(!s) return null; const L=s.L, i=LET[L];
 if(s.kind==='read'){const sy=READ[L].syl; return {t:'Слоги на листочках',min:3,steps:[`Напишите крупно на трёх листочках: ${sy.slice(0,3).join(', ')}.`,`Ребёнок читает слог вслух: тянет первый звук и «съезжает» на гласную. Не называйте ответ заранее.`,`Поменяйте одну букву (например, ${sy[0]} → ${sy[1]||sy[0]}) и попросите прочитать новый слог.`,`Поменяйтесь ролями: вы читаете, ребёнок проверяет.`],next:'В следующей миссии ребёнок прочитает новые слоги без подсказки — так проверим, что навык закрепился.'};}
 if(i.pos==='mid') return {t:`Где спрятался [ы]?`,min:3,steps:[`Назовите по очереди: сыр, кот, дым, дом, мышь.`,`Ребёнок хлопает, если слышит [ы] внутри слова. Если трудно — протяните звук: «сыыыр».`,`Поменяйтесь: ребёнок называет слова, вы хлопаете.`,`По желанию: выложите букву Ы из шнурка или палочек.`],next:'В следующей миссии проверим [ы] на новых озвученных картинках.'};
 const ex=i.words.slice(0,2).join(', ');
 return {t:`Найди дома на [${i.snd}]`,min:3,steps:[`Возьмите 4 предмета, один-два из них — на звук [${i.snd}] (например: ${ex}). Назовите каждый вслух.`,`Попросите ребёнка выбрать то, что начинается со звука [${i.snd}]. Если трудно — протяните звук на другом примере («${i.stretch}»), но ответ не подсказывайте.`,`Поменяйтесь: пусть ребёнок загадает вам предмет на [${i.snd}].`,`По желанию: выложите букву ${L} из шнурка, палочек или пальцами на столе.`],next:`В следующей миссии проверим [${i.snd}] и букву ${L} на новых картинках — сам, без подсказки. Отметка взрослого не заменяет проверку.`};
}

/* ===== Документы (проекты — до запуска проверяет юрист) ===== */
const OPER='[Наименование организации], ИНН [ИНН], ОГРН [ОГРН], адрес: [адрес]';
const DOCS={
 terms:{t:'Пользовательское соглашение',s:[
  ['1. Что это за документ','Соглашение между '+OPER+' («Сервис») и родителем или иным законным представителем ребёнка («Пользователь») об использовании образовательной веб-платформы «Смекалята».'],
  ['2. Что даёт Сервис','Доступ к занятиям по обучению чтению для детей 5–7 лет, кабинет родителя с отчётами и материалы для занятий дома. Сервис не является образовательной организацией и не выдаёт документов об образовании.'],
  ['3. Кто может пользоваться','Учётную запись создаёт совершеннолетний законный представитель ребёнка. Ребёнок занимается под его ответственностью.'],
  ['4. Обязанности Пользователя','Указывать достоверные данные, не передавать доступ третьим лицам, соблюдать рекомендации по времени занятий.'],
  ['5. Доступ и оплата','Условия платного доступа, продления, отказа и возврата средств публикуются в отдельной оферте до начала продаж.'],
  ['6. Ответственность','Сервис не гарантирует конкретный результат обучения: темп зависит от ребёнка. Рекомендации платформы не заменяют консультацию логопеда или врача.'],
  ['7. Изменения и контакты','Сервис уведомляет об изменениях соглашения в кабинете. Вопросы: [e-mail поддержки].']]},
 privacy:{t:'Политика конфиденциальности',s:[
  ['1. Оператор',OPER+'. Политика составлена по Федеральному закону № 152-ФЗ «О персональных данных».'],
  ['2. Какие данные мы обрабатываем','Родителя: имя, e-mail или телефон. Ребёнка: имя, возраст, ответы анкеты (знание букв, особенности речи и слуха), результаты занятий и время у экрана.'],
  ['3. Зачем','Подбор занятий, отчёты родителю, напоминания (только с отдельного согласия), улучшение заданий в обезличенном виде.'],
  ['4. Голос','В этой версии запись голоса не ведётся: чтение вслух отмечает взрослый. Если включим проверку голосом, запросим отдельное согласие.'],
  ['5. Где и сколько храним','В базах данных на территории России. До удаления учётной записи или отзыва согласия; после — удаляем в течение 30 дней, если закон не требует иного.'],
  ['6. Кому передаём','Не продаём и не передаём данные третьим лицам, кроме подрядчиков, которые обеспечивают работу Сервиса по договору с обязательством конфиденциальности.'],
  ['7. Ваши права','Узнать, какие данные обрабатываются, исправить, удалить, отозвать согласие — в кабинете или по адресу [e-mail поддержки].']]},
 pd:{t:'Согласие на обработку персональных данных',s:[
  ['Кто даёт согласие','Я, пользователь Сервиса «Смекалята», свободно, своей волей и в своём интересе даю согласие '+OPER+'.'],
  ['На какие данные','Имя, e-mail или телефон.'],
  ['Для чего','Регистрация, вход в кабинет, отчёты о занятиях ребёнка и связь со службой поддержки.'],
  ['Действия','Сбор, запись, систематизация, хранение, уточнение, использование, удаление.'],
  ['Срок и отзыв','До удаления учётной записи. Согласие можно отозвать в кабинете или письмом на [e-mail поддержки].']]},
 child:{t:'Согласие законного представителя на обработку данных ребёнка',s:[
  ['Кто даёт согласие','Я подтверждаю, что являюсь законным представителем ребёнка, и даю согласие '+OPER+' на обработку его персональных данных.'],
  ['На какие данные','Имя, возраст, ответы анкеты (знание букв, особенности речи и слуха, устройство), результаты занятий, время у экрана.'],
  ['Для чего','Подбор занятий, оценка освоения, отчёты родителю.'],
  ['Срок и отзыв','До удаления профиля ребёнка. Отзыв — в кабинете или письмом на [e-mail поддержки].']]},
};
function docModal(){const D=DOCS[V.doc]; return `<div class="modal" data-a="docClose"><div class="mcard doc" data-stop="1"><div class="row between"><h3>${D.t}</h3><button class="sq sm" data-a="docClose" aria-label="Закрыть">×</button></div><p class="draft">Проект документа. До запуска текст проверяет юрист и заполняются реквизиты.</p>${D.s.map(([h,t])=>`<h4>${h}</h4><p>${esc(t)}</p>`).join('')}</div></div>`;}
const dl=(k,t)=>`<button class="link" data-a="doc" data-v="${k}">${t||DOCS[k].t}</button>`;
function footer(){return `<footer class="sfoot"><div class="sf-in"><div class="sf-top"><div class="sf-brand"><div class="sf-logo"><img src="${IMG.mark}" alt="" style="height:30px"><span>смекалята</span></div><p>Свой темп. Свой путь. Новые знания.</p></div>
 <div class="sf-col"><b>Платформа</b><a href="#demo" data-a="goDemo">Как проходит занятие</a><a href="#stories" data-a="goStories">Истории</a><button class="flink" data-a="toLogin">Вход для родителей</button></div>
 <div class="sf-col"><b>Документы</b>${['terms','privacy','pd','child'].map(k=>`<button class="flink" data-a="doc" data-v="${k}">${k==='child'?'Согласие законного представителя':k==='pd'?'Согласие на обработку данных':DOCS[k].t}</button>`).join('')}</div>
 <div class="sf-col"><b>Связь</b><span>[e-mail поддержки]</span></div></div>
 <div class="sf-bot"><span>© 2026 Смекалята</span><span class="age">0+</span><span>Оператор персональных данных: [наименование организации], ИНН [ИНН]</span></div></div></footer>`;}

/* ===== Вход и регистрация ===== */
function authScreen(){const A=V.auth||(V.auth={mode:'reg',step:0}); const P=ST.auth||{};
 const reg=A.mode==='reg';
 const box=!A.step ? `
  ${reg?`<label class="fl"><span>Как к вам обращаться</span><input id="a_name" value="${esc(A.name||'')}" autocomplete="given-name" placeholder="Например, Мария"></label>`:''}
  <label class="fl"><span>Телефон или e-mail</span><input id="a_contact" value="${esc(A.contact||'')}" autocomplete="email" inputmode="email" placeholder="+7 900 000-00-00 или mail@example.ru"></label>
  ${reg?`<div class="consents sm">
   <label class="cb"><input type="checkbox" id="c_pd" ${A.c_pd?'checked':''}><span>Даю ${dl('pd','согласие на обработку моих персональных данных')}</span></label>
   <label class="cb"><input type="checkbox" id="c_child" ${A.c_child?'checked':''}><span>Я законный представитель ребёнка и даю ${dl('child','согласие на обработку его данных')}</span></label>
   <label class="cb opt"><input type="checkbox" id="c_news" ${A.c_news?'checked':''}><span>Присылать напоминания о занятиях</span></label></div>`:''}
  ${A.err?`<p class="err">${A.err}</p>`:''}
  ${A.noProfile?`<div class="row g8 wrap"><button class="btn ghost" data-a="authToReg">Зарегистрироваться с этим контактом</button></div>`:''}
  <button class="btn big" data-a="authCode">Получить код</button>
  <p class="legal-s">Нажимая «Получить код», вы принимаете ${dl('terms','пользовательское соглашение')} и ${dl('privacy','политику конфиденциальности')}.</p>`
 : `<p class="muted">Мы отправили код на <b>${esc(A.contact)}</b>.</p><label class="fl"><span>Код из сообщения</span><input id="a_code" inputmode="numeric" autocomplete="one-time-code" maxlength="4" placeholder="4 цифры"></label>
  <p class="demo">Демо-версия: сообщения не отправляются, введите <b>1234</b>. В рабочей версии код придёт по SMS или на почту.</p>${A.err?`<p class="err">${A.err}</p>`:''}
  <div class="row g12 wrap"><button class="btn big" data-a="authOk">${reg?'Создать профиль':'Войти'}</button><button class="btn ghost" data-a="authBack">Изменить контакт</button></div>`;
 return `<div class="authw"><div class="pc authc"><span class="lab">${reg?'Шаг 1 из 3 · Профиль родителя':'Вход для родителя'}</span><h1>${reg?'Создайте профиль':'С возвращением!'}</h1><p class="muted">${reg?'После регистрации — 5 дней полного доступа. Профиль сохраняет занятия и отчёты; ребёнку отдельный вход не нужен.':'Введите телефон или e-mail, который указывали при регистрации.'}</p>${box}
 <p class="muted sw">${reg?'Уже есть профиль? ':'Ещё нет профиля? '}<button class="link" data-a="authSwitch">${reg?'Войти':'Зарегистрироваться'}</button></p></div>
 <div class="pc testc"><div><b>Тестовый вход</b><span>Для показа платформы: без регистрации и кода, данные тестового родителя.</span></div><button class="btn ghost" data-a="testLogin">Войти как тестовый родитель</button></div></div>`;}

/* ===== Общее ===== */
const V={mode:'child',tab:'today',run:null,game:null,gate:null,childScreen:'home',toast:''};
function say(t){/* озвучка героев будет записана профессиональными голосами */}
const img=(k,h,cls='')=>`<img src="${IMG[k]}" alt="" class="${cls}" style="height:${h}px">`;
const emo=(k,s=110)=>`<img src="${IMG['e_'+k]}" alt="" style="width:${s}px;height:${s}px;object-fit:contain">`;
const ico=(k,s=34)=>`<img src="${IMG['i_'+k]}" alt="" aria-hidden="true" style="width:${s}px;height:${s}px;object-fit:contain">`;
const Lt=(l,s=96,c='#101A36')=>`<span class="let" style="font-size:${s}px;color:${c}">${l}</span>`;
const story=()=>STORIES[ST.settings.story];
let lastLine='';
function setLine(t,speak=true){lastLine=t; if(speak) say(t);}

/* ===== Корень ===== */
function render(){
 const r=document.getElementById('app');
 const onboarding=['welcome','auth','pform','handoff','cintro','entry','presult'].includes(ST.stage);
 const childView = onboarding ? ['handoff','cintro','entry'].includes(ST.stage) : V.mode==='child';
 document.body.classList.toggle('kid',childView);
 r.innerHTML = (childView ? `<div id="sw"><div class="stage" id="stage">${childScreen()}</div></div>` : topbar() + `<main class="pg">${parentScreen()}</main>` + footer()) + (V.gate?gate():'') + (V.print?printDoc():'') + (V.doc?docModal():'') + (V.toast?`<div class="toast">${V.toast}</div>`:'');
 if(childView){ fit(); if(!document.getElementById('rot')){const d=document.createElement('div'); d.id='rot'; d.innerHTML='<div><b>Поверните устройство</b><span>Играть удобнее, когда экран лежит горизонтально</span></div>'; document.body.appendChild(d);} }
 afterRender();
}
function topbar(){const A=ST.auth, inCab=ST.stage==='home'&&A&&A.loggedIn; const who=A&&A.contact==='test@smekalyata.demo'?'<span class="demob2">Демо-режим</span>':`<span class="who-p">${esc((A&&A.name)||'')}</span>`;
 let right='';
 if(ST.stage==='welcome'||ST.stage==='auth') right = A&&A.loggedIn ? `${who}<button class="btn sm" data-a="toForm">${ST.stageSaved==='home'||ST.sessions.length?'В кабинет':'Продолжить анкету'}</button><button class="btn sm ghost" data-a="logout">Выйти</button>` : `<button class="btn sm ghost" data-a="toLogin">Войти</button><button class="btn sm" data-a="toReg"><span class="lg">Зарегистрироваться</span><span class="sh">Регистрация</span></button>`;
 else if(['pform','presult'].includes(ST.stage)&&A&&A.loggedIn) right=`${who}<button class="btn sm ghost" data-a="logout">Выйти</button>`;
 else if(inCab) right=`${who}${A&&A.contact==='test@smekalyata.demo'?'<button class="demo-day" data-a="demoDay">Демо: следующий день →</button>':''}<button class="btn sm ghost" data-a="logout">Выйти</button>`;
 return `<header class="bar"><button class="logob" data-a="goHome" aria-label="На главную"><img src="${IMG.logo}" alt="Смекалята" class="logo"></button>${inCab?'<span class="cabl">Кабинет родителя</span>':''}<span class="sync"></span><div class="row g8">${right}</div></header>`;
}
function fit(){const w=document.getElementById('sw'),s=document.getElementById('stage');if(!w||!s)return;
 const W=w.clientWidth,H=window.innerHeight; const k=Math.min(W/1180,H/820,1.2); s.style.transform=`scale(${k})`; w.style.height=(820*k)+'px'; s.style.left=((W-1180*k)/2)+'px';}
window.addEventListener('resize',fit);
function gate(){return `<div class="modal"><div class="mcard"><h3>Вход для взрослого</h3><p>Сколько будет ${V.gate.a} + ${V.gate.b}?</p><input id="gatein" inputmode="numeric" autocomplete="off" aria-label="Ответ"><div class="row g8"><button class="btn" data-a="gateOk">Войти</button><button class="btn ghost" data-a="gateNo">Отмена</button></div></div></div>`;}

/* ===== Экран ребёнка ===== */
const PARTS=['Повтор','Видео','Тренировка','Игра','Проверка'];
const PICO=['<path d="M7 8H3V4M3.5 8A8 8 0 1 1 3 14" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round"/>','<path d="M8 5v14l11-7z" fill="currentColor"/>','<path d="M4 4h7v4a2 2 0 1 0 4 0V4h5v7h-4a2 2 0 1 0 0 4h4v5H4z" fill="currentColor"/>','<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" fill="currentColor"/>','<path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'];
function kid({who='tim1',line='',content='',part=-1,next=null,nextLabel='Дальше',home=true}){
 lastLine=line;
 const dots=part<0?'':`<div class="trailp">${PARTS.map((t,i)=>`${i?`<i class="tl ${i<=part?'on':''}"></i>`:''}<span class="ts ${i<part?'done':i===part?'cur':''}" title="${t}"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">${PICO[i]}</svg>${i===part?`<b>${t}</b>`:''}</span>`).join('')}</div>`;
 return `<div class="kt"><div class="ktop">${home?`<button class="sq" data-a="kidHome" aria-label="Домой">${ico('home',38)}</button>`:'<span style="width:60px"></span>'}${dots}<div class="row g10">${ST.stage==='home'&&ST.auth&&ST.auth.contact==='test@smekalyata.demo'&&!V.run?'<button class="demo-day" data-a="demoDay">Демо: следующий день →</button>':''}${ST.stage==='home'?timerChip()+coinChip():''}<button class="sq" data-a="speak" aria-label="Повторить">${ico('speak',38)}</button>${ST.stage==='home'?`<button class="sq" data-a="toParent" aria-label="Для взрослых">${ico('lock',34)}</button>`:''}</div></div>
 <div class="kmid">${content}</div>
 <div class="kbot"><div class="who">${emo(who,120)}<div class="bubble">${esc(line)}<span class="vo">здесь будет озвучка</span></div></div>${next?`<button class="next" data-a="${next}">${nextLabel}<span>${ico('next',32)}</span></button>`:''}</div></div>`;
}
function childScreen(){
 if(ST.stage==='handoff') return kid({who:'tim1',home:false,line:'Привет! Я Тим. Позови взрослого, если он рядом, — мы начинаем!',content:`<div class="col center g24">${img('b_tim',320)}<h1 class="ktitle">Передайте устройство ребёнку</h1></div>`,next:'toIntro',nextLabel:'Я здесь!'});
 if(ST.stage==='cintro') return introScreen();
 if(ST.stage==='entry') return entryScreen();
 if(V.run) return runScreen();
 if(V.dayplay&&!V.game) return dayPlayScreen();
 if(V.game) return gameScreen();
 if(V.kscr==='room') return roomScreen();
 if(V.kscr==='shop') return shopScreen();
 if(V.kscr==='cards') return cardsScreen();
 if(V.kscr==='bye') return byeScreen();
 return homeScreen();
}
function introScreen(){const S=story();
 if(V.micStep) return kid({who:'tim4',home:false,line:'Скажи «ку-ку»! А потом нажми на микрофон.',content:`<div class="col center g22"><button class="micb ${V.micOk?'on':''}" data-a="micTry" aria-label="Микрофон">${IC.mic}</button><span class="vo" style="font-size:16px">здесь будет проверка микрофоном</span>${V.micOk?'<span class="say">Ку-ку! Я тебя слышу!</span>':''}</div>`,next:'startEntry',nextLabel:V.micOk?'Играем!':'Продолжить без записи'});
 return kid({who:'tim1',home:false,line:`Привет! Я Тим. Давай познакомимся! ${S.start} Поможешь?`,
 content:`<div class="row g48">${img('b_tim',330)}<div class="col g16" style="width:540px"><span class="kick" style="color:${S.color}">Твоя история</span><h1 class="ktitle">${S.title}</h1><p class="ksub">${S.short}</p>
 <div class="hint">${ico('speak',34)}<span>Не расслышал — нажми, Тим повторит</span></div><div class="hint">${ico('next',34)}<span>Зелёная стрелка — идём дальше</span></div><div class="hint">${ico('home',34)}<span>Домик — вернуться к истории</span></div></div></div>`,next:'micStep',nextLabel:'Привет!'});}

/* --- Входная проверка --- */
let EN=null;
function entryInit(){EN={i:0,steps:[{t:'obj',ans:'кот',opts:shuffle(['кот','дом','шар'])},{t:'snd',L:'У',opts:shuffle(['утка','дом','кот'])},{t:'snd',L:'О',opts:shuffle(['окно','шар','лук'])},...['А','У','О','М','С','Ы'].map(L=>({t:'let',L,opts:shuffle([L,...pick(['А','У','О','М','С','Ы','Ш','К','Т','Л'].filter(x=>x!==L),3)])})),{t:'read',item:'МА'}],res:[],fails:0};}
function entryScreen(){ if(!EN) entryInit(); const s=EN.steps[EN.i];
 if(!s) return kid({who:'tim6',home:false,line:'Спасибо! Ты мне очень помог. Теперь позови взрослого — я покажу ему наш план.',content:`<div class="card big"><h2>Спасибо!</h2><p class="ksub">Позови взрослого</p></div>`,next:'entryDone',nextLabel:'Позвать взрослого'});
 const head=`<span class="tag">Знакомимся · ${EN.i+1} из ${EN.steps.length}</span>`;
 if(s.t==='obj') return kid({who:'tim2',home:false,line:'Покажи, где кот.',content:`<div class="col center g24">${head}<h2>Где кот?</h2><div class="row g28">${s.opts.map(o=>`<button class="tile" style="width:180px;height:180px" data-a="entryAns" data-v="${o}">${pic(o,120)}</button>`).join('')}</div></div>`});
 if(s.t==='snd') return kid({who:'tim2',home:false,line:`Послушай: ${s.opts.join(', ')}. Что начинается со звука [${LET[s.L].snd}]?`,content:`<div class="col center g24">${head}<h2>Что начинается со звука [${LET[s.L].snd}]?</h2><div class="row g28">${s.opts.map(o=>`<button class="tile" style="width:180px;height:180px" data-a="entryAns" data-v="${o}">${pic(o,120)}</button>`).join('')}</div></div>`});
 if(s.t==='let') return kid({who:'tim2',home:false,line:`Где буква ${LET[s.L].snd}? Если не знаешь — нажми «Не знаю».`,content:`<div class="col center g24">${head}<h2>Где буква [${LET[s.L].snd}]?</h2><div class="row g20">${s.opts.map(o=>`<button class="tile" style="width:150px;height:150px" data-a="entryAns" data-v="${o}">${Lt(o,96)}</button>`).join('')}</div><button class="pill" data-a="entryAns" data-v="?">Не знаю</button></div>`});
 return kid({who:'tim2',home:false,line:'Попробуй прочитать вслух. А взрослый отметит, как получилось.',content:`<div class="col center g24">${head}<div class="card readcard">${Lt('МА',160)}</div><p class="ksub">Взрослый, отметьте:</p><div class="row g12"><button class="mk" data-a="entryAns" data-v="sam">Прочитал сам</button><button class="mk" data-a="entryAns" data-v="help">Только «эм-а» или с помощью</button><button class="mk" data-a="entryAns" data-v="no">Не читает</button></div></div>`});
}
function entryAnswer(v){const s=EN.steps[EN.i]; let ok;
 if(s.t==='obj') ok=v===s.ans; else if(s.t==='snd') ok=v===LET[s.L].words.find(w=>s.opts.includes(w)); else if(s.t==='let') ok=v===s.L; else ok=v==='sam';
 EN.res.push({...s,v,ok}); EN.i++;
 if(s.t==='let'){EN.fails=ok?0:EN.fails+1; if(EN.fails>=3){ while(EN.steps[EN.i]&&EN.steps[EN.i].t==='let') EN.i++; }}
 const known=EN.res.filter(r=>r.t==='let'&&r.ok).length; if(EN.steps[EN.i]&&EN.steps[EN.i].t==='read'&&known<4) EN.i++;
 const n=EN.steps[EN.i]; if(n) setLine(n.t==='obj'?'Покажи, где кот.':n.t==='snd'?`Что начинается со звука [${LET[n.L].snd}]?`:n.t==='let'?`Где буква ${LET[n.L].snd}?`:'Прочитай вслух.'); else setLine('Спасибо! Позови взрослого.');
}
function entryFinish(){const res=EN.res; const known=res.filter(r=>r.t==='let'&&r.ok).map(r=>r.L); const snd=res.filter(r=>r.t==='snd'&&r.ok).length; const read=res.find(r=>r.t==='read');
 ST.entry={date:today(),instr:res[0]&&res[0].ok,snd,known,read:read?read.v:null};
 known.forEach(L=>{sk('let:'+L).st='learning';});
 ST.stage='presult'; V.mode='parent'; EN=null; Store.save();}

/* --- Главный экран ребёнка: история --- */
function sceneHTML(big=false){const S=story(); const Ls=['А','У','О','М','С','Ы']; const nl=nextLesson();
 return `<div class="scene ${big?'big':''}">${Ls.map(L=>{const st=letterState(L), done=!!ST.works[L]||st==='prelim'||st==='confirmed', cur=nl.L===L&&!done, item=S.items[L];
  return `<div class="slot ${done?'done':cur?'cur':'off'}">${cur?'<span class="badge">Сегодня</span>':''}<div class="sp">${pic(item,big?110:96)}</div><div class="sign">${done?Lt(L,30):'?'}</div><b>${S.names[L]}</b><span class="ss">${done?S.done:cur?'ждёт тебя':'впереди'}</span></div>`;}).join('')}</div>`;}
function homeScreen(){ dropStalePause(); const walkFrom=(ST.seenPos!=null&&ST.seenPos<ST.pos)?ST.seenPos:null; if(ST.seenPos==null||ST.seenPos!==ST.pos){ setTimeout(()=>{ST.seenPos=ST.pos;},50); }const S=story(); const t=today(); const school=isSchoolDay(t); const doneToday=!!sessionToday(); const over=usedSec()>=limitSec(); const nl=nextLesson();
 let line, btn='';
 if(over) line=ST.paused?'Время отдыхать! Миссию я сохранил — продолжим в следующий раз с того же места.':'На сегодня экран отдыхает. Поиграй со взрослым — а завтра продолжим!';
 else if(walkFrom!=null&&school&&!doneToday&&nl.kind!=='end'){ line=`Идём по тропе! Новая точка: ${placeName(ST.pos)}. Нажми «Начать миссию»!`; btn=`<button class="bigbtn" data-a="startMission">${ico('next',40)}<span>Начать миссию<small>${esc(lessonTitle(nl))}</small></span></button>`; }
 else if(ST.paused){ line='Продолжим миссию с того места, где остановились?'; btn=`<button class="bigbtn" data-a="startMission">${ico('next',40)}<span>Продолжить<small>${esc(lessonTitle(ST.paused.M.lesson))}</small></span></button>`; }
 else if(nl.kind==='end') line=`${S.final} Первый месяц пройден! Скоро новые буквы.`;
 else if(school&&!doneToday){ line=`${ST.child.name?ST.child.name+', привет!':'Привет!'} ${ST.sessions.length?'В прошлый раз мы были: '+placeName(Math.max(0,program().findIndex(p=>p.id===ST.sessions[ST.sessions.length-1].lid)))+'. ':''}Сегодня идём дальше: ${placeName(ST.pos)}. Нажми «Начать миссию»!`; btn=`<button class="bigbtn" data-a="startMission">${ico('next',40)}<span>Начать миссию<small>${esc(lessonTitle(nl))}</small></span></button>`; }
 else if(doneToday) line='Миссия на сегодня выполнена! Можно поиграть или заглянуть в домик.';
 else line=ST.settings.free?(dayPlayDone()?'Игра дня пройдена! Можно поиграть ещё или отдохнуть.':'Сегодня выходной! Учиться не нужно, но есть игра дня — за неё 3 монеты. Сыграем?'):`Сегодня отдыхаем. Следующая миссия — ${nextSchoolDay()?human(nextSchoolDay()).toLowerCase():'скоро'}. До встречи!`;
 const canGames=ST.settings.free&&!over&&(!school||doneToday)&&!ST.paused;
 const rest=!over&&!school&&!doneToday&&!ST.paused; const games=canGames?(rest&&!dayPlayDone()?`<button class="bigbtn" data-a="startDay">${ico('next',40)}<span>Игра дня<small>выходной · +3 монеты</small></span></button><button class="hbtn" data-a="openGames" aria-label="Все игры">${ico('hint',56)}<small>Все игры</small></button>`:`<button class="bigbtn alt" data-a="openGames">${ico('hint',40)}<span>${rest?'Поиграть':'Игры'}<small>на знакомых буквах</small></span></button>`):''; const byeB=rest?`<button class="hbtn" data-a="goBye" aria-label="До встречи">${svgI('<circle cx="50" cy="50" r="36" fill="#FFD36D"/><path d="M34 58q16 14 32 0" stroke="#101A36" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="38" cy="42" r="5" fill="#101A36"/><circle cx="62" cy="42" r="5" fill="#101A36"/>',64)}<small>До встречи</small></button>`:'';
 const side=over?'':`<button class="hbtn" data-a="openShop" aria-label="Лавка подарков">${svgI(SECS[3][2],70)}<small>Лавка</small></button><button class="hbtn" data-a="openCards" aria-label="Моя книга">${svgI('<rect x="14" y="18" width="72" height="62" rx="8" fill="#fff" stroke="#0868F8" stroke-width="5"/><circle cx="36" cy="40" r="8" fill="#FFC93C"/><path d="M20 74l20-20 12 12 12-12 18 20z" fill="#38A868"/>',64)}<small>Моя книга</small></button>`;
 if(over) return kid({who:'cat6',line,home:false,content:`<div class="col center g24"><div class="restc">${svgI('<circle cx="50" cy="50" r="40" fill="#BFE3FF"/><path d="M62 24a28 28 0 1 0 14 46A24 24 0 0 1 62 24z" fill="#FFD36D"/>',160)}</div><h1 class="ktitle" style="font-size:46px">Экран отдыхает</h1><p class="ksub">Время на сегодня закончилось. Позови взрослого — у вас есть игра дома.</p></div>`});
 const goal=SHOP.filter(i=>i.p>W().coins).sort((a,b)=>a.p-b.p)[0];
 return kid({who:nl.kind==='end'?'tim6':mapInfo().hero==='b_fox'?'fox4':'tim1',line,content:`<div class="hwrap ${ART[ST.settings.story]?'art':''}"><div class="homemap">${mapSVG({walk:walkFrom})}<div class="mtitle"><span class="kick">${esc(story().theme)}</span><b>${esc(mapInfo().title)}</b></div>${goal?`<div class="goalc">${svgI(goal.ic,40)}<div class="tbar"><i style="width:${Math.round(W().coins/goal.p*100)}%;background:#FFC93C"></i></div><b>${W().coins}/${goal.p}</b></div>`:''}</div><div class="hbtns">${btn}${games}${byeB}${side}</div></div>`});
}

/* --- Миссия --- */
function startMission(){ if(usedSec()>=limitSec()) return; if(ST.paused){const P=ST.paused; ST.paused=null; V.run={M:P.M,i:P.i,st:{}}; stepEnter(); setLine('Продолжаем с того места, где остановились! '+lastLine); return;} const l=nextLesson(); if(l.kind==='end') return; const M=buildMission(l); M.sec=0; V.run={M,i:0,st:{}}; stepEnter();}
function stepEnter(){const R=V.run; const s=R.M.steps[R.i]; R.st={}; const l=R.M.lesson,S=story(),L=l.L; drReset(); DR.w=34; DR.color='#0868F8';
 if(s.kind==='branch'){ const bad=R.M.res.rev2.filter(x=>!x.ok).length; if(bad>=2&&l.prev){ const P=l.prev; const nm=buildMissionStd({id:l.id,kind:'fix',L:P,branchFrom:l.L}); R.M.lesson={...nm.lesson,id:'br-'+P+'-'+today()}; R.M.steps=R.M.steps.slice(0,R.i+1).concat(nm.steps.filter(x=>x.part>0)); setLine(`Давай ещё потренируем букву ${P}. Новую букву узнаем в следующий раз!`); } else { R.i++; stepEnter(); return; } }
 else if(s.kind==='fork') setLine(forkEnterLine(R));
 else if(DAYLINE[s.kind]) setLine(DAYLINE[s.kind](s,R));
 else if(s.kind==='choice') setLine(`${S.names[L]} ждёт помощи. Что сделаем: соберём букву ${L} из деталей или пройдём по дорожке из букв? Выбирай картинку!`);
 else if(s.kind==='chosen') setLine(R.M.chosen==='maze'?`Иди к ${S.names[L].toLowerCase()==='аист'?'Аисту':'домику'} только по буквам ${L}. Нажимай на клетки по очереди.`:`Собери букву ${L} из деталей. Лишние детали не бери!`);
 else if(s.kind==='trace') setLine(`Это буква ${L}. Теперь обведи её пальчиком — веди по серой букве.`);
 else if(s.kind==='say'){const X=s.L||L; setLine(s.item?`Теперь ты: скажи вслух, плавно — ${s.item.toLowerCase()}. Потом нажми на микрофон.`:s.rev?`Вспомним! Какой звук у этой буквы? Скажи и нажми на микрофон.`:s.after?`Посмотри на букву и скажи её звук. Потом нажми на микрофон.`:s.low?`А теперь маленькая буква. Скажи её звук и нажми на микрофон.`:`Теперь ты: скажи звук ${LET[X].snd}${LET[X].snd}${LET[X].snd}. Потом нажми на микрофон.`);}
 else if(s.kind==='build') setLine(`Собери букву ${L} из деталей.`);
 else if(s.kind==='family') setLine('Позови взрослого! У нас есть игра дома на 3 минуты. Или поиграй сам.');
 else if(s.kind==='clap'){const w=S.items[L]; setLine(`Разминка! Послушай слово: ${SYLL[w]||w}. Хлопай по ладошке на каждую часть, как я: ${(SYLL[w]||w).split('-').join(' — ')}. Потом нажми «Готово».`);}
 else if(s.kind==='video') {R.st.sc=0; R.st.play=true; setLine(videoChapters(s.vt)[0].say);}
 else if(s.kind==='remind') setLine(`Вспомним: ${LET[L].img}. Звук — ${LET[L].snd}!`);
 else if(s.kind==='task') setLine(s.task.say+(s.mode==='check'?' Отвечай сам — я не подсказываю.':''));
 else if(s.kind==='apply') setLine(l.kind==='read'?`На табличке что-то написано. Прочитай вслух!`:`${S.names[L]} ждёт табличку. Какая буква нужна?`);
 else if(s.kind==='result'){ const before={}; cardsList().forEach(c=>before[c.k]=cardState(c.k)); R.sess=finishMission(R.M); const coins=giveCoins(5,'Миссия: '+R.sess.title); R.rw={coins,cards:cardsList().filter(c=>c.L===L&&cardState(c.k)!==before[c.k]&&cardState(c.k)!=='off').map(c=>({...c,st:cardState(c.k)}))}; setLine('Готово! Посмотри, что получилось.'); }
}
function stepNext(){const R=V.run; R.i++; if(R.i>=R.M.steps.length){ finishRun(); return;} stepEnter();}
function finishRun(){const R=V.run; clearInterval(window._ft); const sess=R.sess||finishMission(R.M); V.run=null; V.childScreen='home'; V.lastSess=sess; setLine('Миссия выполнена!',false);}
function videoScenes(vt){ if(vt==='snd1') return videoScenes('letter').slice(0,2).concat([{t:'Твоя очередь',say:'Теперь скажи этот звук сам!',html:`${Lt('['+LET[V.run.M.lesson.L].snd+']',170,'#0868F8')}<b class="vt">Твоя очередь!</b>`}]); if(vt==='let1') return videoScenes('letter').slice(2);
const l=V.run.M.lesson,L=l.L,i=LET[L],S=story(); const w=S.items[L].startsWith(i.snd)||(i.pos==='mid'&&S.items[L].includes(i.snd))?S.items[L]:i.words[0];
 if(vt==='blend'){const sy=READ[L].syl; const c=sy.find(x=>x[0]===L)||sy[0];
  return [{t:'Тянем первый звук',say:`Смотри: тянем первый звук — ${c[0].toLowerCase().repeat(3)}…`,html:`${Lt(c[0],200,'#0868F8')}<b class="vt">${c[0].toLowerCase()}${c[0].toLowerCase()}${c[0].toLowerCase()}…</b>`},
   {t:'Горка',say:`И съезжаем с горки на гласную: ${c[0].toLowerCase().repeat(3)}${c[1].toLowerCase()}! Получилось ${c.toLowerCase()}.`,html:`<svg width="360" height="200" viewBox="0 0 360 200" aria-hidden="true"><path d="M20 40 Q120 40 180 120 T340 170" stroke="#18A898" stroke-width="10" fill="none" stroke-linecap="round"/></svg><div class="col center">${Lt(c,170,'#0868F8')}</div>`},
   {t:'Ещё слоги',say:`Ещё: ${sy.slice(0,3).map(x=>x.toLowerCase()).join(', ')}.`,html:sy.slice(0,3).map(x=>Lt(x,120,'#7848D8')).join('<span style="width:30px"></span>')},
   {t:'Теперь ты',say:'Теперь попробуй сам!',html:`<b class="vt" style="font-size:56px">Теперь ты!</b>`}];}
 if(vt==='help') return [{t:'Слушаем',say:`Послушай звук: ${i.snd}${i.snd}${i.snd}. Ещё раз: ${i.snd}${i.snd}${i.snd}.`,html:`${pic(w,200)}<b class="vt">${i.pos==='mid'?w.replace(i.snd,i.snd.repeat(3)):i.snd.repeat(2)+w}</b>`},{t:'Сравни',say:`А это другой звук. Слышишь разницу? ${i.snd}${i.snd}${i.snd} — и шшш.`,html:`${Lt('['+i.snd+']',150,'#0868F8')}<b class="vt">и</b>${Lt('[ш]',150,'#B8C0D0')}`},{t:'Твоя очередь',say:'Теперь найди сам!',html:`<b class="vt" style="font-size:56px">Твоя очередь!</b>`}];
 const st=i.pos==='mid'?w.replace(i.snd,i.snd.repeat(3)):i.snd.repeat(2)+w;
 return [{t:'Звук',say:`Послушай: ${st}! Слышишь звук [${i.snd}]?`,html:`${pic(w,220)}<b class="vt">${st}</b>`},
  {t:'Как говорим',say:i.art,html:`<svg width="200" height="200" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="90" fill="#FFD9C2"/><ellipse cx="100" cy="125" rx="${i.vowel?40:30}" ry="${i.snd==='у'||i.snd==='о'?22:i.snd==='м'?4:40}" fill="#7A2E2E"/><circle cx="66" cy="62" r="9" fill="#101A36"/><circle cx="134" cy="62" r="9" fill="#101A36"/></svg><b class="vt" style="max-width:460px;font-size:34px">${i.art}</b>`},
  {t:'На что похожа',say:`${i.img}!`,html:`<b class="vt" style="max-width:400px;font-size:40px">${i.img}</b>${Lt(L,230,'#0868F8')}`},
  {t:`${L} и ${i.low}`,say:`Большая ${i.snd} и маленькая ${i.snd} — одна и та же буква.`,html:`${Lt(L,230,'#0868F8')}${Lt(i.low,210,'#7848D8')}`},
  {t:'Вопрос',say:`Где спряталась буква ${i.snd}? Сейчас найдёшь сам!`,html:`<b class="vt" style="font-size:50px">Где ${L}?</b>${Lt(i.similar[0],120,'#B8C0D0')}${Lt(L,120,'#0868F8')}${Lt(i.similar[1],120,'#B8C0D0')}`}];}
function runScreen(){const R=V.run,s=R.M.steps[R.i],l=R.M.lesson,L=l.L,S=story(); const part=s.part;
 if(s.kind==='choice') return choiceScreen(s);
 if(s.kind==='mcard') return mcardScreen(s);
 if(s.kind==='deco') return decoScreen(s);
 if(s.kind==='pairs') return pairsScreen(s);
 if(s.kind==='fork') return forkScreen(s);
 if(s.kind==='sayseq') return sayseqScreen(s);
 if(s.kind==='multi') return multiScreen(s);
 if(s.kind==='branch') return kid({who:'tim1',part:0,line:lastLine,next:'next',content:`<div class="card big">${Lt(l.L,140,'#0868F8')}</div>`});
 if(s.kind==='chosen') return R.M.chosen==='maze'?mazeStepScreen(s):buildStepScreen(s);
 if(s.kind==='trace') return traceScreen(s);
 if(s.kind==='say') return sayScreen(s);
 if(s.kind==='build') return buildStepScreen(s);
 if(s.kind==='family') return familyStepScreen(s);
 if(s.kind==='clap'){const w=S.items[L],parts=(SYLL[w]||w).split('-').length,n=R.st.taps||0;
  return kid({who:'tim1',part,line:lastLine,next:R.st.ok?'next':null,content:`<div class="col center g22"><h2>Хлопай на каждую часть слова</h2><div class="row g40">${pic(w,150)}<div class="col center g16"><button class="palm" data-a="tap" aria-label="Хлопок"><svg width="90" height="90" viewBox="0 0 24 24" fill="#FFD36D" stroke="#101A36" stroke-width="1.2" aria-hidden="true"><path d="M7 11V5a1.5 1.5 0 0 1 3 0v5M10 10V4a1.5 1.5 0 0 1 3 0v6M13 10V5a1.5 1.5 0 0 1 3 0v7M16 12V8a1.5 1.5 0 0 1 3 0v6a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-3-5a1.5 1.5 0 0 1 2.5-1.6L7 14"/></svg></button><div class="taps">${[0,1,2,3].map(k=>`<i class="${k<n?'on':''}"></i>`).join('')}</div></div></div><div class="row g12">${R.st.ok?'':`${pillI('tapReset',IC.undo,'Сначала')}${pillI('tapDone',IC.ok,'Готово','go')}`}</div></div>`});}
 if(s.kind==='video') return videoScreen(s);
 if(s.kind==='remind') return kid({who:'cat4',part,line:lastLine,next:'next',content:`<div class="card row g40" style="padding:40px 56px">${pic(S.items[L],200)}${Lt(L,220,'#0868F8')}${Lt(LET[L].low,200,'#7848D8')}<b class="vt" style="max-width:300px;font-size:34px">${LET[L].img}</b></div>`});
 if(s.kind==='task') return taskScreen(s);
 if(s.kind==='apply') return applyScreen(s);
 if(s.kind==='result') return resultScreen();
}
function taskScreen(s){const R=V.run,t=s.task,st=R.st; const tr=s.mode==='train'; if(t.type==='house') return houseTaskScreen(s);
 const who= tr&&st.wrong ? 'boy5' : s.mode==='check'?'tim2':'tim4';
 const head=s.mode==='check'?`<div class="tag row g10">Сам, без подсказок ${R.M.steps.filter(x=>x.mode==='check').map(x=>`<span class="pd" style="background:${R.M.steps.indexOf(x)<R.i?'#0868F8':'#DCE3F0'}"></span>`).join('')}</div>`:s.mode==='review'?`<span class="tag">Повторяем знакомое</span>`:'';
 if(t.type==='aloud') return kid({who:'tim2',part:s.part,line:lastLine,content:`<div class="col center g22">${head}<div class="card readcard">${Lt(t.item,t.item.length>2?140:170)}</div><p class="ksub">Взрослый, отметьте, как прочитал ребёнок:</p><div class="row g12"><button class="mk" data-a="aloud" data-v="sam">Прочитал сам</button><button class="mk" data-a="aloud" data-v="help">С помощью</button><button class="mk" data-a="aloud" data-v="no">Не получилось</button></div></div>`});
 const opts=t.opts.map(o=>{const isPic=!!PIC[o]; const bd=st.got===o?(o===t.ans?'#38A868':'#F87818'):(tr&&st.done&&o===t.ans?'#38A868':'#fff'); const sz=t.opts.length>3?170:190;
   return `<button class="tile" style="width:${sz}px;height:${sz}px;border-color:${s.mode==='train'?bd:'#fff'}" data-a="ans" data-v="${esc(o)}">${isPic?pic(o,sz-60):Lt(o,o.length>1?90:110)}${tr&&st.done&&o===t.ans?'<span class="ok">✓</span>':''}</button>`;}).join('');
 const word=t.type==='wordpick'?`<div class="card readcard" style="padding:14px 40px">${Lt(t.word,110)}</div>`:'';
 return kid({who,part:s.part,line:lastLine,next:tr&&st.done?'next':null,content:`<div class="col center g22">${head}<h2>${t.q}</h2>${word}<div class="row g20">${opts}</div>${tr&&!st.done?`<button class="pill" data-a="hint">${ico('hint',30)}Подсказка</button>`:''}</div>`});}
function answer(v){const R=V.run,s=R.M.steps[R.i],t=s.task,st=R.st; const ok=v===t.ans;
 if(s.mode==='train'){ if(st.done) return; st.got=v; if(ok){st.done=true; R.M.res.train.ok++; adjustLevel(t.skill,true,st.helped); setLine(st.wrong?'Вот теперь верно! Молодец.':'Верно! '+(PIC[v]?v:'')+'');}
   else {st.wrong=true; R.M.res.train.err++; adjustLevel(t.skill,false); setLine(t.type==='let'?`Я тоже путал! ${t.hint} Попробуй ещё.`:t.type==='syl'?`Почти! ${t.hint}. Попробуй ещё.`:`Я тоже сначала ошибся! Послушай: ${PIC[v]?v:v}. ${t.hint}`);} return; }
 if(s.mode==='review'){ R.M.res.review.push({k:t.review.k,i:t.review.i,ok}); stepNext(); return; }
 if(s.mode==='rev2'){ R.M.res.rev2.push({ok,skill:t.skill}); stepNext(); return; }
 R.M.res.check.push({q:t.q,ok,ans:t.ans,got:v,skill:t.skill}); stepNext(); if(V.run&&V.run.M.steps[V.run.i].kind==='task') say('Спасибо! '+V.run.M.steps[V.run.i].task.say);
}
function applyScreen(s){const R=V.run,l=R.M.lesson,L=l.L,S=story(),st=R.st;
 if(l.kind==='read'){const it=READ[L].syl[0];
  if(!st.done) return kid({who:'tim4',part:s.part,line:lastLine,content:`<div class="row g40">${pic(S.items[L],220)}<div class="col center g16"><div class="card readcard">${Lt(it,150)}</div><p class="ksub">Взрослый, отметьте:</p><div class="row g12"><button class="mk" data-a="applyRead" data-v="sam">Сам</button><button class="mk" data-a="applyRead" data-v="help">С помощью</button><button class="mk" data-a="applyRead" data-v="no">Не вышло</button></div></div></div>`});
  return kid({who:'tim6',part:s.part,line:lastLine,next:'next',content:`<div class="row g40">${pic(S.items[L],240)}<div class="col g12"><span class="say">${it}!</span><b class="vt" style="font-size:36px">${S.names[L]} читает вместе с тобой!</b></div></div>`});}
 const lv=sk('let:'+L).level; const far=['Ш','Ж','К','Т'].filter(x=>!LET[L].similar.includes(x)); const opts=st.opts||(st.opts=shuffle([L,...(lv?pick(LET[L].similar,lv):pick(far,1))]));
 return kid({who:st.ok?'tim6':'tim4',part:s.part,line:lastLine,next:st.ok?'next':null,content:`<div class="row g48"><div class="col center g10"><div class="house ${st.ok?'on':''}" style="--c:${S.color}">${pic(S.items[L],190)}<div class="hsign">${st.ok?Lt(L,56):'?'}</div></div>${st.ok?`<span class="say">${S.names[L]}: ${S.done}!</span>`:''}</div><div class="col g16"><h2 style="text-align:left">${S.names[L]}: какая табличка нужна?</h2><div class="row g16">${opts.map(o=>`<button class="tile" style="width:140px;height:140px;border-color:${st.got===o?(o===L?'#38A868':'#F87818'):'#fff'}" data-a="applyPick" data-v="${o}">${Lt(o,90)}</button>`).join('')}</div></div></div>`});}
function resultScreen(){const R=V.run,l=R.M.lesson,L=l.L,ss=R.sess; const ok=ss.score,n=ss.total,pass=ss.passed; const nx=placeName(Math.min(ST.pos,program().length));
 const what=l.kind==='cons'?`Сегодня мы прошли ${placeName(Math.max(0,program().findIndex(p=>p.id===l.id))).replace(/^./,c=>c.toLowerCase())}: ты различаешь ${l.L} и ${l.L2}!`:l.kind==='new'?`Сегодня познакомились с ${L}!`:l.kind==='read'?'Сегодня ты читал слоги сам!':`Сегодня потренировали ${L}!`;
 return kid({who:pass?'fox4':'tim1',part:4,line:`${what} ${pass?'':'Ещё потренируемся — это нормально. '}${!isSchoolDay(addDays(today(),1))?'Завтра отдых! Если захочешь — приходи играть.':'В следующий учебный день пойдём '+(/^Озеро/.test(nx)?'к озеру':/^Мостик/.test(nx)?'на мостик':'дальше: '+nx[0].toLowerCase()+nx.slice(1))+'.'} Держи ${smk(R.rw.coins||5)}!`,next:'next',nextLabel:'Дальше',
 content:`<div class="row g24" style="align-items:center"><div class="mcmap sm">${mapSVG({crop:Math.min(ST.pos,program().length),labels:false})}</div><div class="col g16" style="width:440px"><h2 style="text-align:left;font-size:40px;margin:0">${pass?'Получилось!':'Хорошая работа!'}</h2>${rewardsBlock(R)}<div class="cchip big">${coinI(40)}<b>${W().coins}</b></div></div></div>`});}

/* --- Игры свободного дня --- */
function learned(){return ['А','У','О','М','С','Ы'].filter(L=>letterState(L)!=='none'||sk('let:'+L).checks.length);}
function gameScreen(){const G=V.game; const Ls=learned();
 if(G.kind==='menu'){const gs=[['gMem',`<div class="row g6">${Lt(Ls[0]||'А',56,'#0868F8')}${Lt(LET[Ls[0]||'А'].low,56,'#7848D8')}</div>`,'Лесные пары'],['gFork',`<svg width="96" height="96" viewBox="0 0 100 100" aria-hidden="true">${[[8,62],[34,62],[34,36],[60,36],[60,10],[86,10]].map(([x,y])=>`<rect x="${x}" y="${y}" width="22" height="22" rx="6" fill="#38A868"/>`).join('')}</svg>`,'Звуковой лабиринт'],['gBuild',pieceSVG(PIECES[Ls[0]||'А'][0],40)+pieceSVG(PIECES[Ls[0]||'А'][1]||PIECES['А'][1],40,'#F87818'),'Конструктор'],['gColor',svgI('<path d="M20 80l8-24 40-40 16 16-40 40z" fill="#F04E7E"/><path d="M20 80l8-24 16 16z" fill="#FFD36D"/>',90),'Раскраска'],['gRid',pic('сова',90),'Загадки']];
  return kid({who:'fox4',line:lastLine,content:`<div class="col center g24"><h2>Во что поиграем?</h2>${Ls.length?`<div class="gmenu">${gs.map(([a,ic,t])=>`<button class="choice" data-a="${a}" aria-label="${t}">${ic}<b>${t}</b>${(W().games[today()]||[]).includes({gMem:'mem',gRid:'rid',gFork:'fork',gBuild:'build',gColor:'color'}[a])?`<span class="gdone">${IC.ok}</span>`:''}</button>`).join('')}</div>`:`<p class="ksub">Игры откроются после первой буквы!</p>`}</div>`});}
 if(G.kind==='maze') return kid({who:'tim4',line:lastLine,content:mazeView(G.G)});
 if(G.kind==='fork'){const r=G.rounds[G.i]; return kid({who:r?'tim4':'fox4',line:lastLine,content:`<div class="col center g12"><div class="dots3">${G.rounds.map((_,k)=>`<i class="${k<G.i?'on':''}"></i>`).join('')}</div><div class="forkw">${r?forkSVG(r.opts,G.bad).replace(/forkPick/g,'gForkPick'):forkSVG(null,null,true)}</div>${r?'':gameEndBar()}</div>`});}
 if(G.kind==='build') return kid({who:'tim4',line:lastLine,content:`<div class="col center g16">${buildView(G.B,true)}${G.B.placed.length===PIECES[G.B.L].length?gameEndBar():''}</div>`});
 if(G.kind==='color') return colorScreen();
 if(G.kind==='mem') return kid({who:'tim4',line:lastLine,content:`<div class="col center g18"><h2>Лесные пары: большая и маленькая</h2><div class="mem">${G.cards.map((c,i)=>`<button class="mc ${c.open||c.done?'open':''} ${c.done?'done':''}" data-a="memFlip" data-v="${i}">${c.open||c.done?(c.t==='L'?Lt(c.v,84,'#0868F8'):Lt(LET[c.v].low,78,'#7848D8')):'<span class="q">?</span>'}</button>`).join('')}</div>${G.cards.every(c=>c.done)?gameEndBar():''}</div>`});
 if(G.kind==='rid'){const r=G.r; return kid({who:'cat4',line:lastLine,content:`<div class="col center g22"><h2>С какой буквы начинается слово?</h2><div class="row g28">${pic(r.w,170)}<div class="row g16">${r.opts.map(o=>`<button class="tile" style="width:140px;height:140px;border-color:${G.got===o?(o===r.L?'#38A868':'#F87818'):'#fff'}" data-a="ridAns" data-v="${o}">${Lt(o,90)}</button>`).join('')}</div></div><span class="tag">Отгадано: ${G.score}</span></div>`});}
}
function memInit(){const Ls=learned().slice(-2); let cards=[]; Ls.forEach(L=>{cards.push({t:'L',v:L},{t:'P',v:L});}); V.game={kind:'mem',cards:shuffle(cards),openI:[]}; setLine('Открывай по две карточки. Найди пары: большую и маленькую букву.');}
function ridInit(score=0){const Ls=learned().filter(L=>LET[L].pos!=='mid'); const L=pick(Ls.length?Ls:['А'],1)[0]; const w=pick(LET[L].words,1)[0]; const others=['А','У','О','М','С'].filter(x=>x!==L); V.game={kind:'rid',r:{L,w,opts:shuffle([L,...pick(others,2)])},score,got:null}; setLine(`Отгадай: ${LET[L].snd}${LET[L].snd}${w}. С какой буквы начинается?`);}

/* ===== Награды, домик, экранное время, новые задания и игры ===== */
const plural=(n,a,b,c)=>{const m=n%10,h=n%100; return m===1&&h!==11?a:(m>=2&&m<=4&&(h<12||h>14))?b:c;};
const smk=n=>`${n} ${plural(n,'монета','монеты','монет')}`;
function coinI(s=34){return `<svg width="${s}" height="${s}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#FFC93C" stroke="#E0A21B" stroke-width="3"/><circle cx="20" cy="17" r="7" fill="#fff"/><rect x="16.5" y="23" width="7" height="6" rx="2" fill="#fff"/></svg>`;}
function starI(s=34,on=true){return `<svg width="${s}" height="${s}" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l5 11 12 1.2-9 8 2.7 11.8L20 29l-10.7 6 2.7-11.8-9-8L15 14z" fill="${on?'#FFC93C':'#DCE3F0'}" stroke="${on?'#E0A21B':'#C5CEDD'}" stroke-width="2" stroke-linejoin="round"/></svg>`;}
const IC={ok:'<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 undo:'<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7H4V3M4.5 7A8 8 0 1 1 4 13" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 mic:'<svg width="56" height="56" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="#fff"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
 clock:'<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8" fill="#fff" stroke="#101A36" stroke-width="2"/><path d="M12 9v4l3 2M9 3h6" stroke="#101A36" stroke-width="2" stroke-linecap="round"/></svg>'};
const pillI=(a,icon,label,cls='')=>`<button class="pill ${cls}" data-a="${a}" aria-label="${label}">${icon}<span>${label}</span></button>`;

/* --- Кошелёк --- */
function W(){return ST.wallet;}
function dayCoins(k){return W().day[k||today()]||0;}
function giveCoins(n,why){W().coins+=n; W().day[today()]=dayCoins()+n; W().log.push({d:today(),n,why}); if(W().log.length>200) W().log.shift(); return n;}
function giveStar(key){if(W().starKeys.includes(key)) return false; W().starKeys.push(key); if(W().starKeys.length>300) W().starKeys.shift(); W().stars++; return true;}
function cardsList(){const out=[]; ['А','У','О','М','С','Ы'].forEach(L=>{out.push({k:'snd:'+L,L,t:`Звук [${LET[L].snd}]`,kind:'snd'},{k:'let:'+L,L,t:`Буква ${L}`,kind:'let'}); if(READ[L]) out.push({k:'read:'+L,L,t:`Читаю с ${L}`,kind:'read'});}); return out;}
function cardState(k){const s=ST.skills[k]; if(!s) return 'off'; return s.st==='confirmed'?'open':s.st==='prelim'?'soon':'off';}

/* --- Магазин и домик --- */
const SHOP=[
 {id:'ball',sec:'pet',t:'Мячик',p:20,ic:'<circle cx="50" cy="55" r="30" fill="#F87818"/><path d="M22 48q28 16 56 0" stroke="#fff" stroke-width="7" fill="none"/>'},
 {id:'mouse',sec:'pet',t:'Мышка-игрушка',p:20,ic:'<ellipse cx="50" cy="62" rx="28" ry="18" fill="#9AA3B5"/><circle cx="70" cy="46" r="10" fill="#B8C0D0"/><circle cx="76" cy="62" r="3" fill="#101A36"/><path d="M22 64q-14 4-10 18" stroke="#9AA3B5" stroke-width="4" fill="none" stroke-linecap="round"/>'},
 {id:'bowl',sec:'pet',t:'Миска',p:20,ic:'<path d="M18 50h64l-8 26H26z" fill="#0868F8"/><ellipse cx="50" cy="50" rx="32" ry="7" fill="#5B9BFF"/><circle cx="42" cy="46" r="4" fill="#C98B4B"/><circle cx="54" cy="45" r="4" fill="#C98B4B"/>'},
 {id:'bed',sec:'pet',t:'Лежанка',p:30,ic:'<ellipse cx="50" cy="66" rx="40" ry="16" fill="#7848D8"/><ellipse cx="50" cy="60" rx="30" ry="9" fill="#C9B6F2"/>'},
 {id:'flowers',sec:'home',t:'Цветы на окно',p:20,ic:'<path d="M36 64h28l-4 22H40z" fill="#C2603A"/><path d="M50 64V36M40 64l-6-20M60 64l6-20" stroke="#38A868" stroke-width="4"/><circle cx="50" cy="32" r="9" fill="#F04E7E"/><circle cx="33" cy="42" r="8" fill="#FFC93C"/><circle cx="67" cy="42" r="8" fill="#7848D8"/>'},
 {id:'rug',sec:'home',t:'Коврик',p:25,ic:'<ellipse cx="50" cy="60" rx="42" ry="20" fill="#18A898"/><ellipse cx="50" cy="60" rx="30" ry="12" fill="#FFD36D"/><ellipse cx="50" cy="60" rx="16" ry="6" fill="#F87818"/>'},
 {id:'lamp',sec:'home',t:'Лампа',p:25,ic:'<path d="M34 20h32l10 26H24z" fill="#FFD36D"/><path d="M50 46v34" stroke="#101A36" stroke-width="4"/><ellipse cx="50" cy="82" rx="16" ry="5" fill="#101A36"/>'},
 {id:'chair',sec:'home',t:'Кресло',p:30,ic:'<rect x="24" y="24" width="52" height="40" rx="12" fill="#0868F8"/><rect x="16" y="44" width="16" height="32" rx="7" fill="#0759D6"/><rect x="68" y="44" width="16" height="32" rx="7" fill="#0759D6"/><rect x="28" y="56" width="44" height="18" rx="6" fill="#5B9BFF"/>'},
 {id:'birdhouse',sec:'home',t:'Домик для городка',p:60,ic:'<path d="M50 14L22 38h56z" fill="#C2603A"/><rect x="28" y="38" width="44" height="40" fill="#E9A35B"/><circle cx="50" cy="54" r="8" fill="#5A3418"/><path d="M50 78v12" stroke="#5A3418" stroke-width="5"/>'},
 {id:'cap',sec:'wear',t:'Кепка',p:20,ic:'<path d="M22 58a28 26 0 0 1 56 0z" fill="#F87818"/><path d="M70 56h20a4 4 0 0 1 0 8H66z" fill="#D85F0A"/><circle cx="50" cy="31" r="4" fill="#D85F0A"/>'},
 {id:'scarf',sec:'wear',t:'Шарф',p:25,ic:'<path d="M18 40q32 14 64 0v14q-32 14-64 0z" fill="#F04E7E"/><path d="M60 50l6 34h-14z" fill="#F04E7E"/><path d="M26 46v8M38 49v8M50 50v8M62 49v8M74 46v8" stroke="#fff" stroke-width="3"/>'},
 {id:'glasses',sec:'wear',t:'Очки',p:25,ic:'<circle cx="32" cy="52" r="15" fill="#fff" stroke="#101A36" stroke-width="5"/><circle cx="68" cy="52" r="15" fill="#fff" stroke="#101A36" stroke-width="5"/><path d="M47 50q3-4 6 0" stroke="#101A36" stroke-width="5" fill="none"/>'},
 {id:'color',sec:'gift',t:'Раскраска с буквами',p:20,ic:'<rect x="24" y="14" width="52" height="70" rx="4" fill="#fff" stroke="#101A36" stroke-width="3"/><text x="50" y="62" text-anchor="middle" font-family="Andika" font-size="40" fill="none" stroke="#0868F8" stroke-width="2.5">А</text>'},
 {id:'figure',sec:'gift',t:'Бумажный Тим',p:40,ic:'<rect x="24" y="14" width="52" height="70" rx="4" fill="#fff" stroke="#101A36" stroke-width="3"/><circle cx="50" cy="42" r="14" fill="#0868F8"/><rect x="38" y="56" width="24" height="18" rx="6" fill="#0868F8"/><path d="M24 76h52" stroke="#101A36" stroke-dasharray="4 4"/>'},
 {id:'board',sec:'gift',t:'Игра-бродилка для семьи',p:100,ic:'<rect x="14" y="20" width="72" height="60" rx="8" fill="#FFD36D"/><path d="M24 70h16V54h16V38h20" stroke="#0868F8" stroke-width="8" fill="none" stroke-linejoin="round"/><circle cx="76" cy="38" r="7" fill="#F87818"/>'},
];
const SECS=[['pet','Почемурка','<circle cx="50" cy="55" r="30" fill="#F87818"/><path d="M22 48q28 16 56 0" stroke="#fff" stroke-width="7" fill="none"/>'],['home','Домик','<path d="M50 14L14 46h72z" fill="#F04E7E"/><rect x="24" y="46" width="52" height="38" fill="#FFD36D"/><rect x="42" y="58" width="16" height="26" fill="#0868F8"/>'],['wear','Наряды','<path d="M22 58a28 26 0 0 1 56 0z" fill="#F87818"/><path d="M70 56h20a4 4 0 0 1 0 8H66z" fill="#D85F0A"/>'],['gift','Подарки','<rect x="18" y="40" width="64" height="44" rx="6" fill="#7848D8"/><rect x="14" y="30" width="72" height="16" rx="5" fill="#9B74E8"/><path d="M50 30v54" stroke="#FFD36D" stroke-width="8"/><path d="M50 30q-18-20-22-4 4 6 22 4q18-20 22-4-4 6-22 4" fill="#FFD36D"/>']];
const svgI=(inner,s=90)=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
const owns=id=>W().owned.includes(id);
const ROOMPOS={rug:[290,330,260],chair:[60,290,170],lamp:[190,190,150],flowers:[540,120,80],birdhouse:[760,30,100],bed:[590,370,200],bowl:[800,430,90],ball:[540,440,70],mouse:[820,400,70]};
function roomSVG(){const it=id=>{if(!owns(id)||W().hidden.includes(id)) return ''; const [x,y,s]=ROOMPOS[id]; const S=SHOP.find(z=>z.id===id); return `<g class="ri" data-a="roomItem" data-v="${id}" transform="translate(${x},${y}) scale(${s/100})">${S.ic}</g>`;};
 const wear=id=>owns(id)&&W().outfit[id];
 return `<svg class="room" viewBox="0 0 900 540" role="img" aria-label="Мой домик">
 <rect width="900" height="380" fill="#FFF1D6"/><rect y="380" width="900" height="160" fill="#F1D3A8"/><path d="M0 380h900" stroke="#E2BC87" stroke-width="6"/>
 <rect x="510" y="50" width="200" height="140" rx="14" fill="#BFE3FF" stroke="#fff" stroke-width="10"/><path d="M610 50v140M510 120h200" stroke="#fff" stroke-width="8"/><rect x="500" y="190" width="220" height="16" rx="6" fill="#E2BC87"/>
 ${['rug','chair','lamp','flowers','birdhouse','bed'].map(it).join('')}
 <image href="${IMG.b_tim}" x="300" y="150" width="200" height="321" class="hero-t" data-a="roomTim"/>
 ${wear('scarf')?`<g transform="translate(345,286) scale(1.1)"><path d="M0 4q50 16 100 0v16q-50 16-100 0z" fill="#F04E7E"/><path d="M62 18l8 38h-16z" fill="#F04E7E"/></g>`:''}
 ${wear('glasses')?`<g transform="translate(345,207)"><circle cx="26" cy="12" r="17" fill="rgba(255,255,255,.35)" stroke="#101A36" stroke-width="5"/><circle cx="84" cy="12" r="17" fill="rgba(255,255,255,.35)" stroke="#101A36" stroke-width="5"/><path d="M43 10q12-6 24 0" stroke="#101A36" stroke-width="5" fill="none"/></g>`:''}
 ${wear('cap')?`<g transform="translate(330,128)"><path d="M10 60a62 50 0 0 1 124 0z" fill="#F87818"/><path d="M118 56h46a6 6 0 0 1 0 12h-50z" fill="#D85F0A"/><circle cx="72" cy="12" r="7" fill="#D85F0A"/></g>`:''}
 <image href="${IMG.b_cat}" x="640" y="200" width="150" height="272" class="hero-c ${V.catJump?'jump':''}" data-a="roomCat"/>
 ${['bowl','ball','mouse'].map(it).join('')}
 </svg>`;}
function roomScreen(){return kid({who:'cat4',line:lastLine,content:`<div class="col center g12" style="width:100%"><div class="row between" style="width:100%"><h2 style="margin:0">Мой домик</h2>${pillI('openShop',svgI(SECS[3][2],34),'Лавка','go')}</div><div class="roomw">${roomSVG()}</div></div>`});}
function shopScreen(){const sec=V.shopSec||'pet'; const its=SHOP.filter(i=>i.sec===sec);
 if(V.buy){const it=SHOP.find(i=>i.id===V.buy); const can=W().coins>=it.p;
  return kid({who:can?'tim4':'tim1',line:lastLine,content:`<div class="col center g22"><div class="card row g40" style="padding:30px 50px">${svgI(it.ic,200)}<div class="col g16"><b class="vt" style="font-size:40px">${it.t}</b><div class="price big">${coinI(54)}<b>${it.p}</b></div>${can?`<div class="row g16"><button class="pill go" data-a="buyYes">${IC.ok}<span>Обменять</span></button><button class="pill" data-a="buyNo">${IC.undo}<span>Не сейчас</span></button></div>`:`<div class="coins-row">${[...Array(Math.min(it.p,10))].map((_,k)=>coinI(30).replace('#FFC93C',k<W().coins?'#FFC93C':'#DCE3F0')).join('')}${it.p>10?'…':''}</div><button class="pill" data-a="buyNo">${IC.undo}<span>Назад</span></button>`}</div></div></div>`});}
 return kid({who:'tim4',line:lastLine,content:`<div class="col g16" style="width:100%"><div class="row between"><div class="row g12">${SECS.map(([k,t,ic])=>`<button class="stab ${k===sec?'on':''}" data-a="shopSec" data-v="${k}" aria-label="${t}">${svgI(ic,54)}<small>${t}</small></button>`).join('')}</div>${pillI('openRoom',svgI(SECS[1][2],34),'В домик')}</div>
 <div class="shopg">${its.map(i=>{const o=owns(i.id)&&i.sec!=='gift'; const on=i.sec==='wear'&&W().outfit[i.id];
  return `<button class="sitem ${o?'own':''} ${on?'on':''}" data-a="${o?(i.sec==='wear'?'wearT':'roomItem'):'buyAsk'}" data-v="${i.id}">${svgI(i.ic,110)}<small>${i.t}</small>${o?`<span class="own-b">${IC.ok}</span>`:`<span class="price">${coinI(30)}<b>${i.p}</b></span>`}</button>`;}).join('')}</div></div>`});}
function cardsScreen(){const pcs=ST.cards2||[];
 return kid({who:'fox4',line:lastLine,content:`<div class="col g16" style="width:100%"><h2 style="margin:0">Мои работы</h2><div class="worksg">${pcs.map(p=>`<div class="wcard">${postcardSVG(p.place,p.pics).replace('width="640" height="300"','width="320" height="150"')}</div>`).join('')}${W().album.map(a=>`<div class="wcard"><img src="${a.img}" alt="Мой рисунок" style="width:150px;height:150px;object-fit:contain"></div>`).join('')}${!pcs.length&&!W().album.length?'<p class="ksub">Здесь появятся твои открытки и рисунки.</p>':''}</div></div>`});}

/* --- Рисование: обведение и раскраска --- */
const DR={strokes:[],cur:null,color:'#0868F8',w:34};
function drReset(){DR.strokes=[];DR.cur=null;}
function glyph(g,L,w,h,mode){g.font=`700 ${Math.round(h*0.92)}px Andika, 'Golos Text', sans-serif`; g.textAlign='center'; g.textBaseline='middle'; if(mode==='stroke') g.strokeText(L,w/2,h*0.56); else g.fillText(L,w/2,h*0.56);}
function afterRender(){ if(V.run&&V.run.M.steps[V.run.i]&&V.run.M.steps[V.run.i].kind==='video') vTick(); else clearTimeout(window._vt); const c=document.getElementById('tc'); if(!c) return; const g=c.getContext('2d'); const L=c.dataset.l;
 const paint=()=>{g.clearRect(0,0,c.width,c.height); g.fillStyle='#fff'; g.fillRect(0,0,c.width,c.height); g.fillStyle='#E3E9F4'; glyph(g,L,c.width,c.height); g.lineCap='round'; g.lineJoin='round';
  DR.strokes.forEach(s=>{g.strokeStyle=s.c; g.lineWidth=s.w; g.beginPath(); s.p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y)); if(s.p.length===1) g.lineTo(s.p[0][0]+.1,s.p[0][1]); g.stroke();});};
 paint(); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(paint);
 const pos=e=>{const r=c.getBoundingClientRect(); return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height];};
 c.onpointerdown=e=>{e.preventDefault(); try{c.setPointerCapture(e.pointerId);}catch(_){} DR.cur={c:DR.color,w:DR.w,p:[pos(e)]}; DR.strokes.push(DR.cur); paint();};
 c.onpointermove=e=>{if(!DR.cur) return; DR.cur.p.push(pos(e)); paint();};
 c.onpointerup=c.onpointercancel=()=>{DR.cur=null;};}
function traceScore(L,w,h){const mk=()=>{const a=document.createElement('canvas'); a.width=w; a.height=h; return [a,a.getContext('2d')];};
 const [,g1]=mk(); g1.fillStyle='#000'; glyph(g1,L,w,h); const m=g1.getImageData(0,0,w,h).data;
 const [,g2]=mk(); g2.fillStyle='#000'; g2.strokeStyle='#000'; g2.lineWidth=40; g2.lineJoin='round'; glyph(g2,L,w,h); glyph(g2,L,w,h,'stroke'); const d=g2.getImageData(0,0,w,h).data;
 const [,g3]=mk(); g3.strokeStyle='#000'; g3.lineCap='round'; g3.lineJoin='round'; DR.strokes.forEach(s=>{g3.lineWidth=s.w; g3.beginPath(); s.p.forEach(([x,y],i)=>i?g3.lineTo(x,y):g3.moveTo(x,y)); if(s.p.length===1) g3.lineTo(s.p[0][0]+.1,s.p[0][1]); g3.stroke();}); const s=g3.getImageData(0,0,w,h).data;
 let lt=0,cov=0,ink=0,on=0; for(let i=3;i<m.length;i+=12){const isL=m[i]>100,isI=s[i]>100; if(isL){lt++; if(isI) cov++;} if(isI){ink++; if(d[i]>100) on++;}}
 return {cov:lt?cov/lt:0,prec:ink?on/ink:0};}
function traceScreen(s){const R=V.run,L=R.M.lesson.L,st=R.st;
 return kid({who:st.ok?'tim6':'tim4',part:s.part,line:lastLine,next:st.ok?'next':null,content:`<div class="row g40"><div class="trw"><canvas id="tc" width="420" height="420" data-l="${L}"></canvas></div><div class="col g16" style="width:400px"><div class="row g16">${Lt(L,120,'#0868F8')}${Lt(LET[L].low,100,'#7848D8')}</div><h2 style="text-align:left;margin:0">Обведи букву ${L} пальчиком</h2>${st.ok?`<span class="say">Красиво! Это буква ${L}.</span>`:`<div class="row g12">${pillI('trClear',IC.undo,'Стереть')}${pillI('trDone',IC.ok,'Готово','go')}</div>`}</div></div>`});}
/* --- Собери букву из деталей --- */
const PIECES={'А':['M50 8 L14 112','M50 8 L86 112','M29 76 L71 76'],'У':['M16 8 L50 72','M84 8 L38 112'],'О':['M50 8 C 6 8 6 112 50 112','M50 8 C 94 8 94 112 50 112'],
 'М':['M16 112 L16 8','M16 8 L50 70','M50 70 L84 8','M84 8 L84 112'],'С':['M84 26 C 70 2 16 2 16 60','M16 60 C 16 118 70 118 84 94'],'Ы':['M14 8 L14 112','M14 58 C 56 50 56 116 14 112','M86 8 L86 112']};
const PFAKE=['M50 8 L50 112','M16 60 L84 60','M16 8 L84 112','M50 8 C 94 8 94 112 50 112','M16 8 L50 72','M84 8 L84 112'];
function buildInit(L){const need=PIECES[L]; const fakes=pick(PFAKE.filter(p=>!need.includes(p)),2); return {L,pcs:shuffle([...need.map(d=>({d,need:true})),...fakes.map(d=>({d,need:false}))]),placed:[],bad:-1,err:0};}
const pieceSVG=(d,s,col='#0868F8')=>`<svg width="${s}" height="${s*1.2}" viewBox="-6 -6 112 132" aria-hidden="true"><path d="${d}" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round"/></svg>`;
function buildView(B,guide){const done=B.placed.length===PIECES[B.L].length;
 return `<div class="row g40"><div class="col center g10"><div class="bframe"><svg width="230" height="276" viewBox="-6 -6 112 132" aria-hidden="true">${guide?PIECES[B.L].map(d=>`<path d="${d}" stroke="#DCE3F0" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="2 10"/>`).join(''):''}${B.placed.map(i=>`<path d="${B.pcs[i].d}" stroke="${done?'#38A868':'#0868F8'}" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}</svg></div></div>
 <div class="col g16"><div class="row g12" style="align-items:center"><span class="tag">Собери:</span>${Lt(B.L,90,'#0868F8')}</div><div class="pcs">${B.pcs.map((p,i)=>`<button class="pc-b ${B.placed.includes(i)?'used':''} ${B.bad===i?'shake':''}" data-a="bPiece" data-v="${i}" ${B.placed.includes(i)||done?'disabled':''}>${pieceSVG(p.d,64)}</button>`).join('')}</div></div></div>`;}
function buildStepScreen(s){const R=V.run,st=R.st; const B=st.B||(st.B=buildInit(R.M.lesson.L)); const done=B.placed.length===PIECES[B.L].length;
 return kid({who:done?'tim6':'tim4',part:s.part,line:lastLine,next:done?'next':null,content:buildView(B,sk('let:'+B.L).level===0)});}
/* --- Лабиринт: дорожка из нужной буквы --- */
const MAZE=[[[0,1],[1,1],[2,1],[2,0],[3,0],[4,0]],[[0,0],[1,0],[1,1],[1,2],[2,2],[3,2],[3,1],[4,1]],[[0,2],[1,2],[2,2],[2,1],[3,1],[4,1],[4,0]]];
function mazeInit(L,inMission){const path=pick(MAZE,1)[0]; const pool=['А','У','О','М','С','Ы','Ш','К','Т','Л'].filter(x=>x!==L&&!LET[L].similar.slice(0,0).includes(x)); const grid=[];
 for(let r=0;r<3;r++) for(let c=0;c<5;c++){const on=path.some(([x,y])=>x===c&&y===r); grid.push({c,r,on,v:on?(Math.random()<.35?LET[L].low:L):pick(pool,1)[0]});}
 return {L,path,grid,lit:[],bad:-1,inMission};}
function mazeView(G){const S=story(); const end=G.path[G.path.length-1]; const done=G.lit.some(i=>G.grid[i].c===end[0]&&G.grid[i].r===end[1]);
 return `<div class="col center g12"><div class="row g16" style="align-items:center"><span class="tag">Иди только по букве</span>${Lt(G.L,70,'#0868F8')}${Lt(LET[G.L].low,60,'#7848D8')}</div><div class="maze"><div class="mz-start">${emo('tim5',90)}</div><div class="mz-grid">${G.grid.map((x,i)=>`<button class="mz ${G.lit.includes(i)?'lit':''} ${G.bad===i?'shake':''}" data-a="mzTap" data-v="${i}" ${done?'disabled':''}>${Lt(x.v,56)}</button>`).join('')}</div><div class="mz-end ${done?'on':''}">${pic(S.items[G.L]||'дом',90)}</div></div></div>`;}
function mazeTap(G,i){const x=G.grid[i]; if(G.lit.includes(i)) return null; const last=G.lit.length?G.grid[G.lit[G.lit.length-1]]:null;
 const adj=last?Math.abs(last.c-x.c)+Math.abs(last.r-x.r)===1:x.c===0; if(x.on&&adj){G.lit.push(i); G.bad=-1; const end=G.path[G.path.length-1]; return x.c===end[0]&&x.r===end[1]?'done':'ok';} G.bad=i; return 'bad';}

/* --- Миссия: новые шаги --- */
function sayScreen(s){const R=V.run,L=s.L||R.M.lesson.L,st=R.st; const item=s.item||LET[L].snd;
 return kid({who:st.done?'tim6':'tim4',part:s.part,line:lastLine,next:st.done?'next':null,content:`<div class="row g48"><div class="card readcard">${s.item?Lt(s.item,150):s.low?Lt(LET[L].low,150,'#7848D8'):Lt(L,150,'#0868F8')}</div><div class="col center g16"><button class="micb ${st.done?'on':''}" data-a="sayDone" aria-label="Я сказал">${IC.mic}</button><span class="vo" style="font-size:15px">здесь будет проверка микрофоном</span>${st.done?`<span class="say">${s.item?s.item.toLowerCase():item+item+item}!</span>`:''}</div></div>`});}
function choiceScreen(s){const R=V.run,L=R.M.lesson.L,S=story();
 const opts=[['build',`<svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true"><rect x="8" y="8" width="134" height="134" rx="26" fill="#EAF2FF"/>${PIECES[L].map((d,i)=>`<path transform="translate(${18+i*12},${20+i*6}) scale(.8)" d="${d}" stroke="${['#0868F8','#F87818','#38A868','#7848D8'][i]}" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}</svg>`],
  ['maze',`<svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true"><rect x="8" y="8" width="134" height="134" rx="26" fill="#E8F7EF"/>${[[20,95],[50,95],[50,65],[80,65],[80,35],[110,35]].map(([x,y])=>`<rect x="${x}" y="${y}" width="26" height="26" rx="7" fill="#38A868"/>`).join('')}<text x="33" y="114" text-anchor="middle" font-family="Andika" font-size="20" fill="#fff">${L}</text><text x="123" y="54" text-anchor="middle" font-family="Andika" font-size="20" fill="#fff">${L}</text></svg>`]];
 return kid({who:'fox4',part:s.part,line:lastLine,content:`<div class="col center g22"><div class="row g16" style="align-items:center">${pic(S.items[L],90)}<h2 style="margin:0">${S.names[L]}: что сделаем?</h2></div><div class="row g36">${opts.map(([k,svg])=>`<button class="choice pic" data-a="choose" data-v="${k}" aria-label="${k==='build'?'Собрать букву':'Дорожка из букв'}">${svg}</button>`).join('')}</div></div>`});}
function mazeStepScreen(s){const R=V.run,st=R.st; const G=st.G||(st.G=mazeInit(R.M.lesson.L,true)); const end=G.path[G.path.length-1]; const done=G.lit.some(i=>G.grid[i].c===end[0]&&G.grid[i].r===end[1]);
 return kid({who:done?'tim6':'tim4',part:s.part,line:lastLine,next:done?'next':null,content:mazeView(G)});}
function familyStepScreen(s){const R=V.run,st=R.st,sess=R.sess,fc=familyCard(sess); const f=st.fam||'ask';
 if(f==='ask') return kid({who:'tim1',part:4,line:lastLine,content:`<div class="col center g22"><div class="row g24" style="align-items:center">${img('b_tim',190)}${img('b_girl',190)}</div><h2>Игра со взрослым — 3 минуты</h2><div class="row g20"><button class="choice" data-a="famGo" data-v="play">${svgI('<circle cx="34" cy="34" r="16" fill="#0868F8"/><circle cx="68" cy="40" r="12" fill="#F87818"/><path d="M8 92c4-24 48-24 52 0M46 92c4-18 40-18 44 0" fill="#B8D4FF"/>',110)}<b>Взрослый рядом</b></button><button class="choice" data-a="famGo" data-v="solo">${svgI('<circle cx="50" cy="34" r="16" fill="#0868F8"/><path d="M22 92c4-26 52-26 56 0" fill="#B8D4FF"/>',110)}<b>Играю сам</b></button></div>${pillI('famGo',svgI('<path d="M62 18a34 34 0 1 0 22 58A30 30 0 0 1 62 18z" fill="#FFC93C"/>',30),'Сыграем вечером').replace('data-a="famGo"','data-a="famGo" data-v="later"')}</div>`});
 if(f==='play'){return kid({who:'tim4',part:4,line:lastLine,content:`<div class="famcard"><div class="row between"><span class="lab">Для взрослого · ${fc.min} минуты</span><div class="ftimer"><span id="ftime">${fmtT(st.left==null?fc.min*60:st.left)}</span><button class="pill sm" data-a="famTimer">${st.run?'Пауза':'Старт'}</button></div></div><h3>${fc.t}</h3><p class="muted">Понадобится: ${fc.need}</p><ol>${fc.steps.map(x=>`<li>${x}</li>`).join('')}</ol><b>Отметьте, как получилось:</b>${famMarkHTML(ST.sessions.length-1,fc,'famSet')}<button class="btn" data-a="famDoneK" style="margin-top:8px">Готово</button></div>`});}
 if(f==='solo'){const Q=st.solo; const t=Q.tasks[Q.i];
  if(!t) return kid({who:'tim6',part:4,line:lastLine,next:'next',nextLabel:'Завершить',content:`<div class="card big"><h2>${starI(60)} Ты молодец!</h2><p class="ksub">А вечером сыграй со взрослым.</p></div>`});
  return kid({who:'tim4',part:4,line:lastLine,content:`<div class="col center g22"><h2>${t.q}</h2><div class="row g20">${t.opts.map(o=>`<button class="tile" style="width:180px;height:180px;border-color:${Q.got===o?(o===t.ans?'#38A868':'#F87818'):'#fff'}" data-a="soloAns" data-v="${esc(o)}">${PIC[o]?pic(o,120):Lt(o,90)}</button>`).join('')}</div></div>`});}
 return kid({who:'tim6',part:4,line:lastLine,next:'next',nextLabel:'Завершить',content:`<div class="card big"><h2>Спасибо!</h2><p class="ksub">${f==='later'?'Игра ждёт в кабинете взрослого.':'Отметили. До встречи!'}</p></div>`});}
const fmtT=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
function rewardsBlock(R){const r=R.rw||{coins:0}; const sk2=[...new Set(R.M.res.check.map(c=>c.skill))].map(k=>{const [t,L]=k.split(':'); const o=R.M.res.check.filter(c=>c.skill===k&&c.ok).length,n=R.M.res.check.filter(c=>c.skill===k).length; return `<div class="skc ${o>=n-(n>2?1:0)?'good':''}">${t==='snd'?pic(LET[L].words[0],40):Lt(t==='let'?L:READ[L]?READ[L].syl[0]:L,34,'#0868F8')}<b>${o}/${n}</b></div>`;}).join('');
 return `<div class="rwd">${sk2}<div class="price big">+${coinI(48)}<b>${r.coins}</b></div></div>`;}

/* --- Экранное время --- */
function timerChip(){const lim=limitSec(), left=Math.max(0,lim-usedSec()); const p=Math.round(left/lim*100);
 return `<div class="tchip" title="Осталось экранного времени">${IC.clock}<div class="tbar"><i id="tbar" style="width:${p}%;background:${p<15?'#F87818':'#38A868'}"></i></div><small id="tmin">${Math.ceil(left/60)} мин</small></div>`;}
function coinChip(){return `<div class="cchip">${coinI(30)}<b>${W().coins}</b></div>`;}
function stopForLimit(){ if(V.run){const s=V.run.M.steps[V.run.i]; if(['result','family'].includes(s.kind)) return false; ST.paused={M:V.run.M,i:V.run.i,date:today()}; V.run=null;}
 V.game=null; V.kscr=null; V.buy=null; drReset(); setLine('Время отдыхать! Твоё место в истории я сохранил.'); return true;}

/* --- Игры свободного дня: награда --- */
function awardGame(kind){ return 0;
const g=W().games[today()]||(W().games[today()]=[]); if(g.includes(kind)) return 0; g.push(kind); return giveCoins(3,'Игра: '+({mem:'Память',rid:'Загадки',maze:'Лабиринт',build:'Конструктор',color:'Раскраска'}[kind]));}

/* --- Обработчики --- */
const HX={
 trClear(){drReset();},
 trDone(){const R=V.run,L=R.M.lesson.L; const c=document.getElementById('tc'); const sc=traceScore(L,c?c.width:420,c?c.height:420);
  if(sc.cov>=0.45&&sc.prec>=0.55){R.st.ok=true; R.M.res.train.ok++; setLine(`Красиво! Ты обвёл букву ${L}. ${LET[L].img}.`);}
  else {R.M.res.train.err++; setLine(sc.cov<0.45?`Обведи всю букву, все её палочки. Начни сверху!`:`Старайся вести прямо по серой букве. Ещё раз!`); drReset();}},
 bPiece(b){const R=V.run; const B=R?R.st.B:V.game.B; const i=+b.dataset.v, p=B.pcs[i];
  if(p.need){B.placed.push(i); B.bad=-1; const done=B.placed.length===PIECES[B.L].length; if(done){ if(R){R.M.res.train[B.err?'err':'ok']++; adjustLevel('let:'+B.L,!B.err);} setLine(`Получилась буква ${B.L}!`+(V.game?awardLine(awardGame('build')):''));} else setLine('Да, эта деталь нужна. Ещё!');}
  else {B.bad=i; B.err++; setLine('Этой детали нет в букве. Посмотри на образец.');}},
 mzTap(b){const R=V.run; const G=R?R.st.G:V.game.G; const r=mazeTap(G,+b.dataset.v);
  if(r==='bad'){ if(R) R.M.res.train.err++; setLine(`Здесь не ${G.L}. Ищи рядом букву ${LET[G.L].snd}!`);}
  else if(r==='done'){ if(R) R.M.res.train.ok++; setLine('Дошли! Ты нашёл все буквы.'+(V.game?awardLine(awardGame('maze')):''));}
  else if(r==='ok') setLine('Верно, шагаем дальше!');},
 sayDone(){V.run.st.done=true; const s=V.run.M.steps[V.run.i]; setLine(s.item?`Молодец! ${s.item.toLowerCase()}!`:`Молодец! ${LET[s.L||V.run.M.lesson.L].snd.repeat(3)}!`);},
 famGo(b){const R=V.run,v=b.dataset.v; R.st.fam=v; const fc=familyCard(R.sess);
  if(v==='play'){R.st.left=fc.min*60; R.st.run=false; setLine('Взрослый, правила на экране. Включите таймер, если удобно.');}
  else if(v==='solo'){const L=R.M.lesson.L; const tasks=R.M.lesson.kind==='read'?[sylTask(L),sylTask(L),sylTask(L)]:[sndTask(L,0),sndTask(L,1),sndTask(L,1)]; R.st.solo={tasks,i:0,got:null}; setLine(tasks[0].say);}
  else setLine('Хорошо! Взрослый найдёт игру у себя в кабинете.');},
 famTimer(){const R=V.run; R.st.run=!R.st.run; clearInterval(window._ft); if(R.st.run) window._ft=setInterval(()=>{const r=V.run; if(!r||r.st.fam!=='play'||!r.st.run){clearInterval(window._ft);return;} r.st.left=Math.max(0,r.st.left-1); const e=document.getElementById('ftime'); if(e) e.textContent=fmtT(r.st.left); if(!r.st.left){r.st.run=false; clearInterval(window._ft); V.toast='3 минуты прошли — отметьте, как получилось'; render();}},1000);},
 famSet(b){setFamMark(b.dataset.v);},
 famDoneK(){const R=V.run; clearInterval(window._ft); R.st.fam='done'; setLine('Спасибо! Записал в отчёт. Монеты и маршрут от отметки не зависят.');},
 famMarkK(b){const R=V.run; clearInterval(window._ft); ST.family[ST.sessions.length-1]=b.dataset.v; R.st.fam='done'; setLine('Спасибо! Записал в отчёт для взрослого.');},
 soloAns(b){const Q=V.run.st.solo,t=Q.tasks[Q.i]; Q.got=b.dataset.v; if(Q.got===t.ans){setLine('Верно!'); setTimeout(()=>{if(!V.run||!V.run.st.solo)return; Q.i++; Q.got=null; const n=Q.tasks[Q.i]; setLine(n?n.say:'Ты молодец! Вечером сыграем со взрослым.'); render();},700);} else setLine(t.hint);},
 openRoom(){V.kscr='room'; V.buy=null; setLine('Это твой домик. Нажми на Почемурку!');},
 openShop(){V.kscr='shop'; V.buy=null; setLine(`У тебя ${smk(W().coins)}. Что выберешь?`);},
 openCards(){V.kscr='cards'; setLine('Здесь твои открытки из путешествия и рисунки.');},
 shopSec(b){V.shopSec=b.dataset.v; V.buy=null; setLine({pet:'Подарки для Почемурки.',home:'Вещи для домика.',wear:'Наряды для Тима.',gift:'Подарки для печати — их получит взрослый.'}[V.shopSec]);},
 buyAsk(b){const it=SHOP.find(i=>i.id===b.dataset.v); V.buy=it.id; setLine(W().coins>=it.p?`${it.t} стоит ${smk(it.p)}. Обменяем?`:`Нужно ${smk(it.p)}, а у тебя ${smk(W().coins)}. Копим дальше — после занятий их станет больше!`);},
 buyNo(){V.buy=null; setLine('Хорошо, выберем потом.');},
 buyYes(){const it=SHOP.find(i=>i.id===V.buy); if(!it||W().coins<it.p) return; W().coins-=it.p; W().log.push({d:today(),n:-it.p,why:'Обмен: '+it.t});
  if(it.sec==='gift'){W().gifts.push({id:it.id,d:today()}); setLine('Подарок отправлен взрослому — он сможет его распечатать!');} else { if(!owns(it.id)) W().owned.push(it.id); if(it.sec==='wear') W().outfit[it.id]=true; setLine(`${it.t} — теперь твоё! Смотри в домике.`);} V.buy=null;},
 wearT(b){const id=b.dataset.v; W().outfit[id]=!W().outfit[id];},
 roomItem(b){const id=b.dataset.v; if(V.kscr==='shop'){V.kscr='room'; setLine('Вот она, в домике!'); return;} const h=W().hidden; const i=h.indexOf(id); if(i>=0) h.splice(i,1); else h.push(id); setLine(i>=0?'Поставили на место.':'Убрали. Нажми в лавке, чтобы вернуть.');},
 roomCat(){V.catJump=true; setTimeout(()=>{V.catJump=false; render();},900); setLine(owns('ball')?'Почемурка играет с мячиком!':'Мяу! Почемурка рад тебе.');},
 roomTim(){setLine('Я Тим! Нажми на вещь в лавке, чтобы надеть её на меня.');},
 cardTab(b){V.cardTab=b.dataset.v;},
 gMaze(){const Ls=learned(); V.game={kind:'maze',G:mazeInit(pick(Ls,1)[0])}; setLine(`Пройди к домику только по буквам ${V.game.G.L}.`);},
 gBuild(){const Ls=learned(); const L=pick(Ls,1)[0]; V.game={kind:'build',B:buildInit(L)}; setLine(`Собери букву ${L} из деталей.`);},
 gColor(){const Ls=learned(); V.game={kind:'color',L:pick(Ls,1)[0]}; drReset(); DR.w=26; DR.color='#F04E7E'; setLine('Раскрась букву, как тебе нравится!');},
 colPick(b){DR.color=b.dataset.v;},
 colLetter(b){V.game.L=b.dataset.v; drReset();},
 colSave(){ V.game.saved=true;const c=document.getElementById('tc'); if(!c) return; const t=document.createElement('canvas'); t.width=180; t.height=180; t.getContext('2d').drawImage(c,0,0,180,180); W().album.push({d:today(),L:V.game.L,img:t.toDataURL('image/jpeg',.7)}); if(W().album.length>8) W().album.shift(); drReset(); setLine('Рисунок сохранён в «Мои работы»!'+awardLine(awardGame('color')));},
 addMin(){ST.bonus[today()]=(ST.bonus[today()]||0)+5; V.toast='Добавили 5 минут на сегодня';},
};
const awardLine=n=>n?` Держи ${smk(n)}!`:'';
function colorScreen(){const G=V.game; if(G.saved) return kid({who:'cat6',line:lastLine,content:`<div class="col center g16"><div class="card big"><h2>Рисунок в твоей книге!</h2></div>${gameEndBar()}</div>`}); const cols=['#F04E7E','#F87818','#FFC93C','#38A868','#0868F8','#7848D8'];
 return kid({who:'cat4',line:lastLine,content:`<div class="row g40"><div class="trw"><canvas id="tc" width="420" height="420" data-l="${G.L}"></canvas></div><div class="col g16"><div class="row g10">${learned().map(L=>`<button class="tile" style="width:80px;height:80px;border-color:${L===G.L?'#0868F8':'#fff'}" data-a="colLetter" data-v="${L}">${Lt(L,50)}</button>`).join('')}</div><div class="row g10">${cols.map(c=>`<button class="colb ${DR.color===c?'on':''}" style="background:${c}" data-a="colPick" data-v="${c}" aria-label="Цвет"></button>`).join('')}</div><div class="row g12">${pillI('trClear',IC.undo,'Стереть')}${pillI('colSave',IC.ok,'Сохранить','go')}</div></div></div>`});}

/* ===== «Лесная тропа»: первые дни по сценарию, карта 2.5D ===== */
/* --- Новые картинки (2.5D: градиенты, блики, тени) --- */
Object.assign(PIC,{
'мяч':`<defs><radialGradient id="pMy" cx=".35" cy=".3"><stop offset="0" stop-color="#FF8C8C"/><stop offset="1" stop-color="#D62E3A"/></radialGradient></defs><ellipse cx="50" cy="90" rx="26" ry="5" fill="#000" opacity=".15"/><circle cx="50" cy="52" r="34" fill="url(#pMy)"/><path d="M16 52h68M50 18c-14 12-14 56 0 68M50 18c14 12 14 56 0 68" stroke="#fff" stroke-width="4" fill="none" opacity=".9"/><ellipse cx="38" cy="34" rx="9" ry="5" fill="#fff" opacity=".5"/>`,
'астра':`<path d="M50 92V52" stroke="#2E9B48" stroke-width="5"/><path d="M50 74q-16-4-20-16q14 0 20 12" fill="#38A868"/>${[...Array(12)].map((_,i)=>`<ellipse cx="50" cy="22" rx="6" ry="16" fill="${i%2?'#B57CF2':'#9B5DE5'}" transform="rotate(${i*30} 50 38)"/>`).join('')}<circle cx="50" cy="38" r="9" fill="#FFD36D"/><circle cx="47" cy="35" r="3" fill="#fff" opacity=".6"/>`,
'мак':`<path d="M50 94V56" stroke="#2E9B48" stroke-width="5"/>${[0,72,144,216,288].map(a=>`<ellipse cx="50" cy="26" rx="15" ry="18" fill="#F0373F" transform="rotate(${a} 50 42)"/>`).join('')}<circle cx="50" cy="42" r="8" fill="#26203A"/><ellipse cx="40" cy="28" rx="6" ry="3" fill="#fff" opacity=".35"/>`,
'ёж':`<ellipse cx="50" cy="88" rx="34" ry="5" fill="#000" opacity=".15"/>${[...Array(9)].map((_,i)=>`<path d="M${22+i*6} 60L${16+i*7} ${26+Math.abs(4-i)*3}L${30+i*6} 58z" fill="#6B4A2E"/>`).join('')}<ellipse cx="46" cy="64" rx="30" ry="20" fill="#8A6240"/><ellipse cx="76" cy="70" rx="14" ry="10" fill="#E8C49A"/><circle cx="88" cy="70" r="3.5" fill="#101A36"/><circle cx="74" cy="64" r="3" fill="#101A36"/><path d="M34 84v6M58 84v6" stroke="#6B4A2E" stroke-width="5" stroke-linecap="round"/>`,
'ухо':`<path d="M62 18c-26-6-42 14-40 34 1 12 10 16 12 26 2 10 10 16 20 14 10-2 12-12 18-20 8-10 14-18 12-32-2-12-10-20-22-22z" fill="#F6C9A8" stroke="#D99B76" stroke-width="3"/><path d="M58 34c-12-2-20 8-16 18 3 8 12 6 12 14" stroke="#D99B76" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="46" cy="30" rx="8" ry="4" fill="#fff" opacity=".4"/>`,
'улей':`<ellipse cx="50" cy="92" rx="30" ry="5" fill="#000" opacity=".15"/><path d="M50 12c-18 0-30 14-32 30v44h64V42c-2-16-14-30-32-30z" fill="#F2B544"/><path d="M20 36h60M18 52h64M18 68h64" stroke="#C98A1E" stroke-width="4"/><path d="M42 86v-12a8 8 0 0 1 16 0v12z" fill="#5A3418"/><ellipse cx="38" cy="24" rx="8" ry="4" fill="#fff" opacity=".45"/><g transform="translate(76 24)"><ellipse rx="7" ry="5" fill="#FFD36D"/><path d="M-2-5v10M2-5v10" stroke="#101A36" stroke-width="2"/><ellipse cx="-2" cy="-7" rx="4" ry="3" fill="#fff" opacity=".8"/></g>`,
'арка':`<ellipse cx="50" cy="92" rx="38" ry="5" fill="#000" opacity=".15"/><path d="M14 90V44a36 36 0 0 1 72 0v46H68V46a18 18 0 0 0-36 0v44z" fill="#E07A4F"/><path d="M14 58h18M68 58h18M14 74h18M68 74h18M24 30l10 8M76 30l-10 8M50 8v14" stroke="#B85A33" stroke-width="3"/>`,
'утро':`<rect x="6" y="8" width="88" height="84" rx="16" fill="#BFE3FF"/><circle cx="50" cy="64" r="22" fill="#FFC93C"/>${[...Array(7)].map((_,i)=>`<path d="M50 64L${50+Math.cos(Math.PI+i*Math.PI/6)*40} ${64+Math.sin(Math.PI+i*Math.PI/6)*40}" stroke="#FFC93C" stroke-width="4" stroke-linecap="round"/>`).join('')}<path d="M6 70q22-10 44 0t44 0v22H6z" fill="#38A868"/><path d="M6 80q22-8 44 0t44 0v12H6z" fill="#2E9B48"/>`,
'азбука':`<path d="M14 24l36 8 36-8v60l-36 8-36-8z" fill="#0868F8"/><path d="M18 28l32 7v52l-32-7z" fill="#fff"/><path d="M82 28l-32 7v52l32-7z" fill="#F3F6FB"/><text x="34" y="70" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="30" fill="#F87818">А</text><text x="66" y="70" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="30" fill="#38A868">Б</text>`,
'узел':`<path d="M8 60c20 0 26-26 42-26s20 18 8 26-24-6-12-18 34-6 46 18" stroke="#C98A4B" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M8 60c20 0 26-26 42-26s20 18 8 26-24-6-12-18 34-6 46 18" stroke="#E9B57A" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="3 6"/>`,
});
/* --- Программа: новая буква → новая буква с повтором → закрепление пары → чтение --- */
function buildProgram(age){const P=[]; const L=['А','У','О','М','С','Ы'];
 L.forEach((l,i)=>{ P.push({id:'new-'+l,kind:'new',L:l,prev:i?L[i-1]:null}); if(i) P.push({id:'cons-'+l,kind:'cons',L:L[i-1],L2:l}); if(READ[l]) P.push({id:'read-'+l,kind:'read',L:l}); });
 return P;}
/* --- Слова сценария --- */
const DW={'А':{intro:[['аист','кот','дом'],['мяч','астра','сова']],deco:['аист','астра','кот','сова'],check:[['акула','мак','ёж'],['ананас','сом','дым'],['арбуз','жук','лук']]},
 'У':{intro:[['утка','кот','дом'],['ухо','мяч','сова']],multi:['утка','ухо','кот'],check:[['удочка','сыр','кот']]}};
const HOUSEW={'А|У':{train:['аист','утка','астра','ухо'],check:['улей','арка'],day3:['утро','астра','ухо','арка'],odd:[['утка','улей','аист'],['аист','арбуз','утка']],hearw:['азбука','узел']}};
const first=(w,L)=>w.startsWith(LET[L].snd);
function pickTaskW(L,list){const ans=list.find(w=>first(w,L))||list[0]; const s=LET[L].snd; return {type:'snd',L,q:`Что начинается со звука [${s}]?`,say:`Послушай: ${list.join(', ')}. Что начинается со звука [${s}]?`,opts:shuffle(list.slice()),ans,skill:'snd:'+L,hint:`Слушай, как я тяну: ${s}${s}${ans}`};}
function houseTask(w,A,B){const ans=first(w,A)?A:B; const s=LET[ans].snd; return {type:'house',L:ans,show:w,q:'В какой домик?',say:`Куда положим: ${w}? В домик ${LET[A].snd} или ${LET[B].snd}?`,opts:[A,B],ans,skill:'snd:'+ans,hint:`Послушай первый звук: ${s}${s}${w}`};}
function hearTask(L,others,low){const v=low?LET[L].low:L; const opts=shuffle([v,...others]); return {type:'hear',L,q:`Какая буква говорит [${LET[L].snd}]?`,say:`Послушай: ${LET[L].snd}. Какая буква так говорит?`,opts,ans:v,skill:'let:'+L,hint:`Вспомни: ${LET[L].img.toLowerCase()}.`};}
function letTaskW(L,others,low){const v=low?LET[L].low:L; return {type:'let',L,q:low?`Где маленькая буква ${v}?`:`Где буква ${L}?`,say:low?`Найди маленькую букву ${LET[L].snd}.`:`Где буква ${LET[L].snd}?`,opts:shuffle([v,...others]),ans:v,skill:'let:'+L,hint:`Вспомни: ${LET[L].img.toLowerCase()}.`};}
function oddTask(list,odd,L){return {type:'snd',L,q:'Что лишнее?',say:`Послушай: ${list.join(', ')}. Какое слово начинается с другого звука?`,opts:shuffle(list.slice()),ans:odd,skill:'snd:'+L,hint:`Послушай первые звуки: ${list.map(w=>w[0]+w[0]+w).join(', ')}`};}
function hearWordTask(w,A,B,C){const ans=first(w,A)?A:B; return {type:'hear',L:ans,q:`С какой буквы начинается слово «${w}»?`,say:`Послушай слово: ${w}. Какая буква в начале?`,opts:shuffle([ans,ans===A?B:A,C]),ans,skill:'snd:'+ans,hint:`${LET[ans].snd}${LET[ans].snd}${w}`};}
/* --- Миссии по сценарию --- */
function buildMission(l){
 if(!['new','cons'].includes(l.kind)||l.kind==='new'&&!DW[l.L]&&l.prev) return buildMissionStd(l);
 const M={lesson:l,steps:[],res:{train:{ok:0,err:0,hints:0},check:[],aloud:[],review:[],rev2:[]}};
 const add=(part,kind,o={})=>M.steps.push({part,kind,...o}); const T=(part,mode,task)=>add(part,'task',{mode,task});
 const due=dueReviews().slice(0,2);
 add(0,'mcard');
 if(l.kind==='new'&&!l.prev){ const L=l.L,W=DW[L]||{intro:[pick(LET[L].words,1).concat(pick(DISTRACT,2)),pick(LET[L].words,1).concat(pick(DISTRACT,2))],check:[0,1,2].map(()=>pick(LET[L].words,1).concat(pick(DISTRACT,2)))};
  add(1,'video',{vt:'letter'}); add(2,'say');
  W.intro.forEach(x=>T(2,'train',pickTaskW(L,x))); add(2,'build'); add(2,'trace'); T(2,'train',hearTask(L,['О','И'].filter(x=>x!==L))); T(2,'train',hearTask(L,['о','и'].filter(x=>x!==LET[L].low),true));
  add(3,'deco',{words:W.deco||pick(LET[L].words,2).concat(pick(DISTRACT,2))});
  W.check.forEach(x=>T(4,'check',pickTaskW(L,x))); T(4,'check',letTaskW(L,['О','И'])); T(4,'check',letTaskW(L,['о','и'],true)); T(4,'check',letTaskW(L,['Л','Д'])); add(4,'say',{low:true});
 } else if(l.kind==='new'){ const L=l.L,P=l.prev,W=DW[L],HW=HOUSEW[P+'|'+L];
  T(0,'rev2',letTaskW(P,['о','и'],true)); add(0,'say',{L:P,rev:true}); T(0,'rev2',pickTaskW(P,['автобус','кот','сова'])); add(0,'branch');
  add(1,'video',{vt:'letter'}); add(2,'say');
  add(2,'multi',{L,words:W.multi||[pick(LET[L].words,1)[0],pick(LET[L].words.filter(w=>w!==LET[L].words[0]),1)[0],'кот']}); add(2,'build'); add(2,'trace'); T(2,'train',letTaskW(L,['А','О','Ч'].filter(x=>x!==L).slice(0,2))); T(2,'train',letTaskW(L,['а','о'].filter(x=>x!==LET[L].low),true)); add(2,'say',{after:true});
  HW.train.forEach(w=>T(3,'train',houseTask(w,P,L)));
  HW.check.forEach(w=>T(4,'check',houseTask(w,P,L))); T(4,'check',hearTask(L,[P,'О'])); T(4,'check',hearTask(L,[LET[P].low,'о'],true)); T(4,'check',pickTaskW(L,W.check[0])); T(4,'check',letTaskW(L,['Ч','Ц'])); add(4,'sayseq',{items:[LET[P].low,LET[L].low]});
 } else { const A=l.L,B=l.L2,HW=HOUSEW[A+'|'+B]||{day3:pick(LET[A].words,2).concat(pick(LET[B].words,2)),odd:[[...pick(LET[B].words,2),pick(LET[A].words,1)[0]]],hearw:[pick(LET[A].words,1)[0],pick(LET[B].words,1)[0]]};
  due.forEach(d=>{const [t,X]=d.k.split(':'); if(!LET[X]||X===A||X===B) return; const task=t==='snd'?sndTask(X,1):t==='let'?letTask(X,1):sylTask(X); task.review=d; T(0,'review',task);});
  add(1,'sayseq',{items:shuffle([A,B,LET[A].low,LET[B].low])});
  T(2,'train',hearTask(A,[B,'О'].filter(x=>x!==A))); T(2,'train',hearTask(B,[A,'О'].filter(x=>x!==B),true));
  const mid=LET[A].pos==='mid'||LET[B].pos==='mid';
  if(!mid) HW.day3.forEach(w=>T(2,'train',houseTask(w,A,B))); add(2,'pairs',{items:[A,B]});
  if(!mid) HW.odd.forEach(x=>{const odd=x.find(w=>first(w,A)&&x.filter(z=>first(z,A)).length===1)||x.find(w=>first(w,B)&&x.filter(z=>first(z,B)).length===1); T(2,'train',oddTask(x,odd,first(odd,A)?A:B));});
  add(3,'fork',{items:[A,B]});
  if(!mid) HW.hearw.forEach(w=>T(4,'check',hearWordTask(w,A,B,'О'))); else { T(4,'check',hearTask(A,[B,'Ш'])); T(4,'check',hearTask(B,[A,'Ш'])); } T(4,'check',letTaskW(A,['О','Ч'])); T(4,'check',letTaskW(B,['Ч','Л'],true)); T(4,'check',letTaskW(A,['о','и'],true)); T(4,'check',letTaskW(B,['Ц','Ч']));
  add(4,'sayseq',{items:[LET[A].low,LET[B].low]}); }
 add(4,'result'); add(4,'family');
 return M;}
/* --- Семейные задания по сценарию --- */
function familyCard(s){ if(!s) return null; if(s.kind==='new'&&s.prev===undefined){const p=program().find(x=>x.id==='new-'+s.L); s={...s,prev:p?p.prev:null};} const L=s.L;
 if(s.kind==='new'&&!s.prev&&L==='А') return {t:'Что начинается на А?',min:3,need:'лист бумаги и карандаш',steps:['Назовите: аист, кот, астра. Попросите показать или назвать два слова на [а].','Нарисуйте А. Ребёнок выкладывает её из трёх карандашей и произносит [а].','Пусть ребёнок придумает поручение вам: «Найди А» среди А, О и И.'],marks:['Выделил [а]','Узнал А'],next:'На следующем занятии — новые слова на [а], узнавание А и а, голосовой ответ. Домашняя отметка не заменяет проверку.'};
 if(s.kind==='new'&&s.prev) {const P=s.prev,a=LET[P].snd,b=LET[L].snd; return {t:'Два звуковых домика',min:4,need:`два листа с буквами ${P} и ${L}; четыре предмета или картинки`,steps:[`Положите листы ${P} и ${L} рядом. Назовите: ${(HOUSEW[P+'|'+L]||{train:[]}).train.join(', ')||'четыре слова на эти звуки'}.`,`Ребёнок показывает или кладёт картинки на нужный лист. Затем произносит [${a}] и [${b}] по буквам.`,'Поменяйтесь ролями: ребёнок выбирает лист, взрослый называет подходящее слово.'],marks:['Различает звуки','Узнаёт обе буквы'],next:`Дальше: новые картинки, смена положения букв, голосовое различение ${P} и ${L}. Если ${L} пока не вводили — семейная игра только на ${P}.`};}
 if(s.kind==='cons'){const A=L,B=s.L2,a=LET[A].snd,b=LET[B].snd; return {t:'Лесные следы',min:4,need:`четыре карточки ${A}, ${LET[A].low}, ${B}, ${LET[B].low}; лист бумаги`,steps:[`Разложите четыре карточки. Назовите: ${(HOUSEW[A+'|'+B]||{day3:[]}).day3.join(', ')||'слова на эти звуки'}. Ребёнок выбирает любую форму подходящей буквы.`,`Попросите соединить пары ${A}–${LET[A].low}, ${B}–${LET[B].low} и назвать звук каждой пары.`,`Ребёнок ведёт взрослого по нарисованной дорожке: произносит [${a}] или [${b}], взрослый указывает букву.`],marks:[`Звуки ${A}/${B}`,`Формы ${A}/${LET[A].low}, ${B}/${LET[B].low}`],next:'Платформа учтёт наблюдение: при необходимости — адресное повторение, при готовности — новая буква. Повторы через 1, 3, 7, 14 дней.'};}
 const f=familyCardStd(s); if(f){f.need=f.need||'несколько предметов, которые есть дома'; f.marks=f.marks||[s.kind==='read'?'Читает слоги':'Выделяет звук','Узнаёт букву'];} return f;}
const MARKV=['сам','с помощью'];
function famMarkHTML(i,fc,act){const m=ST.family[i]; const cur=typeof m==='object'&&m?m:{};
 return `<div class="fmarks">${fc.marks.map((t,k)=>`<div class="fm"><span>${t}</span><div class="row g6">${MARKV.map(v=>`<button class="mk sm ${cur['m'+k]===v?'on':''}" data-a="${act}" data-v="${i}|m${k}|${v}">${v}</button>`).join('')}</div></div>`).join('')}<div class="row g6"><button class="mk sm ${m==='Не выполняли'?'on':''}" data-a="${act}" data-v="${i}|all|Не выполняли">Не выполняли</button><button class="mk sm ${m==='Пока трудно'?'on':''}" data-a="${act}" data-v="${i}|all|Пока трудно">Пока трудно</button></div></div>`;}
function setFamMark(v){const [i,k,val]=v.split('|'); if(k==='all') ST.family[+i]=val; else {let m=ST.family[+i]; if(typeof m!=='object'||!m) m={}; m[k]=val; ST.family[+i]=m;}}
function famMarkText(m){if(!m) return ''; if(typeof m==='string') return m; return Object.values(m).join(' · ');}
/* --- Карта 2.5D --- */
const GDEFS=`<defs><radialGradient id="gL0" cx=".35" cy=".3"><stop offset="0" stop-color="#A8F07A"/><stop offset=".6" stop-color="#4DBE45"/><stop offset="1" stop-color="#23853A"/></radialGradient><radialGradient id="gL1" cx=".35" cy=".3"><stop offset="0" stop-color="#C6F58A"/><stop offset=".6" stop-color="#6BCB3F"/><stop offset="1" stop-color="#2E8F34"/></radialGradient><linearGradient id="gPn" x1="0" x2="1"><stop offset="0" stop-color="#3FCB78"/><stop offset="1" stop-color="#1A7A44"/></linearGradient><linearGradient id="gTr" x1="0" x2="1"><stop offset="0" stop-color="#B07A45"/><stop offset="1" stop-color="#6B4220"/></linearGradient><linearGradient id="gRk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E3E7EE"/><stop offset="1" stop-color="#8E96A6"/></linearGradient><linearGradient id="gHs" x1="0" x2="1"><stop offset="0" stop-color="#E6E9F0"/><stop offset="1" stop-color="#A3ABBA"/></linearGradient><linearGradient id="gRf" x1="0" x2="1"><stop offset="0" stop-color="#6CB4FF"/><stop offset="1" stop-color="#1F5FD0"/></linearGradient></defs>`;
const MAPS={forest:{title:'Лесная тропа',hero:'b_fox',heroName:'Лисёнок',end:'Лесной дом',places:['Поляна','Озеро','Мостик','Пенёк','Опушка','Ручей','Родник','Пасека','Овраг','Роща','Дупло','Старый дуб','Черничник','Брод','Луг','Холм','Тропинка']},
 workshop:{title:'Мастерская Тима',hero:'b_tim',heroName:'Тим',end:'Автобус готов',places:['Ворота','Склад','Верстак','Табурет','Покраска','Колёса','Мотор','Гараж','Кладовка','Чердак','Лестница','Окно','Крыша','Двор','Фонарь','Труба','Флажок']},
 theatre:{title:'Сказочный театр',hero:'b_girl',heroName:'Девочка',end:'Премьера',places:['Касса','Фойе','Кулисы','Сцена','Оркестр','Занавес','Ложа','Гримёрка','Декорации','Афиша','Балкон','Люстра','Партер','Софиты','Реквизит','Суфлёр','Колосники']}};
function mapInfo(){return MAPS[ST.settings.story]||MAPS.forest;}
function placeName(i){const P=program(),p=P[i],M=mapInfo(); if(!p) return M.end; const nm=M.places[i]||'Тропа';
 return p.kind==='new'?`${nm} ${p.L}`:p.kind==='cons'?`${nm} ${p.L} и ${p.L2}`:p.kind==='read'?`${nm}: читаем`:nm;}
function mapPts(n){const pts=[]; const rows=[400,262,124], per=6; for(let i=0;i<n;i++){const r=Math.floor(i/per), k=i%per; const y=rows[Math.min(r,2)]; const xs=90+k*(920/(per-1)); pts.push([r%2?1100-xs:xs, y+(k%2?14:-6)]);} return pts;}
function smooth(p){let d=`M${p[0][0]} ${p[0][1]}`; for(let i=0;i<p.length-1;i++){const p0=p[i-1]||p[i],p1=p[i],p2=p[i+1],p3=p[i+2]||p2; const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6]; d+=` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;} return d;}
const tree=(x,y,s=1,v=0)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="4" cy="4" rx="36" ry="11" fill="#1F6B2E" opacity=".35"/><rect x="-7" y="-34" width="14" height="38" rx="5" fill="url(#gTr)"/><circle cx="-18" cy="-48" r="23" fill="url(#gL${v})"/><circle cx="18" cy="-50" r="23" fill="url(#gL${v})"/><circle cx="0" cy="-70" r="28" fill="url(#gL${v})"/><ellipse cx="-8" cy="-82" rx="11" ry="7" fill="#fff" opacity=".28"/></g>`;
const pine=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="3" cy="3" rx="24" ry="8" fill="#1F6B2E" opacity=".35"/><rect x="-5" y="-14" width="10" height="18" fill="#7A4A22"/><path d="M0-90L-22-44h44z" fill="url(#gPn)"/><path d="M0-70L-28-20h56z" fill="url(#gPn)"/><path d="M0-50L-32 0h64z" fill="url(#gPn)"/><path d="M0-90L-8-74" stroke="#fff" stroke-width="3" opacity=".35"/></g>`;
const bush=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="26" ry="7" fill="#1F6B2E" opacity=".3"/><circle cx="-12" cy="-8" r="13" fill="url(#gL1)"/><circle cx="10" cy="-9" r="14" fill="url(#gL1)"/><circle cx="0" cy="-18" r="13" fill="url(#gL1)"/><circle cx="-4" cy="-14" r="3" fill="#F04E7E"/><circle cx="9" cy="-6" r="3" fill="#FFD36D"/></g>`;
const rock=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="2" cy="6" rx="22" ry="6" fill="#000" opacity=".15"/><path d="M-20 4q-2-18 14-22q18-4 24 10q4 12-6 14z" fill="url(#gRk)"/><path d="M-10-12q6-4 12-2" stroke="#fff" stroke-width="3" opacity=".5" fill="none" stroke-linecap="round"/></g>`;
const flowers=(x,y)=>`<g transform="translate(${x} ${y})">${[[0,0,'#F04E7E'],[10,4,'#FFD36D'],[-8,6,'#fff'],[4,10,'#7848D8']].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="3.6" fill="${c}"/>`).join('')}</g>`;
const grass=(x,y)=>`<path d="M${x} ${y}l-4-10M${x} ${y}l0-12M${x} ${y}l4-10" stroke="#2E9B48" stroke-width="2.5" stroke-linecap="round"/>`;
function houseEnd(x,y,on){const st=ST.settings.story;
 if(st==='theatre') return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="6" rx="70" ry="14" fill="#000" opacity=".18"/><path d="M-60 0V-60h120V0z" fill="url(#gHs)"/><path d="M-70-58L0-120L70-58z" fill="#E0344B"/><path d="M-70-58L0-120L-30-58zM10-58L0-120L40-58z" fill="#FFD36D"/><path d="M-22 0v-36a22 22 0 0 1 44 0V0z" fill="#7A1F2B"/><circle cx="0" cy="-124" r="7" fill="#FFC93C"/>${on?'<circle cx="0" cy="-60" r="95" fill="#FFE08F" opacity=".25"/>':''}</g>`;
 if(st==='workshop') return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="6" rx="70" ry="14" fill="#000" opacity=".18"/><rect x="-62" y="-70" width="124" height="70" rx="6" fill="url(#gHs)"/><path d="M-72-66L0-112L72-66z" fill="#0868F8"/><rect x="-40" y="-46" width="80" height="46" fill="#5A3418"/><path d="M-40-34h80M-40-22h80M-40-10h80" stroke="#7A4A22" stroke-width="3"/><circle cx="44" cy="-92" r="12" fill="none" stroke="#FFC93C" stroke-width="6" stroke-dasharray="5 4"/>${on?'<circle cx="0" cy="-60" r="95" fill="#FFE08F" opacity=".25"/>':''}</g>`;
 return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="6" rx="62" ry="14" fill="#000" opacity=".2"/><rect x="-44" y="-86" width="88" height="90" rx="10" fill="url(#gHs)"/><path d="M-44-60h88M-44-34h88M-44-8h88M-20-86v26M18-60v26M-10-34v26M24-8v12" stroke="#8E96A6" stroke-width="2.5"/><path d="M-60-80Q0-100 60-80L0-156z" fill="url(#gRf)"/><path d="M-60-80Q-20-92 0-96L0-156z" fill="#fff" opacity=".18"/><circle cx="0" cy="-160" r="8" fill="#5DA9FF"/><path d="M-16 4v-30a16 16 0 0 1 32 0v30z" fill="#8A5A2B"/><circle cx="10" cy="-12" r="2.5" fill="#FFD36D"/><rect x="14" y="-74" width="18" height="18" rx="4" fill="#FFE08F" stroke="#8A5A2B" stroke-width="3"/>${on?'<circle cx="0" cy="-70" r="100" fill="#FFE08F" opacity=".25"/>':''}</g>`;}
function stone(x,y,n,state){const c={done:['#FFE08F','#F0B429','#B9800F'],cur:['#9CC3FF','#3B8BFF','#0759D6'],next:['#D7A46B','#A8743F','#6E4421']}[state];
 return `<g transform="translate(${x} ${y})"><ellipse cx="2" cy="14" rx="34" ry="10" fill="#000" opacity=".2"/><path d="M-30-4v10a30 13 0 0 0 60 0V-4z" fill="${c[2]}"/><ellipse cx="0" cy="-4" rx="30" ry="13" fill="${c[1]}"/><ellipse cx="0" cy="-6" rx="24" ry="9" fill="${c[0]}" opacity=".55"/>${state==='done'?`<path d="M0-16l3.5 7 7.5.6-5.8 4.8 1.8 7.4L0-.6l-7 4.4 1.8-7.4-5.8-4.8 7.5-.6z" fill="#fff"/>`:`<text x="0" y="1" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="16" fill="#fff">${n}</text>`}${state==='cur'?'<ellipse cx="0" cy="-4" rx="40" ry="18" fill="none" stroke="#fff" stroke-width="3" class="pulse"/>':''}</g>`;}
const ART={forest:{src:'art_forest',w:1536,h:864,pts:[[260,808],[410,783],[567,802],[718,806],[837,768],[769,721],[637,696],[553,636],[665,573],[887,476],[975,417],[904,362],[764,336],[643,316],[611,252],[708,211],[833,198]],end:[905,150]}};
function artMapSVG(opt){const A=ART[ST.settings.story],P=program(),n=P.length,cur=Math.min(opt.pos!=null?opt.pos:ST.pos,n),M=mapInfo();
 const pts=A.pts.slice(0,n).concat([A.pts[n]||A.end]);
 const mark=(i)=>{const [x,y]=pts[i]; const st=i<cur?'done':i===cur?'cur':'next';
  if(i===n) return '';
  return `<g transform="translate(${x} ${y-6})">${st==='done'?`<ellipse cx="0" cy="0" rx="30" ry="15" fill="url(#aGold)" stroke="#B9800F" stroke-width="3"/><path d="M0-12l3.6 7.3 8 .7-6.1 5.2 1.9 7.8L0 5 -7.4 9l1.9-7.8-6.1-5.2 8-.7z" fill="#fff"/>`:st==='cur'?`<ellipse cx="0" cy="0" rx="34" ry="17" fill="none" stroke="#fff" stroke-width="5"/><ellipse cx="0" cy="0" rx="40" ry="20" fill="none" stroke="#fff" stroke-width="3" class="pulse"/>`:`<text x="0" y="8" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="24" fill="#fff" stroke="#5A2E0E" stroke-width="5" paint-order="stroke">${i+1}</text>`}${st!=='done'&&i<=cur+2?stopBadge(P[i]):''}</g>`;};
 const lbl=(i)=>{if(i>n) return ''; const [x,y]=pts[i]; const t=placeName(i); const w=t.length*11+34; const below=false; const side=i===cur; return `<g transform="translate(${side?x+60+w/2:x} ${side?y-40:y-58})"><rect x="${-w/2}" y="-19" width="${w}" height="36" rx="18" fill="#fff" opacity=".96"/>${side?'':'<path d="M-8 16l8 9 8-9z" fill="#fff"/>'}<text x="0" y="6" text-anchor="middle" font-family="'Golos Text',sans-serif" font-weight="700" font-size="18" fill="#101A36">${t}</text></g>`;};
 const vb=opt.crop!=null?(()=>{const [x,y]=pts[Math.min(opt.crop,n)]; const w=780,h=440; return `${Math.max(0,Math.min(A.w-w,x-w/2))} ${Math.max(0,Math.min(A.h-h,y-h/2-40))} ${w} ${h}`;})():`0 0 ${A.w} ${A.h}`;
 const [hx,hy]=pts[cur]; const wf=opt.walk!=null&&opt.walk<cur?opt.walk:null; const hero=wf!=null?`<g><animateMotion dur="${Math.min(3,(cur-wf)*0.9)}s" fill="freeze" path="M${pts.slice(wf,cur+1).map(p=>p[0]+' '+p[1]).join(' L')}"/><image href="${IMG[M.hero]}" x="-48" y="-150" width="96" height="${M.hero==='b_fox'?132:144}"/></g>`:`<image href="${IMG[M.hero]}" x="${hx-48}" y="${hy-150}" width="96" height="${M.hero==='b_fox'?132:144}" class="mhero"/>`;
 return `<svg class="map25" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Карта: ${M.title}"><defs><linearGradient id="aGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset="1" stop-color="#F0B429"/></linearGradient></defs><image href="${IMG[A.src]}" x="0" y="0" width="${A.w}" height="${A.h}"/>${cur>=n?`<circle cx="${A.end[0]}" cy="${A.end[1]}" r="120" fill="#FFE08F" opacity=".3"/>`:''}${owns('town')?`<g transform="translate(1010 120)"><ellipse cx="40" cy="48" rx="46" ry="10" fill="#000" opacity=".2"/><path d="M0 6l40-34 40 34z" fill="#F04E7E"/><rect x="8" y="6" width="64" height="42" rx="4" fill="#FFD36D"/><rect x="30" y="20" width="20" height="28" rx="4" fill="#7848D8"/></g>`:''}${pts.map((_,i)=>mark(i)).join('')}${opt.labels!==false?[cur,cur+1].filter(i=>i<=n&&(i===cur||Math.hypot(pts[i][0]-pts[cur][0],pts[i][1]-pts[cur][1])>260)).map(lbl).join(''):''}${hero}</svg>`;}
function mapSVG(opt={}){ if(ART[ST.settings.story]) return artMapSVG(opt);const P=program(), n=P.length, pts=mapPts(n+1), cur=Math.min(opt.pos!=null?opt.pos:ST.pos,n), M=mapInfo(); const end=pts[n];
 const ptsPath=pts.slice(); const river=pts[2]?pts[2][0]+46:600;
 let deco=''; const rnd=(i)=>{const x=Math.sin(i*99.7)*10000; return x-Math.floor(x);};
 [[331,0],[193,1],[50,2],[462,3]].forEach(([by,b])=>{for(let k=0;k<9;k++){const x=70+k*120+rnd(k+b*10)*40-20, y=by+rnd(k*3+b)*24-12; if(Math.abs(x-river)<60&&by>300) continue; if(b===0&&x>150&&x<330) continue; const t=rnd(k*7+b*5); deco+= t<.42?tree(x,y,.75+rnd(k+b)*.3,k%2):t<.62?pine(x,y,.7+rnd(k)*.3):t<.8?bush(x,y):rock(x,y,.8);}});
 for(let k=0;k<26;k++) deco+=grass(30+rnd(k*11)*1040,60+rnd(k*13)*400)+(k%3?'':flowers(40+rnd(k*17)*1020,80+rnd(k*19)*380));
 const lbl=(i)=>{const [x,y]=pts[i]; const t=placeName(i); const w=t.length*9+28; const below=i===cur; return `<g transform="translate(${x} ${below?y+44:y-62})"><rect x="${-w/2}" y="-16" width="${w}" height="30" rx="15" fill="#fff" opacity=".95"/>${below?'<path d="M-7 -16l7 -8 7 8z" fill="#fff"/>':'<path d="M-7 14l7 8 7-8z" fill="#fff"/>'}<text x="0" y="5" text-anchor="middle" font-family="'Golos Text',sans-serif" font-weight="700" font-size="15" fill="#101A36">${t}</text></g>`;};
 const vb=opt.crop!=null?(()=>{const [x,y]=pts[Math.min(opt.crop,n)]; const w=560,h=300; return `${Math.max(0,Math.min(1100-w,x-w/2))} ${Math.max(0,Math.min(470-h,y-h/2-30))} ${w} ${h}`;})():'0 0 1100 470';
 return `<svg class="map25" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Карта: ${M.title}"><defs>
 <radialGradient id="gG" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#9BE36A"/><stop offset=".7" stop-color="#5CC34B"/><stop offset="1" stop-color="#3FA441"/></radialGradient>
 <radialGradient id="gL0" cx=".35" cy=".3"><stop offset="0" stop-color="#A8F07A"/><stop offset=".6" stop-color="#4DBE45"/><stop offset="1" stop-color="#23853A"/></radialGradient>
 <radialGradient id="gL1" cx=".35" cy=".3"><stop offset="0" stop-color="#C6F58A"/><stop offset=".6" stop-color="#6BCB3F"/><stop offset="1" stop-color="#2E8F34"/></radialGradient>
 <linearGradient id="gPn" x1="0" x2="1"><stop offset="0" stop-color="#3FCB78"/><stop offset="1" stop-color="#1A7A44"/></linearGradient>
 <linearGradient id="gTr" x1="0" x2="1"><stop offset="0" stop-color="#B07A45"/><stop offset="1" stop-color="#6B4220"/></linearGradient>
 <linearGradient id="gRk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E3E7EE"/><stop offset="1" stop-color="#8E96A6"/></linearGradient>
 <linearGradient id="gW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FDCFF"/><stop offset="1" stop-color="#2B9BE6"/></linearGradient>
 <linearGradient id="gHs" x1="0" x2="1"><stop offset="0" stop-color="#E6E9F0"/><stop offset="1" stop-color="#A3ABBA"/></linearGradient>
 <linearGradient id="gRf" x1="0" x2="1"><stop offset="0" stop-color="#6CB4FF"/><stop offset="1" stop-color="#1F5FD0"/></linearGradient></defs>
 <rect width="1100" height="470" fill="url(#gG)"/>
 <path d="M${river-40} 300 C${river-10} 360 ${river-60} 420 ${river-20} 480 L${river+40} 480 C${river} 420 ${river+50} 360 ${river+20} 300 C${river+10} 280 ${river-30} 280 ${river-40} 300z" fill="url(#gW)"/><path d="M${river-26} 320q8 30-4 60" stroke="#fff" stroke-width="3" opacity=".5" fill="none"/>
 <ellipse cx="240" cy="340" rx="80" ry="34" fill="#2B9BE6"/><ellipse cx="240" cy="336" rx="74" ry="28" fill="url(#gW)"/><ellipse cx="216" cy="328" rx="22" ry="6" fill="#fff" opacity=".45"/><ellipse cx="270" cy="344" rx="9" ry="5" fill="#38A868"/><ellipse cx="200" cy="346" rx="8" ry="4" fill="#38A868"/>
 ${deco}
 <path d="${smooth(ptsPath)}" stroke="#B07A2E" stroke-width="60" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${smooth(ptsPath)}" stroke="#F4C862" stroke-width="48" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${smooth(ptsPath)}" stroke="#FFE7A3" stroke-width="5" fill="none" stroke-dasharray="2 22" stroke-linecap="round"/>
 ${pts[2]?`<g transform="translate(${river} ${pts[2][1]-((pts[2][1]-pts[1][1])*0)})">${[...Array(6)].map((_,k)=>`<rect x="${-34+k*12}" y="-30" width="10" height="56" rx="3" fill="${k%2?'#A86B35':'#C4864A'}"/>`).join('')}<rect x="-38" y="-34" width="76" height="6" rx="3" fill="#7A4A22"/><rect x="-38" y="22" width="76" height="6" rx="3" fill="#7A4A22"/></g>`:''}
 ${houseEnd(end[0],end[1]+10,cur>=n)}
 ${pts.slice(0,n).map((p,i)=>stone(p[0],p[1],i+1,i<cur?'done':i===cur?'cur':'next')).join('')}
 ${opt.labels!==false?[cur,cur+1].filter(i=>i<=n).map(lbl).join(''):''}
 ${cur<=n?`<image href="${IMG[M.hero]}" x="${pts[cur][0]-40}" y="${pts[cur][1]-118}" width="80" height="${M.hero==='b_fox'?110:120}" class="mhero"/>`:''}
 </svg>`;}
/* --- Шаги сценария: экраны --- */
function mcardScreen(s){const R=V.run,l=R.M.lesson,M=mapInfo(); const pos=program().findIndex(p=>p.id===l.id); const at=pos<0?ST.pos:pos;
 return kid({who:M.hero==='b_fox'?'fox4':'tim1',part:0,line:lastLine,content:`<div class="mcardk"><div class="mcmap">${mapSVG({crop:at,pos:at})}</div><button class="bigstart" data-a="next" aria-label="Начать">${ico('next',64)}<span>Начать</span></button></div>`});}
function decoScreen(s){const R=V.run,L=R.M.lesson.L,st=R.st; st.put=st.put||[]; const ok=s.words.filter(w=>first(w,L)); const done=ok.every(w=>st.put.includes(w));
 return kid({who:done?'fox4':'tim4',part:3,line:lastLine,next:done?'next':null,content:`<div class="col center g16"><div class="postcard">${postcardSVG(placeName(Math.max(0,program().findIndex(p=>p.id===R.M.lesson.id))),st.put)}</div><div class="row g16">${s.words.map(w=>`<button class="tile ${st.bad===w?'shake':''} ${st.put.includes(w)?'used':''}" style="width:150px;height:150px" data-a="decoPick" data-v="${w}" ${st.put.includes(w)||done?'disabled':''}>${pic(w,100)}</button>`).join('')}</div></div>`});}
function postcardSVG(title,put){return `<svg viewBox="0 0 640 300" width="640" height="300" aria-hidden="true"><defs><linearGradient id="pcS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD3FF"/><stop offset="1" stop-color="#D8F1FF"/></linearGradient></defs><rect width="640" height="300" rx="26" fill="url(#pcS)"/>${GDEFS}<circle cx="560" cy="60" r="30" fill="#FFD36D"/><path d="M0 200q160-50 320 0t320 0v100H0z" fill="#5CC34B"/><path d="M0 230q160-40 320 0t320 0v70H0z" fill="#3FA441"/>${tree(70,220,.8)}${tree(590,230,.9,1)}${bush(150,250)}${bush(500,262)}${flowers(260,270)}${flowers(400,275)}${put.map((w,i)=>`<g transform="translate(${200+i*150} ${110})"><ellipse cx="60" cy="118" rx="44" ry="9" fill="#000" opacity=".15"/><svg width="120" height="120" viewBox="0 0 100 100">${PIC[w]}</svg></g>`).join('')}<rect x="16" y="14" width="${title.length*11+40}" height="38" rx="19" fill="#fff"/><text x="36" y="40" font-family="'Golos Text',sans-serif" font-weight="700" font-size="19" fill="#101A36">${title}</text></svg>`;}
function pairsScreen(s){const R=V.run,st=R.st; if(!st.top){st.top=shuffle(s.items.slice()); st.bot=shuffle(s.items.map(x=>LET[x].low)); st.done=[];} const all=st.done.length===s.items.length;
 return kid({who:all?'tim6':'tim4',part:s.part,line:lastLine,next:all?'next':null,content:`<div class="col center g36"><h2>Найди пару: большая и маленькая</h2><div class="row g40">${st.top.map(x=>`<button class="tile pr ${st.sel===x?'sel':''} ${st.done.includes(x)?'okp':''}" data-a="pairTop" data-v="${x}" ${st.done.includes(x)?'disabled':''}>${Lt(x,110,'#0868F8')}</button>`).join('')}</div><div class="row g40">${st.bot.map(x=>`<button class="tile pr ${st.bad===x?'shake':''} ${st.done.includes(x.toUpperCase())?'okp':''}" data-a="pairBot" data-v="${x}" ${st.done.includes(x.toUpperCase())?'disabled':''}>${Lt(x,100,'#7848D8')}</button>`).join('')}</div></div>`});}
function forkScreen(s){const R=V.run,st=R.st; if(!st.rounds){const [A,B]=s.items; st.rounds=[0,1,2].map(i=>{const t=i%2?B:A; const o=t===A?B:A; const fa=Math.random()<.5, fo=Math.random()<.5; return {t,opts:shuffle([fa?LET[t].low:t,fo?LET[o].low:o])};}); st.i=0;}
 const r=st.rounds[st.i]; const M=mapInfo();
 if(!r) return kid({who:'fox4',part:3,line:lastLine,next:'next',content:`<div class="forkw">${forkSVG(null,null,true)}</div>`});
 return kid({who:'tim4',part:3,line:lastLine,content:`<div class="col center g12"><div class="dots3">${st.rounds.map((_,k)=>`<i class="${k<st.i?'on':''}"></i>`).join('')}</div><div class="forkw">${forkSVG(r.opts,st.bad)}</div></div>`});}
function forkSVG(opts,bad,arrived){const M=mapInfo(); return `<svg viewBox="0 0 900 420" width="900" height="420" aria-hidden="true"><defs><radialGradient id="fG" cx=".5" cy=".3"><stop offset="0" stop-color="#9BE36A"/><stop offset="1" stop-color="#3FA441"/></radialGradient></defs><rect width="900" height="420" rx="30" fill="url(#fG)"/>${GDEFS}${tree(80,150,1)}${pine(830,170,1)}${tree(450,90,.9,1)}${bush(120,380)}${bush(780,390)}<path d="M450 430 C450 330 450 300 450 260 C450 200 300 180 220 110 M450 260 C450 200 600 180 680 110" stroke="#B07A2E" stroke-width="74" fill="none" stroke-linecap="round"/><path d="M450 430 C450 330 450 300 450 260 C450 200 300 180 220 110 M450 260 C450 200 600 180 680 110" stroke="#F4C862" stroke-width="60" fill="none" stroke-linecap="round"/>${opts?opts.map((o,k)=>{const x=k?680:220; return `<g transform="translate(${x} 96)" class="fsign ${bad===o?'shake':''}" data-a="forkPick" data-v="${o}" style="cursor:pointer"><rect x="-6" y="0" width="12" height="80" fill="#7A4A22"/><rect x="-62" y="-80" width="124" height="96" rx="20" fill="#fff" stroke="#E2BC87" stroke-width="6"/><text x="0" y="-8" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="74" fill="${o===o.toUpperCase()?'#0868F8':'#7848D8'}">${o}</text></g>`;}).join(''):''}${arrived?houseEnd(450,170,true):''}<image href="${IMG[M.hero]}" x="400" y="${arrived?250:290}" width="100" height="130"/></svg>`;}
function sayseqScreen(s){const R=V.run,st=R.st; st.k=st.k||0; const it=s.items[st.k]; const done=st.k>=s.items.length;
 return kid({who:done?'tim6':'tim4',part:s.part,line:lastLine,next:done?'next':null,content:`<div class="row g48"><div class="row g16">${s.items.map((x,k)=>`<div class="card sayc ${k===st.k?'cur':''} ${k<st.k?'okp':''}">${Lt(x,k===st.k?130:80,x===x.toUpperCase()?'#0868F8':'#7848D8')}</div>`).join('')}</div>${done?'':`<div class="col center g12"><button class="micb" data-a="sayNext" aria-label="Микрофон">${IC.mic}</button><span class="vo" style="font-size:15px">здесь будет проверка микрофоном</span></div>`}</div>`});}
function houseTaskScreen(s){const R=V.run,t=s.task,st=R.st,tr=s.mode!=='check';
 const head=s.mode==='check'?`<div class="tag row g10">Сам, без подсказок ${R.M.steps.filter(x=>x.mode==='check').map(x=>`<span class="pd" style="background:${R.M.steps.indexOf(x)<R.i?'#0868F8':'#DCE3F0'}"></span>`).join('')}</div>`:'';
 return kid({who:tr&&st.wrong?'boy5':'tim4',part:s.part,line:lastLine,next:tr&&st.done?'next':null,content:`<div class="col center g16">${head}<div class="row g48" style="align-items:flex-end">${t.opts.map((o,k)=>`<button class="hbox ${tr&&st.got===o?(o===t.ans?'okp':'shake'):''}" data-a="ans" data-v="${o}" style="--hc:${k?'#7848D8':'#0868F8'}"><svg viewBox="0 0 220 200" width="220" height="200" aria-hidden="true"><ellipse cx="110" cy="192" rx="96" ry="8" fill="#000" opacity=".12"/><path d="M20 90L110 14L200 90z" fill="var(--hc)"/><path d="M20 90L110 14L80 90z" fill="#fff" opacity=".15"/><rect x="36" y="88" width="148" height="104" rx="10" fill="#FFF5DE"/><rect x="88" y="128" width="44" height="64" rx="8" fill="#C98A4B"/></svg><span class="hl">${Lt(o,64,k?'#7848D8':'#0868F8')}</span>${tr&&st.done&&o===t.ans?`<span class="hpic">${pic(t.show,80)}</span>`:''}</button>`).join('')}</div><div class="card hshow">${pic(t.show,130)}</div></div>`});}
/* --- Строки героя для новых шагов --- */
const DAYLINE={
 mcard:(s,R)=>{const l=R.M.lesson,M=mapInfo(),i=Math.max(0,program().findIndex(p=>p.id===l.id)); const nm=placeName(i); const lc=t=>t[0].toLowerCase()+t.slice(1);
  if(l.kind==='new'&&!l.prev) return `Привет, друг! Сегодня отправимся на ${lc(nm).replace(/ [А-ЯЁ]$/,'у')}, познакомимся со звуком [${LET[l.L].snd}] и буквой ${l.L}. Помоги мне найти картинки!`;
  if(l.kind==='new') return `Сегодня идём ${(lc(nm).replace(/ [А-ЯЁ]$/,'')==='озеро')?'к озеру':'дальше: '+lc(nm)}! Сначала вспомним вчерашний звук.`;
  if(l.kind==='cons') return `Впереди ${lc(nm)}. Чтобы пройти, нужно вспомнить два звука и две буквы. Готов?`;
  return `Идём дальше по тропе! Сегодня: ${lc(nm)}.`;},
 deco:(s,R)=>`${mapInfo().heroName} просит украсить открытку картинками на звук [${LET[R.M.lesson.L].snd}]. Выбери подходящие!`,
 pairs:()=>'Соедини большую и маленькую букву. Нажми на большую, потом на её пару.',
 fork:(s,R)=>{const st=R.st; return 'Развилка! Слушай звук и выбирай дорожку с этой буквой.';},
 sayseq:(s)=>`Скажи звук каждой буквы. Нажимай на микрофон после ответа.`,
 branch:()=>'',
};
const HD={
 decoPick(b){const R=V.run,L=R.M.lesson.L,st=R.st,w=b.dataset.v; const s=R.M.steps[R.i];
  if(first(w,L)){st.put.push(w); st.bad=null; R.M.res.train.ok++; const left=s.words.filter(x=>first(x,L)&&!st.put.includes(x)); if(!left.length){setLine('Открытка готова! Она сохранится в «Мои работы».'); ST.cards2=ST.cards2||[]; ST.cards2.push({d:today(),place:placeName(Math.max(0,program().findIndex(p=>p.id===R.M.lesson.id))),pics:st.put.slice()}); if(ST.cards2.length>12) ST.cards2.shift();} else setLine(`Да, ${w} — ${LET[L].snd}${LET[L].snd}${w}! Найди ещё.`);}
  else {st.bad=w; R.M.res.train.err++; setLine(`${w[0].toUpperCase()+w.slice(1)} начинается с другого звука. Послушай: ${w[0]}${w[0]}${w}. Ищи дальше!`);}},
 pairTop(b){V.run.st.sel=b.dataset.v; V.run.st.bad=null; setLine(`Это ${LET[b.dataset.v].snd}. Где маленькая ${LET[b.dataset.v].snd}?`);},
 pairBot(b){const st=V.run.st,v=b.dataset.v; if(!st.sel){setLine('Сначала нажми на большую букву.'); return;}
  if(v.toUpperCase()===st.sel){st.done.push(st.sel); V.run.M.res.train.ok++; setLine(`Пара! ${st.sel} и ${v} говорят ${LET[st.sel].snd}.`); st.sel=null;} else {st.bad=v; V.run.M.res.train.err++; setLine(`Это ${LET[v.toUpperCase()].snd}, а нам нужна пара для ${st.sel}.`);}},
 forkPick(b){const R=V.run,st=R.st,r=st.rounds[st.i],v=b.dataset.v;
  if(v.toUpperCase()===r.t){st.i++; st.bad=null; R.M.res.train.ok++; const n=st.rounds[st.i]; setLine(n?`Верно, шагаем! Новая развилка. Слушай: ${LET[n.t].snd}!`:'Дорожка пройдена! Мы у цели.');}
  else {st.bad=v; R.M.res.train.err++; setLine(`Это ${LET[v.toUpperCase()].snd}. Слушай ещё раз: ${LET[r.t].snd}!`);}},
 sayNext(){const R=V.run,st=R.st,s=R.M.steps[R.i]; st.k=(st.k||0)+1; const n=s.items[st.k]; setLine(n?`Молодец! А эта буква?`:'Отлично! Все звуки сказаны.');},
};
/* Строка для развилки ставится при входе */
function forkEnterLine(R){const s=R.M.steps[R.i]; R.st={}; forkScreen(s); const r=R.st.rounds[0]; return `Развилка! Слушай звук: ${LET[r.t].snd}! По какой дорожке пойдём?`;}

Object.assign(HD,{
 gFork(){const Ls=learned(); const A=Ls[Ls.length-1]||'А', B=Ls[Ls.length-2]||Ls[0]||'А'; const rounds=[0,1,2,3,4].map(i=>{const t=pick([A,B],1)[0]; const o=(t===A?B:A)===t?pick(['О','У','А'].filter(x=>x!==t),1)[0]:(t===A?B:A); return {t,opts:shuffle([Math.random()<.5?LET[t].low:t,Math.random()<.5?(LET[o]?LET[o].low:o.toLowerCase()):o])};}); V.game={kind:'fork',rounds,i:0}; setLine(`${mapInfo().heroName} на развилке. Слушай звук: ${LET[rounds[0].t].snd}! Выбирай дорожку.`);},
 gForkPick(b){const G=V.game,r=G.rounds[G.i],v=b.dataset.v; if(v.toUpperCase()===r.t){G.i++; G.bad=null; const n=G.rounds[G.i]; setLine(n?`Верно! Новая развилка. Слушай: ${LET[n.t].snd}!`:'Ура, дошли до домика!');} else {G.bad=v; setLine(`Это ${LET[v.toUpperCase()]?LET[v.toUpperCase()].snd:v}. Слушай ещё раз: ${LET[r.t].snd}!`);}},
});

/* --- Перенос старых сохранений на новую программу (pver 2) --- */
function upgradeProgram(s){ if(!s||s.pver===2) return s; const prevST=ST; ST=s;
 try{ const P=program(); const st=L=>{const a=(s.skills||{})['snd:'+L],b=(s.skills||{})['let:'+L]; return [a,b].every(x=>x&&['prelim','confirmed'].includes(x.st));};
  const passed=id=>(s.sessions||[]).some(x=>x.lid===id&&x.passed);
  let pos=0; for(;pos<P.length;pos++){const p=P[pos]; const done=p.kind==='new'?st(p.L):p.kind==='cons'?passed(p.id):p.kind==='read'?((s.skills||{})['read:'+p.L]||{}).st==='confirmed'||passed(p.id):false; if(!done) break;}
  if(s.stage==='home'||s.sessions&&s.sessions.length){ s.pos=pos; s.pending=(s.pending||[]).filter(x=>x.kind==='help'||x.kind==='fix'); }
  (s.sessions||[]).forEach(x=>{ if(x.lid) return; const p=P.find(q=>q.kind===x.kind&&q.L===x.L); if(p){x.lid=p.id; x.prev=p.prev||null; x.L2=p.L2||null; x.title=lessonTitle(p);} });
 }catch(e){} ST=prevST; s.pver=2; return s;}
{ const _m=migrate; migrate=function(s){ const old=!!s&&typeof s==='object'&&s.pver!==2; const r=_m(s); if(old){ r.pver=0; return upgradeProgram(r);} return r; }; }

function multiScreen(s){const R=V.run,st=R.st; st.sel=st.sel||[]; const L=s.L; const ok=s.words.filter(w=>first(w,L)); const done=ok.every(w=>st.sel.includes(w));
 return kid({who:done?'tim6':'tim4',part:s.part,line:lastLine,next:done?'next':null,content:`<div class="col center g22"><h2>Выбери все слова на [${LET[L].snd}]</h2><div class="row g20">${s.words.map(w=>`<button class="tile ${st.sel.includes(w)?'okp':''} ${st.bad===w?'shake':''}" style="width:190px;height:190px" data-a="multiPick" data-v="${w}" ${done||st.sel.includes(w)?'disabled':''}>${pic(w,130)}</button>`).join('')}</div><div class="dots3">${ok.map((_,k)=>`<i class="${k<st.sel.length?'on':''}"></i>`).join('')}</div></div>`});}
Object.assign(HD,{multiPick(b){const R=V.run,st=R.st,s=R.M.steps[R.i],w=b.dataset.v; st.sel=st.sel||[]; if(first(w,s.L)){st.sel.push(w); st.bad=null; R.M.res.train.ok++; const left=s.words.filter(x=>first(x,s.L)&&!st.sel.includes(x)).length; setLine(left?`Да! ${LET[s.L].snd}${LET[s.L].snd}${w}. Есть ещё одно слово!`:'Нашёл все! Молодец.');} else {st.bad=w; R.M.res.train.err++; setLine(`${w[0].toUpperCase()+w.slice(1)} начинается с другого звука. Слушай: ${w[0]}${w[0]}${w}.`);}}});
DAYLINE.multi=(s)=>`Послушай: ${s.words.join(', ')}. Выбери все слова, которые начинаются со звука [${LET[s.L].snd}].`;

function dropStalePause(){ if(!ST||!ST.paused) return; const id=ST.paused.M&&ST.paused.M.lesson&&ST.paused.M.lesson.id; const P=program(); const ok=id&&(P[ST.pos]&&P[ST.pos].id===id || ST.pending.some(p=>p.id===id) || /^br-/.test(id)); if(!ok) ST.paused=null; }

function stopBadge(p){ if(!p) return ''; const b=(bg,txt,fs=20)=>`<g transform="translate(0 -46)"><path d="M-8 18l8 9 8-9z" fill="${bg}"/><rect x="${-Math.max(22,txt.length*8+8)}" y="-18" width="${2*Math.max(22,txt.length*8+8)}" height="36" rx="18" fill="${bg}" stroke="#fff" stroke-width="3"/><text y="${fs/2-2}" text-anchor="middle" font-family="Andika,'Golos Text',sans-serif" font-weight="700" font-size="${fs}" fill="#fff">${txt}</text></g>`;
 if(p.kind==='new') return b('#0868F8',p.L+LET[p.L].low,22);
 if(p.kind==='cons') return b('#F87818',p.L+'·'+p.L2,20);
 if(p.kind==='read') return b('#7848D8',READ[p.L].syl[0],20);
 return '';}

/* ===== Кабинет родителя: разделы ===== */
const CABNAV=[['today','Сегодня','Что было и что дальше'],['progress','Прогресс','Карта знаний и неделя'],['history','Занятия','Подробные отчёты'],['family','Семья и материалы','Игры дома, журнал, подарки'],['rewards','Награды','Монеты и лавка'],['method','Как мы учим','Методика по шагам'],['plan','Расписание и время','Дни, экран, история'],['account','Аккаунт и оплата','Тариф, данные, документы']];
function cabinet(){ if(!CABNAV.some(n=>n[0]===V.tab)) V.tab='today'; if(V.popToday===undefined) V.popToday=ST.popDay!==today();
 const fn={today:pToday,progress:()=>pMap()+'<div style="height:16px"></div>'+pWeek(),history:pHistory,family:pFamily,rewards:pRewards,method:pMethod,plan:pPlan,account:pAccount}[V.tab];
 const cur=CABNAV.find(n=>n[0]===V.tab);
 return `<div class="cab"><aside class="cnav"><div class="cchild">${img('b_tim',54)}<div><b>${esc(ST.child.name||'Ребёнок')}</b><span>${ST.child.age} лет · ${esc(story().title)}</span></div></div>${CABNAV.map(([k,t,d])=>`<button class="${V.tab===k?'on':''}" data-a="tab" data-v="${k}"><b>${t}</b><small>${d}</small></button>`).join('')}<button class="btn sm" data-a="toChild" style="margin-top:8px">Детский режим</button></aside>
 <section class="cmain"><div class="ph"><div><span class="lab">Кабинет родителя</span><h1>${cur[1]}</h1></div></div>${fn()}</section></div>${dayModal()}${todayPopup()}`;}
/* --- Семья и материалы --- */
function pFamily(){const rows=ST.sessions.map((s,i)=>({s,i,fc:familyCard(s),m:ST.family[i]})).reverse().slice(0,8);
 const g=W().gifts; const owned=[...new Set(g.map(x=>x.id))];
 return `<div class="grid2"><div class="col g16">${card(lab('Игры дома после занятий')+`<p class="muted">2–5 минут, по желанию, из того, что есть дома. Отметка взрослого — это наблюдение: навык подтверждает только самостоятельная проверка в следующей миссии.</p>`+(rows.length?rows.map(r=>`<div class="famrow"><div><b>${esc(r.fc.t)}</b><span class="muted">${human(r.s.date)} · ${esc(r.s.title)}</span></div>${r.m?pill(famMarkText(r.m),typeof r.m==='object'?'green':'grey'):famMarkHTML(r.i,r.fc,'famSet')}</div>`).join(''):'<p class="muted">Игры появятся после первой миссии.</p>'))}
 ${card(lab('Журнал месяца')+`<p>Что ребёнок освоил за месяц, что повторяем, игра для всей семьи и страница для рисунка — на одном листе А4.</p><button class="btn" data-a="printJ">Открыть журнал</button>`)}</div>
 <div class="col g16">${card(lab('Подарки, выбранные ребёнком')+(owned.length?owned.map(id=>{const it=SHOP.find(x=>x.id===id); return `<div class="li"><span class="row g8">${svgI(it.ic,40)}<b>${it.t}</b></span><button class="btn ghost sm" data-a="printG" data-v="${id}">Открыть для печати</button></div>`;}).join(''):'<p class="muted">Ребёнок может обменять монеты на раскраску, бумажную фигурку героя или игру-бродилку. Файл появится здесь.</p>'))}
 ${card(lab('Работы ребёнка')+`<div class="wgrid">${Object.keys(ST.works).filter(L=>ST.works[L]).map(L=>`<div class="wk">${pic(story().items[L],60)}<small>${esc(story().names[L])}: ${esc(story().done)}</small></div>`).join('')}${W().album.map(a=>`<div class="wk"><img src="${a.img}" alt="Рисунок" style="width:70px;height:70px;object-fit:contain"><small>Рисунок · ${human(a.d).split(',')[1]}</small></div>`).join('')}</div>`+(!Object.keys(ST.works).length&&!W().album.length?'<p class="muted">Здесь будут дела из истории и рисунки ребёнка.</p>':''))}</div></div>`;}
/* --- Награды --- */
function pRewards(){
 return `<div class="grid2"><div class="col g16">${card(lab('Сейчас у ребёнка')+`<div class="rstat"><div>${coinI(40)}<b>${W().coins}</b><span>монет</span></div><div>${svgI(SHOP.find(i=>i.id==='color').ic,40)}<b>${W().gifts.length}</b><span>подарков для печати</span></div><div>${svgI('<rect x="14" y="18" width="72" height="62" rx="8" fill="#fff" stroke="#0868F8" stroke-width="5"/><circle cx="36" cy="40" r="8" fill="#FFC93C"/><path d="M20 74l20-20 12 12 12-12 18 20z" fill="#38A868"/>',40)}<b>${(ST.cards2||[]).length+W().album.length}</b><span>открыток и рисунков</span></div></div>`)}
 ${card(lab('Как начисляем')+`<ul class="ul"><li><b>+5 монет</b> за каждую завершённую учебную миссию — независимо от количества ошибок.</li><li>В выходной — «Игра дня»: +3 монеты один раз за день. Остальные игры монет не дают и не сбрасывают учебный прогресс.</li><li>Монеты — единственная игровая награда. Отметка родителя в семейной игре на монеты и маршрут не влияет.</li><li>Пример: после трёх дней — 15 монет; первая раскраска стоит 20, поэтому на третий день ребёнок копит.</li></ul>`)}
 ${card(lab('Чего не делаем')+`<ul class="ul"><li>Не продаём монеты за деньги и не показываем ребёнку покупки за деньги.</li><li>Нет случайных наград, штрафов за пропуски и обязательных серий дней. Ошибки не уменьшают монеты.</li><li>Питомец не «грустит» и не страдает, если ребёнок не занимался.</li><li>Учебные задания нельзя «купить» — они открываются по знаниям.</li></ul>`)}</div>
 <div class="col g16">${card(lab('Что ребёнок может сделать со монетами')+`<div class="li"><span>Подарки для печати: раскраска (20), фигурка (40), игра-бродилка (100)</span><b>20–100</b></div><div class="li"><span>Домик для городка</span><b>60</b></div><div class="li"><span>Почемурка: мячик, мышка, миска, лежанка</span><b>20–30</b></div><div class="li"><span>Домик: цветы, коврик, лампа, кресло</span><b>20–30</b></div><div class="li"><span>Наряды героя: кепка, шарф, очки</span><b>20–25</b></div><p class="muted">Цены предварительные. Купленное остаётся навсегда; подарки для печати приходят в раздел «Семья и материалы».</p>`)}
 ${card(lab('Последние начисления')+(W().log.length?W().log.slice(-8).reverse().map(l=>`<div class="li"><span>${human(l.d).split(',')[1]} · ${esc(l.why)}</span><b style="color:${l.n>0?'#23824C':'#C0392B'}">${l.n>0?'+':''}${l.n}</b></div>`).join(''):'<p class="muted">Пока пусто.</p>'))}</div></div>`;}
/* --- Как мы учим --- */
function pMethod(){const P=[['Вход и повтор','0:40','Герой напоминает, на чём остановились. Повторяем знакомое по графику (через 1, 3, 7 и 14 дней) или разминка: хлопаем части слова.'],
 ['Объяснение','1:20','Видео о звуке → ребёнок сам произносит звук → видео о букве (А и а, на что похожа) → обводит букву пальцем.'],
 ['Тренировка','2:20','Слышит звук в словах-картинках, сам выбирает одно из двух заданий (собрать букву из деталей или пройти дорожку из букв), находит букву среди похожих. Подсказки разрешены.'],
 ['Применение','1:40','Действие в выбранной истории: повесить табличку с буквой, прочитать подпись. Результат появляется в сцене.'],
 ['Проверка и итог','1:20','6 новых заданий без подсказок: 3 на звук и 3 на букву. 5 из 6 — освоено предварительно. Итоги, награды и игра дома на 3 минуты.']];
 return `<div class="col g16">${card(lab('Один метод — звуковой')+`<div class="msteps">${[['Слышу','выделяет [а] в слове «аист», затем в других словах'],['Узнаю','видит А и а, обводит, собирает, находит среди похожих'],['Соединяю','после [с] и [а] произносит слитно: СА'],['Читаю','читает новые слоги и слова из изученных букв']].map(([t,d],i)=>`<div><b>${i+1}. ${t}</b><span>${d}</span></div>`).join('')}</div><p class="muted">Не учим читать по картинке и не смешиваем звуковой метод со складовым. Буквы называем звуками: «с», а не «эс».</p>`)}
 ${card(lab('Миссия дня — до 8 минут (для 5 лет — до 5)')+`<table class="mtab"><tr><th>Часть</th><th>Время</th><th>Что делает ребёнок</th></tr>${P.map(([a,b,c])=>`<tr><td><b>${a}</b></td><td>${b}</td><td>${c}</td></tr>`).join('')}</table><p class="muted">Одна миссия в учебный день. Время у экрана считается автоматически: за минуту до конца герой предупреждает, по окончании занятие сохраняется и продолжается в следующий раз с того же места.</p>`)}
 <div class="grid2">${card(lab('Как платформа решает, что дальше')+`<ul class="ul"><li>5 из 6 в проверке — «освоено предварительно». Повтор в другой день на новых примерах — «подтверждено», ребёнок получает карточку знаний.</li><li>Ниже 5 из 6 — следующее занятие закрепляет ту же букву.</li><li>Две слабые проверки подряд — отдельное занятие с повторным объяснением звука.</li><li>Ошибка в повторе — букву возвращаем в тренировку.</li><li>Когда известны нужные буквы — сразу читаем слоги (МА, СО) и слова (ОСА, СОМ), не дожидаясь конца алфавита.</li></ul>`)}
 ${card(lab('Семья и свободные дни')+`<ul class="ul"><li>После миссии — игра дома на 2–5 минут с готовыми правилами и предметами, которые есть дома. Отметка «сам / с помощью» — наблюдение, а не проверка.</li><li>Если взрослого нет рядом, ребёнок играет в короткий самостоятельный вариант.</li><li>В свободные дни (если вы разрешили) — 5 игр на знакомых буквах: память, загадки, лабиринт, конструктор, раскраска.</li><li>Раз в неделю — итог и семейная игра; раз в месяц — журнал для печати.</li></ul>`)}</div>
 ${card(lab('Первые три дня — пример по карте «Лесная тропа»')+`<div class="msteps three">${[['День 1 · Поляна А','Карточка миссии → мини-видео о звуке [а] и букве А → ребёнок произносит [а] → слышит первый звук (аист, кот, дом) → собирает А из деталей и обводит → находит А и а → украшает поляну картинками на [а] (открытка) → проверка на новых словах. Дома: «Что начинается на А?»'],['День 2 · Озеро У','Быстрый повтор А (если трудно — остаёмся на А, У позже) → мини-видео У → произносит [у] → слова на [у] → собирает и обводит У → «Два домика»: раскладывает аиста, утку, астру, ухо → проверка: улей, арка, У среди А и О. Дома: «Два звуковых домика»'],['День 3 · Мостик А и У','Без новой буквы и видео: голосовая разминка А, У, а, у → «Что слышишь?» → сортировка слов → пары А–а, У–у → «Найди лишнее» → лесная дорожка с развилками → проверка: азбука, узел, формы в новых наборах. Дома: «Лесные следы»']].map(([t,d])=>`<div><b>${t}</b><span>${d}</span></div>`).join('')}</div><table class="mtab"><tr><th>Этап</th><th>День 1</th><th>День 2</th><th>День 3</th></tr>${[['Карточка миссии','0:20','0:20','0:20'],['Повтор / видео','1:00 видео А','1:10 повтор А, 1:00 видео У','1:00 голосовая разминка'],['Тренировка','2:50 звук, форма','2:55 У и сравнение','3:30 сортировка, пары, лишнее'],['Игровое применение','0:50 открытка','входит в тренировку','0:50 дорожка'],['Проверка и завершение','2:20','1:55','1:40'],['Резерв на переходы','0:40','0:40','0:40'],['Всего','8:00','8:00','8:00']].map(r=>`<tr>${r.map((x,i)=>i?`<td>${x}</td>`:`<td><b>${x}</b></td>`).join('')}</tr>`).join('')}</table><p class="muted">Семейное занятие — 3–5 минут вне экрана. За каждую завершённую миссию +5 монет независимо от ошибок: после трёх дней — 15, первая раскраска стоит 20.</p>`)}
 ${card(lab('Порядок букв')+`<div class="lgrid">${ORDER.map((L,i)=>`<span class="lc ${i<6?'c-blue':'c-grey'}">${L}</span>`).join('')}</div><p class="muted">Первый месяц: А, У, О, М, С, Ы и чтение слогов из них. Дальше — Л, Н, Р и слова.</p>`)}</div>`;}
/* --- Расписание и время --- */
function pPlan(){const used=Math.round(usedSec()/60), bonus=(ST.bonus||{})[today()]||0;
 return `<div class="grid2"><div class="col g16">${card(lab('Экранное время сегодня')+`<div class="tbig"><div class="tbar" style="width:100%;height:16px"><i style="width:${Math.min(100,Math.round(usedSec()/limitSec()*100))}%;background:${usedSec()>=limitSec()?'#F87818':'#38A868'}"></i></div><b>${used} из ${ST.settings.limit+bonus} мин</b></div><div class="row g8 wrap"><button class="btn ghost sm" data-a="addMin">+5 минут сегодня</button></div><p class="muted">Считается только детский режим: миссия, игры, домик. Игра со взрослым после занятия в лимит не входит.</p>`)}
 ${card(lab('Лимит в день')+chipRow('settings.limit',['5 минут','8 минут'],false,[5,8])+'<p class="muted">Для 5 лет рекомендуем 5 минут.</p>')}
 ${card(lab('Учебные дни')+chipRow('settings.days',DN,true,[0,1,2,3,4,5,6])+(ST.settings.days.length<3||ST.settings.days.length>5?'<p class="muted warnt">Рекомендуем от 3 до 5 дней.</p>':''))}
 ${card(lab('Свободные дни')+chipRow('settings.free',['Разрешить игры','Только учебные дни'],false,[true,false]))}</div>
 <div class="col g16">${card(lab('История ребёнка')+storyCards())}${card(lab('Возраст')+chipRow('child.age',['5 лет','6 лет','7 лет'],false,[5,6,7]))}
 ${card(lab('Пауза')+`<div class="li"><span>Поставить обучение на паузу (отпуск, болезнь)</span><button class="chip ${ST.plan.pause?'on':''}" data-a="planT" data-v="pause">${ST.plan.pause?'На паузе':'Выключена'}</button></div><p class="muted">На паузе миссии не назначаются, прогресс сохраняется, повторы переносятся.</p>`)}
 ${card(lab('Для демонстрации')+`<p class="muted">Сейчас: ${human(today())}.</p><div class="row g8 wrap"><button class="btn ghost sm" data-a="nextDay">Следующий день →</button><button class="btn ghost sm" data-a="nextSchool">До учебного дня →</button><button class="btn ghost sm" data-a="resetTime">Обнулить время сегодня</button></div>`)}</div></div>`;}
/* --- Аккаунт и оплата --- */
function pAccount(){const A=ST.auth||{consents:{}}; const fd=x=>x?new Date(x).toLocaleDateString('ru-RU'):'—'; const n=trialLeft();
 const T=[['month','1 месяц','[цена] ₽ в месяц'],['q','3 месяца','[цена] ₽ за 3 месяца'],['year','12 месяцев','[цена] ₽ за год']];
 return `<div class="grid2"><div class="col g16">${card(lab('Подписка')+`<div class="li"><span>Статус</span>${n!==null&&n>0?pill('Пробный доступ · осталось '+n+' '+plural(n,'день','дня','дней'),'blue'):ST.plan.tariff?pill('Активна','green'):pill('Пробный период закончился','orange')}</div><div class="tariffs">${T.map(([k,t,p])=>`<button class="tariff ${ST.plan.tariff===k?'on':''}" data-a="tariff" data-v="${k}"><b>${t}</b><span>${p}</span></button>`).join('')}</div><p class="muted">Во всех тарифах одинаковое содержание: миссии, игры, отчёты, семейные материалы и журнал.</p><div class="li"><span>Способ оплаты</span><b class="muted">не привязан</b></div><div class="li"><span>Автопродление</span><button class="chip ${ST.plan.auto?'on':''}" data-a="planT" data-v="auto">${ST.plan.auto?'Включено':'Выключено'}</button></div><button class="btn" data-a="payGo">Перейти к оплате</button><p class="muted">Покупки доступны только взрослому, ребёнку они не показываются.</p>`)}
 ${card(lab('Перед продлением: что дальше')+`<p><b>${esc(nextAfterText())}</b></p><p class="muted">Следующий месяц: новые буквы Л, Н, Р, чтение слогов и первых слов, новый семейный журнал.</p>`)}</div>
 <div class="col g16">${card(lab('Вход')+`<div class="li"><span>Имя</span><b>${esc(A.name||'—')}</b></div><div class="li"><span>Телефон или e-mail</span><b>${esc(A.contact||'—')}</b></div><div class="li"><span>Напоминания о занятиях</span><button class="chip ${A.consents&&A.consents.news?'on':''}" data-a="toggleNews">${A.consents&&A.consents.news?'Включены':'Выключены'}</button></div><button class="btn ghost sm" data-a="logout">Выйти</button>`)}
 ${card(lab('Документы и согласия')+`<div class="li"><span>${dl('terms')}</span>${pill('принято '+fd(A.consents&&A.consents.terms),'green')}</div><div class="li"><span>${dl('pd','Согласие на обработку данных')}</span>${pill('дано '+fd(A.consents&&A.consents.pd),'green')}</div><div class="li"><span>${dl('child','Согласие за ребёнка')}</span>${pill('дано '+fd(A.consents&&A.consents.child),'green')}</div><div class="li"><span>${dl('privacy')}</span><span></span></div>`)}
 ${card(lab('Данные')+`<p class="muted">Отозвать согласие и удалить все данные ребёнка.</p><button class="btn danger sm" data-a="resetAll">${V.confirmReset?'Нажмите ещё раз для подтверждения':'Удалить данные и начать заново'}</button>`)}</div></div>`;}
/* --- Печать: журнал и подарки --- */
function printDoc(){const k=V.print; if(!k) return ''; let h='';
 const Ls=['А','У','О','М','С','Ы'].filter(L=>letterState(L)!=='none'); const S=story();
 if(k==='journal'){const conf=Object.keys(ST.skills).filter(x=>ST.skills[x].st==='confirmed'), rep=Object.keys(ST.skills).filter(x=>['repeat','learning','helped'].includes(ST.skills[x].st)); const nm=x=>{const [t,L]=x.split(':'); return {snd:`звук [${LET[L].snd}]`,let:`буква ${L}`,read:`слоги с ${L}`}[t];}; const fc=familyCard(lastSession());
  h=`<h1>Журнал месяца · ${esc(ST.child.name||'')}</h1><p>${human(today())}</p><h2>Освоено и подтверждено</h2><p>${conf.map(nm).join(', ')||'пока нет — подтверждение приходит после повтора в другой день'}</p><h2>Повторяем</h2><p>${rep.map(nm).join(', ')||'—'}</p><h2>Игра для всей семьи</h2>${fc?`<b>${fc.t}</b><ol>${fc.steps.map(x=>`<li>${x}</li>`).join('')}</ol>`:'<p>Появится после первого занятия.</p>'}<h2>Страница для рисунка</h2><p>Нарисуй, кому ты помог в истории «${esc(S.title)}», и подпиши знакомую букву.</p><div class="pbox"></div>`;}
 else if(k==='color') h=`<h1>Раскраска: мои буквы</h1><div class="pgrid">${(Ls.length?Ls:['А','У','О']).map(L=>`<svg viewBox="0 0 200 200" width="230" height="230"><text x="100" y="168" text-anchor="middle" font-family="Andika, sans-serif" font-size="190" fill="none" stroke="#101A36" stroke-width="3">${L}</text></svg>`).join('')}</div><p>Раскрась буквы и назови звук каждой.</p>`;
 else if(k==='figure') h=`<h1>Бумажный Тим</h1><p>Вырежьте по контуру, согните по пунктиру — фигурка встанет на стол.</p><div class="pfig"><img src="${IMG.b_tim}" alt="Тим" style="height:330px"><div class="pfold"></div><div class="ptab">клей</div></div>`;
 else if(k==='board'){const cells=[...Array(24)].map((_,i)=>i===0?'СТАРТ':i===23?'ФИНИШ':(Ls.length?Ls:['А','У','О'])[i%(Ls.length||3)]);
  h=`<h1>Игра-бродилка для семьи</h1><div class="pboard">${cells.map((c,i)=>`<div class="pc${i%5===3?' star':''}">${c}</div>`).join('')}</div><ol><li>Бросайте кубик по очереди и шагайте по клеткам.</li><li>На клетке с буквой назовите её звук и слово на этот звук.</li><li>Клетка со звёздочкой — назовите два слова и шагните ещё на одну клетку.</li></ol>`;}
 if(k==='book') h=`<h1>Книга: ${esc(ST.child.name||'')}</h1>`+bookPages().map(p=>bookPageHTML(p)).join('');
 return `<div class="modal"><div class="mcard printable" style="width:min(94vw,820px);max-height:90vh;overflow:auto">${h}<div class="row g8 noprint" style="margin-top:16px"><button class="btn" data-a="doPrint">Распечатать</button><button class="btn ghost" data-a="printClose">Закрыть</button></div></div></div>`;}
const HC={
 famMarkP(b){const [i,m]=b.dataset.v.split('|'); ST.family[+i]=m;},
 printJ(){V.print='journal';}, printG(b){V.print=b.dataset.v;}, printClose(){V.print=null;}, doPrint(){setTimeout(()=>window.print(),50);},
 tariff(b){ST.plan.tariff=b.dataset.v;},
 planT(b){const k=b.dataset.v; ST.plan[k]=!ST.plan[k];},
 payGo(){V.toast='Оплата подключается на этапе запуска — здесь откроется страница платёжного сервиса';},
};
/* ===== «Сегодня» v2: миссия дня, маршрут по дням, всплывающее окно ===== */
function dayPlan(p){ if(!p) return []; const a=p.L&&LET[p.L]?LET[p.L].snd:'';
 if(p.kind==='new'&&!p.prev) return [`Мини-видео о звуке [${a}] и букве ${p.L}`,`Произносит [${a}] в микрофон`,'Слышит первый звук в словах-картинках',`Собирает ${p.L} из деталей и обводит пальцем`,`Украшает сцену картинками на [${a}] — открытка в «Мои работы»`,'Проверка без подсказок на новых словах'];
 if(p.kind==='new') return [`Быстрый повтор ${p.prev} (если трудно — остаёмся на ${p.prev})`,`Мини-видео о звуке [${a}] и букве ${p.L}`,`Произносит [${a}], находит слова на [${a}]`,`Собирает и обводит ${p.L}, находит ${p.L} и ${LET[p.L].low}`,`«Два домика»: раскладывает картинки на ${p.prev} и ${p.L}`,'Проверка без подсказок на новых примерах'];
 if(p.kind==='cons') return [`Голосовая разминка: ${p.L}, ${p.L2}, ${LET[p.L].low}, ${LET[p.L2].low}`,'«Что слышишь?»: звук → буква, сортировка слов',`Пары ${p.L}–${LET[p.L].low}, ${p.L2}–${LET[p.L2].low} и «Найди лишнее»`,'Лесная дорожка с развилками','Проверка на новых примерах — без новой буквы и видео'];
 if(p.kind==='read') return ['Видео: соединяем звуки в слог','Читает слоги вслух — вы отмечаете, как прочитал','Выбирает картинку к прочитанному слову'];
 return ['Повторяем знакомую букву','Тренировка с подсказками','Проверка без подсказок'];}
function dayStatus(){const t=today(); if(ST.paused) return ['Остановились посередине','amber','Ребёнок продолжит с того же места.']; if(sessionToday()) return ['Выполнена','green','Можно сыграть в игру дома — карточка ниже.']; if(usedSec()>=limitSec()) return ['Время экрана закончилось','grey','Продолжим в следующий учебный день.']; if(isSchoolDay(t)) return ['Ещё не начата','blue','Займёт до '+ST.settings.limit+' минут.']; return [ST.settings.free?'Свободный день':'День отдыха','grey',ST.settings.free?'Можно поиграть в игры на знакомых буквах.':'Миссии нет.'];}
function missionNo(i){return `Миссия ${i+1}`;}
function pToday(){const P=program(),n=P.length,cur=Math.min(ST.pos,n),nl=nextLesson(); const [stt,col,sub]=dayStatus(); const pi=nl.kind==='end'?n:Math.max(0,P.findIndex(p=>p.id===nl.id)); const curP=P[pi]; const s=lastSession(),fc=familyCard(s); const used=Math.round(usedSec()/60);
 const route=P.map((p,i)=>{const sess=[...ST.sessions].reverse().find(x=>x.lid===p.id); const st=sess&&sess.passed?'done':i===pi&&nl.kind!=='end'?'now':i<cur?'done':'later'; return {p,i,sess,st};}).slice(Math.max(0,pi-2),pi+3);
 const hero=`<div class="tday"><div class="tday-map">${mapSVG({crop:pi,labels:false})}</div><div class="tday-info"><span class="lab">${human(today())}</span><h2>${nl.kind==='end'?'Первый месяц пройден!':`${missionNo(pi)} · ${esc(placeName(pi))}`}</h2><div>${pill(stt,col)}</div><p class="muted">${sub}</p>${nl.kind!=='end'?`<ul class="ul">${dayPlan(curP).slice(0,4).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}<div class="row g8 wrap"><button class="btn" data-a="toChild">Включить детский режим</button><button class="btn ghost" data-a="dayOpen" data-v="${pi}">Подробнее о дне</button></div><div class="tday-time"><span>Экран сегодня: <b>${used} из ${Math.round(limitSec()/60)} мин</b></span><div class="tbar"><i style="width:${Math.min(100,Math.round(usedSec()/limitSec()*100))}%;background:${usedSec()>=limitSec()?'#F87818':'#38A868'}"></i></div><button class="btn ghost sm" data-a="addMin">+5 мин</button></div></div></div>`;
 const tl=`<div class="pc"><span class="lab">Маршрут по дням</span><div class="troute">${route.map(r=>`<button class="tr ${r.st}" data-a="dayOpen" data-v="${r.i}"><span class="trn">${r.st==='done'?'✓':r.i+1}</span><b>${esc(placeName(r.i))}</b><small>${r.st==='done'?(r.sess?`${r.sess.score} из ${r.sess.total}`:'пройдено'):r.st==='now'?'сегодня':'впереди'}</small>${r.sess&&ST.family[ST.sessions.indexOf(r.sess)]?`<i class="trf">игра дома: ${esc(famMarkText(ST.family[ST.sessions.indexOf(r.sess)]))}</i>`:''}</button>`).join('')}</div></div>`;
 const fam=fc?card(`${lab('Игра дома после «'+esc(s.title)+'» · '+fc.min+' мин')}<h3>${fc.t}</h3><p class="muted">Понадобится: ${fc.need}</p><ol class="ul">${fc.steps.map(x=>`<li>${x}</li>`).join('')}</ol>${lab('Родитель отмечает')}${famMarkHTML(ST.sessions.length-1,fc,'famSet')}<p class="muted"><b>Что сделает платформа:</b> ${fc.next}</p>`,'yel'):card(`${lab('Игра дома')}<p class="muted">Появится после первой миссии.</p>`);
 return `${trialCard()}<div style="height:16px"></div>${hero}<div style="height:16px"></div>${tl}<div class="grid2" style="margin-top:16px">${fam}${sessReport(s)}</div>`;}
function dayModal(){const i=V.dayModal; if(i==null) return ''; const P=program(),p=P[i]; if(!p) return ''; const sess=[...ST.sessions].reverse().find(x=>x.lid===p.id); const fc=sess?familyCard(sess):familyCard({...p,lesson:p});
 return `<div class="modal"><div class="mcard dmod"><div class="dmod-map">${mapSVG({crop:i,pos:Math.min(ST.pos,P.length),labels:false})}</div><div class="dmod-body"><span class="lab">${missionNo(i)}${sess?' · '+human(sess.date):''}</span><h2>${esc(placeName(i))}</h2><p class="muted">${esc(lessonTitle(p))}</p>${lab('Что делает ребёнок')}<ol class="ul">${dayPlan(p).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${sess?`${lab('Результат')}<p><b>${sess.score} из ${sess.total}</b> — ${sess.passed?'справился сам':'ещё потренируемся'}</p>`:''}${fc?`${lab('Игра дома')}<p><b>${fc.t}</b> · ${fc.min} мин · ${fc.need}</p>`:''}<button class="btn ghost" data-a="dayClose">Закрыть</button></div></div></div>`;}
function todayPopup(){ if(V.mode==='child'||ST.stage!=='home'||!V.popToday) return ''; const P=program(),nl=nextLesson(); if(nl.kind==='end') return ''; const pi=Math.max(0,P.findIndex(p=>p.id===nl.id)); const [stt,col]=dayStatus(); if(stt!=='Ещё не начата'&&stt!=='Остановились посередине') return '';
 return `<div class="modal"><div class="mcard tpop"><div class="dmod-map">${mapSVG({crop:pi,labels:false})}</div><div class="dmod-body"><span class="lab">Сегодня · ${esc(ST.child.name||'ребёнок')}</span><h2>${missionNo(pi)} · ${esc(placeName(pi))}</h2><p>${stt==='Остановились посередине'?'Миссия начата — ребёнок продолжит с того же места.':`Миссия дня до ${ST.settings.limit} минут. Ребёнок справится сам: все задания озвучены.`}</p><ul class="ul">${dayPlan(P[pi]).slice(0,3).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="row g8 wrap"><button class="btn" data-a="popChild">Включить детский режим</button><button class="btn ghost" data-a="popClose">Позже</button></div></div></div></div>`;}
Object.assign(HC,{dayOpen(b){V.dayModal=+b.dataset.v;},dayClose(){V.dayModal=null;},popClose(){V.popToday=false; ST.popDay=today();},popChild(){V.popToday=false; ST.popDay=today(); V.mode='child'; V.run=null; V.game=null;}});

/* ===== Кабинет родителя v3: вкладки сверху, всё на одном экране ===== */
const PTABS=[['home','Обзор'],['skills','Успехи'],['lessons','Занятия'],['family','Дома'],['help','Помощь'],['settings','Настройки']];
const STABS=[['plan','Расписание и время'],['child','Ребёнок и история'],['pay','Подписка и оплата'],['account','Аккаунт и документы']];
const pkIcon={
 play:'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
 check:'<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 home:'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="currentColor"/></svg>',
 chat:'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="currentColor"/></svg>',
 clock:'<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',
 info:'<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>'};
function topicText(p){ if(!p||p.kind==='end') return 'Первый месяц пройден';
 if(p.kind==='new'&&!p.prev) return `Звук [${LET[p.L].snd}] и буква ${p.L}`;
 if(p.kind==='new') return `Звук [${LET[p.L].snd}] и буква ${p.L} · повтор ${p.prev}`;
 if(p.kind==='cons') return `Различаем [${LET[p.L].snd}] и [${LET[p.L2].snd}], ${p.L} и ${p.L2}`;
 if(p.kind==='read') return `Читаем слоги: ${READ[p.L].syl.slice(0,3).join(', ')}`;
 if(p.kind==='help') return `Ещё раз слушаем звук [${LET[p.L].snd}]`;
 return `Закрепляем ${p.L}`;}
function childName(){return esc(ST.child.name||'Ребёнок');}
function weekDays(){const t=today(), mon=addDays(t,-wd(t)); return [...Array(7)].map((_,i)=>{const k=addDays(mon,i); const s=ST.sessions.find(x=>x.date===k); const sch=isSchoolDay(k);
 const st=s?'done':k===t?(sch?'today':'rest'):k<t?(sch?'miss':'rest'):(sch?'plan':'rest'); return {k,i,st,s};});}
function letterTile(L){const st=letterState(L); const c=st==='confirmed'?'s-ok':st==='prelim'?'s-al':['learning','helped','repeat'].includes(st)?'s-wk':'s-nx';
 const t={'s-ok':'Умеет сам','s-al':'Получается — проверим ещё раз','s-wk':'Тренируем','s-nx':'Впереди'}[c];
 return `<div class="pk-let ${c}" title="${t}"><b>${L}</b><i></i></div>`;}
/* ---------- Каркас ---------- */
function cabinet(){ dropStalePause(); if(!PTABS.some(t=>t[0]===V.tab)&&V.tab!=='method') V.tab='home'; if(V.popToday===undefined) V.popToday=ST.popDay!==today();
 if(V.tab==='method') V.tab='help'; const fn={home:pkHome,skills:pkSkills,lessons:pkLessons,family:pkFamily,book:pkBook,help:pkHelp,settings:pkSettings}[V.tab];
 return `<div class="pk"><header class="pk-head"><div class="pk-kid">${img('b_tim',46)}<div><b>${childName()}</b><span>${ST.child.age} лет · ${esc(mapInfo().title)}</span></div></div>
 <nav class="pk-tabs" role="tablist">${PTABS.map(([k,t])=>`<button role="tab" class="${V.tab===k?'on':''}" data-a="tab" data-v="${k}">${t}</button>`).join('')}</nav>
 <button class="pk-child" data-a="toChild">${pkIcon.play}<span>Детский режим</span></button></header>
 <main class="pk-main">${fn()}</main></div>${dayModal()}${pkFamModal()}${pkGuideModal()}${pkPopup()}`;}
/* ---------- Обзор ---------- */
function pkHomeSchool(){const P=program(),nl=nextLesson(),pi=nl.kind==='end'?P.length:Math.max(0,P.findIndex(p=>p.id===nl.id)); const [stt,col]=dayStatus(); const s=lastSession(); const used=Math.round(usedSec()/60), lim=Math.round(limitSec()/60);
 const wk=weekDays(); const doneW=wk.filter(d=>d.st==='done').length, planW=wk.filter(d=>['done','today','plan','miss'].includes(d.st)).length;
 const head=stt==='Выполнена'?`${childName()} сегодня позанимался`:stt==='Остановились посередине'?`${childName()} начал занятие и продолжит с того же места`:stt==='Ещё не начата'?`${childName()}: сегодня занятие`:stt==='Время экрана закончилось'?'На сегодня время экрана закончилось':stt;
 const today1=`<section class="pk-card pk-today ${col}"><div class="pk-tl"><span class="pk-over">${human(today())}</span><h2>${head}</h2>
  ${nl.kind!=='end'?`<div class="pk-topic"><span>Тема</span><b>${esc(topicText(nl))}</b></div><div class="pk-meta"><span>${pkIcon.clock} до ${lim} минут</span><span>${pkIcon.info} все задания озвучены — справится сам</span></div>`:'<p>Все буквы месяца пройдены. Скоро новые.</p>'}</div>
  <div class="pk-tr">${stt==='Выполнена'?`<div class="pk-rl"><span class="pk-over">Результат дня</span>${resultLines(s)}</div>`:`<button class="btn big" data-a="toChild">${pkIcon.play} Включить детский режим</button><span class="pk-cap">Передайте планшет ребёнку</span>`}
  <div class="pk-time"><span>Экран сегодня: <b>${used} из ${lim} мин</b></span><div class="tbar"><i style="width:${Math.min(100,Math.round(usedSec()/limitSec()*100))}%;background:${usedSec()>=limitSec()?'#F87818':'#38A868'}"></i></div><button class="pk-link" data-a="addMin">+5 мин</button></div></div></section>`;
 const week=`<section class="pk-card"><div class="pk-ch"><h3>Эта неделя</h3><span class="pk-num">${doneW} из ${planW}</span></div><div class="pk-week">${wk.map(d=>`<div class="pk-day d-${d.st}"><span>${DN[d.i]}</span><i>${d.st==='done'?pkIcon.check:''}</i></div>`).join('')}</div><div class="pk-legend"><span><i class="s-ok"></i>занимался</span><span><i class="s-pl"></i>учебный день</span><span><i class="s-ms"></i>пропуск</span></div></section>`;
 const Ls=['А','У','О','М','С','Ы']; const okN=Ls.filter(L=>letterState(L)==='confirmed').length, alN=Ls.filter(L=>letterState(L)==='prelim').length;
 const skills=`<section class="pk-card pk-span2"><div class="pk-ch"><h3>Что ${childName()} уже умеет</h3><button class="pk-link" data-a="tab" data-v="skills">Все успехи →</button></div><div class="pk-lets">${Ls.map(letterTile).join('')}</div><div class="pk-legend"><span><i class="s-ok"></i>умеет сам${okN?` · ${okN}`:''}</span><span><i class="s-al"></i>получается, проверим в другой день${alN?` · ${alN}`:''}</span><span><i class="s-wk"></i>тренируем</span><span><i class="s-nx"></i>впереди</span></div></section>`;
 const fc=familyCard(s); const m=s?ST.family[ST.sessions.length-1]:null;
 const fam=`<section class="pk-card pk-fam"><div class="pk-ch"><h3>${pkIcon.home} Игра дома</h3><span class="pk-num sm">3–5 мин</span></div>${fc?`<b class="pk-ft">${fc.t}</b><p class="pk-muted">Понадобится: ${fc.need}</p>${m?`<span class="st st-green">Отмечено: ${esc(famMarkText(m))}</span>`:'<span class="st st-grey">Ещё не играли</span>'}<button class="btn sm" data-a="famOpen" style="margin-top:auto">Открыть правила</button>`:'<p class="pk-muted">Появится после первого занятия.</p>'}</section>`;
 const talk=s?`<section class="pk-card pk-talk"><div class="pk-ch"><h3>${pkIcon.chat} Спросите ребёнка</h3></div><p>«${s.kind==='cons'?`Какие звуки ты сегодня различал? Назови слово на [${LET[s.L].snd}] и слово на [${LET[s.L2].snd}]`:s.kind==='read'?'Какой слог ты прочитал сам? Прочитай мне ещё раз':`Какой звук ты сегодня узнал? Покажи, как выглядит буква ${s.L}`}».</p><p class="pk-muted">Похвалите за старание, а не за правильный ответ.</p></section>`:'';
 const last=s?`<section class="pk-card pk-last" data-a="dayOpen" data-v="${Math.max(0,P.findIndex(p=>p.id===s.lid))}"><span class="pk-over">Последнее занятие · ${human(s.date)}</span><b>${esc(topicText({kind:s.kind,L:s.L,L2:s.L2,prev:s.prev}))}</b><div class="pk-res ${s.passed?'s-ok':'s-wk'}">${s.score} из ${s.total} — ${s.passed?'справился сам':'потренируемся ещё'}</div><span class="pk-link">Подробнее →</span></section>`:'';
 return `<div class="pk-grid">${today1}${week}${skills}${fam}${talk}${last}</div>`;}
/* ---------- Успехи ---------- */
function pkSkills(){const Ls=['А','У','О','М','С','Ы']; const st=k=>{const s=ST.skills[k]; if(!s) return ['—','s-nx']; return {confirmed:['умеет сам','s-ok'],prelim:['получается','s-al'],learning:['тренируем','s-wk'],helped:['с подсказкой','s-wk'],repeat:['повторяем','s-wk'],none:['—','s-nx']}[s.st]||['—','s-nx'];};
 const P=program(),cur=Math.min(ST.pos,P.length);
 return `<div class="pk-grid">
 <section class="pk-card pk-span2"><div class="pk-ch"><h3>Буквы месяца</h3><button class="pk-link" data-a="tab" data-v="help">Как мы учим →</button></div><table class="pk-table"><thead><tr><th>Буква</th><th>Слышит звук</th><th>Узнаёт букву</th><th>Читает слоги</th></tr></thead><tbody>${Ls.map(L=>{const a=st('snd:'+L),b=st('let:'+L),c=READ[L]?st('read:'+L):['—','s-nx']; return `<tr><td><b class="pk-tl-l">${L}</b></td>${[a,b,c].map(x=>`<td><span class="pk-dot ${x[1]}"></span>${x[0]}</td>`).join('')}</tr>`;}).join('')}</tbody></table></section>
 <section class="pk-card"><div class="pk-ch"><h3>Маршрут месяца</h3><span class="pk-num">${cur} из ${P.length}</span></div><ol class="pk-steps">${P.map((p,i)=>`<li class="${i<cur?'s-ok':i===cur?'s-now':''}" data-a="dayOpen" data-v="${i}"><i>${i<cur?pkIcon.check:i+1}</i><span>${esc(topicText(p))}</span></li>`).join('')}</ol></section></div>`;}
/* ---------- Занятия ---------- */
function pkLessons(){const S=[...ST.sessions].map((s,i)=>({s,i})).reverse(); const P=program();
 return `<section class="pk-card"><div class="pk-ch"><h3>Все занятия</h3><span class="pk-num">${S.length}</span></div>${S.length?`<table class="pk-table pk-click"><thead><tr><th>Дата</th><th>Тема</th><th>Время</th><th>Результат</th><th>Игра дома</th></tr></thead><tbody>${S.map(({s,i})=>`<tr data-a="dayOpen" data-v="${Math.max(0,P.findIndex(p=>p.id===s.lid))}"><td>${human(s.date)}</td><td><b>${esc(topicText({kind:s.kind,L:s.L,L2:s.L2,prev:s.prev}))}</b></td><td>${Math.max(1,Math.round((s.sec||0)/60))} мин</td><td><span class="pk-res ${s.passed?'s-ok':'s-wk'}">${s.score} из ${s.total}</span></td><td>${ST.family[i]?esc(famMarkText(ST.family[i])):'<span class="pk-muted">—</span>'}</td></tr>`).join('')}</tbody></table>`:'<p class="pk-muted">Здесь появятся занятия ребёнка.</p>'}</section>`;}
/* ---------- Дома ---------- */
function pkFamily(){const rows=ST.sessions.map((s,i)=>({s,i,fc:familyCard(s),m:ST.family[i]})).reverse().slice(0,6); const owned=[...new Set(W().gifts.map(x=>x.id))];
 return `<div class="pk-grid">
 <section class="pk-card pk-span2"><div class="pk-ch"><h3>Игры дома после занятий</h3><span class="pk-muted">3–5 минут, по желанию</span></div>${rows.length?`<div class="pk-games">${rows.map(r=>`<button class="pk-game" data-a="famOpenI" data-v="${r.i}"><span class="pk-over">${human(r.s.date)}</span><b>${esc(r.fc.t)}</b><span class="pk-muted">${esc(topicText({kind:r.s.kind,L:r.s.L,L2:r.s.L2,prev:r.s.prev}))}</span>${r.m?`<span class="st st-green">${esc(famMarkText(r.m))}</span>`:'<span class="st st-grey">не отмечено</span>'}</button>`).join('')}</div>`:'<p class="pk-muted">Первая игра появится после занятия.</p>'}</section>
 <section class="pk-card"><div class="pk-ch"><h3>Журнал месяца</h3></div><p class="pk-muted">Что освоено, что повторяем, игра для всей семьи и страница для рисунка — на одном листе.</p><button class="btn sm" data-a="printJ" style="margin-top:auto">Открыть журнал</button></section>
 <section class="pk-card"><div class="pk-ch"><h3>Подарки от ребёнка</h3><span class="pk-num sm">${coinI(18)} ${W().coins}</span></div>${owned.length?owned.map(id=>{const it=SHOP.find(x=>x.id===id); return `<div class="li"><span>${it.t}</span><button class="pk-link" data-a="printG" data-v="${id}">Распечатать</button></div>`;}).join(''):'<p class="pk-muted">Ребёнок копит монеты (+5 за занятие) и обменивает их на раскраску, фигурку героя или игру. Файл для печати появится здесь.</p>'}</section>
 <section class="pk-card"><div class="pk-ch"><h3>Работы ребёнка</h3></div><div class="pk-works">${(ST.cards2||[]).slice(-4).map(p=>`<div>${postcardSVG(p.place,p.pics).replace('width="640" height="300"','width="100%" height="auto"')}</div>`).join('')}${W().album.slice(-4).map(a=>`<div><img src="${a.img}" alt="Рисунок"></div>`).join('')}</div>${!(ST.cards2||[]).length&&!W().album.length?'<p class="pk-muted">Открытки и рисунки из занятий.</p>':''}</section></div>`;}
/* ---------- Настройки ---------- */
function pkSettings(){ if(!STABS.some(t=>t[0]===V.stab)) V.stab='plan'; const used=Math.round(usedSec()/60);
 const body={plan:()=>`<div class="pk-grid"><section class="pk-card"><h3>Учебные дни</h3>${chipRow('settings.days',DN,true,[0,1,2,3,4,5,6])}<p class="pk-muted">Рекомендуем 3–5 дней в неделю.</p></section><section class="pk-card"><h3>Время у экрана в день</h3>${chipRow('settings.limit',['5 минут','8 минут'],false,[5,8])}<p class="pk-muted">Сегодня: ${used} из ${Math.round(limitSec()/60)} мин. <button class="pk-link" data-a="addMin">+5 мин сегодня</button></p></section><section class="pk-card"><h3>Свободные дни</h3>${chipRow('settings.free',['Разрешить игры','Только учебные дни'],false,[true,false])}<p class="pk-muted">В выходной у ребёнка «Игра дня»: две игры на знакомых буквах, +3 монеты.</p></section><section class="pk-card"><h3>Пауза</h3><div class="li"><span>Отпуск или болезнь</span><button class="chip ${ST.plan.pause?'on':''}" data-a="planT" data-v="pause">${ST.plan.pause?'На паузе':'Выключена'}</button></div><p class="pk-muted">Прогресс сохраняется, повторы переносятся.</p></section>${remCard()}<section class="pk-card pk-span2 pk-demo"><h3>Для демонстрации</h3><div class="row g8 wrap"><button class="btn ghost sm" data-a="nextDay">Следующий день →</button><button class="btn ghost sm" data-a="nextSchool">До учебного дня →</button><button class="btn ghost sm" data-a="resetTime">Обнулить время сегодня</button></div></section></div>`,
  child:()=>`<div class="pk-grid"><section class="pk-card pk-span2"><h3>История</h3>${storyCards()}</section><section class="pk-card"><h3>Возраст</h3>${chipRow('child.age',['5 лет','6 лет','7 лет'],false,[5,6,7])}</section></div>`
 };
 const pay=()=>{const n=trialLeft(); const T=[['month','1 месяц','[цена] ₽ в месяц'],['q','3 месяца','[цена] ₽ за 3 месяца'],['year','12 месяцев','[цена] ₽ за год']];
  return `<div class="pk-grid"><section class="pk-card pk-span2"><div class="pk-ch"><h3>Подписка</h3>${n!==null&&n>0?`<span class="st st-blue">Пробный доступ · осталось ${n} ${plural(n,'день','дня','дней')}</span>`:ST.plan.tariff?'<span class="st st-green">Активна</span>':'<span class="st st-orange">Пробный период закончился</span>'}</div><div class="tariffs">${T.map(([k,t,p])=>`<button class="tariff ${ST.plan.tariff===k?'on':''}" data-a="tariff" data-v="${k}"><b>${t}</b><span>${p}</span></button>`).join('')}</div><p class="pk-muted">Во всех тарифах одинаковое содержание.</p><div class="row g8 wrap"><button class="btn" data-a="payGo">Перейти к оплате</button><button class="chip ${ST.plan.auto?'on':''}" data-a="planT" data-v="auto">Автопродление: ${ST.plan.auto?'вкл':'выкл'}</button></div></section><section class="pk-card"><h3>Способ оплаты</h3><p class="pk-muted">Карта не привязана.</p></section><section class="pk-card"><h3>Следующий месяц</h3><p class="pk-muted">Новые буквы Л, Н, Р, чтение слогов и первых слов, новый семейный журнал.</p></section></div>`;};
 const acc=()=>{const A=ST.auth||{consents:{}}; const c=A.consents||{}; const fd=x=>x?new Date(x).toLocaleDateString('ru-RU'):'—';
  return `<div class="pk-grid"><section class="pk-card"><h3>Вход</h3><div class="li"><span>Имя</span><b>${esc(A.name||'—')}</b></div><div class="li"><span>Телефон или e-mail</span><b>${esc(A.contact||'—')}</b></div><div class="li"><span>Напоминания</span><button class="chip ${c.news?'on':''}" data-a="toggleNews">${c.news?'Включены':'Выключены'}</button></div><button class="btn ghost sm" data-a="logout" style="margin-top:auto">Выйти</button></section><section class="pk-card pk-span2"><h3>Данные</h3><p class="pk-muted">Отозвать согласие и удалить все данные ребёнка.</p><button class="btn danger sm" data-a="resetAll">${V.confirmReset?'Нажмите ещё раз для подтверждения':'Удалить данные и начать заново'}</button></section></div>`;};
 const f={plan:body.plan,child:body.child,pay,account:acc}[V.stab];
 return `<nav class="pk-sub">${STABS.map(([k,t])=>`<button class="${V.stab===k?'on':''}" data-a="stab" data-v="${k}">${t}</button>`).join('')}</nav>${f()}`;}
/* ---------- Окна ---------- */
function pkFamModal(){ if(V.famI==null) return ''; const s=ST.sessions[V.famI]; if(!s) return ''; const fc=familyCard(s);
 return `<div class="modal"><div class="mcard pk-modal"><div class="pk-ch"><span class="pk-over">Игра дома · ${fc.min} мин · после занятия ${human(s.date)}</span><button class="pk-x" data-a="famClose" aria-label="Закрыть">✕</button></div><h2>${fc.t}</h2><p class="pk-muted">Понадобится: ${fc.need}</p><ol class="ul">${fc.steps.map(x=>`<li>${x}</li>`).join('')}</ol><h4>Как получилось у ребёнка</h4>${famMarkHTML(V.famI,fc,'famSet')}<p class="pk-muted"><b>Что сделает платформа:</b> ${fc.next}</p><p class="pk-muted">«Не выполняли» — нормальный вариант. Монеты и маршрут от отметки не зависят.</p><button class="btn" data-a="famClose">Готово</button></div></div>`;}
function pkPopup(){ if(V.mode==='child'||ST.stage!=='home'||!V.popToday||V.tab!=='home') return ''; const nl=nextLesson(); if(nl.kind==='end') return ''; const [stt]=dayStatus(); if(stt!=='Ещё не начата'&&stt!=='Остановились посередине') return '';
 return `<div class="modal"><div class="mcard pk-modal pk-pop"><span class="pk-over">${human(today())}</span><h2>${stt==='Ещё не начата'?`${childName()}: сегодня занятие`:`${childName()} продолжит занятие`}</h2><div class="pk-topic"><span>Тема</span><b>${esc(topicText(nl))}</b></div><p class="pk-muted">До ${ST.settings.limit} минут. Все задания озвучены — ребёнок справится сам. Передайте ему планшет и включите детский режим.</p><div class="row g8 wrap"><button class="btn" data-a="popChild">${pkIcon.play} Включить детский режим</button><button class="btn ghost" data-a="popClose">Позже</button></div></div></div>`;}
Object.assign(HC,{stab(b){V.stab=b.dataset.v;},famOpen(){V.famI=ST.sessions.length-1;},famOpenI(b){V.famI=+b.dataset.v;},famClose(){V.famI=null;}});

function dayModal(){const i=V.dayModal; if(i==null) return ''; const P=program(),p=P[i]; if(!p) return ''; const sess=[...ST.sessions].reverse().find(x=>x.lid===p.id); const fc=sess?familyCard(sess):familyCard({...p});
 return `<div class="modal"><div class="mcard pk-modal"><div class="pk-ch"><span class="pk-over">Занятие ${i+1} из ${P.length}${sess?' · '+human(sess.date):''}</span><button class="pk-x" data-a="dayClose" aria-label="Закрыть">✕</button></div><h2>${esc(topicText(p))}</h2>${sess?`<div class="pk-res ${sess.passed?'s-ok':'s-wk'}" style="align-self:flex-start">${sess.score} из ${sess.total} без подсказок — ${sess.passed?'справился сам':'потренируемся ещё'}</div>`:i===Math.min(ST.pos,P.length)?'<span class="st st-blue" style="align-self:flex-start">Следующее занятие</span>':'<span class="st st-grey" style="align-self:flex-start">Впереди</span>'}<h4>Что делает ребёнок</h4><ol class="ul">${dayPlan(p).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${fc?`<h4>Игра дома</h4><p><b>${fc.t}</b> · ${fc.min} мин · понадобится: ${fc.need}</p>`:''}<button class="btn ghost" data-a="dayClose" style="align-self:flex-start">Закрыть</button></div></div>`;}

/* ---------- Помощь: короткие видео и гайды ---------- */
const PVIDEO=[['Как проходит занятие','1:30','Пять шагов миссии и что видит ребёнок'],['Как помочь дома за 3 минуты','1:00','Игра после занятия и отметки'],['Почему «с», а не «эс»','0:45','Звуковой метод простыми словами'],['Что показывает кабинет','1:00','Где смотреть успехи и что они значат']];
const PGUIDE=[
 ['Как устроено обучение',['Одно занятие в учебный день, до 8 минут (для 5 лет — до 5).','Новая буква → следующая буква с повтором прошлой → закрепление пары → чтение слогов.','Буква «освоена», когда ребёнок 5 из 6 раз справился сам — и подтвердил это в другой день.','Если трудно, платформа сама добавит повтор. Долгов и штрафов нет.']],
 ['Если ребёнок ошибается',['Ошибаться нормально — так учатся. Монеты от ошибок не зависят.','Не подсказывайте ответ: в проверке важен самостоятельный выбор.','Похвалите за старание: «Ты долго думал и попробовал ещё раз».','Если устал — закройте детский режим, занятие продолжится с того же места.']],
 ['Как называть буквы',['Называйте звуком: «с», «м» — не «эс», «эм».','Так ребёнку проще соединять звуки: с + а = са.','Тяните гласные: «ааарбуз», «уууутка».']],
 ['Экран и режим дня',['Лимит экрана считается сам. За минуту до конца герой предупреждает.','Игра дома после занятия в лимит не входит.','Лучшее время — когда ребёнок бодр: утром или после дневного отдыха.']],
 ['Монеты и подарки',['+5 монет за каждое завершённое занятие и +3 за «Игру дня» в выходной.','Ребёнок сам обменивает их на раскраску (20), фигурку (40) или игру.','Подарки для печати приходят во вкладку «Дома». Монеты не продаются за деньги.']],
];
function pkHelp(){return `<div class="pk-grid"><section class="pk-card pk-span3"><div class="pk-ch"><h3>Короткие видео для родителей</h3><span class="pk-muted">до 2 минут</span></div><div class="pk-videos">${PVIDEO.map(([t,d,s])=>`<div class="pk-video"><div class="pk-vthumb"><span class="pk-play">${pkIcon.play}</span><i>${d}</i></div><b>${t}</b><span class="pk-muted">${s}</span><span class="vo">здесь будет видео</span></div>`).join('')}</div></section>
 <section class="pk-card pk-span3"><div class="pk-ch"><h3>Короткие гайды</h3><span class="pk-muted">читать 1 минуту</span></div><div class="pk-guides">${PGUIDE.map(([t],i)=>`<button class="pk-guide" data-a="guideOpen" data-v="${i}"><b>${t}</b><span>${PGUIDE[i][1].length} совета →</span></button>`).join('')}</div></section></div>`;}
function pkGuideModal(){ if(V.guide==null) return ''; const [t,items]=PGUIDE[V.guide]; return `<div class="modal"><div class="mcard pk-modal"><div class="pk-ch"><span class="pk-over">Гайд для родителей</span><button class="pk-x" data-a="guideClose" aria-label="Закрыть">✕</button></div><h2>${t}</h2><ul class="pk-gl">${items.map(x=>`<li>${x}</li>`).join('')}</ul><button class="btn" data-a="guideClose" style="align-self:flex-start">Понятно</button></div></div>`;}
Object.assign(HC,{guideOpen(b){V.guide=+b.dataset.v;},guideClose(){V.guide=null;}});

function resultLines(s){ if(!s) return ''; const keys=[...new Set((s.check||[]).map(c=>c.skill))];
 const rows=keys.map(k=>{const [t,L]=k.split(':'); const o=s.check.filter(c=>c.skill===k&&c.ok).length,n=s.check.filter(c=>c.skill===k).length; const ok=o>=n-(n>2?1:0);
  const what=t==='snd'?`Слышит звук [${LET[L].snd}]`:t==='let'?`Узнаёт букву ${L}`:`Читает слоги с ${L}`; return `<div class="pk-rr"><span>${what}</span><b class="${ok?'g':'w'}">${ok?'сам':'ещё проверяем'}</b></div>`;}).join('');
 return rows+`<div class="pk-rr"><span>Произносит звук</span><b class="m">проверка голосом — скоро</b></div>`;}

/* ---------- Напоминания (push) ---------- */
function remCard(){const R=ST.plan; R.remTime=R.remTime||'18:00'; const perm=(typeof Notification!=='undefined')?Notification.permission:'unsupported';
 return `<section class="pk-card pk-span2"><div class="pk-ch"><h3>Напоминания о занятиях</h3><button class="chip ${R.reminders?'on':''}" data-a="planT" data-v="reminders">${R.reminders?'Включены':'Выключены'}</button></div>
 <p class="pk-muted">В учебный день пришлём уведомление: «${childName()}: сегодня занятие — 8 минут. Включите детский режим». Если занятие не начато к вечеру — одно мягкое повторное.</p>
 <div class="row g8 wrap">${['08:30','13:00','18:00','19:30'].map(t=>`<button class="chip ${R.remTime===t?'on':''}" data-a="remTime" data-v="${t}">${t}</button>`).join('')}</div>
 <div class="pk-push"><div class="pk-pi">${img('mark',28)}</div><div><b>Смекалята · сейчас</b><span>${childName()}: сегодня занятие «${esc(topicText(nextLesson()))}», 8 минут. Включите детский режим.</span></div></div>
 <div class="row g8 wrap"><button class="btn sm" data-a="remAsk">${perm==='granted'?'Уведомления разрешены ✓':'Разрешить уведомления в браузере'}</button><button class="btn ghost sm" data-a="remTest">Прислать пример</button></div>
 <p class="pk-muted">Уведомления приходят в браузер и в приложение.</p></section>`;}
Object.assign(HC,{remTime(b){ST.plan.remTime=b.dataset.v;},
 remAsk(){ if(typeof Notification==='undefined'){V.toast='Этот браузер не поддерживает уведомления'; return;} try{Notification.requestPermission().then(()=>render());}catch(e){V.toast='Браузер не дал запросить разрешение';}},
 remTest(){const body=`${ST.child.name||'Ребёнок'}: сегодня занятие, 8 минут. Включите детский режим.`; let ok=false; try{ if(typeof Notification!=='undefined'&&Notification.permission==='granted'){ new Notification('Смекалята',{body}); ok=true; } }catch(e){} if(!ok){ V.toast='🔔 '+body; setTimeout(()=>{V.toast='';render();},4000);} }});

/* ===== По сценарию «Лесная тропа: полный сценарий 3 дня» ===== */
/* --- Карта из презентации (2D): окно из 6 точек, «…», Лесной дом --- */
/* --- Лавка подарков: только то, что в сценарии --- */
SHOP.length=0; SHOP.push(
 {id:'color',sec:'gift',t:'Дополнительная раскраска',p:20,d:'Файл для печати придёт взрослому',ic:'<rect x="22" y="12" width="56" height="76" rx="6" fill="#fff" stroke="#101A36" stroke-width="3"/><text x="50" y="64" text-anchor="middle" font-family="Andika" font-size="40" fill="none" stroke="#0868F8" stroke-width="2.5">А</text>'},
 {id:'figure',sec:'gift',t:'Бумажная фигурка',p:40,d:'Распечатать и собрать вместе',ic:'<rect x="22" y="12" width="56" height="76" rx="6" fill="#fff" stroke="#101A36" stroke-width="3"/><circle cx="50" cy="40" r="14" fill="#F87818"/><rect x="38" y="54" width="24" height="20" rx="6" fill="#F87818"/><path d="M22 80h56" stroke="#101A36" stroke-dasharray="4 4"/>'},
 {id:'town',sec:'town',t:'Домик для городка',p:60,d:'Появится на твоей карте',ic:'<path d="M50 14L14 46h72z" fill="#F04E7E"/><rect x="24" y="46" width="52" height="40" fill="#FFD36D"/><rect x="42" y="58" width="16" height="28" fill="#7848D8"/>'});
function shopScreen(){const log=W().log.filter(l=>l.n>0).slice(-3);
 if(V.buy){const it=SHOP.find(i=>i.id===V.buy); const can=W().coins>=it.p;
  return kid({who:can?'tim4':'tim1',line:lastLine,content:`<div class="card row g40" style="padding:30px 50px">${svgI(it.ic,200)}<div class="col g16"><b class="vt" style="font-size:38px">${it.t}</b><div class="price big">${coinI(54)}<b>${it.p}</b></div>${can?`<div class="row g16"><button class="pill go" data-a="buyYes">${IC.ok}<span>Обменять</span></button><button class="pill" data-a="buyNo">${IC.undo}<span>Не сейчас</span></button></div>`:`<div class="coins-row">${[...Array(Math.min(it.p,20))].map((_,k)=>coinI(26).replace('#FFC93C',k<W().coins?'#FFC93C':'#DCE3F0')).join('')}</div><button class="pill" data-a="buyNo">${IC.undo}<span>Назад</span></button>`}</div></div>`});}
 return kid({who:'fox4',line:lastLine,content:`<div class="col g16" style="width:100%"><div class="row between"><h2 style="margin:0">Лавка подарков</h2><div class="cchip big">${coinI(40)}<b>${W().coins}</b></div></div><div class="shopg3">${SHOP.map(i=>{const o=i.sec==='town'&&owns(i.id); return `<button class="sitem ${o?'own':''}" data-a="${o?'kidHome':'buyAsk'}" data-v="${i.id}">${svgI(i.ic,140)}<small>${i.t}</small>${o?`<span class="own-b">${IC.ok}</span>`:`<span class="price">${coinI(30)}<b>${i.p}</b></span>`}</button>`;}).join('')}</div><div class="earn">${[2,1,0].map(k=>{const dk=addDays(today(),-k); const n=W().log.filter(l=>l.d===dk&&l.n>0).reduce((a,l)=>a+l.n,0); return `<span>${human(dk).split(',')[0]}: <b>+${n}</b></span>`;}).join('')}</div><p class="ksub" style="text-align:center">+5 монет за каждую миссию. Пока копим — основные задания и игры доступны без покупки.</p></div>`});}
HX.buyYes=function(){const it=SHOP.find(i=>i.id===V.buy); if(!it||W().coins<it.p) return; W().coins-=it.p; W().log.push({d:today(),n:-it.p,why:'Обмен: '+it.t});
 if(it.sec==='gift'){W().gifts.push({id:it.id,d:today()}); setLine('Подарок отправлен взрослому — он сможет его распечатать!');} else { if(!owns(it.id)) W().owned.push(it.id); setLine('Домик появился на твоей карте!');} V.buy=null;};
/* --- Моя книга (вместо «Мои работы») --- */
function bookPages(){const Ls=['А','У','О','М','С','Ы'].filter(L=>letterState(L)!=='none'||ST.sessions.some(s=>s.L===L)); const pcs=ST.cards2||[];
 return Ls.map(L=>({L,card:pcs.find(p=>p.place.endsWith(' '+L)||p.place.includes(' '+L+' ')),draw:W().album.filter(a=>a.L===L)}));}
function bookPageHTML(p,small){return `<div class="bpage ${small?'sm':''}"><div class="bp-l">${Lt(p.L,small?60:96,'#0868F8')}${Lt(LET[p.L].low,small?52:84,'#7848D8')}</div><div class="bp-r">${p.card?postcardSVG(p.card.place,p.card.pics).replace('width="640" height="300"','width="100%" height="auto"'):''}${p.draw.map(a=>`<img src="${a.img}" alt="Рисунок">`).join('')}${!p.card&&!p.draw.length?`<span class="ksub">Нарисуй букву ${p.L} в раскраске!</span>`:''}</div></div>`;}
function cardsScreen(){const pg=bookPages();
 return kid({who:'fox4',line:lastLine,content:`<div class="col g16" style="width:100%"><h2 style="margin:0">Моя книга</h2><div class="bookg">${pg.length?pg.map(p=>bookPageHTML(p,true)).join(''):'<p class="ksub">Страницы появятся после первой миссии.</p>'}</div></div>`});}
HX.openCards=function(){V.kscr='cards'; setLine('Это твоя книга: здесь буквы, которые ты узнал, открытки и рисунки.');};
/* --- Видео о букве: макет плеера по методике (60 секунд, 4 части) --- */
function videoChapters(vt){const sc=videoScenes(vt); if(vt==='letter'||vt==='snd1'||vt==='let1'){const L=V.run.M.lesson.L; const s4=sc.slice(0,4); s4[3]={...s4[3],say:s4[3].say+' А теперь скажи звук сам!'}; return s4.map((x,i)=>({...x,ts:['0:00','0:15','0:30','0:45'][i],t:[`${LET[L].snd.toUpperCase()}-${LET[L].snd}-${(story().items[L]||LET[L].words[0])}`,'Как говорим','Форма буквы',`${L} и ${LET[L].low}`][i]}));}
 return sc.map((x,i)=>({...x,ts:'0:'+String(i*15).padStart(2,'0')}));}
function videoScreen(s){const R=V.run,ch=videoChapters(s.vt),k=Math.min(R.st.sc||0,ch.length-1),play=R.st.play!==false&&!R.st.ended;
 return kid({who:'cat4',part:s.part,line:ch[k].say,next:'next',nextLabel:R.st.ended?'Попробую сам':'Пропустить',content:`<div class="vplayer"><div class="vp-top"><span class="vp-chip">Мини-видео · 1:00</span><span class="vo" style="color:#fff">здесь будет видео</span></div><div class="vp-scene">${ch[k].html}</div><div class="vp-bar">${ch.map((c,j)=>`<button class="vp-seg ${j<k?'done':j===k?'cur':''}" data-a="vSeek" data-v="${j}"><i><b style="${j===k?`animation-duration:${VSEC}s;animation-play-state:${play?'running':'paused'}`:''}"></b></i><span>${c.ts} · ${c.t}</span></button>`).join('')}</div><div class="vp-ctrl"><button data-a="vReplay" aria-label="Смотреть сначала">${IC.undo}</button><button class="vp-pp" data-a="vToggle" aria-label="${play?'Пауза':'Смотреть'}">${play?'<svg width="34" height="34" viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1" fill="#fff"/><rect x="14" y="5" width="4" height="14" rx="1" fill="#fff"/></svg>':'<svg width="34" height="34" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#fff"/></svg>'}</button><span class="vp-time">${ch[k].ts} / 1:00</span></div></div>`});}
const VSEC=4;
function vTick(){clearTimeout(window._vt); const R=V.run; if(!R) return; const s=R.M.steps[R.i]; if(s.kind!=='video'||R.st.play===false||R.st.ended) return;
 window._vt=setTimeout(()=>{const R2=V.run; if(!R2||R2!==R||R2.M.steps[R2.i]!==s||R2.st.play===false) return; const ch=videoChapters(s.vt); if((R2.st.sc||0)<ch.length-1){R2.st.sc=(R2.st.sc||0)+1; setLine(ch[R2.st.sc].say);} else {R2.st.ended=true; setLine('Почемурка: Теперь твоя очередь! Нажми «Попробую сам».');} render(); vTick();},VSEC*1000);}
Object.assign(HX,{vToggle(){const R=V.run; if(R.st.ended){R.st.ended=false;R.st.sc=0;R.st.play=true;} else R.st.play=R.st.play===false; },vReplay(){const R=V.run; R.st.sc=0; R.st.ended=false; R.st.play=true;},vSeek(b){const R=V.run; R.st.sc=+b.dataset.v; R.st.ended=false; R.st.play=true; setLine(videoChapters(R.M.steps[R.i].vt)[R.st.sc].say);}});
/* --- День отдыха, выбор игр, завершение игры --- */
function byeScreen(){const nd=nextSchoolDay(); return kid({who:'fox4',line:lastLine,content:`<div class="col center g22"><div class="restc">${img(mapInfo().hero,150)}</div><h1 class="ktitle" style="font-size:48px">До встречи!</h1><p class="ksub">${nd?'Следующая миссия — '+human(nd).toLowerCase():''}. Карта и монеты сохранены.</p></div>`});}
function nextSchoolDay(){let k=today(); for(let i=1;i<=7;i++){k=addDays(today(),i); if(isSchoolDay(k)) return k;} return null;}
function gameEndBarBase(){return `<div class="gend"><span>${mapInfo().heroName}: «Спасибо, что заглянул! В следующий учебный день продолжим путь${nextLesson().kind!=='end'?' — '+placeName(Math.min(ST.pos,program().length)).replace(/^./,c=>c.toLowerCase()):''}»</span><div class="row g12"><button class="pill go" data-a="openGames">${IC.ok}<span>Ещё игра</span></button><button class="pill" data-a="goBye">${IC.undo}<span>До встречи</span></button></div></div>`;}
Object.assign(HX,{goBye(){V.game=null; V.kscr='bye'; setLine('Пока-пока! Я буду ждать тебя на тропе.');},kidPlay(){V.kscr=null; H.openGames();}});
/* --- Книга ребёнка и план занятий для родителя --- */
const PTABS2=[['home','Сегодня'],['lessons','План занятий'],['skills','Карта знаний'],['family','Семейные игры'],['book','Книга ребёнка'],['settings','Настройки'],['help','Помощь']];
PTABS.length=0; PTABS.push(...PTABS2);
function pkBook(){const pg=bookPages(); return `<section class="pk-card"><div class="pk-ch"><h3>Электронная книга ребёнка</h3><button class="btn sm" data-a="printBook">Скачать PDF</button></div><p class="pk-muted">Страница появляется с каждой новой буквой: открытка из занятия и рисунки ребёнка. Печать — по желанию.</p><div class="pk-book">${pg.length?pg.map(p=>bookPageHTML(p,true)).join(''):'<p class="pk-muted">Первая страница появится после занятия.</p>'}</div></section>`;}
function pkLessons(){const P=program(),cur=Math.min(ST.pos,P.length); const up=[]; let k=today(), i=cur; if(sessionToday()) k=addDays(k,1); for(let g=0;g<30&&up.length<5&&i<P.length;g++){ if(isSchoolDay(k)){up.push({k,p:P[i]}); i++;} k=addDays(k,1);}
 const S=[...ST.sessions].map((s,i)=>({s,i})).reverse();
 return `<div class="pk-grid"><section class="pk-card"><div class="pk-ch"><h3>Ближайшие занятия</h3></div><ol class="pk-plan">${up.map((u,j)=>`<li class="${j===0&&!sessionToday()&&u.k===today()?'now':''}" data-a="dayOpen" data-v="${P.indexOf(u.p)}"><span class="pk-over">${u.k===today()?'Сегодня':human(u.k)}</span><b>${esc(topicText(u.p))}</b><small>${esc(placeName(P.indexOf(u.p)))}</small></li>`).join('')||'<p class="pk-muted">Все занятия месяца пройдены.</p>'}</ol><p class="pk-muted">Даты — по вашему расписанию. Если ребёнку трудно, платформа добавит повтор, и план сдвинется.</p></section>
 <section class="pk-card pk-span2"><div class="pk-ch"><h3>Прошедшие занятия</h3><span class="pk-num">${S.length}</span></div>${S.length?`<table class="pk-table pk-click"><thead><tr><th>Дата</th><th>Тема</th><th>Время</th><th>Результат</th><th>Игра дома</th></tr></thead><tbody>${S.map(({s,i})=>`<tr data-a="dayOpen" data-v="${Math.max(0,P.findIndex(p=>p.id===s.lid))}"><td>${human(s.date)}</td><td><b>${esc(topicText({kind:s.kind,L:s.L,L2:s.L2,prev:s.prev}))}</b></td><td>${Math.max(1,Math.round((s.sec||0)/60))} мин</td><td><span class="pk-res ${s.passed?'s-ok':'s-wk'}">${s.score} из ${s.total}</span></td><td>${ST.family[i]?esc(famMarkText(ST.family[i])):'<span class="pk-muted">—</span>'}</td></tr>`).join('')}</tbody></table>`:'<p class="pk-muted">Здесь появятся занятия ребёнка.</p>'}</section></div>`;}
/* семейная игра в день отдыха */
function restFamCard(){const Ls=['А','У','О','М','С','Ы'].filter(L=>letterState(L)!=='none').slice(-2); if(!Ls.length) return null; const [A,B]=Ls.length>1?Ls:[Ls[0],Ls[0]]; const a=LET[A].snd,b=LET[B].snd;
 return {t:'Лесные следы',min:'2–5',need:'лист бумаги и карандаш',steps:[`Нарисуйте тропинку с четырьмя остановками: ${A}, ${LET[B].low}, ${LET[A].low}, ${B}.`,`Произносите [${a}] или [${b}] — ребёнок показывает подходящую остановку.`,'Поменяйтесь ролями: ребёнок произносит звук, взрослый показывает букву.'],next:'По желанию: не начисляет монеты и не заменяет проверку. Не сыграли — ничего не теряется.'};}
function pkHome(){ if(isSchoolDay(today())||sessionToday()||ST.paused) return pkHomeSchool();
 const fc=restFamCard(); const g=(W().games[today()]||[]); const used=Math.round(usedSec()/60); const nd=nextSchoolDay(); const nl=nextLesson();
 return `<div class="pk-grid"><section class="pk-card pk-today"><div class="pk-tl"><span class="pk-over">${human(today())}</span><h2>Сегодня день отдыха</h2><p class="pk-muted">Обязательного занятия нет. ${ST.settings.free?'Если ребёнок захочет, он может поиграть на знакомых буквах — монеты за игры не начисляются.':'Свободные игры выключены в настройках.'}</p>${nl.kind!=='end'&&nd?`<div class="pk-topic"><span>Следующее занятие · ${human(nd)}</span><b>${esc(topicText(nl))}</b></div>`:''}</div><div class="pk-tr"><div class="pk-time"><span>Активность сегодня: <b>${used} мин</b></span><span class="pk-muted">${g.length?'Игры: '+g.map(x=>({mem:'Лесные пары',fork:'Звуковой лабиринт',color:'Раскраска',build:'Конструктор'}[x]||x)).join(', '):'Ребёнок сегодня не заходил'}</span></div>${ST.settings.free?`<button class="btn" data-a="toChild">${pkIcon.play} Открыть игры</button>`:''}</div></section>
 <section class="pk-card pk-fam"><div class="pk-ch"><h3>${pkIcon.home} Можно сыграть вместе</h3><span class="pk-num sm">${fc?fc.min:''} мин</span></div>${fc?`<b class="pk-ft">${fc.t}</b><p class="pk-muted">Понадобится: ${fc.need}</p><ol class="ul">${fc.steps.map(x=>`<li>${x}</li>`).join('')}</ol><p class="pk-muted">${fc.next}</p>`:'<p class="pk-muted">Появится после первого занятия.</p>'}</section>
 ${pkHomeSchool().replace(/^<div class="pk-grid">/,'').replace(/<section class="pk-card pk-today[\s\S]*?<\/section>/,'').replace(/<section class="pk-card pk-fam">[\s\S]*?<\/section>/,'')}`;}
Object.assign(HC,{printBook(){V.print='book';}});
/* --- Выходной: «Игра дня» как отдельная миссия (+3 монеты) --- */
const DAYPLAY=['card','mem','fork','done'];
function dayPlayDone(){return (W().games[today()]||[]).includes('day');}
function dayPlayScreen(){const D=V.dayplay, st=DAYPLAY[D.k], M=mapInfo();
 if(st==='card') return kid({who:'fox4',part:-1,line:lastLine,content:`<div class="mcardk"><div class="mcmap">${mapSVG({crop:Math.min(ST.pos,program().length),labels:false})}<div class="restbadge">${svgI('<circle cx="50" cy="50" r="40" fill="#FFD36D"/><path d="M50 22v6M50 72v6M22 50h6M72 50h6M31 31l4 4M65 65l4 4M31 69l4-4M65 35l4-4" stroke="#F87818" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="50" r="16" fill="#F87818"/>',64)}<div><b>Сегодня выходной</b><span>Игра дня: лесные пары и звуковой лабиринт</span></div></div></div><button class="bigstart" data-a="dayNext" aria-label="Играть">${ico('next',64)}<span>Играть</span></button></div>`});
 const got=D.coins||0;
 return kid({who:'fox4',part:-1,line:lastLine,content:`<div class="col center g22"><div class="card big" style="padding:30px 60px;text-align:center"><h2 style="margin:0 0 10px">Игра дня пройдена!</h2>${got?`<div class="price big" style="justify-content:center">+${coinI(54)}<b>${got}</b></div>`:'<p class="ksub">Монеты за игру дня уже получены сегодня.</p>'}</div><div class="row g16"><button class="pill go" data-a="openGames">${IC.ok}<span>Ещё поиграть</span></button><button class="pill" data-a="goBye">${IC.undo}<span>До встречи</span></button></div></div>`});}
Object.assign(HX,{
 startDay(){V.dayplay={k:0}; V.game=null; V.kscr=null; setLine(`Сегодня выходной — учиться не нужно! Но ${mapInfo().heroName} приготовил игру дня: лесные пары и звуковой лабиринт. За неё — 3 монеты. Играем?`);},
 dayNext(){const D=V.dayplay; if(!D) return; D.k++; V.game=null; const st=DAYPLAY[D.k];
  if(st==='mem'){memInit(); setLine('Игра 1 из 2. Открывай по две карточки и найди пары: большая и маленькая буква.');}
  else if(st==='fork'){HD.gFork(); setLine('Игра 2 из 2. '+lastLine);}
  else if(st==='done'){ if(!dayPlayDone()){ (W().games[today()]=W().games[today()]||[]).push('day'); D.coins=giveCoins(3,'Игра дня'); } else D.coins=0; setLine(D.coins?`Ура! Держи ${smk(D.coins)}. В следующий учебный день продолжим путь по тропе!`:'Молодец! Можно поиграть ещё.');}
 }});
/* в конце игры внутри «Игры дня» — кнопка «Дальше» */
function gameEndBar(){ if(V.dayplay&&DAYPLAY[V.dayplay.k]!=='done') return `<div class="gend"><span>Отлично! ${V.dayplay.k===1?'Осталась ещё одна игра.':'Последний шаг — забираем монеты!'}</span><button class="pill go" data-a="dayNext">${IC.ok}<span>Дальше</span></button></div>`; return gameEndBarBase();}

/* ===== Кабинет родителя v4: облегчённый — 4 вкладки, на главном только главное ===== */
PTABS.length=0; PTABS.push(['home','Сегодня'],['progress','Успехи'],['family','Семья'],['profile','Профиль']);
const PSUB=[['plan','Расписание и время'],['child','Ребёнок и история'],['pay','Подписка'],['help','Помощь'],['account','Аккаунт']];
function cabinet(){ dropStalePause(); const map={today:'home',skills:'progress',lessons:'progress',book:'progress',settings:'profile',help:'profile',method:'profile'}; if(map[V.tab]){ if(V.tab==='help'||V.tab==='method') V.stab='help'; V.tab=map[V.tab]; } if(!PTABS.some(t=>t[0]===V.tab)) V.tab='home';
 const fn={home:lnHome,progress:lnProgress,family:pkFamily,profile:lnProfile}[V.tab];
 return `<div class="pk ln"><header class="pk-head"><div class="pk-kid">${img('b_tim',42)}<div><b>${childName()}</b><span>${ST.child.age} лет</span></div></div>
 <nav class="pk-tabs" role="tablist">${PTABS.map(([k,t])=>`<button role="tab" class="${V.tab===k?'on':''}" data-a="tab" data-v="${k}">${t}</button>`).join('')}</nav>
 <button class="pk-child" data-a="toChild">${pkIcon.play}<span>Детский режим</span></button></header>
 <main class="pk-main">${fn()}</main></div>${dayModal()}${pkFamModal()}${pkGuideModal()}`;}
function lnNext(n){const P=program(); let k=today(), i=Math.min(ST.pos,P.length); if(sessionToday()||!isSchoolDay(k)) {} else i++; const out=[]; k=addDays(k,1); for(let g=0;g<30&&out.length<n&&i<P.length;g++){ if(isSchoolDay(k)){out.push({k,p:P[i],i}); i++;} k=addDays(k,1);} return out;}
function lnHome(){const P=program(),nl=nextLesson(),s=lastSession(),done=!!sessionToday(),school=isSchoolDay(today()); const over=usedSec()>=limitSec(); const lim=Math.round(limitSec()/60);
 const n=trialLeft(); const trial=n!==null&&n<=2?`<div class="ln-strip">${n>0?`Пробный доступ закончится через ${n} ${plural(n,'день','дня','дней')}.`:'Пробный доступ закончился.'} <button class="pk-link" data-a="goPay">Выбрать тариф</button></div>`:'';
 const next=lnNext(2); const nextCard=next.length?`<section class="pk-card"><div class="pk-ch"><span class="pk-over">Дальше по плану</span><button class="pk-link" data-a="tab" data-v="progress">Весь план →</button></div>${next.map(x=>`<div class="ln-row" data-a="dayOpen" data-v="${x.i}"><span>${DN[wd(x.k)]} · ${esc(topicText(x.p))}</span><span class="pk-muted">до ${ST.settings.limit} мин</span></div>`).join('')}</section>`:'';
 let main='';
 if(nl.kind==='end'&&!done) main=`<section class="pk-card ln-hero"><span class="pk-over">${human(today())}</span><h2>Первый месяц пройден!</h2><p class="pk-muted">Все буквы месяца — в «Успехах». Скоро откроются новые.</p></section>`;
 else if(done){const fc=familyCard(s); const m=ST.family[ST.sessions.length-1];
  main=`<section class="pk-card ln-hero done"><div class="pk-ch"><span class="pk-over">Сегодня · ${Math.max(1,Math.round((s.sec||0)/60))} мин</span><span class="st st-${s.passed?'green':'orange'}">${s.passed?'Справился сам':'Потренируемся ещё'}</span></div><h2>${esc(lnHeadline(s))}</h2><div class="ln-res">${resultLines(s)}</div><p class="pk-muted">💬 Спросите: «${s.kind==='cons'?`Назови слово на [${LET[s.L].snd}] и слово на [${LET[s.L2].snd}]`:s.kind==='read'?'Прочитай мне слог, который ты прочитал сегодня':`Какой звук ты узнал? Покажи букву ${s.L}`}». Похвалите за старание.</p></section>
  ${fc?`<section class="pk-card ln-fam"><span class="pk-over">Игра дома · ${fc.min} минут</span><h3>${fc.t}</h3><p class="pk-muted">${esc(fc.steps[0])}</p><div class="row g8 wrap"><button class="btn yel" data-a="famOpen">Открыть правила</button><button class="btn ghost" data-a="famOpen">${m?'Отмечено: '+esc(famMarkText(m)):'Как прошло?'}</button></div></section>`:''}`;}
 else if(over) main=`<section class="pk-card ln-hero"><span class="pk-over">${human(today())}</span><h2>Время у экрана на сегодня закончилось</h2><p class="pk-muted">${ST.paused?'Занятие сохранено — ребёнок продолжит с того же места.':'Продолжим в следующий учебный день.'}</p><button class="btn ghost" data-a="addMin" style="align-self:flex-start">Добавить 5 минут</button></section>`;
 else if(school||ST.paused) main=`<section class="pk-card ln-hero"><span class="pk-over">${human(today())}</span><h2>${ST.paused?`${childName()} начал занятие — продолжит с того же места`:`Сегодня занятие — до ${lim} минут`}</h2><p class="ln-topic">Тема: <b>${esc(topicText(nl))}</b>. Все задания озвучены — ${childName()} справится сам.</p><button class="btn big" data-a="toChild" style="align-self:flex-start">${pkIcon.play} Включить детский режим</button></section>`;
 else {const fc=restFamCard(); const g=W().games[today()]||[]; const nd=nextSchoolDay();
  main=`<section class="pk-card ln-hero"><span class="pk-over">${human(today())}</span><h2>Сегодня день отдыха</h2><p class="pk-muted">${g.length?'Сегодня ребёнок играл: '+g.map(x=>({mem:'лесные пары',fork:'звуковой лабиринт',color:'раскраска',build:'конструктор'}[x]||x)).join(', ')+'.':'Обязательного занятия нет. У ребёнка есть «Игра дня» — две игры на знакомых буквах, за неё +3 монеты.'} ${nd&&nl.kind!=='end'?`Следующее занятие — ${human(nd).toLowerCase()}: ${esc(topicText(nl).toLowerCase())}.`:''}</p>${ST.settings.free?`<button class="btn ghost" data-a="toChild" style="align-self:flex-start">${pkIcon.play} Открыть игры для ребёнка</button>`:''}</section>
  ${fc?`<section class="pk-card ln-fam"><span class="pk-over">Можно сыграть вместе · ${fc.min} минут</span><h3>${fc.t}</h3><ol class="ul">${fc.steps.map(x=>`<li>${x}</li>`).join('')}</ol><p class="pk-muted">По желанию — ничего не теряется, если не сыграли.</p></section>`:''}`; return `<div class="ln-col">${trial}${main}</div>`;}
 return `<div class="ln-col">${trial}${main}${done?'':nextCard}</div>`;}
function lnHeadline(s){ if(s.kind==='cons') return `${ST.child.name||'Ребёнок'} различает [${LET[s.L].snd}] и [${LET[s.L2].snd}]`; if(s.kind==='read') return `${ST.child.name||'Ребёнок'} читает слоги`; return `${ST.child.name||'Ребёнок'} познакомился со звуком [${LET[s.L].snd}] и буквой ${s.L}`;}
function lnProgress(){const Ls=['А','У','О','М','С','Ы']; const okN=Ls.filter(L=>letterState(L)==='confirmed').length, alN=Ls.filter(L=>letterState(L)==='prelim').length; const P=program(),cur=Math.min(ST.pos,P.length); const S=[...ST.sessions].reverse().slice(0,6); const pg=bookPages();
 return `<div class="ln-col">
 <section class="pk-card"><div class="pk-ch"><h3>Буквы месяца</h3><span class="pk-muted">${okN} умеет сам${alN?` · ${alN} получается`:''}</span></div><div class="pk-lets">${Ls.map(letterTile).join('')}</div><div class="pk-legend"><span><i class="s-ok"></i>умеет сам</span><span><i class="s-al"></i>получается — проверим в другой день</span><span><i class="s-nx"></i>впереди</span></div></section>
 <section class="pk-card"><div class="pk-ch"><h3>Занятия</h3><span class="pk-muted">${cur} из ${P.length}</span></div>${S.length?S.map(s=>`<div class="ln-row" data-a="dayOpen" data-v="${Math.max(0,P.findIndex(p=>p.id===s.lid))}"><span><span class="pk-muted">${human(s.date)}</span> · ${esc(topicText({kind:s.kind,L:s.L,L2:s.L2,prev:s.prev}))}</span><span class="pk-res ${s.passed?'s-ok':'s-wk'}">${s.score} из ${s.total}</span></div>`).join(''):'<p class="pk-muted">Здесь появятся занятия.</p>'}<details class="ln-more"><summary>Весь план месяца</summary><ol class="pk-steps">${P.map((p,i)=>`<li class="${i<cur?'s-ok':i===cur?'s-now':''}" data-a="dayOpen" data-v="${i}"><i>${i<cur?pkIcon.check:i+1}</i><span>${esc(topicText(p))}</span></li>`).join('')}</ol></details></section>
 <section class="pk-card"><div class="pk-ch"><h3>Книга ребёнка</h3>${pg.length?'<button class="pk-link" data-a="printBook">Скачать PDF</button>':''}</div>${pg.length?`<div class="pk-book">${pg.map(p=>bookPageHTML(p,true)).join('')}</div>`:'<p class="pk-muted">Страница появляется с каждой новой буквой.</p>'}</section></div>`;}
function lnProfile(){ if(!PSUB.some(t=>t[0]===V.stab)) V.stab='plan';
 const nav=`<nav class="pk-sub">${PSUB.map(([k,t])=>`<button class="${V.stab===k?'on':''}" data-a="stab" data-v="${k}">${t}</button>`).join('')}</nav>`;
 if(V.stab==='help') return nav+pkHelp();
 const keep=V.stab; if(V.stab==='plan'||V.stab==='child'||V.stab==='pay'||V.stab==='account'){ const html=pkSettings(); return nav+html.replace(/^<nav class="pk-sub">[\s\S]*?<\/nav>/,''); } return nav;}
function pkPopup(){return '';}

Object.assign(HC,{goPay(){V.tab='profile'; V.stab='pay';}});

/* ===== Кабинет родителя v5: боковое меню + «Сегодня» и план недели ===== */
const NAVI={home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="currentColor"/>',progress:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round"/>',family:'<path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="currentColor"/>',profile:'<circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4 21c1-4.5 4.5-7 8-7s7 2.5 8 7z" fill="currentColor"/>'};
function cabinet(){ dropStalePause(); const map={today:'home',skills:'progress',lessons:'progress',book:'progress',settings:'profile',help:'profile',method:'profile'}; if(map[V.tab]){ if(V.tab==='help'||V.tab==='method') V.stab='help'; V.tab=map[V.tab]; } if(!PTABS.some(t=>t[0]===V.tab)) V.tab='home';
 const fn={home:cxHome,progress:lnProgress,family:pkFamily,profile:lnProfile}[V.tab]; const title={home:'Сегодня',progress:'Успехи',family:'Семья',profile:'Профиль'}[V.tab];
 return `<div class="cx"><aside class="cx-nav"><div class="cx-kid">${img('b_tim',52)}<div><b>${childName()}</b><span>${ST.child.age} лет · ${esc(mapInfo().title)}</span></div></div>
 <nav class="cx-menu">${PTABS.map(([k,t])=>`<button class="${V.tab===k?'on':''}" data-a="tab" data-v="${k}"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">${NAVI[k]}</svg><span>${t}</span></button>`).join('')}</nav>
 <button class="cx-child" data-a="toChild">${pkIcon.play}<span>Детский режим</span></button></aside>
 <section class="cx-main"><h1 class="cx-title">${title}</h1>${fn()}</section></div>${dayModal()}${pkFamModal()}${pkGuideModal()}`;}
function cxWeek(){const P=program(); const rows=[]; const t=today(); const past=ST.sessions.slice(-2).map(s=>({k:s.date,txt:topicText({kind:s.kind,L:s.L,L2:s.L2,prev:s.prev}),st:'done',res:`${s.score} из ${s.total}`,i:Math.max(0,P.findIndex(p=>p.id===s.lid))}));
 rows.push(...past.filter(r=>r.k!==t)); const nl=nextLesson(); const done=sessionToday();
 if(done) rows.push({k:t,txt:topicText({kind:done.kind,L:done.L,L2:done.L2,prev:done.prev}),st:'done',res:`${done.score} из ${done.total}`,i:Math.max(0,P.findIndex(p=>p.id===done.lid))});
 else if(isSchoolDay(t)&&nl.kind!=='end') rows.push({k:t,txt:topicText(nl),st:'now',res:'сегодня',i:Math.max(0,P.findIndex(p=>p.id===nl.id))});
 else rows.push({k:t,txt:'День отдыха · игра дня',st:'rest',res:(W().games[t]||[]).includes('day')?'сыграл':'',i:null});
 lnNext(3).forEach(x=>rows.push({k:x.k,txt:topicText(x.p),st:'nx',res:'',i:x.i}));
 return `<section class="pk-card cx-week"><div class="pk-ch"><h3>План</h3><button class="pk-link" data-a="tab" data-v="progress">Весь →</button></div><ol>${rows.slice(-6).map(r=>`<li class="${r.st}" ${r.i!=null?`data-a="dayOpen" data-v="${r.i}"`:''}><i>${r.st==='done'?pkIcon.check:''}</i><div><span>${r.k===t?'Сегодня':human(r.k)}</span><b>${esc(r.txt)}</b></div><em>${r.res}</em></li>`).join('')}</ol></section>`;}
function cxLetters(){const Ls=['А','У','О','М','С','Ы']; return `<section class="pk-card"><div class="pk-ch"><h3>Буквы месяца</h3><button class="pk-link" data-a="tab" data-v="progress">Подробнее →</button></div><div class="cx-lets">${Ls.map(letterTile).join('')}</div></section>`;}
function cxHome(){const nl=nextLesson(),s=lastSession(),done=sessionToday(),school=isSchoolDay(today()); const over=usedSec()>=limitSec(); const lim=Math.round(limitSec()/60); const n=trialLeft();
 const trial=n!==null&&n<=2?`<div class="ln-strip">${n>0?`Пробный доступ закончится через ${n} ${plural(n,'день','дня','дней')}.`:'Пробный доступ закончился.'} <button class="pk-link" data-a="goPay">Выбрать тариф</button></div>`:'';
 const heroArt=(who)=>`<div class="cx-art">${img(who,170)}</div>`;
 let hero='', below='';
 if(done){const fc=familyCard(done); const m=ST.family[ST.sessions.indexOf(done)];
  hero=`<section style="--bg:url(${IMG.art_forest})" class="cx-hero done"><div class="cx-ht"><span class="pk-over">${human(today())} · занятие завершено</span><h2>${esc(lnHeadline(done))}</h2><div class="ln-res">${resultLines(done)}</div></div>${heroArt('b_fox')}</section>`;
  below=`${fc?`<section class="pk-card ln-fam"><span class="pk-over">Игра дома · ${fc.min} минут</span><h3>${fc.t}</h3><p class="pk-muted">${esc(fc.steps[0])}</p><div class="row g8 wrap" style="margin-top:auto"><button class="btn yel" data-a="famOpen">Открыть правила</button><button class="btn ghost" data-a="famOpen">${m?'Отмечено: '+esc(famMarkText(m)):'Как прошло?'}</button></div></section>`:''}<section class="pk-card"><span class="pk-over">Спросите ребёнка</span><p class="cx-q">«${done.kind==='cons'?`Назови слово на [${LET[done.L].snd}] и слово на [${LET[done.L2].snd}]`:done.kind==='read'?'Прочитай мне слог, который ты прочитал сегодня':`Какой звук ты узнал? Покажи букву ${done.L}`}»</p><p class="pk-muted">Похвалите за старание, а не за правильный ответ.</p></section>`;}
 else if(nl.kind==='end') hero=`<section style="--bg:url(${IMG.art_forest})" class="cx-hero"><div class="cx-ht"><span class="pk-over">${human(today())}</span><h2>Первый месяц пройден!</h2><p class="cx-topic">Скоро откроются новые буквы.</p></div>${heroArt('b_tim')}</section>`;
 else if(over) hero=`<section style="--bg:url(${IMG.art_forest})" class="cx-hero"><div class="cx-ht"><span class="pk-over">${human(today())}</span><h2>Время у экрана на сегодня закончилось</h2><p class="cx-topic">${ST.paused?'Занятие сохранено — ребёнок продолжит с того же места.':'Продолжим в следующий учебный день.'}</p><button class="btn ghost" data-a="addMin">Добавить 5 минут</button></div>${heroArt('b_cat')}</section>`;
 else if(school||ST.paused) hero=`<section style="--bg:url(${IMG.art_forest})" class="cx-hero"><div class="cx-ht"><span class="pk-over">${human(today())}</span><h2>${ST.paused?`${childName()} продолжит занятие с того же места`:`Сегодня занятие — до ${lim} минут`}</h2><p class="cx-topic">Тема: <b>${esc(topicText(nl))}</b><br>Все задания озвучены — ${childName()} справится сам.</p><button class="btn big" data-a="toChild">${pkIcon.play} Включить детский режим</button></div>${heroArt('b_fox')}</section>`;
 else {const fc=restFamCard(); const g=W().games[today()]||[]; const nd=nextSchoolDay();
  hero=`<section style="--bg:url(${IMG.art_forest})" class="cx-hero rest"><div class="cx-ht"><span class="pk-over">${human(today())}</span><h2>Сегодня выходной</h2><p class="cx-topic">${g.includes('day')?'Ребёнок уже сыграл в «Игру дня».':'Обязательного занятия нет. Для ребёнка есть «Игра дня» — две игры на знакомых буквах, +3 монеты.'}${nd&&nl.kind!=='end'?`<br>Следующее занятие — ${human(nd).toLowerCase()}.`:''}</p>${ST.settings.free?`<button class="btn" data-a="toChild">${pkIcon.play} Открыть игру дня</button>`:''}</div>${heroArt('b_cat')}</section>`;
  if(fc) below=`<section class="pk-card ln-fam cx-span"><span class="pk-over">Можно сыграть вместе · ${fc.min} минут</span><h3>${fc.t}</h3><ol class="ul">${fc.steps.map(x=>`<li>${x}</li>`).join('')}</ol><p class="pk-muted">По желанию — ничего не теряется, если не сыграли.</p></section>`;}
 if(!done&&!below&&s){const fc=familyCard(s); const m=ST.family[ST.sessions.length-1]; if(fc&&!m) below=`<section class="pk-card ln-fam cx-span"><span class="pk-over">Игра дома после прошлого занятия · ${fc.min} мин</span><h3>${fc.t}</h3><div class="row g8 wrap"><button class="btn yel" data-a="famOpen">Открыть правила</button><button class="btn ghost" data-a="famOpen">Как прошло?</button></div></section>`;}
 return `${trial}<div class="cx-grid"><div class="cx-l">${hero}<div class="cx-below">${below}</div></div><div class="cx-r">${cxWeek()}${cxLetters()}</div></div>`;}

/* ===== Кабинет родителя v6: сводка недели, неделя плитками, крупные карточки ===== */
const WD=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'];
function weekKeys(){const t=today(); const d=fromKey(t).getDay(); const mon=addDays(t,-((d+6)%7)); return [0,1,2,3,4,5,6].map(i=>addDays(mon,i));}
function lessonBadge(p){ if(!p) return {b:'',k:''}; if(p.kind==='end') return {b:'★',k:'финиш'};
 if(p.kind==='cons') return {b:`${p.L}·${p.L2}`,k:'различаем'}; if(p.kind==='read') return {b:p.L==='У'?'АУ':p.L==='О'?'УО':(p.L||''),k:'читаем слоги'};
 return {b:p.L||'',k:'новая буква'};}
function greetWord(){const h=new Date().getHours(); return h<12?'Доброе утро':h<18?'Добрый день':'Добрый вечер';}
function nameGen(){const n=childName(); if(/[ая]$/i.test(n)&&n.length>2) return n.slice(0,-1)+(/[гкхжчшщ]а$/i.test(n)?'и':n.endsWith('я')?'и':'ы'); if(/[бвгдзклмнпрстфхцжчшщ]$/i.test(n)) return n+'а'; return n;}
function cyStats(){const ks=weekKeys(); const ses=ST.sessions.filter(s=>s.complete!==false&&ks.includes(s.date)); const plan=ks.filter(k=>isSchoolDay(k)).length;
 const min=Math.round(ks.reduce((a,k)=>a+(ST.screen[k]||0),0)/60); const fam=ST.sessions.reduce((a,x,i)=>a+(ks.includes(x.date)&&ST.family[i]?1:0),0);
 const it=[['Занятий',`${ses.length}<small> из ${plan||4}</small>`,'#0868F8','#EEF4FF'],['Минут у экрана',`${min}`,'#1F7A45','#E9F8EF'],['Игр дома',`${fam}`,'#C2410C','#FFF1E6'],['Монеты',`${W().coins||0}`,'#A16207','#FFF7D6']];
 return `<section class="cy-stats"><div class="cy-sh"><h3>Эта неделя</h3><span>${human(ks[0]).replace(/^[^,]+,\s*/,'')} — ${human(ks[6]).replace(/^[^,]+,\s*/,'')}</span></div><div class="cy-sg">${it.map(([t,v,c,bg])=>`<div class="cy-st" style="--c:${c};--bg:${bg}"><b>${v}</b><span>${t}</span></div>`).join('')}</div></section>`;}
function cyWeek(){const t=today(); const ks=[0,1,2,3,4,5,6].map(i=>addDays(t,i)); const fut={}; lnNext(7).forEach(x=>fut[x.k]=x); const nl=nextLesson(); const P=program();
 const tiles=ks.map(k=>{const s=ST.sessions.find(x=>x.date===k&&x.complete!==false); let st,p,lab,i=null;
  if(s){st='done';p={kind:s.kind,L:s.L,L2:s.L2};lab=`${s.score} из ${s.total}`;i=Math.max(0,P.findIndex(q=>q.id===s.lid));}
  else if(k===t&&isSchoolDay(k)&&nl.kind!=='end'){st='now';p=nl;lab='сегодня';i=Math.max(0,P.findIndex(q=>q.id===nl.id));}
  else if(fut[k]){st='nx';p=fut[k].p;lab='по плану';i=fut[k].i;}
  else if(k<t&&isSchoolDay(k)){st='miss';lab='пропущено';}
  else {st='rest';lab=(W().games[k]||[]).includes('day')?'сыграл':'отдых';}
  const B=lessonBadge(p); const d=fromKey(k);
  return `<button class="cy-day ${st}${k===t?' today':''}" ${i!=null?`data-a="dayOpen" data-v="${i}"`:'disabled'}><span class="cy-dn">${k===t?'Сегодня':WD[d.getDay()]} <i>${d.getDate()}</i></span><span class="cy-db">${st==='rest'?'<svg class="cy-ri" width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="currentColor"/></svg>':st==='miss'?'—':esc(B.b)}${st==='done'?`<em>${pkIcon.check}</em>`:''}</span><span class="cy-dk">${st==='rest'?'игра дня':st==='miss'?'':B.k}</span><span class="cy-dl">${lab}</span></button>`;}).join('');
 return `<section class="cy-week"><div class="cy-sh"><h3>Ближайшие дни</h3><button class="pk-link" data-a="tab" data-v="progress">Пройденное →</button></div><div class="cy-days">${tiles}</div></section>`;}
function cyRes(s){const keys=[...new Set((s.check||[]).map(c=>c.skill))];
 return keys.map(k=>{const [ty,L]=k.split(':'); const o=s.check.filter(c=>c.skill===k&&c.ok).length,n=s.check.filter(c=>c.skill===k).length; const ok=o>=n-(n>2?1:0);
  const what=ty==='snd'?`Слышит звук [${LET[L].snd}]`:ty==='let'?`Узнаёт букву ${L}`:`Читает слоги с ${L}`;
  return `<div class="cy-chip ${ok?'g':'w'}"><i>${ok?pkIcon.check:'…'}</i><div><b>${what}</b><span>${ok?'справился сам':'ещё проверяем'}</span></div></div>`;}).join('');}
function cyLetters(){const Ls=['А','У','О','М','С','Ы']; return `<section class="pk-card cy-card"><div class="cy-sh"><h3>Буквы месяца</h3><button class="pk-link" data-a="tab" data-v="progress">Подробнее →</button></div><div class="cy-lets">${Ls.map(letterTile).join('')}</div><div class="cy-leg"><span class="g">умеет сам</span><span class="y">получается</span><span class="b">тренируем</span><span class="n">впереди</span></div></section>`;}
function cxHome(){const nl=nextLesson(),s=lastSession(),done=sessionToday(),school=isSchoolDay(today()); const over=usedSec()>=limitSec(); const lim=Math.round(limitSec()/60); const n=trialLeft();
 const trial=n!==null&&n<=2?`<div class="ln-strip">${n>0?`Пробный доступ закончится через ${n} ${plural(n,'день','дня','дней')}.`:'Пробный доступ закончился.'} <button class="pk-link" data-a="goPay">Выбрать тариф</button></div>`:'';
 const H=(cls,who,body)=>`<section class="cy-hero ${cls}" style="--bg:url(${IMG.art_forest})"><div class="cy-ht">${body}</div><div class="cy-art">${img(who,190)}</div></section>`;
 const over_=`<span class="cy-over">Сегодня · ${human(today())}</span>`;
 let hero, fam='', ask='';
 if(done){hero=H('done','b_fox',`${over_}<h2>${esc(lnHeadline(done))}</h2><div class="cy-chips">${cyRes(done)}</div><p class="cy-note">Произношение будем проверять голосом — функция скоро появится.</p>`);
  const fc=familyCard(done), m=ST.family[ST.sessions.indexOf(done)];
  if(fc) fam=`<section class="pk-card cy-card cy-fam"><span class="cy-over">Игра дома · ${fc.min} минуты</span><h3>${fc.t}</h3><p>${esc(fc.steps[0])}</p><button class="btn yel big" data-a="famOpen">${m?'Отмечено: '+esc(famMarkText(m)):'Открыть игру'}</button></section>`;
  ask=`<section class="pk-card cy-card cy-ask"><span class="cy-over">Спросите вечером</span><p class="cy-q">«${done.kind==='cons'?`Назови слово на [${LET[done.L].snd}] и слово на [${LET[done.L2].snd}]`:done.kind==='read'?'Прочитай мне слог, который ты прочитал сегодня':`Какой звук ты узнал? Покажи букву ${done.L}`}»</p><p class="pk-muted">Хвалите за старание, а не за правильный ответ.</p></section>`;}
 else if(nl.kind==='end') hero=H('','b_tim',`${over_}<h2>Первый месяц пройден!</h2><p class="cy-topic">Скоро откроются новые буквы.</p>`);
 else if(over) hero=H('','b_cat',`${over_}<h2>Время у экрана на сегодня закончилось</h2><p class="cy-topic">${ST.paused?'Занятие сохранено — ребёнок продолжит с того же места.':'Продолжим в следующий учебный день.'}</p><button class="btn ghost big" data-a="addMin">Добавить 5 минут</button>`);
 else if(school||ST.paused) hero=H('','b_fox',`${over_}<h2>${ST.paused?`${childName()} продолжит занятие с того же места`:`Сегодня занятие — до ${lim} минут`}</h2><p class="cy-topic">Тема: <b>${esc(topicText(nl))}</b>. Все задания озвучены — ребёнок справится сам.</p><button class="btn big" data-a="toChild">${pkIcon.play} Включить детский режим</button>`);
 else {const g=W().games[today()]||[]; const nd=nextSchoolDay();
  hero=H('rest','b_cat',`${over_}<h2>Сегодня выходной</h2><p class="cy-topic">${g.includes('day')?'Ребёнок уже сыграл в «Игру дня».':'Занятия нет. Для ребёнка есть «Игра дня» на знакомых буквах (+3 монеты).'}${nd&&nl.kind!=='end'?` Следующее занятие — ${human(nd).toLowerCase()}.`:''}</p>${ST.settings.free&&!g.includes('day')?`<button class="btn big" data-a="toChild">${pkIcon.play} Открыть игру дня</button>`:''}`);
  const fc=restFamCard(); if(fc) fam=`<section class="pk-card cy-card cy-fam"><span class="cy-over">Можно сыграть вместе · ${fc.min} минуты</span><h3>${fc.t}</h3><p>${esc(fc.steps[0])}</p><p class="pk-muted">По желанию — ничего не теряется, если не сыграли.</p></section>`;}
 if(!done&&!fam&&s){const fc=familyCard(s), m=ST.family[ST.sessions.length-1]; if(fc&&!m) fam=`<section class="pk-card cy-card cy-fam"><span class="cy-over">Игра дома после прошлого занятия · ${fc.min} минуты</span><h3>${fc.t}</h3><p>${esc(fc.steps[0])}</p><button class="btn yel big" data-a="famOpen">Открыть игру</button></section>`;}
 return `${trial}<div class="cy"><div class="cy-top">${hero}${cyStats()}</div>${cyWeek()}${fam||ask?`<div class="cy-row">${fam}${ask}</div>`:''}</div>`;}
/* заголовок главной — приветствие */
const _cabinetV5=cabinet;
cabinet=function(){let h=_cabinetV5(); if(V.tab==='home') h=h.replace('<h1 class="cx-title">Сегодня</h1>',`<div class="cy-greet"><h1 class="cx-title">${greetWord()}!</h1><p>Вот как дела у ${esc(nameGen())}</p></div>`); return h;};

/* ===== Кабинет v7: каждая информация — на одной странице; профиль одной колонкой ===== */
PSUB.splice(0,PSUB.length,['child','Ребёнок'],['plan','Расписание'],['pay','Подписка'],['help','Помощь'],['account','Аккаунт']);
const sw=(on,a,v)=>`<button class="sw ${on?'on':''}" data-a="${a}"${v?` data-v="${v}"`:''} aria-pressed="${on?'true':'false'}"><i></i></button>`;
const srow=(t,sub,ctrl,cls='')=>`<div class="sr ${cls}"><div class="sr-t"><b>${t}</b>${sub?`<span>${sub}</span>`:''}</div>${ctrl?`<div class="sr-c">${ctrl}</div>`:''}</div>`;
const sgroup=(t,body,cls='')=>`<section class="sg ${cls}">${t?`<h3>${t}</h3>`:''}${body}</section>`;
function storyArt(id){return `<div class="pf-art" style="--c:${STORIES[id].color}">${SCENES[id]()}<img src="${IMG[STORYHERO[id]]}" alt=""></div>`;}
function pfChild(){const id=ST.settings.story in STORIES?ST.settings.story:'forest', S=STORIES[id]; const ints=(ST.child.interests||[]);
 const pick=V.pickStory?`<div class="pf-pick">${Object.entries(STORIES).map(([k,s])=>`<button class="pf-opt ${k===id?'on':''}" data-a="setStory" data-v="${k}">${storyArt(k)}<span class="pf-th" style="color:${s.color}">${s.theme}</span><b>${s.title}</b><span class="pf-fit">${s.fits}</span>${k===id?'<em>Выбрана</em>':''}</button>`).join('')}</div>`:'';
 return `${sgroup('',`<div class="pf-kid">${img(STORYHERO[id],84)}<div class="pf-kn"><b>${esc(childName())}</b><span>Возраст</span>${chipRow('child.age',['5 лет','6 лет','7 лет'],false,[5,6,7])}</div></div>`)}
 ${sgroup('История',`<div class="pf-story">${storyArt(id)}<div class="pf-sd"><span class="pf-th" style="color:${S.color}">${S.theme}</span><b>${S.title}</b><p>${esc(S.short)}</p><button class="btn ghost" data-a="pickStory">${V.pickStory?'Оставить как есть':'Сменить историю'}</button></div></div>${pick}`)}
 ${ints.length?sgroup('Что любит',`<div class="pf-tags">${ints.map(x=>`<span>${esc(x)}</span>`).join('')}</div><p class="pf-note">Из анкеты при регистрации. По интересам подбираем картинки и слова в заданиях.</p>`):''}`;}
function pfPlan(){const R=ST.plan; R.remTime=R.remTime||'18:00'; const perm=(typeof Notification!=='undefined')?Notification.permission:'unsupported';
 return `${sgroup('Занятия',
  srow('Учебные дни','Рекомендуем 3–5 дней в неделю',chipRow('settings.days',DN,true,[0,1,2,3,4,5,6]),'col')+
  srow('Время у экрана в день','Если время закончится, занятие сохранится',chipRow('settings.limit',['5 минут','8 минут'],false,[5,8]))+
  srow('Игры в выходные','«Игра дня» на знакомых буквах, +3 монеты',sw(ST.settings.free,'freeT'))+
  srow('Пауза','Отпуск или болезнь: прогресс сохранится, повторы перенесутся',sw(R.pause,'planT','pause')))}
 ${sgroup('Напоминания',
  srow('Напоминать о занятии','В учебный день, одно сообщение',sw(R.reminders,'planT','reminders'))+
  (R.reminders?srow('Время','',`<div class="chips">${['08:30','13:00','18:00','19:30'].map(t=>`<button class="chip ${R.remTime===t?'on':''}" data-a="remTime" data-v="${t}">${t}</button>`).join('')}</div>`)+
  `<div class="pf-push"><div class="pk-pi">${img('mark',30)}</div><div><b>Смекалята · ${R.remTime}</b><span>${esc(childName())}: сегодня занятие «${esc(topicText(nextLesson()))}». Включите детский режим.</span></div></div>
  <div class="pf-btns"><button class="btn" data-a="remAsk">${perm==='granted'?'Уведомления разрешены ✓':'Разрешить уведомления'}</button><button class="btn ghost" data-a="remTest">Прислать пример</button></div>`:''))}
 ${isTest()?sgroup('Для демонстрации',`<div class="pf-btns"><button class="btn ghost" data-a="nextSchool">До учебного дня →</button><button class="btn ghost" data-a="resetTime">Обнулить время сегодня</button></div>`,'pf-demo'):''}`;}
function pfPay(){const n=trialLeft(); const T=[['month','1 месяц'],['q','3 месяца'],['year','12 месяцев']];
 const st=n!==null&&n>0?`Пробный доступ: осталось ${n} ${plural(n,'день','дня','дней')}`:ST.plan.tariff?'Подписка активна':'Пробный период закончился';
 return `${sgroup('Подписка',`<div class="pf-status ${ST.plan.tariff?'g':''}">${st}</div><div class="pf-tar">${T.map(([k,t])=>`<button class="pf-t ${ST.plan.tariff===k?'on':''}" data-a="tariff" data-v="${k}"><i></i><b>${t}</b><span>${PRICE[k]||''}</span></button>`).join('')}</div><p class="pf-note">Во всех тарифах одинаковое содержание.</p><div class="pf-btns"><button class="btn big" data-a="payGo">Перейти к оплате</button></div>`)}
 ${sgroup('',srow('Автопродление','Можно выключить в любой момент',sw(ST.plan.auto,'planT','auto'))+srow('Способ оплаты','Карта не привязана',''))}
 ${sgroup('В следующем месяце','<p class="pf-p">Новые буквы Л, Н, Р, чтение слогов и первых слов, новый семейный журнал.</p>')}`;}
const PRICE={month:'',q:'',year:''};
function pfAccount(){const A=ST.auth||{consents:{}}; const c=A.consents||{};
 return `${sgroup('Вход',srow('Имя','',`<span class="sr-v">${esc(A.name||'—')}</span>`)+srow('Телефон или e-mail','',`<span class="sr-v">${esc(A.contact||'—')}</span>`)+srow('Новости на почту','Новые истории и буквы, раз в месяц',sw(!!c.news,'toggleNews'))+`<div class="pf-btns"><button class="btn ghost" data-a="logout">Выйти из аккаунта</button></div>`)}
 ${sgroup('Данные',srow('Удалить данные ребёнка','Отзывает согласие и стирает прогресс без возможности восстановления',`<button class="btn danger" data-a="resetAll">${V.confirmReset?'Нажмите ещё раз':'Удалить'}</button>`))}`;}
function lnProfile(){ if(!PSUB.some(t=>t[0]===V.stab)) V.stab='child';
 const nav=`<nav class="pk-sub">${PSUB.map(([k,t])=>`<button class="${V.stab===k?'on':''}" data-a="stab" data-v="${k}">${t}</button>`).join('')}</nav>`;
 const f={child:pfChild,plan:pfPlan,pay:pfPay,help:pkHelp,account:pfAccount}[V.stab];
 return `<div class="pf">${nav}${f()}</div>`;}
function isTest(){return !!(ST.auth&&/smekalyata\.demo|^t$/.test(ST.auth.contact||''));}
Object.assign(HC,{pickStory(){V.pickStory=!V.pickStory;}, setStory(b){ST.settings.story=b.dataset.v; V.pickStory=false;}, freeT(){ST.settings.free=!ST.settings.free;}});

/* ---------- Успехи: буквы и пройденный путь (книга — в «Семье») ---------- */
function lnProgress(){const Ls=['А','У','О','М','С','Ы']; const okN=Ls.filter(L=>letterState(L)==='confirmed').length, alN=Ls.filter(L=>letterState(L)==='prelim').length; const P=program(),cur=Math.min(ST.pos,P.length); const S=[...ST.sessions].reverse();
 return `<div class="ln-col">
 <section class="pk-card"><div class="pk-ch"><h3>Буквы месяца</h3><span class="pk-muted">${okN} умеет сам${alN?` · ${alN} получается`:''}</span></div><div class="pk-lets">${Ls.map(letterTile).join('')}</div><div class="pk-legend"><span><i class="s-ok"></i>умеет сам</span><span><i class="s-al"></i>получается — проверим в другой день</span><span><i class="s-wk"></i>тренируем</span><span><i class="s-nx"></i>впереди</span></div></section>
 <section class="pk-card"><div class="pk-ch"><h3>Пройденные занятия</h3><span class="pk-muted">${cur} из ${P.length}</span></div>${S.length?S.map(s=>`<div class="ln-row" data-a="dayOpen" data-v="${Math.max(0,P.findIndex(p=>p.id===s.lid))}"><span><span class="pk-muted">${human(s.date)}</span> · ${esc(topicText({kind:s.kind,L:s.L,L2:s.L2,prev:s.prev}))}</span><span class="pk-res ${s.passed?'s-ok':'s-wk'}">${s.score} из ${s.total}</span></div>`).join(''):'<p class="pk-muted">Здесь появятся занятия.</p>'}<details class="ln-more"><summary>Весь план месяца</summary><ol class="pk-steps">${P.map((p,i)=>`<li class="${i<cur?'s-ok':i===cur?'s-now':''}" data-a="dayOpen" data-v="${i}"><i>${i<cur?pkIcon.check:i+1}</i><span>${esc(topicText(p))}</span></li>`).join('')}</ol></details></section></div>`;}

/* ---------- Семья: прошлые игры, журнал, подарки, книга и работы ---------- */
function pkFamily(){const t=today(); const rows=ST.sessions.map((s,i)=>({s,i,fc:familyCard(s),m:ST.family[i]})).filter(r=>r.fc&&r.s.date!==t).reverse().slice(0,6); const owned=[...new Set(W().gifts.map(x=>x.id))]; const pg=bookPages();
 const works=[...(ST.cards2||[]).slice(-4).map(p=>`<div>${postcardSVG(p.place,p.pics).replace('width="640" height="300"','width="100%" height="auto"')}</div>`),...W().album.slice(-4).map(a=>`<div><img src="${a.img}" alt="Рисунок"></div>`)];
 return `<div class="pk-grid">
 <section class="pk-card pk-span2"><div class="pk-ch"><h3>Прошлые игры дома</h3><span class="pk-muted">можно повторить в любой день</span></div>${rows.length?`<div class="pk-games">${rows.map(r=>`<button class="pk-game" data-a="famOpenI" data-v="${r.i}"><span class="pk-over">${human(r.s.date)}</span><b>${esc(r.fc.t)}</b><span class="pk-muted">${esc(topicText({kind:r.s.kind,L:r.s.L,L2:r.s.L2,prev:r.s.prev}))}</span>${r.m?`<span class="st st-green">${esc(famMarkText(r.m))}</span>`:'<span class="st st-grey">не отмечено</span>'}</button>`).join('')}</div>`:'<p class="pk-muted">Сегодняшняя игра — на странице «Сегодня». Здесь собираются игры прошлых дней.</p>'}</section>
 <section class="pk-card pk-span2"><div class="pk-ch"><h3>Книга и работы ребёнка</h3>${pg.length?'<button class="pk-link" data-a="printBook">Скачать книгу PDF</button>':''}</div>${pg.length?`<div class="pk-book">${pg.map(p=>bookPageHTML(p,true)).join('')}</div>`:''}${works.length?`<div class="pk-works">${works.join('')}</div>`:''}${!pg.length&&!works.length?'<p class="pk-muted">С каждой новой буквой появляется страница книги, а открытки и рисунки из занятий — здесь же.</p>':''}</section>
 <section class="pk-card"><div class="pk-ch"><h3>Журнал месяца</h3></div><p class="pk-muted">Что освоено, что повторяем, игра для всей семьи и страница для рисунка — на одном листе.</p><button class="btn sm" data-a="printJ" style="margin-top:auto">Открыть журнал</button></section>
 <section class="pk-card"><div class="pk-ch"><h3>Подарки от ребёнка</h3><span class="pk-num sm">${coinI(18)} ${W().coins}</span></div>${owned.length?owned.map(id=>{const it=SHOP.find(x=>x.id===id); return `<div class="li"><span>${it.t}</span><button class="pk-link" data-a="printG" data-v="${id}">Распечатать</button></div>`;}).join(''):'<p class="pk-muted">Ребёнок копит монеты и обменивает их в лавке на раскраску, фигурку героя или домик. Файл для печати появится здесь.</p>'}</section></div>`;}

/* ===== Экраны взрослого ===== */
const chipRow=(key,opts,multi,map)=>`<div class="chips">${opts.map((o,i)=>{const val=map?map[i]:o; const cur=key.split('.').reduce((a,k)=>a&&a[k],ST); const on=multi?(Array.isArray(cur)&&cur.includes(val)):cur===val; return `<button class="chip ${on?'on':''}" data-a="chip" data-k="${key}" data-v="${esc(JSON.stringify(val))}" data-m="${multi?1:0}">${o}</button>`;}).join('')}</div>`;
const card=(inner,cls='')=>`<section class="pc ${cls}">${inner}</section>`;
const lab=t=>`<span class="lab">${t}</span>`;
const pill=(t,c)=>`<span class="st st-${c}">${t}</span>`;
const STC={none:'grey',learning:'blue',helped:'amber',prelim:'green',confirmed:'teal',repeat:'orange'};
function storyCards(){return `<div class="stories2">${Object.entries(STORIES).map(([id,S])=>`<button class="st2 ${ST.settings.story===id?'on':''}" data-a="setStory" data-v="${id}" style="--c:${S.color}"><div class="st2-art">${SCENES[id]()}<img src="${IMG[STORYHERO[id]]}" alt="" class="st2-hero">${ST.settings.story===id?'<span class="st2-ok">✓ Выбрано</span>':''}</div><div class="st2-body"><span class="st2-theme">${S.theme}</span><b>${S.title}</b><p>${S.what}</p><span class="st2-fit">Подойдёт, если ${S.fits.toLowerCase()}</span></div></button>`).join('')}</div>`;}
function parentScreen(){
 if(ST.stage==='welcome') return landing();
 if(ST.stage==='auth') return authScreen();
 if(ST.stage==='pform') return pform();
 if(ST.stage==='presult') return presult();
 return cabinet();
}
const DEMO=[
 {t:'Вход и повтор',d:'Тим встречает и вспоминает прошлое занятие. Разминка: хлопаем, сколько частей в слове.',h:()=>`<div class="dm-row">${pic('аист',150)}<div class="dm-col"><b class="dm-big">а-ист</b><div class="dm-claps"><span>1</span><span class="on">2</span><span>3</span></div></div></div>`,w:'tim1',s:'Хлопни, сколько частей: а-ист'},
 {t:'Объяснение',d:'Почемурка показывает новый звук и букву: как произносим и на что похожа буква.',h:()=>`<div class="dm-row"><span class="dm-let">А</span><span class="dm-let v">а</span><b class="dm-cap">Шалаш с перекладиной — это А</b></div>`,w:'cat4',s:'Большая А и маленькая а — одна буква'},
 {t:'Тренировка',d:'Задания с подсказками. Ошибся — герой поддержит и объяснит, ничего страшного.',h:()=>`<div class="dm-row">${['арбуз','шар','автобус'].map((x,i)=>`<span class="dm-tile ${i!==1?'ok':''}">${pic(x,96)}</span>`).join('')}</div>`,w:'boy5',s:'Найди всех, кто начинается со звука [а]'},
 {t:'Применение',d:'Знание помогает в истории: правильная буква будит жителя леса.',h:()=>`<div class="dm-row"><div class="dm-house">${pic('аист',120)}<span>А</span></div><b class="dm-say">Ааа! Спасибо!</b></div>`,w:'tim4',s:'Аист снова говорит!'},
 {t:'Проверка',d:'Новые задания без подсказок. Букву засчитываем, только если ребёнок справился сам.',h:()=>`<div class="dm-col c"><div class="dm-dots">${[1,1,1,1,1,0].map(x=>`<i class="${x?'on':''}"></i>`).join('')}</div><b class="dm-big">5 из 6 — сам!</b></div>`,w:'tim6',s:'Получилось!'},
 {t:'Родителю',d:'Отчёт: что получилось и что повторим. И игра дома на 3 минуты на тот же звук.',h:()=>`<div class="dm-rep"><b>Звук [а] и буква А</b><div><span>Слышит [а]</span><em>3 из 3</em></div><div><span>Узнаёт А</span><em class="a">2 из 3</em></div><p>Игра дома: найдите 3 предмета на [а]</p></div>`,w:'tim1',s:'Позови взрослого — у нас для вас игра'}];
function demoInner(i){const d=DEMO[i]; return `<div class="dm-scr">${d.h()}</div><div class="dm-bot">${emo(d.w,64)}<span>${d.s}</span></div>`;}
function landing(){
 const tiles=['Ш','А','О'].map((l,i)=>`<span class="mt ${i===1?'good':''}">${l}</span>`).join('');
 const di=V.demoI||0;
 return `<div class="land"><section class="hcard"><div class="hc-copy"><span class="lh-kick">Обучение чтению · 5–7 лет</span><h1>Научим ребёнка читать — с нуля и в его темпе</h1><p>Короткие занятия с героями — 8 минут в день. Вы видите результат и играете вместе дома.</p>
 <div class="row g16 wrap"><button class="btn big" data-a="toForm">${ST.auth&&ST.auth.loggedIn?(ST.stageSaved==="home"||ST.sessions.length?"Перейти в кабинет":"Продолжить анкету"):"Получить доступ на 5 дней"}</button></div>${ST.auth&&ST.auth.loggedIn?"":``}</div>
 <div class="hc-art" aria-hidden="true"><div class="tab"><div class="tab-scr"><div class="ts-top"><i class="on"></i><i class="on"></i><i class="cur"></i><i></i><i></i></div><b class="ts-q">Где буква А?</b><div class="ts-t">${tiles}</div><div class="ts-b">${emo('tim4',46)}<span>Верно! Это А — шалаш с перекладиной</span></div></div></div>
 <div class="note n1"><b>Сегодня</b><span>Звук [а] и буква А</span></div><div class="note n2"><b>Сам: 5 из 6</b><span>Повторим через день</span></div></div></section>
 <section class="advb">${[['next','Не нужно выбирать уроки','Платформа сама решает, что дать завтра, — по тому, что у ребёнка получилось сегодня.','#EEF3FF'],['hint','Видно, что ребёнок умеет сам','Не звёздочки за прохождение, а честный отчёт: что сделал без подсказки и что повторим.','#E9F7EF'],['home','Учёба продолжается дома','После занятия — короткая игра на 3 минуты с тем же звуком. Подойдут любые предметы, которые есть дома.','#FFF4E5']].map(a=>`<div class="advc" style="background:${a[3]}"><span class="advi">${ico(a[0],40)}</span><b>${a[1]}</b><p>${a[2]}</p></div>`).join('')}</section>
 <section class="lsec" id="demo"><h2>Как проходит занятие</h2><p class="lsub">Одна миссия в учебный день, 8 минут. Нажмите ▶ — покажем по шагам.</p>
 <div class="demob"><div class="dplayer"><div id="dmv" class="dmv">${demoInner(di)}</div><button class="dplay" data-a="demoPlay" aria-label="${V.demoOn?'Пауза':'Смотреть'}">${V.demoOn?'❚❚':'▶'}</button><div class="dprog"><div id="dmp" style="width:${(di+1)/DEMO.length*100}%"></div></div></div>
 <div class="dsteps">${DEMO.map((d,i)=>`<button class="dstep ${i===di?'on':''}" data-a="demoGo" data-v="${i}"><span>${i+1}</span><div><b>${d.t}</b><em>${d.d}</em></div></button>`).join('')}</div></div></section>
 <section class="lsec" id="stories"><h2>Истории на выбор</h2><p class="lsub">Учим одному и тому же — меняется только сюжет. Историю выбирает родитель.</p>
 <div class="sbright">${Object.entries(STORIES).map(([id,S])=>`<div class="sb" style="--c:${S.color}"><div class="sb-art">${SCENES[id]()}<img src="${IMG[STORYHERO[id]]}" alt="" class="st2-hero"></div><span class="sbt">${S.theme}</span><h3>${S.title}</h3><p>${S.short}</p></div>`).join('')}</div></section></div>`;}
const FSTEPS=['О ребёнке','Что уже умеет','Речь, слух и зрение','Внимание и характер','Интересы и опыт','Как будем заниматься','История'];
function q(title,body,hint=''){return card(`<b class="qt">${title}</b>${hint?`<p class="muted">${hint}</p>`:''}${body}`);}
function pform(){const c=ST.child,s=ST.fstep||0; const days=ST.settings.days.length;
 const head=`<div class="fhead"><span class="lab">Шаг 2 из 3 · Анкета · ${s+1} из ${FSTEPS.length}</span><h1>${FSTEPS[s]}</h1><div class="fprog">${FSTEPS.map((t,i)=>`<span class="${i<s?'done':i===s?'cur':''}"></span>`).join('')}</div></div>`;
 let body='';
 if(s===0) body=q('Как зовут ребёнка',`<input id="cname" value="${esc(c.name)}" placeholder="Например, Вова" autocomplete="off">`,'Герои будут обращаться к ребёнку по имени.')
  +q('Сколько ребёнку лет',chipRow('child.age',['5 лет','6 лет','7 лет'],false,[5,6,7])+`<label class="fl inl"><span>и месяцев</span><select data-k="child.months">${[...Array(12)].map((_,i)=>`<option value="${i}" ${c.months===i?'selected':''}>${i}</option>`).join('')}</select></label>`,'От возраста зависят время у экрана и темп новых букв.')
  +q('Ходит ли ребёнок в детский сад или на подготовку к школе',chipRow('child.kg',['Детский сад','Подготовка к школе','Нет'],false))
  +q('Кто чаще будет заниматься с ребёнком',chipRow('child.who',['Мама','Папа','Бабушка или дедушка','Няня','Ребёнок сам, взрослый рядом'],false),'Карточки семейных игр будем писать для этого взрослого.');
 if(s===1) body=q('Знает ли ребёнок буквы',chipRow('child.letters',['Нет','Несколько','Большинство','Все'],false),'Это предварительный ответ — точнее покажет игра с Тимом.')
  +q('Как ребёнок называет букву С',chipRow('child.naming',['Коротко: «с»','Как в алфавите: «эс»','Не знаю'],false),'Если «эс», ребёнок потом читает «эс-а» вместо «са». Тогда в первом занятии покажем, что в слове буква звучит коротко.')
  +q('Читает ли ребёнок',chipRow('child.reads',['Нет','Слоги','Слова','Предложения','Короткие тексты'],false))
  +q('Может ли ребёнок назвать первый звук в слове «аист»',chipRow('child.firstSnd',['Да','Иногда','Нет','Не проверяли'],false),'Это основа звукового метода. Если нет — начнём с игр на слух.')
  +q('Узнаёт ли своё имя, написанное буквами',chipRow('child.nameRead',['Да','Нет','Не знаю'],false));
 if(s===2) body=q('Какие звуки ребёнок произносит неправильно',chipRow('child.sounds',['Р','Л','Ш','Ж','С','З','Ц','Ч','Щ','Все правильно','Не знаю'],true),'Можно выбрать несколько.')
  +q('Занимался ли ребёнок с логопедом',chipRow('child.logoped',['Нет','Занимался, всё исправили','Занимается сейчас'],false))
  +q('Есть ли заключение специалиста (по желанию)',chipRow('child.concl',['Нет','ЗРР','ОНР','ФФНР','Другое'],false),'Нужно, чтобы не перегружать ребёнка. Данные видите только вы.')
  +q('Хорошо ли ребёнок слышит',chipRow('child.hearing',['Да','Есть нарушения слуха','Не знаю'],false),'При нарушениях слуха все реплики героев будут дублироваться текстом.')
  +q('Проверяли ли зрение',chipRow('child.vision',['Да, всё в порядке','Носит очки','Не проверяли'],false),'При сниженном зрении увеличим буквы в заданиях.');
 if(s===3) body=q('Сколько минут ребёнок может заниматься одним делом',chipRow('child.att',['До 3 минут','3–5 минут','5–10 минут','Больше 10 минут'],false),'Подберём длину занятия: при коротком внимании миссия делится на несколько входов.')
  +q('Как ребёнок реагирует на ошибки',chipRow('child.err',['Спокойно, пробует ещё','Расстраивается','Бросает занятие'],false),'Если расстраивается — герой чаще подбадривает, подсказка появляется раньше.')
  +q('Какая рука ведущая',chipRow('child.hand',['Правая','Левая','Пока не определилась'],false),'Для обведения букв: подскажем удобное положение.')
  +q('Как ребёнок держит карандаш',chipRow('child.pencil',['Уверенно','С трудом','Пока не держит'],false))
  +q('Когда ребёнок внимательнее всего',chipRow('child.time',['Утром','Днём','Вечером','По-разному'],false),'В это время пришлём напоминание о занятии.');
 if(s===4) body=q('Что ребёнку интересно',chipRow('child.interests',['Животные','Природа','Транспорт','Сказки','Конструкторы','Творчество','Динозавры','Море'],true),'Подберём историю: по ней ребёнок пройдёт весь месяц.')
  +q('Занимались ли раньше чтением',chipRow('child.prior',['Нет','Азбука или букварь','Кубики Зайцева','Приложения','Курсы или кружок'],true),'Если учили по складам (кубики Зайцева), мягко переведём на звуковой метод — без путаницы.')
  +q('Как ребёнок относится к занятиям',chipRow('child.attitude',['С интересом','Быстро теряет интерес','Отказывается'],false))
  +q('На каких языках говорят дома',chipRow('child.lang',['Только на русском','На русском и другом языке','В основном на другом языке'],false),'При двуязычии добавим больше примеров на слух.');
 if(s===5) body=q('На каком устройстве будут занятия',chipRow('child.device',['Компьютер','Ноутбук','Планшет','Телефон'],false),'Для занятий рекомендуем планшет, ноутбук или компьютер.')
  +q('Есть ли микрофон',chipRow('child.mic',['Есть','Нет','Не знаю'],false),'Без микрофона чтение вслух отмечаете вы — это 3 секунды.')
  +q('Сколько раз в неделю готовы играть с ребёнком дома по 3–5 минут',chipRow('child.fam',['Пока не готовы','1–2 раза','3 раза'],false),'Можно и без этого: платформа учит сама.')
  +q('Что для вас важнее всего',chipRow('child.priority',['Подготовка к школе','Интерес к книгам','Уверенность ребёнка','Понимать, как помочь'],true),'Можно выбрать несколько — от этого зависят формулировки отчётов.')
  +q('В какие дни заниматься',chipRow('settings.days',DN,true,[0,1,2,3,4,5,6])+`<p class="muted">Выбрано: <b>${days}</b>. Рекомендуем 3–5 дней, одна миссия в день до ${ST.settings.limit} минут.</p>`)
  +q('Можно ли играть в свободные дни',chipRow('settings.free',['Да, игры на знакомых буквах','Нет, только учебные дни'],false,[true,false]));
 if(s===6) body=q('В какой истории ребёнок будет учиться',storyCards(),'Учим одному и тому же — меняется только сюжет. Историю можно сменить в настройках, прогресс сохранится.');
 const bad = s===5&&(days<3||days>5);
 return `<div class="narrow">${head}${body}<div class="row between fnav">${s?`<button class="btn ghost" data-a="fBack">Назад</button>`:'<span></span>'}<button class="btn big" data-a="${s<6?'fNext':'formDone'}" ${bad?'disabled':''}>${s<6?'Дальше':'Дальше: игра с Тимом'}</button></div>${bad?'<p class="muted warnt">Выберите от 3 до 5 учебных дней.</p>':''}</div>`;}
function recs(){const c=ST.child,r=[];
 if(c.att==='До 3 минут'||c.attitude==='Быстро теряет интерес') r.push(['Длина занятия','Внимание пока короткое: миссия до 5 минут, при усталости сохраняем шаг и продолжаем в следующий вход.']);
 if(c.err&&c.err!=='Спокойно, пробует ещё') r.push(['Ошибки','Герой чаще подбадривает, подсказка появляется после первой ошибки. Монеты от ошибок не зависят.']);
 if(c.hand==='Левая') r.push(['Левша','В обведении образец показываем без зеркального смещения, пальчик ведёт сверху вниз.']);
 if((c.prior||[]).includes('Кубики Зайцева')) r.push(['Прошлый опыт','Ребёнок знаком со складами. Покажем, что буква — это звук, и будем соединять звуки, а не заучивать склады.']);
 if(c.lang&&c.lang!=='Только на русском') r.push(['Двуязычие','Добавим больше примеров на слух и медленное произношение звуков.']);
 if(c.concl&&c.concl!=='Нет') r.push(['Заключение специалиста','Учтём: больше игр на слух, медленный темп. Рекомендуем показать отчёты логопеду.']);
 if(c.vision==='Носит очки') r.push(['Зрение','Буквы в заданиях будут крупнее.']);
 if(c.firstSnd==='Нет') r.push(['Слух на звуки','Первые занятия — больше игр «услышь первый звук», буквы вводим после.']); const bad=(c.sounds||[]).filter(x=>x.length===1);
 if(bad.length>=3||c.logoped==='Занимается сейчас') r.push(['Логопед','Отмечено несколько звуков'+(c.logoped==='Занимается сейчас'?' и занятия с логопедом':'')+'. Рекомендуем консультацию специалиста. Платформа будет учитывать произношение при чтении вслух.']);
 if(c.hearing==='Есть нарушения слуха') r.push(['Слух','Все реплики героев будут дублироваться текстом, громкость — выше обычной.']);
 if(c.naming==='Как в алфавите: «эс»') r.push(['Как звучат буквы','Ребёнок называет буквы как в алфавите («эс»). В первом занятии покажем, что в слове буква звучит коротко: «са», а не «эс-а».']);
 if(c.device==='Телефон') r.push(['Устройство','Для занятий лучше планшет или компьютер: на телефоне мелкие задания.']);
 if(c.mic==='Нет') r.push(['Микрофон','Чтение вслух будете отмечать вы: «сам», «с помощью» или «не получилось».']);
 if(c.fam==='Пока не готовы') r.push(['Игры дома','Будем предлагать игру дома не чаще раза в неделю — без неё обучение тоже идёт.']);
 return r;}
function presult(){const e=ST.entry||{known:[],snd:0}; const nl=nextLesson(); const S=story(); const g2=e.known.length>=5||e.read==='sam';
 return `<div class="narrow"><span class="lab">Шаг 3 из 3 · План</span><h1>${esc(ST.child.name||'Ребёнок')} готов начать</h1><p class="muted">По анкете и игре с Тимом</p>
 ${card(lab('Что увидели')+`<div class="li"><span>Понимает задания на слух</span>${pill(e.instr?'сам':'с помощью',e.instr?'green':'amber')}</div><div class="li"><span>Слышит первый звук в слове</span>${pill(e.snd+' из 2',e.snd===2?'green':'amber')}</div><div class="li"><span>Знакомые буквы из первых шести</span>${pill(e.known.length?e.known.join(', '):'пока нет','grey')}</div>${e.read?`<div class="li"><span>Чтение слога МА</span>${pill({sam:'читает',help:'с помощью',no:'не читает'}[e.read],e.read==='sam'?'green':'grey')}</div>`:''}`)}
 ${recs().length?card(lab('Учли из анкеты')+recs().map(([h,t])=>`<div class="rec"><b>${h}</b><span>${t}</span></div>`).join(''),'yel'):''}
 ${g2?card(`<b>Ребёнок уже знает многие буквы.</b><p class="muted">Его точка старта по методике — этап 3 «Читаю слоги». В этой версии открыта программа для тех, кто не знает букв: знакомые буквы платформа не будет объяснять заново, а сразу проверит и перейдёт к слогам.</p>`,'note'):''}
 ${card(lab('Начинаем')+`<h3>Этап 1 · Слышу звуки и знакомлюсь с буквами</h3><p class="muted">Звуковой метод: сначала звук, потом буква, потом соединяем звуки в слоги. Слоги начнём после первых букв — не ждём весь алфавит.</p>`,'blue')}
 ${card(lab('План первого месяца')+`<div class="lrow">${['А','У','О','М','С','Ы'].map(L=>`<span class="lbox ${e.known.includes(L)?'k':''}">${L}</span>`).join('')}</div><p class="muted">6 букв и первые слоги: АУ, МА, МО, СА, СО, СУ; первые слова: ОСА, СОМ, УСЫ. ${e.known.length?'Знакомые буквы ('+e.known.join(', ')+') — сразу проверка, без объяснения.':''}</p><div class="li"><span>Первое занятие</span><b>${esc(lessonTitle(nl))}</b></div><div class="li"><span>История</span><b>${S.title}</b></div><div class="li"><span>Дни</span><b>${ST.settings.days.map(d=>DN[d]).join(', ')}</b></div>`)}
 ${card(lab('Ваша роль · видео на 1 минуту')+`<ul class="ul"><li>Называйте звуки, а не буквы: [с], а не «эс».</li><li>Во время проверки не подсказывайте — даже взглядом.</li><li>Когда ребёнок читает вслух, отметьте: «сам», «с помощью» или «не получилось».</li><li>Ошибка — это нормально: «Давай попробуем ещё раз».</li></ul><button class="btn ghost" data-a="sayRules">▶ Видео для родителя (скоро)</button>`)}
 <button class="btn big" data-a="planOk">Подтвердить план и передать ребёнку</button></div>`;}
function trialLeft(){const A=ST.auth; if(!A||!A.trialStart) return null; const d=Math.round((fromKey(today())-fromKey(A.trialStart))/864e5); return Math.max(0,5-d);}
function trialCard(){const n=trialLeft(); if(n===null) return ''; return card(n>0?`${lab('Пробный доступ')}<div class="li"><span>Осталось дней</span>${pill(n+' из 5',n>1?'blue':'amber')}</div><p class="muted">Все занятия, отчёты и игры дома открыты. Условия подписки покажем перед окончанием пробного периода.</p>`:`${lab('Пробный доступ закончился')}<p>Чтобы продолжить занятия, оформите подписку.</p><p class="muted">Оплата появится в рабочей версии. Сейчас занятия остаются открытыми для показа.</p>`, n>0?'blue':'yel');}
function lastSession(){return ST.sessions[ST.sessions.length-1];}
function sessReport(s){ if(!s) return card(`<p class="muted">Здесь появится отчёт после первого занятия.</p>`);
 const sndC=s.check.filter(c=>c.skill.startsWith('snd')), letC=s.check.filter(c=>c.skill.startsWith('let'));
 const wrong=s.check.filter(c=>!c.ok);
 return card(`${lab(human(s.date)+' · '+Math.max(1,Math.round(s.sec/60))+' мин')}<h3>${esc(s.title)}</h3>
 ${s.kind==='read'?`<div class="li"><span>Читает вслух</span>${pill(s.aloud.filter(a=>a.mark==='sam').length+' из '+s.aloud.length+' сам','blue')}</div>${s.aloud.map(a=>`<div class="li sub"><span>${a.item}</span>${pill({sam:'сам',help:'с помощью',no:'не получилось'}[a.mark],{sam:'green',help:'amber',no:'grey'}[a.mark])}</div>`).join('')}${s.check.length?`<div class="li"><span>Понял прочитанное слово</span>${pill(s.check[0].ok?'да':'нет',s.check[0].ok?'green':'amber')}</div>`:''}`
  :`${sndC.length?`<div class="li"><span>Слышит звук [${LET[s.L].snd}]</span>${pill(sndC.filter(c=>c.ok).length+' из '+sndC.length,sndC.every(c=>c.ok)?'green':'amber')}</div>`:''}${letC.length?`<div class="li"><span>Узнаёт букву ${s.L}</span>${pill(letC.filter(c=>c.ok).length+' из '+letC.length,letC.every(c=>c.ok)?'green':'amber')}</div>`:''}`}
 ${wrong.length&&s.kind!=='read'?`<p class="muted">Ошибки: ${wrong.map(w=>`выбрал «${esc(w.got)}» вместо «${esc(w.ans)}»`).join('; ')}.</p>`:''}
 <div class="okbar ${s.passed?'':'warn'}">${s.score} из ${s.total} · ${s.passed?'освоено предварительно — подтвердим повтором в другой день':'нужна практика — следующее занятие повторит этот материал'}</div>
 <p class="muted">В тренировке: подсказок ${s.train.hints}, ошибок ${s.train.err}. Подсказки в результат не идут.</p>${s.review.length?`<p class="muted">Повтор знакомого: ${s.review.map(r=>{const [t,X]=r.k.split(':');return ({snd:'звук ['+(LET[X]?LET[X].snd:X)+']',let:'буква '+X,read:'слоги с '+X}[t])+(r.ok?' — верно':' — ошибка, повторим');}).join(', ')}.</p>`:''}`);}
function pTodayOld(){const t=today(),s=lastSession(),nl=nextLesson(),fc=familyCard(s); const used=Math.round(usedSec()/60);
 const fam = fc? card(`${lab('Игра дома · '+fc.min+' минуты')}<h3>${fc.t}</h3><p class="muted">Понадобится: ${fc.need}</p><ol class="ul">${fc.steps.map(x=>`<li>${x}</li>`).join('')}</ol>${lab('Родитель отмечает')}${famMarkHTML(ST.sessions.length-1,fc,'famSet')}<p class="muted"><b>Что сделает платформа:</b> ${fc.next}</p><p class="muted">«Не выполняли» — допустимый вариант. Монеты и учебный маршрут от отметки не зависят.</p>`,'yel'):'';
 const due=dueReviews();
 return `${trialCard()}<div class="grid2" style="margin-top:16px"><div class="col g16">${card(`${lab(human(t))}<h3>${sessionToday()?'Миссия на сегодня выполнена':isSchoolDay(t)?'Сегодня учебный день':'Сегодня свободный день'}</h3><div class="li"><span>Экран сегодня</span>${pill(used+' из '+Math.round(limitSec()/60)+' мин',usedSec()>=limitSec()?'orange':'grey')+'<button class="btn ghost sm" data-a="addMin">+5 мин</button>'}</div><div class="li"><span>Следующее занятие</span><b>${esc(nl.kind==='end'?'Месяц пройден':lessonTitle(nl))}</b></div>${ST.pending.length?`<p class="muted">Платформа добавила занятие «${KINDT[ST.pending[0].kind].toLowerCase()}», потому что ${ST.pending[0].kind==='help'?'две проверки подряд были ниже 4 из 6':ST.pending[0].from==='review'?'при повторе была ошибка':'проверка была ниже 5 из 6'}. Новое — после него.</p>`:''}${due.length?`<p class="muted">В разминке сегодня повторим: ${[...new Set(due.map(d=>d.k.split(':')[1]))].join(', ')}.</p>`:''}`)}${sessReport(s)}</div><div class="col g16">${fam}${card(lab('Что дальше в программе')+`<p>${esc(nextAfterText())}</p><p class="muted">Когда освоено раньше — следующий материал сразу; если трудно — план меняется без «долгов».</p>`)}</div></div>`;}
function pMap(){const all=ORDER.map(L=>{const st=LET[L]?letterState(L):'none';return `<span class="lc c-${STC[st]}" title="${STL[st]}">${L}</span>`;}).join('');
 const rows=Object.keys(ST.skills).filter(k=>ST.skills[k].st!=='none').map(k=>{const s=ST.skills[k],[t,L]=k.split(':');const nm={snd:`Звук [${LET[L]?LET[L].snd:''}]`,let:`Буква ${L}`,read:`Чтение слогов с ${L}`}[t];const last=s.checks[s.checks.length-1];
  return `<tr><td>${nm}</td><td>${pill(STL[s.st],STC[s.st])}</td><td>${last?last.ok+' из '+last.n:'—'}</td><td>${['базовый','средний','повышенный'][s.level]}</td><td>${(s.rev||[]).map((d,i)=>`<span class="${(s.revDone||[]).includes(i)?'strike':''}">${human(d).split(',')[1]}</span>`).join(', ')||'—'}</td></tr>`;}).join('');
 const stageNow=Object.keys(ST.skills).some(k=>k.startsWith('read')&&['prelim','confirmed'].includes(ST.skills[k].st))?2:1;
 return `<div class="col g16">${card(lab('33 буквы в порядке методики')+`<div class="lgrid">${all}</div><div class="legend">${Object.entries(STL).map(([k,v])=>`<span><i class="c-${STC[k]}"></i>${v}</span>`).join('')}</div>`)}
 ${card(lab('Этапы')+`<div class="stages">${STAGES.map((t,i)=>`<div class="stg ${i<=stageNow?'on':''}"><b>${i+1}</b><span>${t}</span></div>`).join('')}</div>`)}
 ${card(lab('Умения: статус, последняя проверка, уровень сложности, повторы')+(rows?`<div class="scroll"><table><tr><th>Умение</th><th>Статус</th><th>Проверка</th><th>Уровень</th><th>Повторы</th></tr>${rows}</table></div>`:'<p class="muted">Появятся после первого занятия.</p>'))}
 <p class="muted">Сравнения с другими детьми нет — только путь вашего ребёнка.</p></div>`;}
function pWeek(){const t=today(); const mon=addDays(t,-wd(t)); const days=[...Array(7)].map((_,i)=>addDays(mon,i));
 return `<div class="col g16">${card(lab('Эта неделя')+`<div class="week">${days.map(d=>{const s=ST.sessions.filter(x=>x.date===d); const school=isSchoolDay(d); const m=Math.round((ST.screen[d]||0)/60);
  return `<div class="wd ${d===t?'now':''} ${school?'school':''}"><b>${DN[wd(d)]}</b><span class="muted">${fromKey(d).getDate()}</span>${s.map(x=>`<span class="st st-${x.passed?'green':'amber'}">${esc(x.L)} · ${x.score}/${x.total}</span>`).join('')}${!s.length?`<span class="muted">${school?(d<t?'пропуск':'учебный'):'свободный'}</span>`:''}${m?`<span class="muted">${m} мин</span>`:''}</div>`;}).join('')}</div>`)}
 ${card(lab('Как работает неделя')+`<ul class="ul"><li>Одна миссия в учебный день: вход и повтор, объяснение, тренировка, применение в истории, проверка.</li><li>Ритм: новая буква → следующая буква с коротким повтором прошлой → закрепление пары без новой буквы → чтение слогов.</li><li>Повторы через 1, 3, 7 и 14 дней — в разминке ближайшего учебного дня.</li><li>Пропуски не создают долгов: продолжаем с сохранённого шага, занятия не удваиваем.</li></ul>`)}</div>`;}
function pHistory(){return `<div class="col g16">${ST.sessions.length?ST.sessions.slice().reverse().map(s=>sessReport(s)).join(''):card('<p class="muted">Занятий пока нет.</p>')}</div>`;}
function pSettings(){const A=ST.auth||{consents:{}}; const fd=x=>x?new Date(x).toLocaleDateString('ru-RU'):'—';
 return `<div class="col g16">${card(lab('Профиль родителя')+`<div class="li"><span>Имя</span><b>${esc(A.name||'—')}</b></div><div class="li"><span>Телефон или e-mail</span><b>${esc(A.contact||'—')}</b></div><div class="li"><span>${dl('terms')}</span>${pill('принято '+fd(A.consents.terms),'green')}</div><div class="li"><span>${dl('pd','Согласие на обработку данных')}</span>${pill('дано '+fd(A.consents.pd),'green')}</div><div class="li"><span>${dl('child','Согласие за ребёнка')}</span>${pill('дано '+fd(A.consents.child),'green')}</div><div class="li"><span>Напоминания о занятиях</span><button class="chip ${A.consents.news?'on':''}" data-a="toggleNews">${A.consents.news?'Включены':'Выключены'}</button></div><p class="muted">Отозвать согласие и удалить все данные ребёнка можно кнопкой «Начать заново» ниже или письмом в поддержку.</p>`)}${card(lab('История')+storyCards())}
 ${card(lab('Учебные дни')+chipRow('settings.days',DN,true,[0,1,2,3,4,5,6])+(ST.settings.days.length<3||ST.settings.days.length>5?'<p class="muted warnt">Рекомендуем от 3 до 5 дней.</p>':''))}
 ${card(lab('Свободные дни')+chipRow('settings.free',['Разрешить игры','Только учебные дни'],false,[true,false]))}
 ${card(lab('Время у экрана в день')+chipRow('settings.limit',['5 минут','8 минут'],false,[5,8])+'<p class="muted">Включает миссию, игры и навигацию. Для 5 лет рекомендуем 5 минут.</p>')}
 ${card(lab('Возраст')+chipRow('child.age',['5 лет','6 лет','7 лет'],false,[5,6,7]))}
 ${card(lab('Для демонстрации')+`<p class="muted">Чтобы показать работу платформы за несколько дней, можно перейти на следующий день. Сейчас: ${human(today())}.</p><div class="row g8 wrap"><button class="btn ghost" data-a="nextDay">Следующий день →</button><button class="btn ghost" data-a="nextSchool">До следующего учебного дня →</button><button class="btn ghost" data-a="resetTime">Обнулить время у экрана сегодня</button><button class="btn danger" data-a="resetAll">Начать заново</button></div>`)}</div>`;}

/* ===== Обработчики ===== */
const H={
 toForm(){ if(ST.auth&&ST.auth.loggedIn){ const s=ST.stageSaved; ST.stage = s&&!['welcome','auth'].includes(s) ? s : (ST.sessions.length?'home':'pform'); ST.stageSaved=null; V.mode='parent'; } else if(ST.auth){ST.stage='auth'; V.auth={mode:'login',step:0};} else {ST.stage='auth'; V.auth={mode:'reg',step:0};} },
 goHome(){ if(ST.stage==='welcome')return; if(ST.stage!=='home'||!V.run){ ST.stageSaved=ST.stage==='auth'?ST.stageSaved:ST.stage; ST.stage='welcome'; V.mode='parent'; window.scrollTo(0,0);} },
 authToReg(){const c=V.auth.contact; V.auth={mode:'reg',step:0,contact:c};},
 testLogin(){const now=new Date().toISOString(); if(!ST.sessions.length){const d0=wd(today()); ST.settings.days=[d0,(d0+1)%7,(d0+3)%7,(d0+4)%7].sort();} if(!ST.auth) ST.auth={name:'Тестовый родитель',contact:'test@smekalyata.demo',trialStart:today(),consents:{terms:now,pd:now,child:now,news:null},docv:'draft-2026-12'}; if(!ST.auth.trialStart) ST.auth.trialStart=today(); ST.auth.loggedIn=true; V.auth=null; const s=ST.stageSaved; if(ST.sessions.length||s==='home'){ST.stage='home';V.mode='parent';} else if(s&&!['welcome','auth'].includes(s)) ST.stage=s; else {ST.stage='pform'; ST.fstep=0;} ST.stageSaved=null; window.scrollTo(0,0);},
 demoPlay(){ V.demoOn=!V.demoOn; clearInterval(window._dm); if(V.demoOn){ window._dm=setInterval(()=>{ V.demoI=((V.demoI||0)+1)%DEMO.length; demoPaint(); },3800); } },
 demoGo(b){ V.demoI=+b.dataset.v; },
 goDemo(){ if(ST.stage!=='welcome'){ST.stageSaved=ST.stage==='auth'?ST.stageSaved:ST.stage; ST.stage='welcome';} setTimeout(()=>{const e=document.getElementById('demo'); e&&e.scrollIntoView();},50);},
 goStories(){ if(ST.stage!=='welcome'){ST.stageSaved=ST.stage==='auth'?ST.stageSaved:ST.stage; ST.stage='welcome';} setTimeout(()=>{const e=document.getElementById('stories'); e&&e.scrollIntoView();},50);},
 toLogin(){ST.stage='auth'; V.auth={mode:'login',step:0};},
 authSwitch(){V.auth={mode:V.auth.mode==='reg'?'login':'reg',step:0};},
 authBack(){V.auth.step=0;V.auth.err='';},
 authCode(){const A=V.auth; const g=id=>document.getElementById(id); A.contact=(g('a_contact').value||'').trim(); if(A.mode==='reg'){A.name=(g('a_name').value||'').trim(); ['c_pd','c_child','c_news'].forEach(k=>A[k]=g(k).checked);}
  const okC=/^\+?[0-9 ()-]{10,}$/.test(A.contact)||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(A.contact);
  if(!okC){A.err='Проверьте телефон или e-mail';return;} A.noProfile=false; if(A.mode==='reg'&&!(A.c_pd&&A.c_child)){A.err='Отметьте два обязательных согласия — без них мы не можем сохранять занятия ребёнка';return;}
  if(A.mode==='login'&&!(ST.auth&&ST.auth.contact===A.contact)){A.err='Профиль с таким контактом не найден'+(ST.auth&&ST.auth.contact?' (здесь сохранён профиль '+ST.auth.contact.replace(/^(.{2}).*(@.*|.{2})$/,'$1***$2')+')':'')+'. Можно создать новый за минуту или войти тестово.';A.noProfile=true;return;}
  A.err=''; A.step=1;},
 authOk(){const A=V.auth; const code=(document.getElementById('a_code').value||'').trim(); if(code!=='1234'){A.err='Неверный код';return;}
  if(A.mode==='reg'){const now=new Date().toISOString(); ST.auth={name:A.name,contact:A.contact,loggedIn:true,trialStart:today(),consents:{terms:now,pd:now,child:now,news:A.c_news?now:null},docv:'draft-2026-12'}; ST.stage='pform'; ST.fstep=0; window.scrollTo(0,0);}
  else {ST.auth.loggedIn=true; ST.stage=ST.stageSaved&&ST.stageSaved!=='welcome'&&ST.stageSaved!=='auth'?ST.stageSaved:(ST.entry?'presult':'pform'); V.mode='parent';}
  V.auth=null;},
 logout(){if(ST.auth) ST.auth.loggedIn=false; if(ST.stage!=='welcome') ST.stageSaved=ST.stage; ST.stage='welcome'; V.mode='parent'; V.run=null; V.game=null;},
 toReg(){ST.stage='auth'; V.auth={mode:'reg',step:0};},
 doc(b){V.doc=b.dataset.v;},
 toggleNews(){if(ST.auth){ST.auth.consents.news=ST.auth.consents.news?null:new Date().toISOString();}}, docClose(b,e){V.doc=null;},
 fNext(){const n=document.getElementById('cname'); if(n) ST.child.name=n.value.trim().slice(0,30); ST.fstep=Math.min(FSTEPS.length-1,(ST.fstep||0)+1); window.scrollTo(0,0);},
 fBack(){ST.fstep=Math.max(0,(ST.fstep||0)-1); window.scrollTo(0,0);},
 chip(b){const k=b.dataset.k.split('.'),v=JSON.parse(b.dataset.v),m=b.dataset.m==='1'; const o=k.slice(0,-1).reduce((a,x)=>a[x],ST),f=k[k.length-1];
  if(m){const a=(Array.isArray(o[f])?o[f]:[]).slice(),i=a.indexOf(v); i>=0?a.splice(i,1):a.push(v); a.sort(); o[f]=a;} else o[f]=v;
  if(f==='age'){ST.settings.limit=v===5?5:8;}
  if(f==='sounds'){ if(v==='Все правильно'||v==='Не знаю') o[f]=o[f].includes(v)?[v]:[]; else o[f]=o[f].filter(x=>x.length===1); } },
 setStory(b){ST.settings.story=b.dataset.v;},
 formDone(){ if(ST.child.att==='До 3 минут'||ST.child.age===5) ST.settings.limit=5; ST.stage='handoff'; V.mode='child';},
 toIntro(){ST.stage='cintro'; setLine(`Привет! Я Тим. ${story().start}`);},
 micStep(){V.micStep=true;}, micTry(){V.micOk=true; setLine('Ку-ку! Я тебя слышу! Играем?');},
 startEntry(){V.micStep=false;ST.stage='entry'; entryInit(); setLine('Покажи, где кот.');},
 entryAns(b){entryAnswer(b.dataset.v);},
 entryDone(){entryFinish();},
 sayRules(){V.toast='Здесь будет видео для родителя на 1 минуту';},
 planOk(){ST.stage='home'; V.mode='child'; setLine('Ура! Начинаем!');},
 toChild(){V.mode='child'; V.run=null; V.game=null;},
 toCab(){ST.stage=ST.stageSaved&&!['welcome','auth'].includes(ST.stageSaved)?ST.stageSaved:'home'; V.mode='parent';},
 toParent(){if(V.mode==='parent')return; V.gate={a:3+Math.floor(Math.random()*6),b:4+Math.floor(Math.random()*5)};},
 gateOk(){const v=+(document.getElementById('gatein').value||0); if(v===V.gate.a+V.gate.b){V.gate=null;V.mode='parent';V.run=null;V.game=null;} else {V.toast='Неверно — попробуйте ещё раз';}},
 gateNo(){V.gate=null;},
 tab(b){V.tab=b.dataset.v;},
 kidHome(){ V.dayplay=null; if(V.run){const s=V.run.M.steps[V.run.i]; if(['result','family'].includes(s.kind)){ if(!V.run.sess) finishMission(V.run.M); } else ST.paused={M:V.run.M,i:V.run.i,date:today()}; clearInterval(window._ft);} V.run=null;V.game=null;V.kscr=null;V.buy=null;},
 speak(){V.toast='Здесь будет озвучка героя — запишем профессиональными голосами';},
 startMission(){startMission();},
 next(){stepNext();},
 choose(b){V.run.M.chosen=b.dataset.v; stepNext();},
 tap(){const R=V.run; R.st.taps=Math.min(4,(R.st.taps||0)+1);},
 tapReset(){V.run.st.taps=0;},
 tapDone(){const R=V.run,w=story().items[R.M.lesson.L],sy=SYLL[w]||w,parts=sy.split('-').length,n=R.st.taps||0; if(n===parts){R.st.ok=true; setLine(`Верно! ${sy.split('-').join(' — ')}. Молодец!`);} else {R.st.taps=0; setLine(`Почти! Давай вместе, медленно: ${sy.split('-').join(' — ')}. Хлопай на каждую часть.`);}},
 vnext(){const R=V.run,sc=videoScenes(R.M.steps[R.i].vt); R.st.sc=((R.st.sc||0)+1)%sc.length; say(sc[R.st.sc].say);},
 vgo(b){const R=V.run,sc=videoScenes(R.M.steps[R.i].vt); R.st.sc=+b.dataset.v; say(sc[R.st.sc].say);},
 ans(b){answer(b.dataset.v);},
 hint(){const R=V.run,t=R.M.steps[R.i].task; R.st.helped=true; R.M.res.train.hints++; setLine(t.hint);},
 aloud(b){const R=V.run,t=R.M.steps[R.i].task; R.M.res.aloud.push({item:t.item,mark:b.dataset.v}); stepNext();},
 applyPick(b){const R=V.run,L=R.M.lesson.L,S=story(); R.st.got=b.dataset.v; if(b.dataset.v===L){R.st.ok=true; setLine(`${S.names[L]}: ${L==='Ы'?'ыыы':LET[L].snd.repeat(3)}! Спасибо! ${S.names[L]} ${S.done}!`);} else setLine(`Это ${b.dataset.v}. Вспомни: ${LET[L].img.toLowerCase()}.`);},
 applyRead(b){const R=V.run; R.st.done=true; R.M.res.aloud.push({item:READ[R.M.lesson.L].syl[0],mark:b.dataset.v,apply:true}); setLine(b.dataset.v==='sam'?'Ты прочитал сам! Ура!':'Хорошо! Потренируемся ещё.');},
 openGames(){V.game={kind:'menu'}; setLine('Во что поиграем?');},
 gMem(){memInit();}, gRid(){ridInit();},
 memFlip(b){const G=V.game,i=+b.dataset.v,c=G.cards[i]; if(c.done||c.open||G.openI.length>=2)return; c.open=true; G.openI.push(i); say(c.t==='L'?LET[c.v].snd:LET[c.v].words[0]);
  if(G.openI.length===2){const [x,y]=G.openI.map(j=>G.cards[j]); if(x.v===y.v&&x.t!==y.t){x.done=y.done=true;G.openI=[]; if(G.cards.every(c=>c.done)) setLine('Все пары найдены! Молодец!'+awardLine(awardGame('mem'))); } else setTimeout(()=>{x.open=y.open=false;G.openI=[];render();},900);} },
 ridAns(b){const G=V.game; G.got=b.dataset.v; if(G.got===G.r.L){const n=G.score+1>=3&&!W().games[today()]?.includes('rid')?awardGame('rid'):0; setLine('Верно!'+awardLine(n)); setTimeout(()=>{ridInit(G.score+1);render();},900);} else setLine('Послушай ещё раз: '+LET[G.r.L].snd.repeat(3)+G.r.w);},
 famMark(b){ST.family[ST.sessions.length-1]=b.dataset.v;},
 nextDay(){ST.settings.offset++; V.toast='Теперь '+human(today());},
 demoDay(){ST.settings.offset++; ST.screen[today()]=0; V.run=null; V.game=null; V.kscr=null; V.dayplay=null; V.popToday=undefined; V.toast='Демо: теперь '+human(today())+(isSchoolDay(today())?' — учебный день':' — выходной');},
 nextSchool(){let i=0; do{ST.settings.offset++;i++;}while(!isSchoolDay(today())&&i<8); V.toast='Теперь '+human(today());},
 resetTime(){ST.screen[today()]=0;},
 resetAll(){if(V.confirmReset){Store.reset(); V.confirmReset=false; V.mode='parent'; V.tab='today'; V.toast='Данные сброшены';} else {V.confirmReset=true; V.toast='Нажмите «Начать заново» ещё раз, чтобы стереть весь прогресс';}},
};
Object.assign(H,HX,HC,HD);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]'); if(!b||b.disabled)return; const stp=e.target.closest('[data-stop]'); if(stp&&!stp.contains(b))return; const f=H[b.dataset.a]; if(!f)return; V.toast=''; if(b.dataset.a!=='resetAll') V.confirmReset=false; f(b); Store.save(); render(); if(V.toast){clearTimeout(window._tt); window._tt=setTimeout(()=>{V.toast='';render();},2600);}});
document.addEventListener('input',e=>{if(e.target&&e.target.id==='cname'){ST.child.name=e.target.value.slice(0,30);}});
document.addEventListener('change',e=>{const t=e.target; if(t&&t.tagName==='SELECT'&&t.dataset.k){const k=t.dataset.k.split('.'); const o=k.slice(0,-1).reduce((a,x)=>a[x],ST); o[k[k.length-1]]=+t.value; Store.save();}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&V.gate){H.gateOk(); Store.save(); render();}});
function demoPaint(){const v=document.getElementById('dmv'); if(!v||ST.stage!=='welcome'){clearInterval(window._dm);V.demoOn=false;return;} const i=V.demoI||0; v.innerHTML=demoInner(i); const pr=document.getElementById('dmp'); if(pr) pr.style.width=((i+1)/DEMO.length*100)+'%'; document.querySelectorAll('.dstep').forEach((el,j)=>el.classList.toggle('on',j===i)); }
/* Время у экрана */
let saveTick=0;
setInterval(()=>{ if(!ST||document.visibilityState!=='visible')return; const childView=document.body.classList.contains('kid'); if(!childView||ST.stage!=='home')return;
 if(V.run&&V.run.M.steps[V.run.i].kind==='family') return; // игра со взрослым — вне экранного времени ребёнка
 const lim=limitSec(); if(usedSec()>=lim) return;
 const k=today(); ST.screen[k]=(ST.screen[k]||0)+1; if(V.run) V.run.M.sec=(V.run.M.sec||0)+1; if(++saveTick%20===0) Store.save();
 const left=lim-usedSec(); const b=document.getElementById('tbar'); if(b){const pc=Math.round(left/lim*100); b.style.width=pc+'%'; b.style.background=pc<15?'#F87818':'#38A868';} const tm=document.getElementById('tmin'); if(tm) tm.textContent=Math.ceil(left/60)+' мин';
 if(left===60){V.toast='Осталась минутка — скоро отдыхаем'; render(); clearTimeout(window._tt); window._tt=setTimeout(()=>{V.toast='';render();},3000);}
 if(left<=0){ if(stopForLimit()!==false){ Store.save(); render(); } } },1000);
function boot(){ const known=['home','welcome','auth','pform','handoff','cintro','entry','presult']; if(!known.includes(ST.stage)) ST.stage='welcome';
 if(ST.stage==='home'){ V.mode = ST.auth&&ST.auth.loggedIn ? 'parent' : 'parent'; if(!(ST.auth&&ST.auth.loggedIn)){ST.stageSaved='home'; ST.stage='welcome';} }
 else if(ST.stage!=='welcome'){ ST.stageSaved = ['handoff','cintro','entry'].includes(ST.stage)?'pform':ST.stage; ST.stage='welcome'; V.mode='parent'; }
 else V.mode='parent'; render(); }
Store.initLocal(); const wasWelcome=ST.stage==='welcome'; boot();
Store.initRemote().then(ok=>{ if(!ok) return; if(wasWelcome&&ST.stage!=='welcome'&&!V.run) boot(); else render(); });

window.__dbg={get V(){return V},get ST(){return ST},render};
}