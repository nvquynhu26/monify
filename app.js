const R={KRW:1400,VND:25400,USD:1,USDT:1,EUR:.92,JPY:150,RUB:90,UZS:12700},CUR=Object.keys(R),API=window.MONIFY_API||"";
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const f=(n,c)=>(Math.abs(n)<100&&n%1?n.toFixed(2):Math.round(n).toLocaleString("en-US"))+(c?" "+c:""),cv=(a,x,y)=>a/R[x]*R[y],cl=x=>Math.max(0,Math.min(1,x));
const ld=k=>JSON.parse(localStorage.getItem(k)||"null"),sv=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const opt=d=>CUR.map(c=>`<option ${c==d?"selected":""}>${c}</option>`).join(""),today=()=>new Date().toISOString().slice(0,10);

let lang = localStorage.getItem("mf_lang") || "en";
let menuOpen = false, showAccountModal = false, showJarEditModal = false;
let chatHistory = [];

/* Languages sorted alphabetically by English name:
   Belarusian (be), Chinese (zh), English (en), Korean (ko), Russian (ru), Uzbek (uz), Vietnamese (vi) */
const LANG_LIST = [
  { code: "be", label: "Belarusian" },
  { code: "zh", label: "Chinese" },
  { code: "en", label: "English" },
  { code: "ko", label: "Korean" },
  { code: "ru", label: "Russian" },
  { code: "uz", label: "Uzbek" },
  { code: "vi", label: "Vietnamese" }
];

const I18N = {
  en: {
    subtitle: "My Finance Manager",
    username: "Username",
    password: "Password",
    showHide: "Show/Hide",
    loginBtn: "Log In",
    noAccount: "Don't have an account?",
    registerNow: "Sign up now",
    registerTitle: "Sign Up",
    fullName: "Full Name",
    dob: "Date of Birth",
    email: "Email Address",
    phone: "Phone Number",
    backToLogin: "← Back to Log In",
    fillAll: "Please fill in all fields",
    loginErr: "Invalid username or password",
    userExists: "Username already exists",
    account: "Account",
    language: "Language",
    logout: "Log Out",
    accountInfo: "Account Information",
    saveChanges: "Save & Update",
    savedOk: "Updated successfully!",
    nav: ["Home", "Transfer", "Spending", "Goals", "AI Assistant"],
    totalAssets: "Total Assets (incl. Savings)",
    wallets: "Wallets",
    walletsUnit: "wallets",
    edit: "Edit",
    del: "Delete",
    addWallet: "+ Add Wallet",
    savings: "Savings Accounts",
    matured: "Matured D+",
    yr: "/yr",
    estInterest: "est. interest",
    visaShield: "Visa Balance Shield",
    minBalReq: "Minimum required balance (KRW)",
    safe: "Safe",
    visaWarn: "Warning: Available balance is close to threshold!",
    available: "available",
    radarLimit: "$50,000/yr Remittance Radar",
    record: "+ Record",
    taxNote: "Reminder: Tax settlement/refund in May. For reference only.",
    intlCompare: "International Transfer Comparison",
    best: "Best",
    fee: "Fee",
    sampleNote: "Fees and spreads are sample values; connect live API for real rates.",
    myQr: "My QR",
    simQr: "simulated QR code",
    amount: "Amount",
    scanSend: "Scan QR & Send (Sim)",
    splitBill: "Multi-Currency Group Split",
    splitHint: "Each line: Name,Paid Amount,Currency",
    total: "Total",
    perPerson: "per person",
    settled: "All settled",
    globalAtm: "Global ATMs & Exchange Offices",
    directions: "Directions",
    sixJars: "6 Jars Budget",
    monthlyInc: "Monthly Income (KRW)",
    spent: "Spent",
    must100: "— must equal 100%",
    editJarsTitle: "Edit 6 Jars Allocation",
    cashflow: "Cash Flow Analysis",
    periods: ["1W", "1M", "3M", "6M", "1Y"],
    chartLegend: "Income (gray) · Expense (blue) · Over average (deep purple)",
    jarRadarTitle: "6 Jars Spending Radar",
    radarLegend: "Target % (dashed) vs. Actual Spending Share (filled)",
    addExpense: "Add Expense",
    travelExp: "Travel / Home Visit Expense",
    save: "Save",
    scanReceipt: "Scan Receipt (Demo)",
    subs: "Recurring Subscriptions",
    month: "/mo",
    dueDay: "Monthly on day",
    due24h: " · due within 24h!",
    addSub: "+ Add Subscription",
    travelMode: "Home Visit / Travel Mode",
    travelDesc: "Separate trip expenses from daily living stats",
    on: "ON",
    off: "OFF",
    travelSpent: "Travel spending:",
    finGoals: "Financial Goals",
    due: "due",
    needMonthly: "Monthly saving needed:",
    goalTip: "Tip: split ~",
    goalTip2: "/tx, exchange 4 times/mo at favorable rates.",
    addGoal: "+ Add Goal",
    healthScore: "Financial Health Score",
    keepUp: "Great job, keep it up!",
    aiChatTitle: "Chat with AI",
    aiPlaceholder: "Ask AI anything...",
    send: "Send",
    aiUnsupported: "Currently, the app does not support this feature.",
    rateWatch: "Target Exchange Rate Alert",
    threshold: "Target rate",
    setAlert: "Set Alert",
    currentSample: "Current (sample):",
    reached: "TARGET REACHED",
    notReached: "not reached",
    disclaimer: "Analysis is for reference only based on historical data and does not guarantee future exchange rates.",
    jarsDefault: ["Necessities", "Education", "Long-term Savings", "Play", "Investment", "Give / Home"],
    pWalletName: "Wallet Name",
    pCurrency: "Currency: ",
    pUnsupCur: "Unsupported currency",
    pType: "Type: Bank or Cash",
    pCountry: "Country",
    pBalance: "Balance",
    pDelWallet: "Delete this wallet?",
    pPrincipal: "Principal Amount",
    pStart: "Start Date (YYYY-MM-DD)",
    pMat: "Maturity Date (YYYY-MM-DD)",
    pRate: "Interest Rate %/yr",
    pSentUsd: "Amount sent (USD)",
    pSubName: "Subscription Name",
    pSubCur: "Currency: KRW or USD",
    pSubAmt: "Monthly Amount",
    pSubDay: "Billing Day (1-28)",
    pGoalName: "Goal Name (Tuition, Housing Deposit...)",
    pGoalTarget: "Target Amount",
    pGoalDl: "Deadline (YYYY-MM-DD)",
    pGoalSaved: "Already Saved",
    demoScanMsg: "Demo: auto-filled 15,800 KRW → Necessities jar. Connect OCR API for real scanning."
  },
  ko: {
    subtitle: "나의 자산 관리자",
    username: "아이디",
    password: "비밀번호",
    showHide: "표시/숨기기",
    loginBtn: "로그인",
    noAccount: "계정이 없으신가요?",
    registerNow: "회원가입",
    registerTitle: "회원가입",
    fullName: "성명",
    dob: "생년월일",
    email: "이메일 주소",
    phone: "전화번호",
    backToLogin: "← 로그인으로 돌아가기",
    fillAll: "모든 항목을 입력해 주세요",
    loginErr: "아이디 또는 비밀번호가 올바르지 않습니다",
    userExists: "이미 존재하는 아이디입니다",
    account: "계정",
    language: "언어",
    logout: "로그아웃",
    accountInfo: "계정 정보",
    saveChanges: "저장 및 업데이트",
    savedOk: "업데이트되었습니다!",
    nav: ["홈", "송금", "지출", "목표", "AI 비서"],
    totalAssets: "총 자산 (예적금 포함)",
    wallets: "지갑",
    walletsUnit: "개",
    edit: "수정",
    del: "삭제",
    addWallet: "+ 지갑 추가",
    savings: "예적금 계좌",
    matured: "만기 경과 D+",
    yr: "/년",
    estInterest: "예상 이자",
    visaShield: "비자 잔고 보호막",
    minBalReq: "유지해야 할 최소 잔고 (KRW)",
    safe: "안전",
    visaWarn: "경고: 가용 잔고가 기준선에 근접했습니다!",
    available: "가용 금액",
    radarLimit: "연간 $50,000 송금 한도 레이더",
    record: "+ 기록",
    taxNote: "안내: 5월 종합소득세/연말정산 참고용입니다.",
    intlCompare: "해외 송금 비교",
    best: "최적",
    fee: "수수료",
    sampleNote: "수수료 및 환율은 예시 데이터입니다.",
    myQr: "내 QR",
    simQr: "모의 QR 코드",
    amount: "금액",
    scanSend: "QR 스캔 및 송금 (모의)",
    splitBill: "다통화 더치페이 정산",
    splitHint: "각 줄: 이름,지불금액,통화",
    total: "총액",
    perPerson: "1인당",
    settled: "정산 완료",
    globalAtm: "글로벌 ATM 및 환전소",
    directions: "길찾기",
    sixJars: "6개의 항아리 예산",
    monthlyInc: "월 소득 (KRW)",
    spent: "지출",
    must100: "— 합계가 100%여야 합니다",
    editJarsTitle: "6개의 항아리 비율 수정",
    cashflow: "현금 흐름 분석",
    periods: ["1주", "1개월", "3개월", "6개월", "1년"],
    chartLegend: "수입 (회색) · 지출 (파랑) · 평균 초과 (진보라)",
    jarRadarTitle: "6개의 항아리 지출 레이더",
    radarLegend: "목표 비율 (점선) vs 실제 지출 비중 (채움)",
    addExpense: "지출 추가",
    travelExp: "여행 / 귀국 지출",
    save: "저장",
    scanReceipt: "영수증 스캔 (데모)",
    subs: "정기 구독",
    month: "/월",
    dueDay: "매월 결제일",
    due24h: " · 24시간 이내 결제 예정!",
    addSub: "+ 구독 추가",
    travelMode: "귀국 / 여행 모드",
    travelDesc: "여행 지출을 일상 생활비 통계와 분리합니다",
    on: "켜짐",
    off: "꺼짐",
    travelSpent: "여행 지출:",
    finGoals: "재무 목표",
    due: "기한",
    needMonthly: "월 필요 저축액:",
    goalTip: "팁: 회당 ~",
    goalTip2: "씩 월 4회 나누어 환전하세요.",
    addGoal: "+ 목표 추가",
    healthScore: "재무 건전성 점수",
    keepUp: "아주 좋습니다, 계속 유지하세요!",
    aiChatTitle: "AI와 대화하기",
    aiPlaceholder: "AI에게 무엇이든 물어보세요...",
    send: "전송",
    aiUnsupported: "현재 앱에서 이 기능을 지원하지 않습니다.",
    rateWatch: "목표 환율 알림",
    threshold: "목표 환율",
    setAlert: "알림 설정",
    currentSample: "현재 (예시):",
    reached: "목표 도달",
    notReached: "미도달",
    disclaimer: "과거 데이터를 기반으로 한 참고용 분석이며 미래 환율을 보장하지 않습니다.",
    jarsDefault: ["필수 생활비", "교육비", "장기 저축", "여가/유흥", "투자", "가족/송금"],
    pWalletName: "지갑 이름",
    pCurrency: "통화: ",
    pUnsupCur: "지원하지 않는 통화입니다",
    pType: "유형: Bank 또는 Cash",
    pCountry: "국가",
    pBalance: "잔액",
    pDelWallet: "이 지갑을 삭제할까요?",
    pPrincipal: "원금",
    pStart: "시작일 (YYYY-MM-DD)",
    pMat: "만기일 (YYYY-MM-DD)",
    pRate: "연이율 (%)",
    pSentUsd: "송금액 (USD)",
    pSubName: "구독 서비스명",
    pSubCur: "통화: KRW 또는 USD",
    pSubAmt: "월 결제액",
    pSubDay: "결제일 (1-28)",
    pGoalName: "목표 이름 (등록금, 보증금 등)",
    pGoalTarget: "목표 금액",
    pGoalDl: "목표 기한 (YYYY-MM-DD)",
    pGoalSaved: "현재 저축액",
    demoScanMsg: "데모: 15,800 KRW → 필수 생활비 항아리로 자동 입력되었습니다."
  },
  ru: {
    subtitle: "Мой финансовый менеджер",
    username: "Логин",
    password: "Пароль",
    showHide: "Показать/Скрыть",
    loginBtn: "Войти",
    noAccount: "Нет аккаунта?",
    registerNow: "Регистрация",
    registerTitle: "Регистрация",
    fullName: "Полное имя",
    dob: "Дата рождения",
    email: "Электронная почта",
    phone: "Номер телефона",
    backToLogin: "← Назад ко входу",
    fillAll: "Пожалуйста, заполните все поля",
    loginErr: "Неверный логин или пароль",
    userExists: "Логин уже существует",
    account: "Аккаунт",
    language: "Язык",
    logout: "Выйти",
    accountInfo: "Данные аккаунта",
    saveChanges: "Сохранить и обновить",
    savedOk: "Успешно обновлено!",
    nav: ["Главная", "Перевод", "Расходы", "Цели", "ИИ-помощник"],
    totalAssets: "Общие активы (вкл. вклады)",
    wallets: "Кошельки",
    walletsUnit: "шт.",
    edit: "Изм.",
    del: "Удалить",
    addWallet: "+ Добавить кошелек",
    savings: "Сберегательные счета",
    matured: "Истек D+",
    yr: "/год",
    estInterest: "ожид. доход",
    visaShield: "Контроль баланса для визы",
    minBalReq: "Минимальный остаток (KRW)",
    safe: "Безопасно",
    visaWarn: "Внимание: доступный баланс близок к порогу!",
    available: "доступно",
    radarLimit: "Лимит переводов $50,000/год",
    record: "+ Записать",
    taxNote: "Напоминание: возврат налогов в мае. Справочно.",
    intlCompare: "Сравнение международных переводов",
    best: "Лучший",
    fee: "Комиссия",
    sampleNote: "Комиссии и курсы указаны для примера.",
    myQr: "Мой QR",
    simQr: "тестовый QR-код",
    amount: "Сумма",
    scanSend: "Сканировать QR и отправить",
    splitBill: "Разделение счета в разных валютах",
    splitHint: "Каждая строка: Имя,Сумма,Валюта",
    total: "Всего",
    perPerson: "на человека",
    settled: "Все рассчитались",
    globalAtm: "Банкоматы и обменники",
    directions: "Маршрут",
    sixJars: "Метод 6 кувшинов",
    monthlyInc: "Месячный доход (KRW)",
    spent: "Потрачено",
    must100: "— должно быть ровно 100%",
    editJarsTitle: "Настройка 6 кувшинов",
    cashflow: "Анализ денежных потоков",
    periods: ["1Н", "1М", "3М", "6М", "1Г"],
    chartLegend: "Доход (серый) · Расход (синий) · Выше среднего (фиол.)",
    jarRadarTitle: "Радар расходов по 6 кувшинам",
    radarLegend: "План % (пунктир) vs Факт расходов (заливка)",
    addExpense: "Добавить расход",
    travelExp: "Поездки / Домой",
    save: "Сохранить",
    scanReceipt: "Скан чека (Демо)",
    subs: "Регулярные подписки",
    month: "/мес",
    dueDay: "Ежемесячно, число:",
    due24h: " · оплата в течение 24ч!",
    addSub: "+ Добавить подписку",
    travelMode: "Режим поездки / домой",
    travelDesc: "Отделяет расходы в поездке от обычных",
    on: "ВКЛ",
    off: "ВЫКЛ",
    travelSpent: "Расходы в поездке:",
    finGoals: "Финансовые цели",
    due: "срок",
    needMonthly: "Нужно откладывать в месяц:",
    goalTip: "Совет: делите по ~",
    goalTip2: ", меняйте 4 раза в месяц.",
    addGoal: "+ Добавить цель",
    healthScore: "Индекс финансового здоровья",
    keepUp: "Отличный результат, так держать!",
    aiChatTitle: "Чат с ИИ",
    aiPlaceholder: "Задайте вопрос ИИ...",
    send: "Отпр.",
    aiUnsupported: "В настоящее время приложение не поддерживает эту функцию.",
    rateWatch: "Отслеживание курса валют",
    threshold: "Целевой курс",
    setAlert: "Создать уведомление",
    currentSample: "Текущий (пример):",
    reached: "ЦЕЛЬ ДОСТИГНУТА",
    notReached: "не достигнута",
    disclaimer: "Анализ носит справочный характер и не гарантирует будущий курс.",
    jarsDefault: ["Необходимое", "Образование", "Накопления", "Развлечения", "Инвестиции", "Помощь / Дом"],
    pWalletName: "Название кошелька",
    pCurrency: "Валюта: ",
    pUnsupCur: "Валюта не поддерживается",
    pType: "Тип: Bank или Cash",
    pCountry: "Страна",
    pBalance: "Баланс",
    pDelWallet: "Удалить этот кошелек?",
    pPrincipal: "Основная сумма",
    pStart: "Дата открытия (ГГГГ-ММ-ДД)",
    pMat: "Дата закрытия (ГГГГ-ММ-ДД)",
    pRate: "Ставка %/год",
    pSentUsd: "Отправлено (USD)",
    pSubName: "Название подписки",
    pSubCur: "Валюта: KRW или USD",
    pSubAmt: "Сумма в месяц",
    pSubDay: "День списания (1-28)",
    pGoalName: "Название цели",
    pGoalTarget: "Целевая сумма",
    pGoalDl: "Срок (ГГГГ-ММ-ДД)",
    pGoalSaved: "Уже накоплено",
    demoScanMsg: "Демо: заполнено 15,800 KRW → Необходимое."
  },
  be: {
    subtitle: "Мой фінансавы менеджар",
    username: "Лагін",
    password: "Пароль",
    showHide: "Паказаць/Схаваць",
    loginBtn: "Увайсці",
    noAccount: "Няма акаўнта?",
    registerNow: "Рэгістрацыя",
    registerTitle: "Рэгістрацыя",
    fullName: "Поўнае імя",
    dob: "Дата нараджэння",
    email: "Электронная пошта",
    phone: "Нумар тэлефона",
    backToLogin: "← Назад да ўваходу",
    fillAll: "Калі ласка, запоўніце ўсе палі",
    loginErr: "Няправільны лагін або пароль",
    userExists: "Лагін ужо існуе",
    account: "Акаўнт",
    language: "Мова",
    logout: "Выйсці",
    accountInfo: "Даныя акаўнта",
    saveChanges: "Захаваць і абнавіць",
    savedOk: "Паспяхова абноўлена!",
    nav: ["Галоўная", "Перавод", "Выдаткі", "Мэты", "ІІ-памочнік"],
    totalAssets: "Агульныя актывы (укл. уклады)",
    wallets: "Кашалькі",
    walletsUnit: "шт.",
    edit: "Змян.",
    del: "Выдаліць",
    addWallet: "+ Дадаць кашалёк",
    savings: "Ашчадныя рахункі",
    matured: "Скончыўся D+",
    yr: "/год",
    estInterest: "чак. даход",
    visaShield: "Кантроль балансу для візы",
    minBalReq: "Мінімальны астатак (KRW)",
    safe: "Бяспечна",
    visaWarn: "Увага: даступны баланс блізкі да парога!",
    available: "даступна",
    radarLimit: "Ліміт пераводаў $50,000/год",
    record: "+ Запісаць",
    taxNote: "Напамін: вяртанне падаткаў у маі. Даведачна.",
    intlCompare: "Параўнанне міжнародных пераводаў",
    best: "Лепшы",
    fee: "Камісія",
    sampleNote: "Камісіі і курсы паказаны для прыкладу.",
    myQr: "Мой QR",
    simQr: "тэставы QR-код",
    amount: "Сума",
    scanSend: "Сканаваць QR і адправіць",
    splitBill: "Падзел рахунку ў розных валютах",
    splitHint: "Кожны радок: Імя,Сума,Валюта",
    total: "Усяго",
    perPerson: "на чалавека",
    settled: "Усе разлічыліся",
    globalAtm: "Банкаматы і абменнікі",
    directions: "Маршрут",
    sixJars: "Метад 6 збаноў",
    monthlyInc: "Месячны даход (KRW)",
    spent: "Выдаткавана",
    must100: "— павінна быць роўна 100%",
    editJarsTitle: "Налада 6 збаноў",
    cashflow: "Аналіз грашовых патокаў",
    periods: ["1Т", "1М", "3М", "6М", "1Г"],
    chartLegend: "Даход (шэры) · Выдаткі (сіні) · Вышэй за сярэдні (фіял.)",
    jarRadarTitle: "Радар выдаткаў па 6 збанах",
    radarLegend: "План % (пункцір) vs Факт выдаткаў (заліўка)",
    addExpense: "Дадаць выдатак",
    travelExp: "Паездкі / Дадому",
    save: "Захаваць",
    scanReceipt: "Скан чэка (Дэма)",
    subs: "Рэгулярныя падпіскі",
    month: "/мес",
    dueDay: "Штомесяц, чысло:",
    due24h: " · аплата на працягу 24г!",
    addSub: "+ Дадаць падпіску",
    travelMode: "Рэжым паездкі / дадому",
    travelDesc: "Аддзяляе выдаткі ў паездцы ад звычайных",
    on: "УКЛ",
    off: "ВЫКЛ",
    travelSpent: "Выдаткі ў паездцы:",
    finGoals: "Фінансавыя мэты",
    due: "тэрмін",
    needMonthly: "Трэба адкладаць у месяц:",
    goalTip: "Парада: дзяліце па ~",
    goalTip2: ", мяняйце 4 разы на месяц.",
    addGoal: "+ Дадаць мэту",
    healthScore: "Індэкс фінансавага здароўя",
    keepUp: "Выдатны вынік, так трымаць!",
    aiChatTitle: "Чат з ІІ",
    aiPlaceholder: "Задайце пытанне ІІ...",
    send: "Адпр.",
    aiUnsupported: "У цяперашні час праграма не падтрымлівае гэтую функцыю.",
    rateWatch: "Адсочванне курсу валют",
    threshold: "Мэтавы курс",
    setAlert: "Стварыць апавяшчэнне",
    currentSample: "Бягучы (прыклад):",
    reached: "МЭТА ДАСЯГНУТА",
    notReached: "не дасягнута",
    disclaimer: "Аналіз носіць даведачны характар і не гарантуе будучы курс.",
    jarsDefault: ["Неабходнае", "Адукацыя", "Назапашванні", "Забавы", "Інвестыцыі", "Дапамога / Дом"],
    pWalletName: "Назва кашалька",
    pCurrency: "Валюта: ",
    pUnsupCur: "Валюта не падтрымліваецца",
    pType: "Тып: Bank або Cash",
    pCountry: "Краіна",
    pBalance: "Баланс",
    pDelWallet: "Выдаліць гэты кашалёк?",
    pPrincipal: "Асноўная сума",
    pStart: "Дата адкрыцця (ГГГГ-ММ-ДД)",
    pMat: "Дата закрыцця (ГГГГ-ММ-ДД)",
    pRate: "Стаўка %/год",
    pSentUsd: "Адпраўлена (USD)",
    pSubName: "Назва падпіскі",
    pSubCur: "Валюта: KRW або USD",
    pSubAmt: "Сума ў месяц",
    pSubDay: "Дзень спісання (1-28)",
    pGoalName: "Назва мэты",
    pGoalTarget: "Мэтавая сума",
    pGoalDl: "Тэрмін (ГГГГ-ММ-ДД)",
    pGoalSaved: "Ужо назапашана",
    demoScanMsg: "Дэма: запоўнена 15,800 KRW → Неабходнае."
  },
  uz: {
    subtitle: "Shaxsiy moliya menejeri",
    username: "Login",
    password: "Parol",
    showHide: "Ko'rsatish/Yashirish",
    loginBtn: "Kirish",
    noAccount: "Hisobingiz yo'qmi?",
    registerNow: "Ro'yxatdan o'tish",
    registerTitle: "Ro'yxatdan o'tish",
    fullName: "To'liq ism",
    dob: "Tug'ilgan sana",
    email: "Elektron pochta",
    phone: "Telefon raqami",
    backToLogin: "← Kirishga qaytish",
    fillAll: "Barcha maydonlarni to'ldiring",
    loginErr: "Login yoki parol noto'g'ri",
    userExists: "Bu login band",
    account: "Hisob",
    language: "Til",
    logout: "Chiqish",
    accountInfo: "Hisob ma'lumotlari",
    saveChanges: "Saqlash va yangilash",
    savedOk: "Muvaffaqiyatli yangilandi!",
    nav: ["Asosiy", "O'tkazma", "Xarajat", "Maqsad", "AI Yordamchi"],
    totalAssets: "Jami aktivlar (omonatlar bilan)",
    wallets: "Hamyonlar",
    walletsUnit: "ta",
    edit: "Tahrir",
    del: "O'chirish",
    addWallet: "+ Hamyon qo'shish",
    savings: "Omonat hisoblari",
    matured: "Muddati o'tgan D+",
    yr: "/yil",
    estInterest: "kutilayotgan foiz",
    visaShield: "Viza balansi himoyasi",
    minBalReq: "Minimal qoldiq talabi (KRW)",
    safe: "Xavfsiz",
    visaWarn: "Ogohlantirish: mavjud balans chegaraga yaqin!",
    available: "mavjud",
    radarLimit: "Yillik $50,000 o'tkazma radari",
    record: "+ Kiritish",
    taxNote: "Eslatma: May oyida soliq hisob-kitobi uchun.",
    intlCompare: "Xalqaro o'tkazmalarni taqqoslash",
    best: "Eng yaxshi",
    fee: "Komissiya",
    sampleNote: "Komissiya va kurslar namuna sifatida berilgan.",
    myQr: "Mening QR",
    simQr: "simulyatsiya QR kodi",
    amount: "Miqdor",
    scanSend: "QR skanerlash va yuborish",
    splitBill: "Ko'p valyutali hisobni bo'lish",
    splitHint: "Har bir qator: Ism,To'langan summa,Valyuta",
    total: "Jami",
    perPerson: "kishi boshiga",
    settled: "Hisob-kitob tugallandi",
    globalAtm: "Global bankomatlar va ayirboshlash",
    directions: "Yo'nalish",
    sixJars: "6 ko'za byudjeti",
    monthlyInc: "Oylik daromad (KRW)",
    spent: "Sarflandi",
    must100: "— jami 100% bo'lishi kerak",
    editJarsTitle: "6 ko'za foizlarini tahrirlash",
    cashflow: "Pul oqimi tahlili",
    periods: ["1H", "1O", "3O", "6O", "1Y"],
    chartLegend: "Daromad (kulrang) · Xarajat (ko'k) · O'rtachadan yuqori (binafsha)",
    jarRadarTitle: "6 ko'za xarajatlar radari",
    radarLegend: "Maqsad % (punktir) vs Haqiqiy xarajat ulushi (to'ldirilgan)",
    addExpense: "Xarajat qo'shish",
    travelExp: "Sayohat / Uyga safar xarajati",
    save: "Saqlash",
    scanReceipt: "Chekni skanerlash (Demo)",
    subs: "Doimiy obunalar",
    month: "/oy",
    dueDay: "Har oyning kuni:",
    due24h: " · 24 soat ichida to'lanadi!",
    addSub: "+ Obuna qo'shish",
    travelMode: "Sayohat / Uyga qaytish rejimi",
    travelDesc: "Sayohat xarajatlarini kundalik xarajatlardan ajratadi",
    on: "YONIQ",
    off: "O'CHIQ",
    travelSpent: "Sayohat xarajati:",
    finGoals: "Moliyaviy maqsadlar",
    due: "muddat",
    needMonthly: "Oylik jamg'arish kerak:",
    goalTip: "Maslahat: har safar ~",
    goalTip2: " dan oyiga 4 marta almashtiring.",
    addGoal: "+ Maqsad qo'shish",
    healthScore: "Moliyaviy salomatlik bali",
    keepUp: "Ajoyib natija, shunday davom eting!",
    aiChatTitle: "AI bilan suhbat",
    aiPlaceholder: "AI dan istalgan narsani so'rang...",
    send: "Yuborish",
    aiUnsupported: "Hozirda ilova ushbu funksiyani qo'llab-quvvatlamaydi.",
    rateWatch: "Maqsadli valyuta kursi ogohlantirishi",
    threshold: "Maqsadli kurs",
    setAlert: "Ogohlantirish o'rnatish",
    currentSample: "Joriy (namuna):",
    reached: "MAQSADGA ERISHILDI",
    notReached: "erishilmadi",
    disclaimer: "Tahlil faqat ma'lumot uchun bo'lib, kelajakdagi kursni kafolatlamaydi.",
    jarsDefault: ["Zaruriy xarajatlar", "Ta'lim", "Uzoq muddatli jamg'arma", "Ko'ngilochar", "Investitsiya", "Uyga yuborish"],
    pWalletName: "Hamyon nomi",
    pCurrency: "Valyuta: ",
    pUnsupCur: "Qo'llab-quvvatlanmaydigan valyuta",
    pType: "Turi: Bank yoki Cash",
    pCountry: "Mamlakat",
    pBalance: "Balans",
    pDelWallet: "Ushbu hamyon o'chirilsinmi?",
    pPrincipal: "Asosiy summa",
    pStart: "Boshlanish sanasi (YYYY-MM-DD)",
    pMat: "Tugash sanasi (YYYY-MM-DD)",
    pRate: "Yillik foiz stavkasi (%)",
    pSentUsd: "Yuborilgan summa (USD)",
    pSubName: "Obuna nomi",
    pSubCur: "Valyuta: KRW yoki USD",
    pSubAmt: "Oylik summa",
    pSubDay: "To'lov kuni (1-28)",
    pGoalName: "Maqsad nomi",
    pGoalTarget: "Maqsadli summa",
    pGoalDl: "Muddat (YYYY-MM-DD)",
    pGoalSaved: "Jamg'arilgan summa",
    demoScanMsg: "Demo: 15,800 KRW → Zaruriy xarajatlar ko'zasiga kiritildi."
  },
  zh: {
    subtitle: "个人财务管家",
    username: "用户名",
    password: "密码",
    showHide: "显示/隐藏",
    loginBtn: "登录",
    noAccount: "还没有账号？",
    registerNow: "立即注册",
    registerTitle: "注册账号",
    fullName: "姓名",
    dob: "出生日期",
    email: "电子邮箱",
    phone: "手机号码",
    backToLogin: "← 返回登录",
    fillAll: "请填写所有字段",
    loginErr: "用户名或密码错误",
    userExists: "用户名已存在",
    account: "账户",
    language: "语言",
    logout: "退出登录",
    accountInfo: "账户信息",
    saveChanges: "保存并更新",
    savedOk: "更新成功！",
    nav: ["首页", "汇款", "支出", "目标", "AI 助手"],
    totalAssets: "总资产（含定期存款）",
    wallets: "钱包",
    walletsUnit: "个",
    edit: "编辑",
    del: "删除",
    addWallet: "+ 添加钱包",
    savings: "定期存款",
    matured: "已到期 D+",
    yr: "/年",
    estInterest: "预计利息",
    visaShield: "签证余额保护盾",
    minBalReq: "最低保留余额 (KRW)",
    safe: "安全",
    visaWarn: "警告：可用余额接近警戒线！",
    available: "可用",
    radarLimit: "年度 $50,000 汇款额度雷达",
    record: "+ 记录",
    taxNote: "提示：5月税务结算/退税参考，仅供参考。",
    intlCompare: "国际汇款对比",
    best: "最优",
    fee: "手续费",
    sampleNote: "手续费和汇率为示例数据，需连接实时 API。",
    myQr: "我的二维码",
    simQr: "模拟二维码",
    amount: "金额",
    scanSend: "扫码转账（模拟）",
    splitBill: "多币种AA分账",
    splitHint: "每行格式：姓名,已付金额,币种",
    total: "总计",
    perPerson: "每人",
    settled: "已结清",
    globalAtm: "全球 ATM 与换汇点",
    directions: "导航",
    sixJars: "六个罐子预算法",
    monthlyInc: "月收入 (KRW)",
    spent: "已支出",
    must100: "— 总和必须等于 100%",
    editJarsTitle: "编辑六个罐子比例",
    cashflow: "现金流分析",
    periods: ["1周", "1月", "3月", "6月", "1年"],
    chartLegend: "收入（灰）· 支出（蓝）· 超出平均值（深紫）",
    jarRadarTitle: "六罐支出雷达图",
    radarLegend: "目标比例（虚线） vs 实际支出占比（填充）",
    addExpense: "添加支出",
    travelExp: "旅游 / 回国支出",
    save: "保存",
    scanReceipt: "扫描小票（演示）",
    subs: "定期订阅",
    month: "/月",
    dueDay: "每月扣款日：",
    due24h: " · 24小时内扣款！",
    addSub: "+ 添加订阅",
    travelMode: "回国 / 旅游模式",
    travelDesc: "将旅行支出与日常开销统计分开",
    on: "开启",
    off: "关闭",
    travelSpent: "旅行支出：",
    finGoals: "财务目标",
    due: "截止",
    needMonthly: "每月需储蓄：",
    goalTip: "建议：每次约 ",
    goalTip2: "，每月分4次在汇率好时兑换。",
    addGoal: "+ 添加目标",
    healthScore: "财务健康评分",
    keepUp: "非常棒，请继续保持！",
    aiChatTitle: "与 AI 对话",
    aiPlaceholder: "向 AI 提问...",
    send: "发送",
    aiUnsupported: "当前应用暂不支持此功能。",
    rateWatch: "目标汇率提醒",
    threshold: "目标汇率",
    setAlert: "设置提醒",
    currentSample: "当前（示例）：",
    reached: "已达到目标",
    notReached: "未达到",
    disclaimer: "分析仅基于历史数据供参考，不保证未来汇率走势。",
    jarsDefault: ["必要开支", "教育学习", "长期储蓄", "娱乐消费", "投资理财", "寄回家用"],
    pWalletName: "钱包名称",
    pCurrency: "币种：",
    pUnsupCur: "不支持的币种",
    pType: "类型：Bank 或 Cash",
    pCountry: "国家/地区",
    pBalance: "余额",
    pDelWallet: "确定删除此钱包？",
    pPrincipal: "本金",
    pStart: "起息日 (YYYY-MM-DD)",
    pMat: "到期日 (YYYY-MM-DD)",
    pRate: "年利率 %",
    pSentUsd: "已汇出金额 (USD)",
    pSubName: "订阅名称",
    pSubCur: "币种：KRW 或 USD",
    pSubAmt: "每月金额",
    pSubDay: "扣款日 (1-28)",
    pGoalName: "目标名称（学费、押金等）",
    pGoalTarget: "目标金额",
    pGoalDl: "截止日期 (YYYY-MM-DD)",
    pGoalSaved: "已存金额",
    demoScanMsg: "演示：已自动填入 15,800 KRW → 必要开支罐。"
  },
  vi: {
    subtitle: "Quản lý tài chính cá nhân",
    username: "Tên đăng nhập",
    password: "Mật khẩu",
    showHide: "Hiện/Ẩn",
    loginBtn: "Đăng nhập",
    noAccount: "Chưa có tài khoản?",
    registerNow: "Đăng ký ngay",
    registerTitle: "Đăng ký",
    fullName: "Họ và tên",
    dob: "Ngày tháng năm sinh",
    email: "Địa chỉ Email",
    phone: "Số điện thoại",
    backToLogin: "← Quay lại đăng nhập",
    fillAll: "Vui lòng điền đủ tất cả các trường",
    loginErr: "Sai tên đăng nhập hoặc mật khẩu",
    userExists: "Tên đăng nhập đã tồn tại",
    account: "Tài khoản",
    language: "Ngôn ngữ",
    logout: "Đăng xuất",
    accountInfo: "Thông tin tài khoản",
    saveChanges: "Lưu & Cập nhật",
    savedOk: "Cập nhật thành công!",
    nav: ["Trang chủ", "Chuyển tiền", "Chi tiêu", "Mục tiêu", "Trợ lý AI"],
    totalAssets: "Tổng tài sản (gồm sổ tiết kiệm)",
    wallets: "Ví tiền",
    walletsUnit: "ví",
    edit: "Sửa",
    del: "Xóa",
    addWallet: "+ Thêm ví",
    savings: "Sổ tiết kiệm",
    matured: "Đã đáo hạn D+",
    yr: "/năm",
    estInterest: "lãi dự kiến",
    visaShield: "Lá chắn số dư Visa",
    minBalReq: "Số dư tối thiểu cần giữ (KRW)",
    safe: "An toàn",
    visaWarn: "Cảnh báo: số dư khả dụng sát ngưỡng!",
    available: "khả dụng",
    radarLimit: "Radar hạn mức $50,000/năm",
    record: "+ Ghi nhận",
    taxNote: "Nhắc: quyết toán/hoàn thuế vào tháng 5. Chỉ mang tính tham khảo.",
    intlCompare: "So sánh chuyển tiền quốc tế",
    best: "Tốt nhất",
    fee: "Phí",
    sampleNote: "Phí và biên độ tỷ giá là số mẫu; cần nối API thật.",
    myQr: "My QR",
    simQr: "mã QR mô phỏng",
    amount: "Số tiền",
    scanSend: "Quét QR & gửi (mô phỏng)",
    splitBill: "Chia tiền nhóm đa tiền tệ",
    splitHint: "Mỗi dòng: Tên,Số tiền đã trả,Tiền tệ",
    total: "Tổng",
    perPerson: "mỗi người",
    settled: "Đã cân bằng",
    globalAtm: "Global ATM & tiệm đổi tiền",
    directions: "Chỉ đường",
    sixJars: "6 chiếc lọ",
    monthlyInc: "Thu nhập tháng (KRW)",
    spent: "Đã chi",
    must100: "— cần đúng 100%",
    editJarsTitle: "Chỉnh sửa tỷ lệ 6 chiếc lọ",
    cashflow: "Phân tích dòng tiền",
    periods: ["1 Tuần", "1 Tháng", "3 Tháng", "6 Tháng", "1 Năm"],
    chartLegend: "Thu nhập (xám) · Chi tiêu (xanh) · Chi vượt mức trung bình (tím đậm)",
    jarRadarTitle: "Biểu đồ Radar chi tiêu 6 chiếc lọ",
    radarLegend: "Mục tiêu % (nét đứt) vs Tỷ trọng chi thực tế (vùng tô)",
    addExpense: "Thêm khoản chi",
    travelExp: "Chi tiêu du lịch/về nước",
    save: "Lưu",
    scanReceipt: "Quét hóa đơn (demo)",
    subs: "Gói đăng ký định kỳ",
    month: "/tháng",
    dueDay: "Ngày thanh toán hằng tháng:",
    due24h: " · thanh toán trong 24h tới!",
    addSub: "+ Thêm gói",
    travelMode: "Chế độ Về nước / Du lịch",
    travelDesc: "Chi tiêu chuyến đi tách khỏi thống kê sinh hoạt",
    on: "BẬT",
    off: "TẮT",
    travelSpent: "Chi tiêu du lịch:",
    finGoals: "Mục tiêu tài chính",
    due: "hạn",
    needMonthly: "Cần để dành mỗi tháng:",
    goalTip: "Gợi ý: chia ~",
    goalTip2: "/lần, đổi 4 lần/tháng khi tỷ giá thuận lợi.",
    addGoal: "+ Thêm mục tiêu",
    healthScore: "Điểm sức khỏe tài chính",
    keepUp: "Tuyệt vời, hãy duy trì!",
    aiChatTitle: "Chat với AI",
    aiPlaceholder: "Nhập câu hỏi cho AI...",
    send: "Gửi",
    aiUnsupported: "Hiện tại app chưa hỗ trợ chức năng này",
    rateWatch: "Canh tỷ giá mục tiêu",
    threshold: "Ngưỡng tỷ giá",
    setAlert: "Đặt cảnh báo",
    currentSample: "Hiện tại (mẫu):",
    reached: "ĐÃ ĐẠT ngưỡng",
    notReached: "chưa đạt",
    disclaimer: "Phân tích chỉ mang tính tham khảo dựa trên dữ liệu lịch sử, không cam kết dự đoán chính xác tỷ giá tương lai.",
    jarsDefault: ["Thiết yếu", "Học phí/Giáo dục", "Tiết kiệm dài hạn", "Hưởng thụ", "Đầu tư", "Gửi về nhà"],
    pWalletName: "Tên ví",
    pCurrency: "Tiền tệ: ",
    pUnsupCur: "Tiền tệ không hỗ trợ",
    pType: "Loại: Bank hoặc Cash",
    pCountry: "Quốc gia",
    pBalance: "Số dư",
    pDelWallet: "Xóa ví này?",
    pPrincipal: "Số tiền gốc",
    pStart: "Ngày mở (YYYY-MM-DD)",
    pMat: "Ngày đáo hạn (YYYY-MM-DD)",
    pRate: "Lãi suất %/năm",
    pSentUsd: "Số tiền đã chuyển (USD)",
    pSubName: "Tên gói",
    pSubCur: "Tiền tệ: KRW hoặc USD",
    pSubAmt: "Số tiền/tháng",
    pSubDay: "Ngày thanh toán (1-28)",
    pGoalName: "Tên mục tiêu (học phí, tiền cọc nhà...)",
    pGoalTarget: "Số tiền mục tiêu",
    pGoalDl: "Hạn chót (YYYY-MM-DD)",
    pGoalSaved: "Đã tích lũy",
    demoScanMsg: "Demo: đã điền mẫu 15,800 KRW → hũ Thiết yếu."
  }
};

const t = k => (I18N[lang] || I18N.en)[k] || I18N.en[k] || k;
const JP = [40, 15, 15, 10, 10, 10];
let S, U, tab = 0, per = 30;

async function api(a, p) {
  if (API) {
    const r = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ action: a, ...p })
    });
    return r.json();
  }
  const us = ld("mf_users") || [{
    id: 1,
    username: "monify",
    fullName: "Monify Demo",
    dob: "2000-01-01",
    password: "828282",
    email: "demo@monify.app",
    phone: "+82-10-1234-5678"
  }];
  if (a == "login") {
    const u = us.find(x => x.username == p.username && x.password == p.password);
    return u ? { ok: 1, user: u, data: ld("mf_d" + u.id) } : { ok: 0, msg: t("loginErr") };
  }
  if (a == "register") {
    if (us.some(x => x.username == p.username)) return { ok: 0, msg: t("userExists") };
    const u = { ...p, id: Math.max(...us.map(x => x.id)) + 1 };
    us.push(u);
    sv("mf_users", us);
    return { ok: 1, user: u };
  }
  if (a == "updateProfile") {
    const idx = us.findIndex(x => x.id == p.userId);
    if (idx > -1) {
      us[idx].email = p.email;
      us[idx].phone = p.phone;
      sv("mf_users", us);
      return { ok: 1, user: us[idx] };
    }
    return { ok: 0 };
  }
  if (a == "save") {
    sv("mf_d" + p.userId, p.data);
    return { ok: 1 };
  }
}

const save = () => api("save", { userId: U.id, data: S });
function blank() {
  return {
    base: "KRW",
    wallets: [],
    savings: [],
    tx: [],
    jars: I18N.en.jarsDefault.map((n, i) => ({ n, p: JP[i] })),
    goals: [],
    subs: [],
    visa: 1e7,
    sent: 0,
    inc: 3e6,
    travel: false,
    alerts: []
  };
}

function seed() {
  const s = blank(), w = (id, name, type, country, cur, bal) => ({ id, name, type, country, cur, bal });
  s.wallets = [
    w(1, "Toss Bank", "Bank", "South Korea", "KRW", 1e6),
    w(2, "Vietcombank", "Bank", "Vietnam", "VND", 3e6),
    w(3, "USD Cash", "Cash", "Global", "USD", 1000),
    w(4, "VND Cash", "Cash", "Vietnam", "VND", 7e6),
    w(5, "KRW Cash", "Cash", "South Korea", "KRW", 3e5)
  ];
  s.savings = [
    { id: 1, bank: "Korea Savings", country: "South Korea", cur: "KRW", principal: 1e7, start: "2025-06-03", mat: "2026-06-03", rate: 3 },
    { id: 2, bank: "Vietnam Savings", country: "Vietnam", cur: "VND", principal: 2e8, start: "2026-06-03", mat: "2027-06-03", rate: 5 }
  ];
  s.subs = [
    { n: "Coupang Wow", amt: 7890, cur: "KRW", day: 5 },
    { n: "Netflix", amt: 13.99, cur: "USD", day: 12 },
    { n: "ChatGPT", amt: 20, cur: "USD", day: 20 }
  ];
  s.sent = 12000;
  s.goals = [{ n: "Next Semester Tuition", t: 8e6, cur: "KRW", dl: "2027-02-28", saved: 2e6 }];
  for (let m = 0; m < 12; m++) {
    [[10, "Income", "", 3e6], [3, "Expense", 0, 7e5 + m % 3 * 8e4], [12, "Expense", 3, 25e4 + m % 4 * 9e4], [24, "Expense", 1, 3e5]].forEach(([d, ty, j, a], i) => {
      const x = new Date();
      x.setDate(1);
      x.setMonth(x.getMonth() - m);
      x.setDate(d);
      if (x > new Date()) return;
      s.tx.push({ id: "s" + m + i, date: x.toISOString().slice(0, 10), type: ty, cur: "KRW", amt: a, jar: j, wallet: 1, travel: false, note: "" });
    });
  }
  return s;
}

const tot = (c = S.base) => S.wallets.reduce((a, w) => a + cv(w.bal, w.cur, c), 0) + S.savings.reduce((a, s) => a + cv(s.principal, s.cur, c), 0);
const days = d => Math.ceil((new Date(d) - new Date()) / 864e5);
const islandHTML = `<div class="dynamic-island"></div>`;

/* ---------- Launch Screen (lauchscreen.jpg in root) ---------- */
$("#app").innerHTML = `${islandHTML}<div class="launch-screen"><img src="./lauchscreen.jpg" alt="Launch Screen" onerror="this.onerror=null;this.src='./launchscreen.jpg'"></div>`;
setTimeout(login, 2000);

const eye = i => { const x = $("#" + i); x.type = x.type == "password" ? "text" : "password"; };

/* ---------- Auth Screens (logo.png centered in upper half) ---------- */
function login() {
  menuOpen = false;
  showAccountModal = false;
  showJarEditModal = false;
  $("#app").innerHTML = `${islandHTML}
  <div class="auth-wrap">
    <div class="auth-top">
      <img src="./logo.png" class="auth-logo" alt="Monify" onerror="this.outerHTML='<h1>Monify</h1>'">
      <p class="sm">${t("subtitle")}</p>
    </div>
    <div class="auth-form">
      <input id="u" placeholder="${t("username")}" autocomplete="username">
      <div class="pw">
        <input id="p" type="password" placeholder="${t("password")}">
        <a onclick="eye('p')">${t("showHide")}</a>
      </div>
      <p id="m" class="sm" style="color:var(--d);margin-top:4px"></p>
      <br>
      <button class="btn" style="width:100%" onclick="doLogin()">${t("loginBtn")}</button>
      <p class="sm" style="margin-top:14px;text-align:center">${t("noAccount")} <a onclick="reg()">${t("registerNow")}</a></p>
    </div>
  </div>`;
}

async function doLogin() {
  const r = await api("login", { username: $("#u").value.trim(), password: $("#p").value });
  if (!r.ok) return $("#m").textContent = r.msg || t("loginErr");
  U = r.user;
  S = { ...blank(), ...(r.data || (U.id == 1 ? seed() : {})) };
  if (!r.data) save();
  tab = 0;
  chatHistory = [];
  draw();
}

function reg() {
  $("#app").innerHTML = `${islandHTML}
  <div class="auth-wrap">
    <div class="auth-top" style="min-height:24%">
      <img src="./logo.png" class="auth-logo" style="max-height:85px" alt="Monify" onerror="this.outerHTML='<h2>Monify</h2>'">
      <h2>${t("registerTitle")}</h2>
    </div>
    <div class="auth-form">
      <input id="ru" placeholder="${t("username")}">
      <input id="rn" placeholder="${t("fullName")}">
      <input id="rd" type="date" title="${t("dob")}">
      <div class="pw">
        <input id="rp" type="password" placeholder="${t("password")}">
        <a onclick="eye('rp')">${t("showHide")}</a>
      </div>
      <input id="re" type="email" placeholder="${t("email")}">
      <input id="rph" type="tel" placeholder="${t("phone")}">
      <p id="m" class="sm" style="color:var(--d);margin-top:4px"></p>
      <button class="btn" style="width:100%;margin-top:8px" onclick="doReg()">${t("registerTitle")}</button>
      <p class="sm" style="margin-top:12px;text-align:center"><a onclick="login()">${t("backToLogin")}</a></p>
    </div>
  </div>`;
}

async function doReg() {
  const p = {
    username: $("#ru").value.trim(),
    fullName: $("#rn").value.trim(),
    dob: $("#rd").value,
    password: $("#rp").value,
    email: $("#re").value.trim(),
    phone: $("#rph").value.trim()
  };
  if (Object.values(p).some(v => !v)) return $("#m").textContent = t("fillAll");
  const r = await api("register", p);
  if (!r.ok) return $("#m").textContent = r.msg;
  U = r.user;
  S = blank();
  save();
  tab = 0;
  chatHistory = [];
  draw();
}

/* ---------- Top Header, Hamburger Menu & Account Modal ---------- */
function toggleMenu(e) {
  if (e) e.stopPropagation();
  menuOpen = !menuOpen;
  draw();
}

function changeLang(newLang) {
  lang = newLang;
  localStorage.setItem("mf_lang", lang);
  menuOpen = false;
  draw();
}

function openAccount() {
  menuOpen = false;
  showAccountModal = true;
  draw();
}

function closeAccount() {
  showAccountModal = false;
  draw();
}

async function saveAccount() {
  const email = $("#acc-email").value.trim();
  const phone = $("#acc-phone").value.trim();
  U.email = email;
  U.phone = phone;
  await api("updateProfile", { userId: U.id, email, phone });
  $("#acc-msg").textContent = t("savedOk");
  setTimeout(() => {
    showAccountModal = false;
    draw();
  }, 700);
}

function doLogout() {
  U = null;
  S = null;
  menuOpen = false;
  showAccountModal = false;
  showJarEditModal = false;
  login();
}

function topbarHTML() {
  return `
  <header class="topbar">
    <img src="./logo.png" class="topbar-logo" alt="Monify" onerror="this.outerHTML='<b>Monify</b>'">
    <button class="hamburger-btn" onclick="toggleMenu(event)" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
    ${menuOpen ? `
    <div class="menu-dropdown" onclick="event.stopPropagation()">
      <button class="menu-item" onclick="openAccount()">${t("account")}</button>
      <div class="menu-lang-box">
        <label>${t("language")}</label>
        <select onchange="changeLang(this.value)">
          ${LANG_LIST.map(l => `<option value="${l.code}" ${l.code == lang ? "selected" : ""}>${l.label}</option>`).join("")}
        </select>
      </div>
      <button class="menu-item menu-logout" onclick="doLogout()">${t("logout")}</button>
    </div>` : ""}
  </header>`;
}

function accountModalHTML() {
  if (!showAccountModal) return "";
  return `
  <div class="modal-backdrop" onclick="closeAccount()">
    <div class="modal-box" onclick="event.stopPropagation()">
      <div class="modal-header">
        <b>${t("accountInfo")}</b>
        <button class="close-btn" onclick="closeAccount()">✕</button>
      </div>
      <label class="sm">${t("fullName")}</label>
      <input value="${esc(U.fullName || "")}" disabled>
      <label class="sm">${t("dob")}</label>
      <input value="${esc(U.dob || "")}" disabled>
      <label class="sm">${t("email")}</label>
      <input id="acc-email" type="email" value="${esc(U.email || "")}">
      <label class="sm">${t("phone")}</label>
      <input id="acc-phone" type="tel" value="${esc(U.phone || "")}">
      <p id="acc-msg" class="sm" style="color:var(--v);margin:6px 0"></p>
      <button class="btn" style="width:100%;margin-top:6px" onclick="saveAccount()">${t("saveChanges")}</button>
    </div>
  </div>`;
}

/* ---------- App Shell ---------- */
function draw() {
  const navLabels = t("nav");
  $("#app").innerHTML = `
    ${islandHTML}
    ${topbarHTML()}
    <main onclick="if(menuOpen){menuOpen=false;draw();}">${[home, xfer, spend, goals, ai][tab]()}</main>
    <nav>${navLabels.map((n, i) => `<button class="${i == tab ? "on" : ""}" onclick="menuOpen=false;tab=${i};draw()">${n}</button>`).join("")}</nav>
    ${accountModalHTML()}
    ${jarModalHTML()}
  `;
  if (tab == 1) { cmp(); spl(); }
  if (tab == 2) { chart(); renderRadar(); }
  if (tab == 4) { scrollChat(); }
}

/* ---------- Tab 1: Home ---------- */
function home() {
  const K = tot("KRW"), ok = K >= S.visa * 1.2, n = S.wallets.length;
  return `
  <div class="card g1">
    <div class="sm">${t("totalAssets")}</div>
    <div class="big num">${f(tot(), S.base)}</div>
    <select style="width:auto" onchange="S.base=this.value;save();draw()">
      ${["KRW", "USD", "VND", "USDT"].map(c => `<option ${c == S.base ? "selected" : ""}>${c}</option>`).join("")}
    </select>
  </div>
  <h2>${t("wallets")} · ${n}/6 ${t("walletsUnit")}</h2>
  ${S.wallets.map(w => `
    <div class="card wallet-row">
      <div class="wallet-left">
        <b class="wallet-name" title="${esc(w.name)}">${esc(w.name)}</b>
        <div class="sm wallet-meta">${esc(w.type)} · ${esc(w.country)}</div>
      </div>
      <div class="num wallet-right">
        <b class="wallet-amt" title="${f(w.bal, w.cur)}">${f(w.bal, w.cur)}</b>
        <div class="sm"><a onclick="wal(${w.id})">${t("edit")}</a> · <a onclick="delw(${w.id})">${t("del")}</a></div>
      </div>
    </div>`).join("")}
  <button class="btn" ${n >= 6 ? "disabled" : ""} onclick="wal()">${t("addWallet")}</button>

  <h2>${t("savings")}</h2>
  ${S.savings.map(s => {
    const d = days(s.mat), it = s.principal * s.rate / 100 * Math.max(0, (new Date(s.mat) - new Date(s.start)) / 864e5) / 365;
    return `
    <div class="card vel">
      <div class="row"><b>${esc(s.bank)}</b><span class="num">${d >= 0 ? "D-" + d : t("matured") + -d}</span></div>
      <div class="num big" style="font-size:20px">${f(s.principal, s.cur)}</div>
      <div class="sm">${s.start} → ${s.mat} · ${s.rate}%${t("yr")} · ${t("estInterest")} ${f(it, s.cur)}</div>
      <button class="btn sm-btn" style="margin-top:8px" onclick="esav(${s.id})">${t("edit")}</button>
    </div>`;
  }).join("")}

  <h2>${t("visaShield")}</h2>
  <div class="card ${ok ? "" : "deep"}">
    <div class="sm">${t("minBalReq")}</div>
    <input type="number" value="${S.visa}" onchange="S.visa=+this.value;save();draw()">
    <div class="bar ${ok ? "" : "w"}"><i style="width:${cl(S.visa / Math.max(1, K)) * 100}%"></i></div>
    <div style="font-size:13px">${ok ? t("safe") : t("visaWarn")} · ${t("available")} ${f(Math.max(0, K - S.visa), "KRW")}</div>
  </div>

  <h2>${t("radarLimit")}</h2>
  <div class="card">
    <div class="row"><b class="num">$${f(S.sent)} / $50,000</b><a onclick="addSent()">${t("record")}</a></div>
    <div class="bar ${S.sent > 4e4 ? "w" : ""}"><i style="width:${cl(S.sent / 5e4) * 100}%"></i></div>
    <div class="sm">${t("taxNote")}</div>
  </div>`;
}

function wal(id) {
  const w = S.wallets.find(x => x.id == id) || { id: Date.now(), name: "", type: "Bank", country: "", cur: "KRW", bal: 0 }, nw = !S.wallets.includes(w);
  if (nw && S.wallets.length >= 6) return;
  const name = prompt(t("pWalletName"), w.name);
  if (!name) return;
  const cur = (prompt(t("pCurrency") + CUR.join("/"), w.cur) || w.cur).toUpperCase();
  if (!R[cur]) return alert(t("pUnsupCur"));
  const type = /cash/i.test(prompt(t("pType"), w.type) || "") ? "Cash" : "Bank";
  const country = prompt(t("pCountry"), w.country) || "";
  const b = parseFloat(prompt(`${t("pBalance")} (${cur})`, w.bal));
  Object.assign(w, { name, cur, type, country, bal: isNaN(b) ? 0 : b });
  if (nw) S.wallets.push(w);
  save();
  draw();
}
function delw(id) { if (confirm(t("pDelWallet"))) { S.wallets = S.wallets.filter(w => w.id != id); save(); draw(); } }
function esav(id) {
  const s = S.savings.find(x => x.id == id);
  s.principal = parseFloat(prompt(t("pPrincipal"), s.principal)) || s.principal;
  s.start = prompt(t("pStart"), s.start) || s.start;
  s.mat = prompt(t("pMat"), s.mat) || s.mat;
  s.rate = parseFloat(prompt(t("pRate"), s.rate)) || s.rate;
  save();
  draw();
}
function addSent() { const a = parseFloat(prompt(t("pSentUsd"))); if (a > 0) { S.sent += a; save(); draw(); } }

/* ---------- Tab 2: Transfer ---------- */
function cmp() {
  const a = +$("#ca").value || 0, fr = $("#cf").value, to = $("#ct").value;
  const P = [
    ["SentBe", 3000, .005, "1~2d"],
    ["Hanpass", 0, .009, "1~2d"],
    ["WireBarley", 2500, .004, "Mins~1d"],
    ["Stablecoin USDT/USDC", 1500, .002, "Mins"]
  ];
  const r = P.map(p => {
    const fee = cv(p[1], "KRW", fr);
    return { n: p[0], fee, get: Math.max(0, cv(a - fee, fr, to) * (1 - p[2])), t: p[3] };
  }).sort((x, y) => y.get - x.get);
  $("#co").innerHTML = r.map((x, i) => `
    <div class="card ${i ? "" : "best"}" style="margin:6px 0">
      <div class="row"><b>${x.n}${i ? "" : " · " + t("best")}</b><b class="num">${f(x.get, to)}</b></div>
      <div class="sm">${t("fee")} ${f(x.fee, fr)} · ${x.t}</div>
    </div>`).join("");
}

function qr() {
  let h = 0;
  for (const c of U.username) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  let s = "";
  for (let y = 0; y < 15; y++) for (let x = 0; x < 15; x++) {
    h = (h * 1103515245 + 12345) >>> 0;
    if ((h >>> 16) & 1 || (x < 3 && y < 3) || (x > 11 && y < 3) || (x < 3 && y > 11)) s += `<rect x=${x} y=${y} width=1 height=1 />`;
  }
  return `<svg viewBox="-1 -1 17 17" width=130 style="background:#FAF9F8;border-radius:12px" fill="#150811">${s}</svg>`;
}
function scanSim() {
  const a = +$("#qa").value || 0, p = $("#qp").value, r = $("#qr").value;
  $("#qo").textContent = `${f(a, p)} → ${f(cv(a, p, r) * .998, r)}`;
}
function spl() {
  const L = $("#sp").value.split("\n").map(l => l.split(",")).filter(x => x.length == 3 && R[x[2].trim().toUpperCase()]).map(x => ({ n: x[0].trim(), p: cv(+x[1], x[2].trim().toUpperCase(), "KRW") }));
  if (!L.length) { $("#so").innerHTML = ""; return; }
  const sh = L.reduce((a, x) => a + x.p, 0) / L.length;
  const D = L.filter(x => x.p < sh - 1).map(x => ({ n: x.n, a: sh - x.p }));
  const C = L.filter(x => x.p > sh + 1).map(x => ({ n: x.n, a: x.p - sh }));
  const o = [];
  for (const d of D) for (const c of C) {
    const m = Math.min(d.a, c.a);
    if (m > 1) { o.push(`${d.n} → ${c.n}: ${f(m, "KRW")}`); d.a -= m; c.a -= m; }
  }
  $("#so").innerHTML = `<p class="sm">${t("total")} ${f(sh * L.length, "KRW")} · ${t("perPerson")} ${f(sh, "KRW")}</p>` + (o.map(x => `<div class="row"><b class="num">${x}</b></div>`).join("") || t("settled"));
}

function xfer() {
  const map = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  return `
  <h2>${t("intlCompare")}</h2>
  <div class="card">
    <input id="ca" type="number" value="1000000" oninput="cmp()">
    <div class="row"><select id="cf" onchange="cmp()">${opt("KRW")}</select><select id="ct" onchange="cmp()">${opt("VND")}</select></div>
    <div id="co"></div>
    <p class="sm">${t("sampleNote")}</p>
  </div>
  <h2>${t("myQr")}</h2>
  <div class="card dark" style="text-align:center">
    ${qr()}
    <p class="sm">@${esc(U.username)} · ${t("simQr")}</p>
    <input id="qa" type="number" placeholder="${t("amount")}" style="color:#150811">
    <div class="row"><select id="qp">${opt("KRW")}</select><select id="qr">${opt("VND")}</select></div>
    <button class="btn" onclick="scanSim()">${t("scanSend")}</button>
    <p id="qo" class="sm" style="margin-top:6px"></p>
  </div>
  <h2>${t("splitBill")}</h2>
  <div class="card">
    <p class="sm">${t("splitHint")}</p>
    <textarea id="sp" rows="4" oninput="spl()">An,300000,KRW
Dasha,100,USD
Tan,2000000,VND</textarea>
    <div id="so"></div>
  </div>
  <h2>${t("globalAtm")}</h2>
  <div class="card">
    ${[["Global ATM 24/7 Myeongdong", "Myeongdong"], ["Currency Exchange Hongdae", "Hongdae"], ["Currency Exchange Itaewon", "Itaewon"]].map(x => `
      <div class="row"><b>${x[1]}</b><a href="${map(x[0])}" target="_blank" rel="noopener">${t("directions")}</a></div>`).join("")}
  </div>`;
}

/* ---------- Tab 3: Spending (Edit Popup + Cashflow Top + Radar Chart) ---------- */
function openJarEdit() { showJarEditModal = true; draw(); }
function closeJarEdit() { showJarEditModal = false; save(); draw(); }

function jarModalHTML() {
  if (!showJarEditModal) return "";
  const tp = S.jars.reduce((a, j) => a + j.p, 0);
  return `
  <div class="modal-backdrop" onclick="closeJarEdit()">
    <div class="modal-box" onclick="event.stopPropagation()">
      <div class="modal-header">
        <b>${t("editJarsTitle")}</b>
        <button class="close-btn" onclick="closeJarEdit()">✕</button>
      </div>
      ${S.jars.map((j, i) => `
        <div style="margin-bottom:10px">
          <div class="row">
            <input value="${esc(j.n)}" onchange="S.jars[${i}].n=this.value;save()" style="width:72%">
            <b class="num" id="jp-lbl-${i}">${j.p}%</b>
          </div>
          <input type="range" min="0" max="100" value="${j.p}" oninput="updateJarPct(${i}, +this.value)">
        </div>`).join("")}
      <div id="jar-total-box" class="card ${tp == 100 ? "" : "deep"}" style="margin-bottom:8px">
        ${t("total")}: ${tp}% ${tp == 100 ? "✓" : t("must100")}
      </div>
      <button class="btn" style="width:100%" onclick="closeJarEdit()">${t("save")}</button>
    </div>
  </div>`;
}

function updateJarPct(idx, val) {
  S.jars[idx].p = val;
  const lbl = $("#jp-lbl-" + idx);
  if (lbl) lbl.textContent = val + "%";
  const tp = S.jars.reduce((a, j) => a + j.p, 0);
  const box = $("#jar-total-box");
  if (box) {
    box.className = "card " + (tp == 100 ? "" : "deep");
    box.textContent = `${t("total")}: ${tp}% ${tp == 100 ? "✓" : t("must100")}`;
  }
  save();
}

function spend() {
  const m = today().slice(0, 7);
  const sp = j => S.tx.filter(tx => tx.type == "Expense" && !tx.travel && tx.jar === j && tx.date.startsWith(m)).reduce((a, tx) => a + cv(tx.amt, tx.cur, "KRW"), 0);
  const tp = S.jars.reduce((a, j) => a + j.p, 0);
  const ms = S.subs.reduce((a, s) => a + cv(s.amt, s.cur, "KRW"), 0);
  const tm = new Date(Date.now() + 864e5).getDate();
  const pLabels = t("periods");

  return `
  <h2>${t("cashflow")}</h2>
  <div class="card">
    <div class="tabs">
      ${[[7, pLabels[0]], [30, pLabels[1]], [90, pLabels[2]], [180, pLabels[3]], [365, pLabels[4]]].map(x => `<button class="btn ${per == x[0] ? "" : "s"}" onclick="per=${x[0]};draw()">${x[1]}</button>`).join("")}
    </div>
    <div id="ch"></div>
  </div>

  <h2>${t("jarRadarTitle")}</h2>
  <div class="card" style="text-align:center">
    <div id="radar-box"></div>
    <p class="sm">${t("radarLegend")}</p>
  </div>

  <div class="row" style="margin-top:14px">
    <h2 style="margin:0">${t("sixJars")}</h2>
    <button class="btn sm-btn s" onclick="openJarEdit()">${t("edit")} %</button>
  </div>
  <div class="card" style="margin-top:8px">
    <div class="sm">${t("monthlyInc")}</div>
    <input type="number" value="${S.inc}" onchange="S.inc=+this.value;save();draw()">
  </div>
  ${S.jars.map((j, i) => {
    const al = S.inc * j.p / 100, u = sp(i);
    return `
    <div class="card">
      <div class="row"><b>${esc(j.n)}</b><b class="num">${j.p}%</b></div>
      <div class="bar ${u > al ? "w" : ""}"><i style="width:${al ? cl(u / al) * 100 : 0}%"></i></div>
      <div class="sm">${t("spent")} ${f(u, "KRW")} / ${f(al, "KRW")}</div>
    </div>`;
  }).join("")}
  <div class="card ${tp == 100 ? "" : "deep"}">${t("total")}: ${tp}% ${tp == 100 ? "✓" : t("must100")}</div>

  <h2>${t("addExpense")}</h2>
  <div class="card">
    <input id="xa" type="number" placeholder="${t("amount")}">
    <div class="row">
      <select id="xc">${opt("KRW")}</select>
      <select id="xj">${S.jars.map((j, i) => `<option value="${i}">${esc(j.n)}</option>`).join("")}</select>
    </div>
    <input id="xd" type="date" value="${today()}">
    <label class="sm" style="display:flex;align-items:center;gap:6px;margin:6px 0">
      <input id="xt" type="checkbox" ${S.travel ? "checked" : ""} style="width:auto"> ${t("travelExp")}
    </label>
    <div class="row">
      <button class="btn" onclick="addX()">${t("save")}</button>
      <label class="btn s">${t("scanReceipt")}<input type="file" accept="image/*" hidden onchange="scan()"></label>
    </div>
  </div>

  <h2>${t("subs")} · ${f(ms, "KRW")}${t("month")}</h2>
  <div class="card">
    ${S.subs.map((s, i) => `
      <div class="row">
        <div>
          <b>${esc(s.n)}</b>
          <div class="sm">${t("dueDay")} ${s.day}${s.day == tm ? t("due24h") : ""}</div>
        </div>
        <div class="num">${f(s.amt, s.cur)} <a onclick="S.subs.splice(${i},1);save();draw()">${t("del")}</a></div>
      </div>`).join("")}
    <button class="btn" style="margin-top:6px" onclick="addSub()">${t("addSub")}</button>
  </div>`;
}

function addX() {
  const a = +$("#xa").value;
  if (!a) return;
  const c = $("#xc").value;
  S.tx.push({ id: "t" + Date.now(), date: $("#xd").value || today(), type: "Expense", cur: c, amt: a, jar: +$("#xj").value, wallet: 0, travel: $("#xt").checked, note: "" });
  const w = S.wallets.find(x => x.cur == c);
  if (w) w.bal -= a;
  save();
  draw();
}
function scan() {
  $("#xa").value = 15800;
  $("#xc").value = "KRW";
  $("#xj").value = 0;
  $("#xd").value = today();
  alert(t("demoScanMsg"));
}
function addSub() {
  const n = prompt(t("pSubName"));
  if (!n) return;
  const c = (prompt(t("pSubCur"), "KRW") || "KRW").toUpperCase();
  const a = parseFloat(prompt(t("pSubAmt")));
  const d = parseInt(prompt(t("pSubDay"), "1"));
  if (R[c] && a > 0) { S.subs.push({ n, amt: a, cur: c, day: d || 1 }); save(); draw(); }
}

function chart() {
  const [n, l] = { 7: [7, 1], 30: [4, 7], 90: [3, 30], 180: [6, 30], 365: [12, 30] }[per];
  const b = Array.from({ length: n }, () => ({ i: 0, x: 0 })), now = Date.now();
  S.tx.filter(tx => !tx.travel).forEach(tx => {
    const k = Math.floor((now - new Date(tx.date)) / 864e5 / l);
    if (k >= 0 && k < n) b[n - 1 - k][tx.type == "Income" ? "i" : "x"] += cv(tx.amt, tx.cur, "KRW");
  });
  const mx = Math.max(1, ...b.map(o => Math.max(o.i, o.x))), av = b.reduce((a, o) => a + o.x, 0) / n, w = 300 / n;
  $("#ch").innerHTML = `
    <svg viewBox="0 0 300 120">
      ${b.map((o, k) => `<rect x="${k * w + 2}" y="${110 - o.i / mx * 100}" width="${w / 2 - 3}" height="${o.i / mx * 100}" fill="#BEB8CD"/><rect x="${k * w + w / 2}" y="${110 - o.x / mx * 100}" width="${w / 2 - 3}" height="${o.x / mx * 100}" fill="${o.x > av * 1.2 ? "#531245" : "#AAAAFF"}"/>`).join("")}
    </svg>
    <p class="sm">${t("chartLegend")}</p>`;
}

/* Hexagonal 6-Jar Radar Chart */
function renderRadar() {
  const box = $("#radar-box");
  if (!box) return;
  const m = today().slice(0, 7);
  const actuals = S.jars.map((_, i) => S.tx.filter(tx => tx.type == "Expense" && !tx.travel && tx.jar === i && tx.date.startsWith(m)).reduce((a, tx) => a + cv(tx.amt, tx.cur, "KRW"), 0));
  const totalActual = actuals.reduce((a, b) => a + b, 0);
  const actualPcts = actuals.map(v => totalActual > 0 ? (v / totalActual) * 100 : 0);
  const targetPcts = S.jars.map(j => j.p);
  const maxScale = Math.max(50, ...targetPcts, ...actualPcts);

  const cx = 160, cy = 125, rMax = 78;
  const pt = (idx, val) => {
    const ang = -Math.PI / 2 + (idx * 2 * Math.PI) / 6;
    const rad = (cl(val / maxScale)) * rMax;
    return [cx + rad * Math.cos(ang), cy + rad * Math.sin(ang)];
  };

  const rings = [0.33, 0.66, 1].map(lvl => {
    const coords = [0, 1, 2, 3, 4, 5].map(i => {
      const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
      return `${(cx + rMax * lvl * Math.cos(ang)).toFixed(1)},${(cy + rMax * lvl * Math.sin(ang)).toFixed(1)}`;
    }).join(" ");
    return `<polygon points="${coords}" fill="none" stroke="#BEB8CD" stroke-width="0.8"/>`;
  }).join("");

  const axes = [0, 1, 2, 3, 4, 5].map(i => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
    const x2 = cx + rMax * Math.cos(ang), y2 = cy + rMax * Math.sin(ang);
    const lx = cx + (rMax + 24) * Math.cos(ang), ly = cy + (rMax + 18) * Math.sin(ang);
    const anchor = Math.abs(Math.cos(ang)) < 0.2 ? "middle" : (Math.cos(ang) > 0 ? "start" : "end");
    const shortName = S.jars[i].n.length > 12 ? S.jars[i].n.slice(0, 11) + "…" : S.jars[i].n;
    return `
      <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#BEB8CD" stroke-width="0.8"/>
      <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" dominant-baseline="middle" font-size="9.5" fill="#150811">${esc(shortName)} (${Math.round(actualPcts[i])}%)</text>`;
  }).join("");

  const targetPoly = targetPcts.map((v, i) => pt(i, v).map(n => n.toFixed(1)).join(",")).join(" ");
  const actualPoly = actualPcts.map((v, i) => pt(i, v).map(n => n.toFixed(1)).join(",")).join(" ");

  box.innerHTML = `
  <svg viewBox="0 0 320 250" style="width:100%;max-width:320px;margin:0 auto;display:block">
    ${rings}
    ${axes}
    <polygon points="${targetPoly}" fill="none" stroke="#623B70" stroke-width="1.5" stroke-dasharray="4 3"/>
    <polygon points="${actualPoly}" fill="rgba(170,170,255,0.45)" stroke="#531245" stroke-width="2"/>
  </svg>`;
}

/* ---------- Tab 4: Goals ---------- */
function goals() {
  const tr = S.tx.filter(tx => tx.travel).reduce((a, tx) => a + cv(tx.amt, tx.cur, "KRW"), 0);
  return `
  <div class="card vel row">
    <div>
      <b>${t("travelMode")}</b>
      <div class="sm">${t("travelDesc")}</div>
    </div>
    <button class="btn" onclick="S.travel=!S.travel;save();draw()">${S.travel ? t("on") : t("off")}</button>
  </div>
  <div class="card">${t("travelSpent")} <b class="num">${f(tr, "KRW")}</b></div>

  <h2>${t("finGoals")}</h2>
  ${S.goals.map((g, i) => {
    const ml = Math.max(1, Math.ceil((new Date(g.dl) - new Date()) / 2592e6)), mo = Math.max(0, g.t - g.saved) / ml;
    return `
    <div class="card">
      <div class="row"><b>${esc(g.n)}</b><a onclick="S.goals.splice(${i},1);save();draw()">${t("del")}</a></div>
      <div class="bar"><i style="width:${cl(g.saved / g.t) * 100}%"></i></div>
      <div class="sm">${f(g.saved, g.cur)} / ${f(g.t, g.cur)} · ${t("due")} ${g.dl}</div>
      <div style="margin-top:4px">${t("needMonthly")} <b class="num">${f(mo, g.cur)}</b></div>
      <div class="sm">${t("goalTip")}${f(cv(mo, g.cur, "USDT") / 4, "USDT")}${t("goalTip2")}</div>
    </div>`;
  }).join("")}
  <button class="btn" onclick="addG()">${t("addGoal")}</button>`;
}

function addG() {
  const n = prompt(t("pGoalName"));
  if (!n) return;
  const c = (prompt(t("pCurrency") + CUR.join("/"), "KRW") || "KRW").toUpperCase();
  const tAmt = parseFloat(prompt(t("pGoalTarget")));
  const dl = prompt(t("pGoalDl"));
  const sv2 = parseFloat(prompt(t("pGoalSaved"), "0")) || 0;
  if (R[c] && tAmt > 0 && dl) { S.goals.push({ n, t: tAmt, cur: c, dl, saved: sv2 }); save(); draw(); }
}

/* ---------- Tab 5: AI Assistant (Section 1: AI Chat + Section 2: Rate Watch) ---------- */
function hs() {
  const K = tot("KRW"), m = today().slice(0, 7);
  const ex = S.tx.filter(tx => tx.type == "Expense" && !tx.travel && Date.now() - new Date(tx.date) < 2592e6).reduce((a, tx) => a + cv(tx.amt, tx.cur, "KRW"), 0);
  const r = S.inc ? (S.inc - ex) / S.inc : 0;
  const a = Math.round(cl(r / .2) * 40);
  const b = K >= S.visa * 1.2 ? 30 : K >= S.visa ? 15 : 0;
  const tp = S.jars.reduce((x, j) => x + j.p, 0);
  const over = S.jars.filter((j, i) => S.tx.filter(tx => tx.type == "Expense" && !tx.travel && tx.jar === i && tx.date.startsWith(m)).reduce((x, tx) => x + cv(tx.amt, tx.cur, "KRW"), 0) > S.inc * j.p / 100).length;
  const c = tp == 100 ? Math.round(30 * (6 - over) / 6) : 0;
  return { s: a + b + c };
}

function sendChat() {
  const inp = $("#chat-inp");
  if (!inp) return;
  const q = inp.value.trim();
  if (!q) return;
  chatHistory.push({ role: "user", text: q });
  chatHistory.push({ role: "bot", key: "aiUnsupported" });
  draw();
}

function scrollChat() {
  const box = $("#chat-box");
  if (box) box.scrollTop = box.scrollHeight;
}

function addAl() {
  const p = $("#ap").value, th = parseFloat($("#at").value);
  if (th > 0) { S.alerts.push({ p, th }); save(); draw(); }
}

function ai() {
  const h = hs();
  return `
  <div class="card deep">
    <div class="sm">${t("healthScore")}</div>
    <div class="big num">${h.s} / 100</div>
    <div class="bar"><i style="width:${h.s}%"></i></div>
  </div>

  <h2>1. ${t("aiChatTitle")}</h2>
  <div class="card">
    <div class="chat-box" id="chat-box">
      ${chatHistory.map(m => m.role == "user"
        ? `<div class="msg user">${esc(m.text)}</div>`
        : `<div class="msg bot">${esc(t(m.key))}</div>`
      ).join("")}
    </div>
    <div class="chat-input-row">
      <input id="chat-inp" placeholder="${t("aiPlaceholder")}" onkeydown="if(event.key==='Enter')sendChat()">
      <button class="btn sm-btn" onclick="sendChat()">${t("send")}</button>
    </div>
  </div>

  <h2>2. ${t("rateWatch")}</h2>
  <div class="card">
    <div class="row">
      <select id="ap">${["KRW/VND", "USD/KRW", "USD/VND", "KRW/USD"].map(x => `<option>${x}</option>`).join("")}</select>
      <input id="at" type="number" step="any" placeholder="${t("threshold")}">
    </div>
    <button class="btn" style="width:100%;margin:4px 0 8px" onclick="addAl()">${t("setAlert")}</button>
    ${S.alerts.map((a, i) => {
      const [x, y] = a.p.split("/"), r = cv(1, x, y);
      return `
      <div class="row">
        <div>
          <b>${a.p} ≥ ${a.th}</b>
          <div class="sm">${t("currentSample")} ${r.toFixed(r < 1 ? 5 : 2)} · ${r >= a.th ? t("reached") : t("notReached")}</div>
        </div>
        <a onclick="S.alerts.splice(${i},1);save();draw()">${t("del")}</a>
      </div>`;
    }).join("")}
  </div>
  <p class="sm"><i>${t("disclaimer")}</i></p>`;
}
