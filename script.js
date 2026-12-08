const threats = [
 {id:"virus",icon:"◉",title:"Компьютерные вирусы",short:"Вредоносный код, который заражает файлы и может распространяться между устройствами.",description:"Компьютерный вирус — вредоносная программа, которая внедряет свой код в другие файлы или программы. При запуске заражённого файла вирус может активироваться, изменять данные и распространяться дальше.",example:"Пользователь скачивает вложение из неизвестного письма. После открытия заражённый файл запускает вредоносный код, который начинает повреждать или изменять другие файлы.",protection:"Используй защитное ПО, обновляй систему, не запускай неизвестные вложения и скачивай программы только из доверенных источников."},
 {id:"phishing",icon:"⌁",title:"Фишинг",short:"Обманные письма и сайты, которые выманивают пароли, данные карт и другую информацию.",description:"Фишинг — вид социальной инженерии. Злоумышленник выдаёт себя за знакомую организацию или человека и пытается заставить пользователя раскрыть конфиденциальные данные либо выполнить опасное действие.",example:"Приходит письмо якобы от банка с требованием срочно подтвердить аккаунт. Ссылка ведёт на поддельную страницу, внешне похожую на настоящий сайт.",protection:"Проверяй адрес отправителя и домен сайта, не переходи по неожиданным ссылкам, не сообщай коды подтверждения и пароли. При сомнениях свяжись с организацией самостоятельно."},
 {id:"trojan",icon:"♞",title:"Троянские программы",short:"Вредоносное ПО, которое маскируется под полезное или привычное приложение.",description:"Троян — программа, которая выглядит безобидной, но после установки выполняет скрытые вредоносные действия. В отличие от вируса, троян обычно не размножается самостоятельно.",example:"На форуме предлагают бесплатную версию платной программы. В установщик встроен скрытый компонент, который может собирать данные или открывать удалённый доступ.",protection:"Не устанавливай сомнительные сборки и пиратские программы. Проверяй издателя, источник загрузки и разрешения приложения."},
 {id:"ransomware",icon:"▣",title:"Программы-вымогатели",short:"Шифруют или блокируют данные и требуют деньги за восстановление доступа.",description:"Программа-вымогатель — разновидность вредоносного ПО, которая блокирует доступ к файлам или устройству, часто шифруя данные. После этого злоумышленники требуют выкуп, обещая вернуть доступ.",example:"После открытия вредоносного вложения документы на компьютере становятся недоступны, а на экране появляется записка с требованием перевести деньги.",protection:"Регулярно создавай резервные копии на отдельном носителе или в защищённом облаке. Обновляй ПО, ограничивай права пользователей и не открывай подозрительные файлы."},
 {id:"bruteforce",icon:"⌗",title:"Брутфорс",short:"Автоматический подбор пароля с помощью множества комбинаций.",description:"Брутфорс (атака методом полного перебора) — попытка получить доступ к аккаунту или системе, последовательно проверяя множество вариантов пароля. Слабые и повторно используемые пароли особенно уязвимы.",example:"Автоматизированная программа многократно пытается войти в аккаунт, перебирая простые пароли вроде распространённых слов и комбинаций.",protection:"Используй длинные уникальные пароли, менеджер паролей и многофакторную аутентификацию. Включай ограничение попыток входа и уведомления о подозрительной активности."},
 {id:"ddos",icon:"◌",title:"DDoS-атаки",short:"Перегрузка сайта или сервера потоком запросов, из-за которой сервис становится недоступен.",description:"DDoS (Distributed Denial of Service) — распределённая атака типа «отказ в обслуживании». Большое количество устройств одновременно отправляет запросы серверу, перегружая его ресурсы.",example:"Интернет-магазин внезапно перестаёт открываться: сервер получает слишком много запросов и не может обслуживать обычных посетителей.",protection:"Для владельцев сайтов помогают фильтрация трафика, CDN, защита от DDoS и план реагирования. Обычным пользователям важно понимать, что такая атака направлена на доступность сервиса, а не обязательно на кражу их пароля."}
];
const grid=document.getElementById("threatGrid");
grid.innerHTML=threats.map((t,i)=>`<button class="threat-card" data-threat="${t.id}"><div class="threat-card-top"><span class="threat-icon">${t.icon}</span><span class="threat-index">0${i+1} / 06</span></div><h3>${t.title}</h3><p>${t.short}</p><span class="threat-open">↗</span></button>`).join("");
const modal=document.getElementById("threatModal");
function openThreat(id){const t=threats.find(x=>x.id===id);if(!t)return;document.getElementById("modalIcon").textContent=t.icon;document.getElementById("modalTitle").textContent=t.title;document.getElementById("modalDescription").textContent=t.description;document.getElementById("modalExample").textContent=t.example;document.getElementById("modalProtection").textContent=t.protection;modal.hidden=false;document.body.style.overflow="hidden";localStorage.setItem("cs_studied_"+id,"1");updateProgress()}
function closeModal(){modal.hidden=true;document.body.style.overflow=""}
grid.addEventListener("click",e=>{const card=e.target.closest("[data-threat]");if(card)openThreat(card.dataset.threat)});
document.getElementById("modalClose").onclick=closeModal;document.getElementById("modalDone").onclick=closeModal;modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});

const scenarios=[
 {subject:"Ваш аккаунт будет заблокирован",sender:"Служба безопасности",address:"security-alert@example.invalid",body:"Здравствуйте!\n\nМы обнаружили необычную активность. Чтобы избежать блокировки, срочно подтвердите данные аккаунта по ссылке: <strong>[учебная ссылка скрыта]</strong>\n\nЕсли вы не выполните действие в течение 30 минут, доступ будет ограничен.",kind:"phishing",why:"Письмо давит на срочность, угрожает блокировкой и просит перейти по ссылке для подтверждения данных. Это типичные признаки фишинга. Не переходи по ссылке, а проверь уведомления через официальный сайт или приложение."},
 {subject:"Ваш заказ готов к получению",sender:"Интернет-магазин",address:"orders@shop.example.invalid",body:"Здравствуйте!\n\nВаш заказ № 4821 готов к получению. Посмотреть статус можно в личном кабинете, открыв приложение или самостоятельно введя адрес магазина в браузере.\n\nЭто автоматическое уведомление. Отвечать на него не нужно.",kind:"safe",why:"В сообщении нет требования сообщить пароль, код или платёжные данные, нет подозрительной ссылки и давления. Но даже привычные уведомления стоит проверять: если заказа не было, не открывай вложения и уточни информацию через официальный канал."},
 {subject:"Вы выиграли новый смартфон!",sender:"Отдел розыгрышей",address:"winner-prize@example.invalid",body:"ПОЗДРАВЛЯЕМ!\n\nВы стали победителем розыгрыша, в котором не участвовали. Чтобы получить подарок, оплатите небольшую комиссию и отправьте код подтверждения из SMS.\n\nПредложение действует только 10 минут!",kind:"phishing",why:"Выигрыш в розыгрыше, в котором ты не участвовал, просьба оплатить комиссию и передать SMS-код — явные признаки мошенничества. Никому не сообщай одноразовые коды."},
 {subject:"Изменение расписания занятий",sender:"Учебная часть",address:"notice@college.example.invalid",body:"Здравствуйте!\n\nЗавтра первая пара начнётся в 09:00. Актуальное расписание размещено на информационном стенде и в привычном электронном дневнике.\n\nС уважением,\nУчебная часть",kind:"safe",why:"Сообщение информирует о событии и предлагает проверить данные в привычном канале. Оно не просит пароли, деньги или личные данные. Если отправитель неизвестен, всё равно проверь расписание в официальном источнике."}
];
let scenarioIndex=0,chosenAnswer=null,scenarioChecked=false,trainerCorrect=0;
function renderScenario(){const s=scenarios[scenarioIndex];document.getElementById("trainerCount").textContent=String(scenarioIndex+1).padStart(2,"0");document.getElementById("mailSubject").textContent=s.subject;document.getElementById("mailSender").textContent=s.sender;document.getElementById("mailAddress").textContent=s.address;document.getElementById("mailAvatar").textContent=s.sender[0];document.getElementById("mailBody").innerHTML=s.body;document.querySelectorAll(".answer-option").forEach(b=>b.classList.remove("selected"));document.getElementById("checkPhishing").disabled=true;document.getElementById("phishingFeedback").textContent="";document.getElementById("phishingFeedback").className="feedback";document.getElementById("nextScenario").hidden=true;chosenAnswer=null;scenarioChecked=false}
const trainerTemplate = document.querySelector(".trainer-question").innerHTML;
function bindTrainerButtons(){document.querySelectorAll(".answer-option").forEach(b=>b.addEventListener("click",()=>{if(scenarioChecked)return;chosenAnswer=b.dataset.answer;document.querySelectorAll(".answer-option").forEach(x=>x.classList.toggle("selected",x===b));document.getElementById("checkPhishing").disabled=false}));document.getElementById("checkPhishing").onclick=checkScenario;document.getElementById("nextScenario").onclick=nextScenario}
function checkScenario(){if(!chosenAnswer||scenarioChecked)return;scenarioChecked=true;const s=scenarios[scenarioIndex],correct=chosenAnswer===s.kind;if(correct)trainerCorrect++;const f=document.getElementById("phishingFeedback");f.textContent=(correct?"Верно! ":"Не совсем. ")+s.why;f.className="feedback"+(correct?"":" bad");document.getElementById("checkPhishing").disabled=true;const n=document.getElementById("nextScenario");n.hidden=false;n.textContent=scenarioIndex===3?"Завершить тренажёр →":"Следующее сообщение →";localStorage.setItem("cs_trainer_done",String(Math.max(Number(localStorage.getItem("cs_trainer_done")||0),scenarioIndex+1)));saveTrainer();updateProgress()}
function nextScenario(){if(scenarioIndex<3){scenarioIndex++;renderScenario();saveTrainer()}else{document.querySelector(".trainer-question").innerHTML=`<div class="question-tag">ТРЕНАЖЁР ЗАВЕРШЁН</div><h3>Результат: <span class="text-mint">${trainerCorrect} из 4</span></h3><p>${trainerCorrect===4?"Отлично! Ты заметил все сигналы.":"Повтори признаки фишинга и попробуй ещё раз. Внимание к деталям решает многое."}</p><button class="button button-mint" id="restartTrainer">Пройти ещё раз ↻</button>`;saveTrainer();document.getElementById("restartTrainer").onclick=()=>{scenarioIndex=0;trainerCorrect=0;document.querySelector(".trainer-question").innerHTML=trainerTemplate;bindTrainerButtons();renderScenario();saveTrainer()}}}
function saveTrainer() {
  localStorage.setItem("cs_trainer_session", JSON.stringify({scenarioIndex, trainerCorrect, chosenAnswer, scenarioChecked, finished: !!document.querySelector("#restartTrainer")}));
}
function readSession(key) {
  try {return JSON.parse(localStorage.getItem(key))} catch {return null}
}

const questions=[
["Как называется мошенничество, при котором злоумышленник выдаёт себя за доверенную организацию?","Фишинг",["DDoS-атака","Брутфорс","Компьютерный вирус"]],
["Что такое брутфорс?","Подбор пароля перебором",["Шифрование файлов","Перегрузка сервера","Подмена адреса сайта"]],
["Для чего предназначена программа-вымогатель?","Блокировать или шифровать данные и требовать выкуп",["Ускорять компьютер","Создавать резервные копии","Защищать сеть"]],
["Как обычно маскируется троянская программа?","Под видом полезного приложения",["Под видом обновления погоды на сервере","Как физическое устройство","Как резервная копия"]],
["Что является признаком фишингового письма?","Срочная просьба перейти по ссылке и подтвердить пароль",["Уведомление без ссылок в ожидаемом сервисе","Сообщение от знакомого адреса, проверенное другим способом","Информация на официальном сайте"]],
["Что означает DDoS?","Распределённая атака на доступность сервиса",["Подбор пароля","Кража файлов через USB","Поддельное письмо"]],
["Какой пароль безопаснее?","Длинный уникальный пароль для каждого сервиса",["12345678","Один пароль для всех сайтов","Имя и дата рождения"]],
["Что такое двухфакторная аутентификация?","Дополнительная проверка личности при входе",["Два одинаковых пароля","Два аккаунта на одном сайте","Двойное шифрование каждого файла"]],
["Что следует сделать с неожиданным вложением от неизвестного отправителя?","Не открывать и проверить отправителя",["Сразу запустить","Переслать всем знакомым","Отключить антивирус и открыть"]],
["Почему важно обновлять операционную систему?","Обновления закрывают известные уязвимости",["Компьютер становится невидимым в интернете","Пароль меняется автоматически","Исчезают все вирусы"]],
["Как лучше проверить подозрительное уведомление от банка?","Открыть официальное приложение или позвонить по официальному номеру",["Нажать ссылку в письме","Ответить и отправить код","Скачать вложенный файл"]],
["Что такое компьютерный вирус?","Вредоносный код, способный внедряться в файлы и распространяться",["Любая ошибка программы","Слабый пароль","Перегрузка сайта"]],
["Зачем нужны резервные копии?","Чтобы восстановить данные при потере или повреждении",["Чтобы ускорить интернет","Чтобы скрыть IP-адрес","Чтобы отменить обновления"]],
["Что нельзя сообщать незнакомцам в переписке?","Пароли и одноразовые коды подтверждения",["Название любимой игры","Публичную погоду в городе","Ссылку на официальный сайт"]],
["Что лучше сделать, если сайт просит срочно ввести пароль по ссылке из письма?","Не переходить по ссылке и проверить адрес сайта самостоятельно",["Ввести пароль, чтобы не потерять доступ","Отправить пароль отправителю","Отключить двухфакторную защиту"]],
["Как безопаснее скачивать программы?","С официального сайта разработчика или из проверенного магазина",["Из случайных файловых архивов","По ссылке из комментария","Из неизвестного вложения"]],
["Какой признак может указывать на поддельный сайт?","Адрес домена отличается от официального",["Сайт использует HTTPS","На сайте есть раздел контактов","Страница быстро загружается"]],
["Что делать при подозрении на заражение устройства?","Отключить устройство от сети при необходимости и обратиться за помощью, запустить проверку защитным ПО",["Продолжить вводить пароли","Удалить случайные системные файлы","Отключить все обновления"]]
];
let quizSet=[],quizIndex=0,quizScore=0,quizChoice=null,quizAnswered=false;
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
function startQuiz(){quizSet=shuffle(questions).map(q=>({q:q[0],correct:q[1],opts:shuffle([q[1],...q[2]])}));quizIndex=0;quizScore=0;renderQuestion();saveQuiz()}
function renderQuestion(){quizChoice=null;quizAnswered=false;const q=quizSet[quizIndex],panel=document.getElementById("quizPanel");panel.innerHTML=`<div class="quiz-question-top"><span>ВОПРОС ${String(quizIndex+1).padStart(2,"0")} / ${quizSet.length}</span><strong>${Math.round(quizIndex/quizSet.length*100)}% ПРОЙДЕНО</strong></div><h3 class="quiz-question">${q.q}</h3><div class="quiz-options">${q.opts.map((o,i)=>`<button class="quiz-option" data-opt="${i}"><b>${String.fromCharCode(65+i)}.</b> &nbsp;${o}</button>`).join("")}</div><div class="quiz-bottom"><span class="quiz-feedback" id="quizFeedback"></span><button class="button button-primary" id="quizNext" disabled>${"Проверить ответ"} <span>→</span></button></div>`;panel.querySelectorAll(".quiz-option").forEach(b=>b.onclick=()=>{if(quizAnswered)return;quizChoice=Number(b.dataset.opt);panel.querySelectorAll(".quiz-option").forEach(x=>x.classList.toggle("selected",x===b));document.getElementById("quizNext").disabled=false});document.getElementById("quizNext").onclick=answerQuestion;updateProgress()}
function answerQuestion(){if(quizChoice===null||quizAnswered)return;quizAnswered=true;const q=quizSet[quizIndex],selected=q.opts[quizChoice],correct=selected===q.correct;if(correct)quizScore++;document.querySelectorAll(".quiz-option").forEach((b,i)=>{if(q.opts[i]===q.correct)b.classList.add("correct");else if(i===quizChoice)b.classList.add("wrong")});document.getElementById("quizFeedback").textContent=correct?"Верно!":"Правильный ответ: "+q.correct;const next=document.getElementById("quizNext");next.disabled=false;next.textContent=quizIndex===quizSet.length-1?"Посмотреть результат →":"Продолжить →";saveQuiz();updateProgress();next.onclick=()=>{quizIndex++;if(quizIndex<quizSet.length){renderQuestion();saveQuiz()}else showQuizResult()}}
function showQuizResult(){const pct=Math.round(quizScore/quizSet.length*100);let message=pct>=90?"Отличный результат! Ты хорошо ориентируешься в основах кибербезопасности.":pct>=70?"Хороший результат. Повтори темы, в которых ошибся, чтобы закрепить знания.":pct>=50?"Базовые знания уже есть, но некоторые угрозы стоит изучить внимательнее.":"Рекомендуем пройти материалы разделов ещё раз и повторить тест.";document.getElementById("quizPanel").innerHTML=`<div class="quiz-result"><div class="quiz-overline">ТЕСТ ЗАВЕРШЁН</div><div class="result-score">${pct}%</div><h3>${quizScore} из ${quizSet.length} правильных ответов</h3><p>${message}</p><div class="result-stats"><div><b>${quizScore}</b><span>ПРАВИЛЬНО</span></div><div><b>${quizSet.length-quizScore}</b><span>ОШИБОК</span></div><div><b>${pct>=70?"Зачёт":"Повторение"}</b><span>РЕЗУЛЬТАТ</span></div></div><button class="button button-primary" id="retryQuiz">Пройти тест ещё раз ↻</button></div>`;document.getElementById("retryQuiz").onclick=startQuiz;localStorage.setItem("cs_quiz_best",String(Math.max(Number(localStorage.getItem("cs_quiz_best")||0),pct)));localStorage.setItem("cs_quiz_done","1");saveQuiz();updateProgress()}
document.getElementById("startQuiz").onclick=startQuiz;
function saveQuiz() {
  const order = quizSet.map(item => {
    const question = questions.find(q => q[0] === item.q);
    const options = [question[1], ...question[2]];
    return [questions.indexOf(question), item.opts.map(option => options.indexOf(option))];
  });
  localStorage.setItem("cs_quiz_session", JSON.stringify({order, quizIndex, quizScore, quizAnswered, quizChoice}));
}
function restoreQuiz() {
  const saved = readSession("cs_quiz_session");
  if (!saved || !Array.isArray(saved.order) || saved.order.length !== questions.length ||
      !Number.isInteger(saved.quizIndex) || saved.quizIndex < 0 || saved.quizIndex > questions.length ||
      !Number.isInteger(saved.quizScore) || saved.quizScore < 0 || saved.quizScore > questions.length) return;
  const deck = [];
  for (const row of saved.order) {
    if (!Array.isArray(row)) return;
    const [index, order] = row;
    const q = questions[index];
    if (!q || deck.some(item => item.q === q[0]) || !Array.isArray(order) || order.length !== 4 ||
        new Set(order).size !== 4 || order.some(i => !Number.isInteger(i) || i < 0 || i > 3)) return;
    deck.push({q:q[0], correct:q[1], opts:order.map(i => [q[1], ...q[2]][i])});
  }
  quizSet = deck;
  quizIndex = saved.quizIndex;
  quizScore = saved.quizScore;
  if (quizIndex === deck.length) return showQuizResult();
  renderQuestion();
  if (saved.quizAnswered && Number.isInteger(saved.quizChoice) && deck[quizIndex].opts[saved.quizChoice] !== undefined) {
    quizChoice = saved.quizChoice;
    if (deck[quizIndex].opts[quizChoice] === deck[quizIndex].correct) quizScore--;
    answerQuestion();
  }
}
function updateProgress() {
  const studied = threats.filter(t => localStorage.getItem("cs_studied_" + t.id)).length;
  const trainer = Math.min(scenarios.length, Number(localStorage.getItem("cs_trainer_done")) || 0);
  const answered = Math.min(questions.length, quizIndex + Number(quizAnswered));
  const quiz = localStorage.getItem("cs_quiz_done") ? 1 : answered / questions.length;
  const percent = Math.round(studied / threats.length * 45 + trainer / scenarios.length * 20 + quiz * 35);
  document.getElementById("progressBar").style.width = percent + "%";
  document.getElementById("progressPercent").textContent = percent + "%";
  document.getElementById("progressLabel").textContent = percent === 0 ? "Обучение только начинается" : percent === 100 ? "Основные этапы обучения пройдены" : `Изучено модулей: ${studied} из ${threats.length} · Сценарии: ${trainer} из ${scenarios.length}`;
}
bindTrainerButtons();
const trainerSession = readSession("cs_trainer_session");
if (trainerSession && Number.isInteger(trainerSession.scenarioIndex) && scenarios[trainerSession.scenarioIndex]) {
  scenarioIndex = trainerSession.scenarioIndex;
  trainerCorrect = trainerSession.trainerCorrect;
}
renderScenario();
if (trainerSession?.scenarioChecked && ["safe","phishing"].includes(trainerSession.chosenAnswer)) {
  document.querySelector('[data-answer="' + trainerSession.chosenAnswer + '"]').click();
  if (chosenAnswer === scenarios[scenarioIndex].kind) trainerCorrect--;
  checkScenario();
  if (trainerSession.finished) nextScenario();
}
restoreQuiz();
updateProgress();

const searchOverlay=document.getElementById("searchOverlay"),searchInput=document.getElementById("siteSearch");
document.getElementById("searchOpen").onclick=()=>{searchOverlay.hidden=false;searchInput.focus()};document.getElementById("searchClose").onclick=()=>searchOverlay.hidden=true;searchOverlay.addEventListener("click",e=>{if(e.target===searchOverlay)searchOverlay.hidden=true});
function doSearch(){const q=searchInput.value.trim().toLowerCase(),out=document.getElementById("searchResults");if(!q){out.innerHTML="<span>Начни вводить название угрозы или тему.</span>";return}const found=threats.filter(t=>(t.title+" "+t.short+" "+t.description).toLowerCase().includes(q));out.innerHTML=found.length?found.map(t=>`<button class="search-result" data-result="${t.id}">${t.title}<small>${t.short}</small></button>`).join(""):"<span>Ничего не найдено. Попробуй другое слово.</span>";out.querySelectorAll("[data-result]").forEach(b=>b.onclick=()=>{searchOverlay.hidden=true;openThreat(b.dataset.result);document.getElementById("threats").scrollIntoView()})}
searchInput.addEventListener("input",doSearch);
document.getElementById("menuToggle").onclick=()=>document.getElementById("mainNav").classList.toggle("mobile-open");
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("mobile-open")));
