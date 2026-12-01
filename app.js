const R = { KRW: 1400, VND: 25400, USD: 1, USDT: 1, EUR: 0.92, JPY: 150, RUB: 90, UZS: 12700, BYN: 3.27, CNY: 7.24 };
const CUR = Object.keys(R), API = window.MONIFY_API || "";
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const f = (n, c) => (Math.abs(n) < 100 && n % 1 ? n.toFixed(2) : Math.round(n).toLocaleString("en-US")) + (c ? " " + c : "");
const cv = (a, x, y) => a / R[x] * R[y], cl = x => Math.max(0, Math.min(1, x));
const ld = k => JSON.parse(localStorage.getItem(k) || "null"), sv = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const opt = d => CUR.map(c => `<option ${c == d ? "selected" : ""}>${c}</option>`).join(""), today = () => new Date().toISOString().slice(0, 10);

/* 7 Ngôn ngữ hiển thị của App: Anh - Hàn - Nga - Belarus - Uzbek - Việt - Trung */
const LANGS = [
  { code: "en", label: "English (Anh)" },
  { code: "ko", label: "한국어 (Hàn)" },
  { code: "ru", label: "Русский (Nga)" },
  { code: "be", label: "Беларуская (Belarus)" },
  { code: "uz", label: "Oʻzbekcha (Uzbek)" },
  { code: "vi", label: "Tiếng Việt (Việt)" },
  { code: "zh", label: "中文 (Trung)" }
];

const I18N = {
  en: {
    nav: ["Home", "Send", "Spend", "Goals", "AI"],
    profileTitle: "User Profile", fullName: "Full Name", dob: "Date of Birth", phone: "Phone Number", email: "Email",
    themeMode: "Dark Mode", language: "App Language", saveProfile: "Save Profile", saved: "Saved!", logout: "Log out", backApp: "← Back",
    loginTitle: "Sign In", userPh: "Username", passPh: "Password", showHide: "Show",
    noAcc: "No account?", regNow: "Register", regTitle: "Create Account", backLogin: "← Back to Sign In",
    totalAsset: "Total Assets (incl. Savings)", wallets: "Wallets", addWallet: "+ Add Wallet",
    edit: "Edit", del: "Delete", savings: "Savings Accounts", matured: "Matured D+",
    visaGuard: "Visa Balance Guard", minBal: "Minimum required balance (KRW)", safe: "Safe", warn: "Warning: near threshold!", avail: "Available",
    limit50k: "$50,000/yr FX Limit Radar", record: "+ Record", taxNote: "Reminder: May tax settlement/refund. For reference only.",
    txTitle: "Transaction", txDomestic: "Domestic Transfer", txIntl: "International Transfer",
    txAmount: "Send Amount", txBank: "Bank Name", txBankPh: "e.g., Toss Bank, Vietcombank...",
    txAcc: "Account Number", txAccPh: "Enter recipient account number", txSendBtn: "Send Money Now",
    txSuccess: "Transfer completed!", txInvalid: "Please enter valid amount, bank name and account number.",
    fxCmp: "International Transfer Comparison", best: "Best", fee: "Fee",
    splitTitle: "Multi-Currency Group Split", directions: "Directions",
    jarsTitle: "6 Jars Budget", monthInc: "Monthly Income (KRW)", spent: "Spent",
    addExp: "Add Expense", amount: "Amount", travelExp: "Home-visit / Travel expense", save: "Save", scanDemo: "Scan Receipt (Demo)",
    cashflow: "Cashflow Analytics", subs: "Recurring Subscriptions", addSub: "+ Add Plan",
    travelMode: "Home-Visit / Travel Mode", travelDesc: "Separate trip expenses from daily living stats", travelSpent: "Trip spending",
    goalsTitle: "Financial Goals", needMonth: "Monthly target", addGoal: "+ Add Goal",
    aiTabChat: "AI Q&A Chat", aiTabRate: "FX Rate Radar",
    aiWelcome: "Hello! Ask me anything about your multi-currency finances.",
    aiPlaceholder: "Type a message...", send: "Send",
    aiUnsupported: "This app currently does not support this feature.",
    healthScore: "Financial Health Score", rateAlert: "Target FX Rate Alert", threshold: "Target rate", setAlert: "Set Alert",
    reached: "TARGET REACHED", notReached: "not reached",
    aiDisclaimer: "Analysis is for reference only based on historical data and does not guarantee future exchange rates."
  },
  ko: {
    nav: ["홈", "송금", "소비", "목표", "AI 비서"],
    profileTitle: "사용자 프로필", fullName: "성명", dob: "생년월일", phone: "전화번호", email: "이메일",
    themeMode: "다크 모드 (밝기 설정)", language: "앱 언어 설정", saveProfile: "프로필 저장", saved: "저장되었습니다!", logout: "로그아웃", backApp: "← 돌아가기",
    loginTitle: "로그인", userPh: "아이디", passPh: "비밀번호", showHide: "표시",
    noAcc: "계정이 없으신가요?", regNow: "회원가입", regTitle: "회원가입", backLogin: "← 로그인으로",
    totalAsset: "총자산 (예·적금 포함)", wallets: "내 지갑", addWallet: "+ 지갑 추가",
    edit: "수정", del: "삭제", savings: "예·적금 계좌", matured: "만기 경과 D+",
    visaGuard: "비자 잔고 보호 가드", minBal: "유지 필요 최소 잔고 (KRW)", safe: "안전", warn: "경고: 기준 잔고 임박!", avail: "가용 잔액",
    limit50k: "연간 $50,000 해외송금 한도", record: "+ 기록", taxNote: "알림: 5월 종합소득세 신고·환급 안내. 참고용입니다.",
    txTitle: "Transaction (송금하기)", txDomestic: "국내 송금", txIntl: "해외 송금",
    txAmount: "보낼 금액", txBank: "은행명", txBankPh: "예: 토스뱅크, 국민은행, Vietcombank...",
    txAcc: "계좌번호", txAccPh: "받는 분 계좌번호 입력", txSendBtn: "송금 실행",
    txSuccess: "송금이 완료되었습니다!", txInvalid: "금액, 은행명, 계좌번호를 모두 입력해 주세요.",
    fxCmp: "해외송금 실시간 비교", best: "최적", fee: "수수료",
    splitTitle: "다통화 그룹 더치페이", directions: "길찾기",
    jarsTitle: "6개 통장 예산 관리", monthInc: "월 수입 (KRW)", spent: "지출",
    addExp: "지출 추가", amount: "금액", travelExp: "귀국 / 여행 지출", save: "저장", scanDemo: "영수증 스캔 (데모)",
    cashflow: "현금흐름 분석", subs: "정기구독 관리", addSub: "+ 구독 추가",
    travelMode: "귀국 / 여행 모드", travelDesc: "여행 지출을 한국 생활비 통계와 분리", travelSpent: "여행 지출 합계",
    goalsTitle: "재무 목표", needMonth: "월 필요 적립액", addGoal: "+ 목표 추가",
    aiTabChat: "AI 질문 채팅", aiTabRate: "환율 레이더",
    aiWelcome: "안녕하세요! 다통화 자산 관리에 대해 무엇이든 물어보세요.",
    aiPlaceholder: "메시지를 입력하세요...", send: "전송",
    aiUnsupported: "현재 앱에서 이 기능을 지원하지 않습니다.",
    healthScore: "금융 건강 점수", rateAlert: "목표 환율 알림", threshold: "목표 환율", setAlert: "알림 설정",
    reached: "목표 도달", notReached: "미도달",
    aiDisclaimer: "과거 데이터 기반 참고용 분석이며 미래 환율을 보장하지 않습니다."
  },
  ru: {
    nav: ["Главная", "Перевод", "Расходы", "Цели", "AI"],
    profileTitle: "Профиль пользователя", fullName: "ФИО", dob: "Дата рождения", phone: "Номер телефона", email: "Email",
    themeMode: "Тёмная тема", language: "Язык приложения", saveProfile: "Сохранить", saved: "Сохранено!", logout: "Выйти", backApp: "← Назад",
    loginTitle: "Вход", userPh: "Логин", passPh: "Пароль", showHide: "Показ.",
    noAcc: "Нет аккаунта?", regNow: "Регистрация", regTitle: "Регистрация", backLogin: "← Ко входу",
    totalAsset: "Общие активы (вкл. вклады)", wallets: "Кошельки", addWallet: "+ Добавить кошелёк",
    edit: "Изм.", del: "Удалить", savings: "Сберегательные счета", matured: "Срок истёк D+",
    visaGuard: "Защита баланса визы", minBal: "Мин. остаток для визы (KRW)", safe: "Безопасно", warn: "Внимание: близко к порогу!", avail: "Доступно",
    limit50k: "Лимит переводов $50,000/год", record: "+ Записать", taxNote: "Напоминание: налоговый расчёт в мае. Справочно.",
    txTitle: "Transaction (Перевод)", txDomestic: "Внутренний перевод", txIntl: "Международный перевод",
    txAmount: "Сумма отправки", txBank: "Название банка", txBankPh: "Напр.: Toss Bank, Сбербанк...",
    txAcc: "Номер счёта", txAccPh: "Введите номер счёта получателя", txSendBtn: "Отправить перевод",
    txSuccess: "Перевод выполнен!", txInvalid: "Введите сумму, банк и номер счёта.",
    fxCmp: "Сравнение международных переводов", best: "Лучший", fee: "Комиссия",
    splitTitle: "Разделение счёта в разных валютах", directions: "Маршрут",
    jarsTitle: "Бюджет 6 кувшинов", monthInc: "Месячный доход (KRW)", spent: "Потрачено",
    addExp: "Добавить расход", amount: "Сумма", travelExp: "Расходы в поездке / домой", save: "Сохранить", scanDemo: "Скан чека (Демо)",
    cashflow: "Анализ денежного потока", subs: "Подписки", addSub: "+ Добавить",
    travelMode: "Режим поездки / домой", travelDesc: "Отделить расходы поездки от повседневных", travelSpent: "Расходы в поездке",
    goalsTitle: "Финансовые цели", needMonth: "Ежемесячная цель", addGoal: "+ Добавить цель",
    aiTabChat: "Чат с AI", aiTabRate: "Радар курса",
    aiWelcome: "Здравствуйте! Задайте вопрос о ваших финансах.",
    aiPlaceholder: "Введите сообщение...", send: "Отправить",
    aiUnsupported: "Приложение пока не поддерживает эту функцию.",
    healthScore: "Индекс финансового здоровья", rateAlert: "Уведомление о курсе валют", threshold: "Целевой курс", setAlert: "Установить",
    reached: "ЦЕЛЬ ДОСТИГНУТА", notReached: "не достигнуто",
    aiDisclaimer: "Анализ носит справочный характер и не гарантирует точный прогноз курса."
  },
  be: {
    nav: ["Галоўная", "Перавод", "Выдаткі", "Мэты", "AI"],
    profileTitle: "Профіль карыстальніка", fullName: "Поўнае імя", dob: "Дата нараджэння", phone: "Нумар тэлефона", email: "Email",
    themeMode: "Цёмны рэжым", language: "Мова праграмы", saveProfile: "Захаваць", saved: "Захавана!", logout: "Выйсці", backApp: "← Назад",
    loginTitle: "Уваход", userPh: "Лагін", passPh: "Пароль", showHide: "Паказ.",
    noAcc: "Няма акаўнта?", regNow: "Рэгістрацыя", regTitle: "Рэгістрацыя", backLogin: "← Да ўваходу",
    totalAsset: "Агульныя актывы (з укладамі)", wallets: "Кашалькі", addWallet: "+ Дадаць кашалёк",
    edit: "Змяніць", del: "Выдаліць", savings: "Ашчадныя рахункі", matured: "Тэрмін скончыўся D+",
    visaGuard: "Абарона балансу візы", minBal: "Мінімальны баланс (KRW)", safe: "Бяспечна", warn: "Увага: блізка да парога!", avail: "Даступна",
    limit50k: "Ліміт пераводаў $50,000/год", record: "+ Запісаць", taxNote: "Напамін: падатковы разлік у маі. Толькі для даведкі.",
    txTitle: "Transaction (Перавод)", txDomestic: "Унутраны перавод", txIntl: "Міжнародны перавод",
    txAmount: "Сума адпраўкі", txBank: "Назва банка", txBankPh: "Напр.: Toss Bank, Беларусбанк...",
    txAcc: "Нумар рахунку", txAccPh: "Увядзіце нумар рахунку", txSendBtn: "Адправіць грошы",
    txSuccess: "Перавод выкананы!", txInvalid: "Увядзіце суму, банк і нумар рахунку.",
    fxCmp: "Параўнанне міжнародных пераводаў", best: "Лепшы", fee: "Камісія",
    splitTitle: "Падзел рахунку ў розных валютах", directions: "Маршрут",
    jarsTitle: "Бюджэт 6 збаноў", monthInc: "Штомесячны даход (KRW)", spent: "Выдаткавана",
    addExp: "Дадаць выдатак", amount: "Сума", travelExp: "Выдаткі на паездку / дадому", save: "Захаваць", scanDemo: "Скан чэка (Дэма)",
    cashflow: "Аналіз грашовых патокаў", subs: "Падпіскі", addSub: "+ Дадаць",
    travelMode: "Рэжым паездкі / дадому", travelDesc: "Аддзяляць выдаткі паездкі ад штодзённых", travelSpent: "Выдаткі ў паездцы",
    goalsTitle: "Фінансавыя мэты", needMonth: "Штомесячная мэта", addGoal: "+ Дадаць мэту",
    aiTabChat: "Чат з AI", aiTabRate: "Радар курсу",
    aiWelcome: "Вітаю! Задайце пытанне пра вашы фінансы.",
    aiPlaceholder: "Увядзіце паведамленне...", send: "Адправіць",
    aiUnsupported: "Прыкладанне пакуль не падтрымлівае гэтую функцыю.",
    healthScore: "Індэкс фінансага здароўя", rateAlert: "Абвестка аб курсе валют", threshold: "Мэтавы курс", setAlert: "Усталяваць",
    reached: "МЭТА ДАСЯГНУТА", notReached: "не дасягнута",
    aiDisclaimer: "Аналіз носіць даведачны характар і не гарантуе дакладнага прагнозу курсу."
  },
  uz: {
    nav: ["Asosiy", "Oʻtkazma", "Xarajat", "Maqsad", "AI"],
    profileTitle: "Foydalanuvchi profili", fullName: "Toʻliq ism", dob: "Tugʻilgan sana", phone: "Telefon raqami", email: "Email",
    themeMode: "Tungi rejim", language: "Ilova tili", saveProfile: "Saqlash", saved: "Saqlandi!", logout: "Chiqish", backApp: "← Orqaga",
    loginTitle: "Kirish", userPh: "Login", passPh: "Parol", showHide: "Koʻrsat.",
    noAcc: "Hisobingiz yoʻqmi?", regNow: "Roʻyxatdan oʻtish", regTitle: "Roʻyxatdan oʻtish", backLogin: "← Kirishga",
    totalAsset: "Jami aktivlar (omonatlar bilan)", wallets: "Hamyonlar", addWallet: "+ Hamyon qoʻshish",
    edit: "Tahrir", del: "Oʻchirish", savings: "Omonat hisoblari", matured: "Muddati tugagan D+",
    visaGuard: "Viza balansi himoyasi", minBal: "Minimal balans (KRW)", safe: "Xavfsiz", warn: "Ogohlantirish: chegaraga yaqin!", avail: "Mavjud",
    limit50k: "Yillik $50,000 oʻtkazma limiti", record: "+ Kiritish", taxNote: "Eslatma: May oyida soliq hisob-kitobi. Maʼlumot uchun.",
    txTitle: "Transaction (Pul oʻtkazish)", txDomestic: "Ichki oʻtkazma", txIntl: "Xalqaro oʻtkazma",
    txAmount: "Oʻtkazma summasi", txBank: "Bank nomi", txBankPh: "Masalan: Toss Bank, Kapitalbank...",
    txAcc: "Hisob raqami", txAccPh: "Qabul qiluvchi hisob raqami", txSendBtn: "Pul yuborish",
    txSuccess: "Oʻtkazma amalga oshirildi!", txInvalid: "Summa, bank nomi va hisob raqamini kiriting.",
    fxCmp: "Xalqaro oʻtkazmalarni solishtirish", best: "Eng yaxshi", fee: "Komissiya",
    splitTitle: "Koʻp valyutali hisobni boʻlish", directions: "Yoʻnalish",
    jarsTitle: "6 koʻza byudjeti", monthInc: "Oylik daromad (KRW)", spent: "Sarflandi",
    addExp: "Xarajat qoʻshish", amount: "Miqdor", travelExp: "Sayohat / uyga qaytish xarajati", save: "Saqlash", scanDemo: "Chekni skanerlash (Demo)",
    cashflow: "Pul oqimi tahlili", subs: "Obunalar", addSub: "+ Qoʻshish",
    travelMode: "Uyga qaytish / Sayohat rejimi", travelDesc: "Sayohat xarajatlarini kundalik xarajatlardan ajratish", travelSpent: "Sayohat xarajati",
    goalsTitle: "Moliyaviy maqsadlar", needMonth: "Oylik maqsad", addGoal: "+ Maqsad qoʻshish",
    aiTabChat: "AI Suhbat", aiTabRate: "Valyuta radari",
    aiWelcome: "Salom! Moliyaviy savollaringizni yozing.",
    aiPlaceholder: "Xabar yozing...", send: "Yuborish",
    aiUnsupported: "Ilova hozircha bu funksiyani qoʻllab-quvvatlamaydi.",
    healthScore: "Moliyaviy salomatlik bali", rateAlert: "Valyuta kursi ogohlantirishi", threshold: "Maqsadli kurs", setAlert: "Oʻrnatish",
    reached: "MAQSADGA ERISHILDI", notReached: "erishilmadi",
    aiDisclaimer: "Tahlil faqat maʼlumot uchun va kelajakdagi kursni kafolatlamaydi."
  },
  vi: {
    nav: ["Home", "Send", "Spend", "Goals", "AI"],
    profileTitle: "Hồ sơ người dùng", fullName: "Họ và tên", dob: "Ngày tháng năm sinh", phone: "Số điện thoại", email: "Email",
    themeMode: "Chế độ tối (Dark Mode)", language: "Ngôn ngữ hiển thị", saveProfile: "Lưu thông tin", saved: "Đã lưu!", logout: "Log out", backApp: "← Quay lại",
    loginTitle: "Đăng nhập", userPh: "Tên đăng nhập", passPh: "Mật khẩu", showHide: "Hiện",
    noAcc: "Chưa có tài khoản?", regNow: "Đăng ký ngay", regTitle: "Đăng ký", backLogin: "← Quay lại đăng nhập",
    totalAsset: "Tổng tài sản (gồm sổ tiết kiệm)", wallets: "Ví tiền", addWallet: "+ Thêm ví",
    edit: "Sửa", del: "Xóa", savings: "Sổ tiết kiệm", matured: "Đã đáo hạn D+",
    visaGuard: "Lá chắn số dư Visa", minBal: "Số dư tối thiểu cần giữ (KRW)", safe: "An toàn", warn: "Cảnh báo: số dư sát ngưỡng!", avail: "Khả dụng",
    limit50k: "Radar hạn mức $50,000/năm", record: "+ Ghi nhận", taxNote: "Nhắc: quyết toán/hoàn thuế vào tháng 5. Chỉ mang tính tham khảo.",
    txTitle: "Transaction", txDomestic: "Gửi tiền nội địa", txIntl: "Gửi tiền quốc tế",
    txAmount: "Số tiền gửi", txBank: "Tên ngân hàng", txBankPh: "VD: Toss Bank, Vietcombank...",
    txAcc: "Số tài khoản", txAccPh: "Nhập số tài khoản người nhận", txSendBtn: "Xác nhận gửi tiền",
    txSuccess: "Chuyển tiền thành công!", txInvalid: "Vui lòng nhập đầy đủ số tiền, tên ngân hàng và số tài khoản.",
    fxCmp: "So sánh chuyển tiền quốc tế", best: "Tốt nhất", fee: "Phí",
    splitTitle: "Chia tiền nhóm đa tiền tệ", directions: "Chỉ đường",
    jarsTitle: "6 chiếc lọ", monthInc: "Thu nhập tháng (KRW)", spent: "Đã chi",
    addExp: "Thêm khoản chi", amount: "Số tiền", travelExp: "Chi tiêu du lịch/về nước", save: "Lưu", scanDemo: "Quét hóa đơn (demo)",
    cashflow: "Phân tích dòng tiền", subs: "Gói đăng ký định kỳ", addSub: "+ Thêm gói",
    travelMode: "Chế độ Về nước / Du lịch", travelDesc: "Tách chi tiêu chuyến đi khỏi sinh hoạt hằng ngày", travelSpent: "Chi tiêu du lịch",
    goalsTitle: "Mục tiêu tài chính", needMonth: "Cần để dành mỗi tháng", addGoal: "+ Thêm mục tiêu",
    aiTabChat: "Hỏi đáp với AI", aiTabRate: "Canh tỷ giá",
    aiWelcome: "Xin chào! Hãy đặt câu hỏi về tài chính của bạn.",
    aiPlaceholder: "Nhập tin nhắn...", send: "Gửi",
    aiUnsupported: "App hiện chưa hỗ trợ tính năng này.",
    healthScore: "Điểm sức khỏe tài chính", rateAlert: "Canh tỷ giá mục tiêu", threshold: "Ngưỡng", setAlert: "Đặt cảnh báo",
    reached: "ĐÃ ĐẠT ngưỡng", notReached: "chưa đạt",
    aiDisclaimer: "Phân tích chỉ mang tính tham khảo dựa trên dữ liệu lịch sử, không cam kết dự đoán chính xác tỷ giá tương lai."
  },
  zh: {
    nav: ["首页", "转账", "支出", "目标", "AI助手"],
    profileTitle: "个人资料", fullName: "姓名", dob: "出生日期", phone: "手机号码", email: "电子邮箱",
    themeMode: "深色模式", language: "应用语言", saveProfile: "保存资料", saved: "已保存！", logout: "退出登录", backApp: "← 返回",
    loginTitle: "登录", userPh: "用户名", passPh: "密码", showHide: "显示",
    noAcc: "还没有账号？", regNow: "立即注册", regTitle: "注册账号", backLogin: "← 返回登录",
    totalAsset: "总资产（含定期存款）", wallets: "我的钱包", addWallet: "+ 添加钱包",
    edit: "编辑", del: "删除", savings: "储蓄账户", matured: "已到期 D+",
    visaGuard: "签证余额保护", minBal: "最低保留余额 (KRW)", safe: "安全", warn: "警告：接近最低阈值！", avail: "可用余额",
    limit50k: "年度 $50,000 汇款额度", record: "+ 记录", taxNote: "提示：5月综合所得税申报/退税提醒，仅供参考。",
    txTitle: "Transaction (转账)", txDomestic: "境内转账", txIntl: "国际汇款",
    txAmount: "转账金额", txBank: "银行名称", txBankPh: "例如：Toss Bank、中国银行...",
    txAcc: "收款账号", txAccPh: "请输入收款人银行账号", txSendBtn: "确认转账",
    txSuccess: "转账成功！", txInvalid: "请填写有效的金额、银行名称和账号。",
    fxCmp: "国际汇款实时对比", best: "最优", fee: "手续费",
    splitTitle: "多币种 AA 制分账", directions: "导航",
    jarsTitle: "六个罐子预算", monthInc: "月收入 (KRW)", spent: "已支出",
    addExp: "添加支出", amount: "金额", travelExp: "回国 / 旅游支出", save: "保存", scanDemo: "扫描小票 (演示)",
    cashflow: "现金流分析", subs: "定期订阅管理", addSub: "+ 添加订阅",
    travelMode: "回国 / 旅游模式", travelDesc: "将旅行支出与日常韩国生活费分开统计", travelSpent: "旅行总支出",
    goalsTitle: "财务目标", needMonth: "每月需存", addGoal: "+ 添加目标",
    aiTabChat: "AI 问答聊天", aiTabRate: "汇率雷达",
    aiWelcome: "您好！请随时咨询您的多币种财务问题。",
    aiPlaceholder: "输入消息...", send: "发送",
    aiUnsupported: "当前应用暂不支持此功能。",
    healthScore: "财务健康评分", rateAlert: "目标汇率提醒", threshold: "目标汇率", setAlert: "设置提醒",
    reached: "已达到目标", notReached: "未达到",
    aiDisclaimer: "分析仅基于历史数据供参考，不保证未来汇率走势。"
  }
};

const JN = ["Necessities", "Education", "Long-term Savings", "Play", "Investment", "Give"], JP = [40, 15, 15, 10, 10, 10];
let S, U, tab = 0, per = 30, lang = ld("mf_lang") || "en", darkMode = !!ld("mf_dark");
let profileOpen = false, txMode = "domestic", aiSubTab = 0, chatLogs = [];

const t = k => (I18N[lang] || I18N.en)[k] || I18N.en[k] || k;

function applyTheme() {
  const appEl = $("#app");
  if (!appEl) return;
  appEl.classList.toggle("dark-mode", darkMode);
}

async function api(a, p) {
  if (API) {
    const r = await fetch(API, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ action: a, ...p }) });
    return r.json();
  }
  const us = ld("mf_users") || [{
    id: 1, username: "monify", fullName: "Monify User", dob: "2000-01-01",
    phone: "010-1234-5678", password: "828282", email: "demo@monify.app"
  }];
  if (a == "login") {
    const u = us.find(x => x.username == p.username && x.password == p.password);
    return u ? { ok: 1, user: u, data: ld("mf_d" + u.id) } : { ok: 0, msg: "Invalid username or password" };
  }
  if (a == "register") {
    if (us.some(x => x.username == p.username)) return { ok: 0, msg: "Username already exists" };
    const u = { ...p, id: Math.max(...us.map(x => x.id)) + 1 };
    us.push(u); sv("mf_users", us);
    return { ok: 1, user: u };
  }
  if (a == "updateProfile") {
    const idx = us.findIndex(x => x.id == p.userId);
    if (idx > -1) { Object.assign(us[idx], p.profile); sv("mf_users", us); }
    return { ok: 1 };
  }
  if (a == "save") {
    sv("mf_d" + p.userId, p.data);
    return { ok: 1 };
  }
}

const save = () => api("save", { userId: U.id, data: S });

function blank() {
  return { base: "KRW", wallets: [], savings: [], tx: [], jars: JN.map((n, i) => ({ n, p: JP[i] })), goals: [], subs: [], visa: 1e7, sent: 0, inc: 3e6, travel: false, alerts: [] };
}

function seed() {
  const s = blank(), w = (id, name, type, country, cur, bal) => ({ id, name, type, country, cur, bal });
  s.wallets = [
    w(1, "Toss Bank", "Bank", "South Korea", "KRW", 1e6),
    w(2, "Vietnam Bank", "Bank", "Vietnam", "VND", 3e6),
    w(3, "USD Cash", "Cash", "International", "USD", 1000),
    w(4, "Vietnam Cash", "Cash", "Vietnam", "VND", 7e6),
    w(5, "Korea Cash", "Cash", "South Korea", "KRW", 3e5)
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
    [[10, "Income", "", 3e6], [3, "Expense", 0, 7e5 + m % 3 * 8e4], [12, "Expense", 3, 25e4 + m % 4 * 9e4], [24, "Expense", 1, 3e5]].forEach(([d, tp, j, a], i) => {
      const x = new Date(); x.setDate(1); x.setMonth(x.getMonth() - m); x.setDate(d);
      if (x > new Date()) return;
      s.tx.push({ id: "s" + m + i, date: x.toISOString().slice(0, 10), type: tp, cur: "KRW", amt: a, jar: j, wallet: 1, travel: false, note: "" });
    });
  }
  return s;
}

const tot = (c = S.base) => S.wallets.reduce((a, w) => a + cv(w.bal, w.cur, c), 0) + S.savings.reduce((a, s) => a + cv(s.principal, s.cur, c), 0);
const days = d => Math.ceil((new Date(d) - new Date()) / 864e5);

/* ---------- 1. Launch Screen (2 giây, đặt ngay thư mục gốc GitHub) ---------- */
function startLaunchScreen() {
  applyTheme();
  $("#app").innerHTML = `<div class="launch-wrap"><img src="./launchscreen.jpg" alt="Monify Launch" onerror="this.src='./logo.png';this.style.width='90px';this.style.height='auto'"></div>`;
  setTimeout(login, 2000);
}
startLaunchScreen();

/* ---------- 2. Auth Screens (Đồng bộ thiết kế Home, logo nhỏ 50%, form ngắn 30% căn giữa) ---------- */
const eye = i => { const x = $("#" + i); x.type = x.type == "password" ? "text" : "password"; };

function login() {
  applyTheme();
  $("#app").innerHTML = `
  <div class="auth-screen">
    <div class="auth-hero-card">
      <img src="./logo.png" alt="Monify Logo" onerror="this.outerHTML='<h1>Monify</h1>'">
      <b style="font-size:18px">Monify</b>
      <p class="sm">My Finance Manager</p>
    </div>
    <div class="auth-form-box">
      <input id="u" placeholder="${t("userPh")}" autocomplete="username">
      <div class="pw">
        <input id="p" type="password" placeholder="${t("passPh")}">
        <a onclick="eye('p')">${t("showHide")}</a>
      </div>
      <p id="m" class="sm" style="color:var(--d);margin-top:4px;text-align:center"></p>
      <button class="btn" style="width:100%;margin-top:10px" onclick="doLogin()">${t("loginTitle")}</button>
      <p class="sm" style="margin-top:14px;text-align:center">${t("noAcc")} <a onclick="reg()">${t("regNow")}</a></p>
    </div>
  </div>`;
}

async function doLogin() {
  const r = await api("login", { username: $("#u").value.trim(), password: $("#p").value });
  if (!r.ok) return $("#m").textContent = r.msg || "Login failed";
  U = r.user;
  S = { ...blank(), ...(r.data || (U.id == 1 ? seed() : {})) };
  if (!r.data) save();
  chatLogs = [{ role: "ai", text: t("aiWelcome") }];
  tab = 0; aiSubTab = 0; profileOpen = false;
  draw();
}

function reg() {
  applyTheme();
  $("#app").innerHTML = `
  <div class="auth-screen">
    <div class="auth-hero-card" style="padding:14px">
      <img src="./logo.png" alt="Monify Logo" style="width:65px;height:65px" onerror="this.outerHTML='<h2>Monify</h2>'">
      <b style="font-size:16px">${t("regTitle")}</b>
    </div>
    <div class="auth-form-box">
      <input id="ru" placeholder="${t("userPh")}">
      <input id="rn" placeholder="${t("fullName")}">
      <input id="rd" type="date">
      <input id="rph" type="tel" placeholder="${t("phone")}">
      <div class="pw">
        <input id="rp" type="password" placeholder="${t("passPh")}">
        <a onclick="eye('rp')">${t("showHide")}</a>
      </div>
      <input id="re" type="email" placeholder="${t("email")}">
      <p id="m" class="sm" style="color:var(--d);text-align:center"></p>
      <button class="btn" style="width:100%;margin-top:8px" onclick="doReg()">${t("regTitle")}</button>
      <p class="sm" style="margin-top:12px;text-align:center"><a onclick="login()">${t("backLogin")}</a></p>
    </div>
  </div>`;
}

async function doReg() {
  const p = {
    username: $("#ru").value.trim(),
    fullName: $("#rn").value.trim(),
    dob: $("#rd").value,
    phone: $("#rph").value.trim(),
    password: $("#rp").value,
    email: $("#re").value.trim()
  };
  if (!p.username || !p.fullName || !p.dob || !p.password || !p.email) {
    return $("#m").textContent = "Please fill in all required fields";
  }
  const r = await api("register", p);
  if (!r.ok) return $("#m").textContent = r.msg;
  U = r.user; S = blank(); save();
  chatLogs = [{ role: "ai", text: t("aiWelcome") }];
  tab = 0; profileOpen = false; draw();
}

/* ---------- 3. Header & Profile View (Họ tên, Ngày sinh, SĐT, Email, Dark/Light Mode, 7 Ngôn ngữ, Log out -> Launchscreen) ---------- */
function openProfile() {
  profileOpen = true;
  draw();
}

function closeProfile() {
  profileOpen = false;
  draw();
}

function toggleTheme(isDark) {
  darkMode = isDark;
  sv("mf_dark", darkMode);
  applyTheme();
}

function setLang(code) {
  lang = code;
  sv("mf_lang", code);
  if (chatLogs.length === 1 && chatLogs[0].role === "ai") {
    chatLogs[0].text = t("aiWelcome");
  }
  draw();
}

async function saveProfile() {
  const fullName = $("#pf_name").value.trim();
  const dob = $("#pf_dob").value;
  const phone = $("#pf_phone").value.trim();
  const email = $("#pf_email").value.trim();
  if (!fullName || !email) return;
  U.fullName = fullName;
  U.dob = dob;
  U.phone = phone;
  U.email = email;
  await api("updateProfile", { userId: U.id, profile: { fullName, dob, phone, email } });
  alert(t("saved"));
  draw();
}

function logout() {
  U = null; S = null; profileOpen = false;
  startLaunchScreen();
}

function renderHeader() {
  const initials = (U.fullName || U.username || "M").slice(0, 1).toUpperCase();
  return `
  <header class="topbar">
    <div class="brand-mini" onclick="profileOpen=false;tab=0;draw()">
      <img src="./logo.png" alt="Monify" onerror="this.style.display='none'">
      <span>Monify</span>
    </div>
    <button class="profile-pill" onclick="openProfile()" title="Profile">
      <span class="profile-avatar">${esc(initials)}</span>
      <span>${esc(U.fullName || U.username)}</span>
    </button>
  </header>`;
}

function renderProfileScreen() {
  return `
  <div class="row" style="margin-bottom:8px">
    <h2 style="margin:0">${t("profileTitle")}</h2>
    <a onclick="closeProfile()">${t("backApp")}</a>
  </div>
  <div class="card g1">
    <div class="row">
      <div>
        <b style="font-size:17px">${esc(U.fullName || U.username)}</b>
        <div class="sm">@${esc(U.username)}</div>
      </div>
      <div class="profile-avatar" style="width:42px;height:42px;font-size:16px">${esc((U.fullName || U.username).slice(0, 1).toUpperCase())}</div>
    </div>
  </div>

  <div class="card">
    <div class="sm">${t("fullName")}</div>
    <input id="pf_name" value="${esc(U.fullName || "")}">
    <div class="sm">${t("dob")}</div>
    <input id="pf_dob" type="date" value="${esc(U.dob || "")}">
    <div class="sm">${t("phone")}</div>
    <input id="pf_phone" type="tel" value="${esc(U.phone || "")}" placeholder="010-0000-0000">
    <div class="sm">${t("email")}</div>
    <input id="pf_email" type="email" value="${esc(U.email || "")}">
    <button class="btn" style="width:100%;margin-top:8px" onclick="saveProfile()">${t("saveProfile")}</button>
  </div>

  <div class="card">
    <div class="row">
      <b>🌓 ${t("themeMode")}</b>
      <label class="switch" aria-label="Dark Mode">
        <input type="checkbox" ${darkMode ? "checked" : ""} onchange="toggleTheme(this.checked)">
        <span class="slider"></span>
      </label>
    </div>
    <div style="margin-top:10px">
      <div class="sm" style="margin-bottom:4px">🌐 ${t("language")}</div>
      <select onchange="setLang(this.value)">
        ${LANGS.map(l => `<option value="${l.code}" ${l.code == lang ? "selected" : ""}>${l.label}</option>`).join("")}
      </select>
    </div>
  </div>

  <button class="btn danger" style="margin-top:4px" onclick="logout()">${t("logout")}</button>`;
}

/* ---------- Shell ---------- */
function draw() {
  applyTheme();
  $("#app").innerHTML = `
  ${renderHeader()}
  <main>${profileOpen ? renderProfileScreen() : [home, xfer, spend, goals, ai][tab]()}</main>
  <nav>${t("nav").map((n, i) => `<button class="${!profileOpen && i == tab ? "on" : ""}" onclick="profileOpen=false;tab=${i};draw()">${n}</button>`).join("")}</nav>`;
  if (!profileOpen) {
    if (tab == 1) { cmp(); spl(); }
    if (tab == 2) chart();
    if (tab == 4 && aiSubTab == 0) {
      const box = $("#chatBox");
      if (box) box.scrollTop = box.scrollHeight;
    }
  }
}

/* ---------- Tab 1: Home ---------- */
function home() {
  const K = tot("KRW"), ok = K >= S.visa * 1.2, n = S.wallets.length;
  return `
  <div class="card g1">
    <div class="sm">${t("totalAsset")}</div>
    <div class="big num">${f(tot(), S.base)}</div>
    <select style="width:auto;background:#FAF9F8;color:#150811" onchange="S.base=this.value;save();draw()">
      ${["KRW", "USD", "VND", "USDT"].map(c => `<option ${c == S.base ? "selected" : ""}>${c}</option>`).join("")}
    </select>
  </div>
  <h2>${t("wallets")} · ${n}/6</h2>
  ${S.wallets.map(w => `
  <div class="card wallet-card">
    <div class="wallet-left">
      <div class="wallet-name" title="${esc(w.name)}">${esc(w.name)}</div>
      <div class="wallet-meta">${esc(w.type)} · ${esc(w.country)}</div>
    </div>
    <div class="wallet-right num">
      <div class="wallet-bal">${f(w.bal, w.cur)}</div>
      <div class="sm"><a onclick="wal(${w.id})">${t("edit")}</a> · <a onclick="delw(${w.id})">${t("del")}</a></div>
    </div>
  </div>`).join("")}
  <button class="btn" ${n >= 6 ? "disabled" : ""} onclick="wal()">${t("addWallet")}</button>

  <h2>${t("savings")}</h2>
  ${S.savings.map(s => {
    const d = days(s.mat), it = s.principal * s.rate / 100 * Math.max(0, (new Date(s.mat) - new Date(s.start)) / 864e5) / 365;
    return `<div class="card vel">
      <div class="row"><b>${esc(s.bank)}</b><span class="num">${d >= 0 ? "D-" + d : t("matured") + (-d)}</span></div>
      <div class="num big" style="font-size:20px">${f(s.principal, s.cur)}</div>
      <div class="sm">${s.start} → ${s.mat} · ${s.rate}%/yr · +${f(it, s.cur)}</div>
      <button class="btn" style="margin-top:8px" onclick="esav(${s.id})">${t("edit")}</button>
    </div>`;
  }).join("")}

  <h2>${t("visaGuard")}</h2>
  <div class="card ${ok ? "" : "deep"}">
    <div class="sm">${t("minBal")}</div>
    <input type="number" value="${S.visa}" onchange="S.visa=+this.value;save();draw()">
    <div class="bar ${ok ? "" : "w"}"><i style="width:${cl(S.visa / K) * 100}%"></i></div>
    <div style="font-size:13px">${ok ? t("safe") : t("warn")} · ${t("avail")} ${f(Math.max(0, K - S.visa), "KRW")}</div>
  </div>

  <h2>${t("limit50k")}</h2>
  <div class="card">
    <div class="row"><b class="num">$${f(S.sent)} / $50,000</b><a onclick="addSent()">${t("record")}</a></div>
    <div class="bar ${S.sent > 4e4 ? "w" : ""}"><i style="width:${cl(S.sent / 5e4) * 100}%"></i></div>
    <div class="sm">${t("taxNote")}</div>
  </div>`;
}

function wal(id) {
  const w = S.wallets.find(x => x.id == id) || { id: Date.now(), name: "", type: "Bank", country: "", cur: "KRW", bal: 0 }, nw = !S.wallets.includes(w);
  if (nw && S.wallets.length >= 6) return;
  const name = prompt("Wallet name", w.name); if (!name) return;
  const cur = (prompt("Currency: " + CUR.join("/"), w.cur) || w.cur).toUpperCase(); if (!R[cur]) return alert("Unsupported currency");
  const type = /cash/i.test(prompt("Type: Bank or Cash", w.type) || "") ? "Cash" : "Bank";
  const country = prompt("Country", w.country) || "";
  const b = parseFloat(prompt("Balance (" + cur + ")", w.bal));
  Object.assign(w, { name, cur, type, country, bal: isNaN(b) ? 0 : b });
  if (nw) S.wallets.push(w);
  save(); draw();
}
function delw(id) { if (confirm("Delete this wallet?")) { S.wallets = S.wallets.filter(w => w.id != id); save(); draw(); } }
function esav(id) {
  const s = S.savings.find(x => x.id == id);
  s.principal = parseFloat(prompt("Principal", s.principal)) || s.principal;
  s.start = prompt("Start Date (YYYY-MM-DD)", s.start) || s.start;
  s.mat = prompt("Maturity Date (YYYY-MM-DD)", s.mat) || s.mat;
  s.rate = parseFloat(prompt("Interest Rate %/yr", s.rate)) || s.rate;
  save(); draw();
}
function addSent() { const a = parseFloat(prompt("Amount transferred (USD)")); if (a > 0) { S.sent += a; save(); draw(); } }

/* ---------- Tab 2: Send (Transaction đặt đầu tiên + Gửi tiền nội địa / quốc tế) ---------- */
function execTransaction() {
  const amt = parseFloat($("#tx_amt").value);
  const cur = $("#tx_cur").value;
  const bank = $("#tx_bank").value.trim();
  const acc = $("#tx_acc").value.trim();
  if (!amt || amt <= 0 || !bank || !acc) {
    return alert(t("txInvalid"));
  }
  const w = S.wallets.find(x => x.cur == cur) || S.wallets[0];
  if (w) {
    w.bal = Math.max(0, w.bal - cv(amt, cur, w.cur));
  }
  if (txMode === "intl") {
    S.sent += cv(amt, cur, "USD");
  }
  S.tx.push({
    id: "tx" + Date.now(),
    date: today(),
    type: "Expense",
    cur,
    amt,
    jar: 0,
    wallet: w ? w.id : 0,
    travel: S.travel,
    note: `${txMode === "domestic" ? "Domestic" : "Intl"} → ${bank} (${acc})`
  });
  save();
  alert(`${t("txSuccess")}\n${f(amt, cur)} → ${bank} (${acc})`);
  draw();
}

function cmp() {
  const a = +$("#ca").value || 0, fr = $("#cf").value, to = $("#ct").value;
  const P = [["SentBe", 3000, .005, "1~2 days"], ["Hanpass", 0, .009, "1~2 days"], ["WireBarley", 2500, .004, "Mins~1 day"], ["Stablecoin USDT/USDC", 1500, .002, "Minutes"]];
  const r = P.map(p => { const fee = cv(p[1], "KRW", fr); return { n: p[0], fee, get: Math.max(0, cv(a - fee, fr, to) * (1 - p[2])), tm: p[3] }; }).sort((x, y) => y.get - x.get);
  $("#co").innerHTML = r.map((x, i) => `<div class="card ${i ? "" : "best"}" style="margin:6px 0"><div class="row"><b>${x.n}${i ? "" : " · " + t("best")}</b><b class="num">${f(x.get, to)}</b></div><div class="sm">${t("fee")} ${f(x.fee, fr)} · ${x.tm}</div></div>`).join("");
}

function qr() {
  let h = 0; for (const c of U.username) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  let s = ""; for (let y = 0; y < 15; y++) for (let x = 0; x < 15; x++) { h = (h * 1103515245 + 12345) >>> 0; if ((h >>> 16) & 1 || (x < 3 && y < 3) || (x > 11 && y < 3) || (x < 3 && y > 11)) s += `<rect x=${x} y=${y} width=1 height=1 />`; }
  return `<svg viewBox="-1 -1 17 17" width="130" style="background:#FAF9F8;border-radius:12px" fill="#150811">${s}</svg>`;
}

function scanSim() {
  const a = +$("#qa").value || 0, p = $("#qp").value, r = $("#qr").value;
  $("#qo").textContent = `${f(a, p)} → ${f(cv(a, p, r) * .998, r)}`;
}

function spl() {
  const L = $("#sp").value.split("\n").map(l => l.split(",")).filter(x => x.length == 3 && R[x[2].trim().toUpperCase()]).map(x => ({ n: x[0].trim(), p: cv(+x[1], x[2].trim().toUpperCase(), "KRW") }));
  if (!L.length) { $("#so").innerHTML = ""; return; }
  const sh = L.reduce((a, x) => a + x.p, 0) / L.length;
  const D = L.filter(x => x.p < sh - 1).map(x => ({ n: x.n, a: sh - x.p })), C = L.filter(x => x.p > sh + 1).map(x => ({ n: x.n, a: x.p - sh })), o = [];
  for (const d of D) for (const c of C) { const m = Math.min(d.a, c.a); if (m > 1) { o.push(`${d.n} → ${c.n}: ${f(m, "KRW")}`); d.a -= m; c.a -= m; } }
  $("#so").innerHTML = `<p class="sm">Total ${f(sh * L.length, "KRW")} · Each ${f(sh, "KRW")}</p>` + (o.map(x => `<div class="row"><b class="num">${x}</b></div>`).join("") || "Settled");
}

function xfer() {
  const map = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const defaultCur = txMode === "domestic" ? "KRW" : "USD";
  return `
  <h2 style="margin-top:0">${t("txTitle")}</h2>
  <div class="card">
    <div class="tabs" style="margin-bottom:10px">
      <button class="btn ${txMode === "domestic" ? "" : "s"}" style="flex:1" onclick="txMode='domestic';draw()">${t("txDomestic")}</button>
      <button class="btn ${txMode === "intl" ? "" : "s"}" style="flex:1" onclick="txMode='intl';draw()">${t("txIntl")}</button>
    </div>
    <div class="sm">${t("txAmount")}</div>
    <div class="tx-amount-box">
      <input id="tx_amt" class="tx-amount-input num" type="number" placeholder="0">
      <select id="tx_cur" style="width:32%;margin:0;font-weight:700">${opt(defaultCur)}</select>
    </div>
    <div class="sm">${t("txBank")}</div>
    <input id="tx_bank" placeholder="${t("txBankPh")}">
    <div class="sm">${t("txAcc")}</div>
    <input id="tx_acc" placeholder="${t("txAccPh")}">
    <button class="btn" style="width:100%;margin-top:10px" onclick="execTransaction()">${t("txSendBtn")}</button>
  </div>

  <h2>${t("fxCmp")}</h2>
  <div class="card">
    <input id="ca" type="number" value="1000000" oninput="cmp()">
    <div class="row"><select id="cf" onchange="cmp()">${opt("KRW")}</select><select id="ct" onchange="cmp()">${opt("VND")}</select></div>
    <div id="co"></div>
  </div>
  <h2>My QR</h2>
  <div class="card dark" style="text-align:center">
    ${qr()}<p class="sm">@${esc(U.username)}</p>
    <input id="qa" type="number" placeholder="${t("amount")}" style="background:#FAF9F8;color:#150811">
    <div class="row"><select id="qp" style="background:#FAF9F8;color:#150811">${opt("KRW")}</select><select id="qr" style="background:#FAF9F8;color:#150811">${opt("VND")}</select></div>
    <button class="btn" onclick="scanSim()">QR Pay (Demo)</button>
    <p id="qo" class="sm"></p>
  </div>
  <h2>${t("splitTitle")}</h2>
  <div class="card">
    <textarea id="sp" rows="4" oninput="spl()">An,300000,KRW
Dasha,100,USD
Tan,2000000,VND</textarea>
    <div id="so"></div>
  </div>
  <h2>Global ATM & FX</h2>
  <div class="card">
    ${[["Global ATM 24/7 Myeongdong", "Myeongdong"], ["Currency Exchange Hongdae", "Hongdae"], ["Currency Exchange Itaewon", "Itaewon"]].map(x => `<div class="row"><b>${x[1]}</b><a href="${map(x[0])}" target="_blank" rel="noopener">${t("directions")}</a></div>`).join("")}
  </div>`;
}

/* ---------- Tab 3: Spend ---------- */
function spend() {
  const m = today().slice(0, 7);
  const sp = j => S.tx.filter(tx => tx.type == "Expense" && !tx.travel && tx.jar === j && tx.date.startsWith(m)).reduce((a, tx) => a + cv(tx.amt, tx.cur, "KRW"), 0);
  const tp = S.jars.reduce((a, j) => a + j.p, 0), ms = S.subs.reduce((a, s) => a + cv(s.amt, s.cur, "KRW"), 0), tm = new Date(Date.now() + 864e5).getDate();
  return `
  <h2>${t("jarsTitle")}</h2>
  <div class="card"><div class="sm">${t("monthInc")}</div><input type="number" value="${S.inc}" onchange="S.inc=+this.value;save();draw()"></div>
  ${S.jars.map((j, i) => {
    const al = S.inc * j.p / 100, u = sp(i);
    return `<div class="card">
      <div class="row"><input value="${esc(j.n)}" onchange="S.jars[${i}].n=this.value;save()" style="width:65%"><b class="num">${j.p}%</b></div>
      <input type="range" min="0" max="100" value="${j.p}" oninput="S.jars[${i}].p=+this.value;this.previousElementSibling.lastElementChild.textContent=this.value+'%'" onchange="save();draw()">
      <div class="bar ${u > al ? "w" : ""}"><i style="width:${al ? cl(u / al) * 100 : 0}%"></i></div>
      <div class="sm">${t("spent")} ${f(u, "KRW")} / ${f(al, "KRW")}</div>
    </div>`;
  }).join("")}
  <div class="card ${tp == 100 ? "" : "deep"}">Total: ${tp}% ${tp == 100 ? "✓" : "— must equal 100%"}</div>

  <h2>${t("addExp")}</h2>
  <div class="card">
    <input id="xa" type="number" placeholder="${t("amount")}">
    <div class="row"><select id="xc">${opt("KRW")}</select><select id="xj">${S.jars.map((j, i) => `<option value="${i}">${esc(j.n)}</option>`).join("")}</select></div>
    <input id="xd" type="date" value="${today()}">
    <label class="sm" style="display:flex;align-items:center;gap:6px;margin:6px 0"><input id="xt" type="checkbox" ${S.travel ? "checked" : ""} style="width:auto"> ${t("travelExp")}</label>
    <div class="row"><button class="btn" onclick="addX()">${t("save")}</button><label class="btn s">${t("scanDemo")}<input type="file" accept="image/*" hidden onchange="scan()"></label></div>
  </div>

  <h2>${t("cashflow")}</h2>
  <div class="card">
    <div class="tabs">${[[7, "1W"], [30, "1M"], [90, "3M"], [180, "6M"], [365, "1Y"]].map(x => `<button class="btn ${per == x[0] ? "" : "s"}" onclick="per=${x[0]};draw()">${x[1]}</button>`).join("")}</div>
    <div id="ch"></div>
  </div>

  <h2>${t("subs")} · ${f(ms, "KRW")}/mo</h2>
  <div class="card">
    ${S.subs.map((s, i) => `<div class="row"><div><b>${esc(s.n)}</b><div class="sm">Day ${s.day}${s.day == tm ? " · Due in 24h!" : ""}</div></div><div class="num">${f(s.amt, s.cur)} <a onclick="S.subs.splice(${i},1);save();draw()">${t("del")}</a></div></div>`).join("")}
    <button class="btn" onclick="addSub()">${t("addSub")}</button>
  </div>`;
}
function addX() {
  const a = +$("#xa").value; if (!a) return;
  const c = $("#xc").value;
  S.tx.push({ id: "t" + Date.now(), date: $("#xd").value || today(), type: "Expense", cur: c, amt: a, jar: +$("#xj").value, wallet: 0, travel: $("#xt").checked, note: "" });
  const w = S.wallets.find(x => x.cur == c); if (w) w.bal -= a;
  save(); draw();
}
function scan() { $("#xa").value = 15800; $("#xc").value = "KRW"; $("#xj").value = 0; $("#xd").value = today(); alert("Demo OCR: 15,800 KRW filled."); }
function addSub() {
  const n = prompt("Plan name"); if (!n) return;
  const c = (prompt("Currency: KRW or USD", "KRW") || "KRW").toUpperCase(), a = parseFloat(prompt("Monthly amount")), d = parseInt(prompt("Billing day (1-28)", "1"));
  if (R[c] && a > 0) { S.subs.push({ n, amt: a, cur: c, day: d || 1 }); save(); draw(); }
}
function chart() {
  const [n, l] = { 7: [7, 1], 30: [4, 7], 90: [3, 30], 180: [6, 30], 365: [12, 30] }[per], b = Array.from({ length: n }, () => ({ i: 0, x: 0 })), now = Date.now();
  S.tx.filter(tx => !tx.travel).forEach(tx => { const k = Math.floor((now - new Date(tx.date)) / 864e5 / l); if (k >= 0 && k < n) b[n - 1 - k][tx.type == "Income" ? "i" : "x"] += cv(tx.amt, tx.cur, "KRW"); });
  const mx = Math.max(1, ...b.map(o => Math.max(o.i, o.x))), av = b.reduce((a, o) => a + o.x, 0) / n, w = 300 / n;
  $("#ch").innerHTML = `<svg viewBox="0 0 300 120">${b.map((o, k) => `<rect x="${k * w + 2}" y="${110 - o.i / mx * 100}" width="${w / 2 - 3}" height="${o.i / mx * 100}" fill="#BEB8CD"/><rect x="${k * w + w / 2}" y="${110 - o.x / mx * 100}" width="${w / 2 - 3}" height="${o.x / mx * 100}" fill="${o.x > av * 1.2 ? "#531245" : "#AAAAFF"}"/>`).join("")}</svg>`;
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
    <label class="switch" aria-label="Travel Mode">
      <input type="checkbox" ${S.travel ? "checked" : ""} onchange="S.travel=this.checked;save();draw()">
      <span class="slider"></span>
    </label>
  </div>
  <div class="card">${t("travelSpent")}: <b class="num">${f(tr, "KRW")}</b></div>

  <h2>${t("goalsTitle")}</h2>
  ${S.goals.map((g, i) => {
    const ml = Math.max(1, Math.ceil((new Date(g.dl) - new Date()) / 2592e6)), mo = Math.max(0, g.t - g.saved) / ml;
    return `<div class="card">
      <div class="row"><b>${esc(g.n)}</b><a onclick="S.goals.splice(${i},1);save();draw()">${t("del")}</a></div>
      <div class="bar"><i style="width:${cl(g.saved / g.t) * 100}%"></i></div>
      <div class="sm">${f(g.saved, g.cur)} / ${f(g.t, g.cur)} · ${g.dl}</div>
      <div>${t("needMonth")}: <b class="num">${f(mo, g.cur)}</b></div>
    </div>`;
  }).join("")}
  <button class="btn" onclick="addG()">${t("addGoal")}</button>`;
}
function addG() {
  const n = prompt("Goal name"); if (!n) return;
  const c = (prompt("Currency: " + CUR.join("/"), "KRW") || "KRW").toUpperCase(), tg = parseFloat(prompt("Target amount")), dl = prompt("Deadline (YYYY-MM-DD)"), sv2 = parseFloat(prompt("Already saved", "0")) || 0;
  if (R[c] && tg > 0 && dl) { S.goals.push({ n, t: tg, cur: c, dl, saved: sv2 }); save(); draw(); }
}

/* ---------- Tab 5: AI Assistant ---------- */
function sendChat() {
  const inp = $("#chatInput");
  if (!inp) return;
  const txt = inp.value.trim();
  if (!txt) return;
  chatLogs.push({ role: "me", text: txt });
  chatLogs.push({ role: "ai", text: t("aiUnsupported") });
  draw();
}

function hs() {
  const K = tot("KRW"), m = today().slice(0, 7);
  const ex = S.tx.filter(tx => tx.type == "Expense" && !tx.travel && Date.now() - new Date(tx.date) < 2592e6).reduce((a, tx) => a + cv(tx.amt, tx.cur, "KRW"), 0);
  const r = S.inc ? (S.inc - ex) / S.inc : 0, a = Math.round(cl(r / .2) * 40), b = K >= S.visa * 1.2 ? 30 : K >= S.visa ? 15 : 0;
  const tp = S.jars.reduce((x, j) => x + j.p, 0);
  const over = S.jars.filter((j, i) => S.tx.filter(tx => tx.type == "Expense" && !tx.travel && tx.jar === i && tx.date.startsWith(m)).reduce((x, tx) => x + cv(tx.amt, tx.cur, "KRW"), 0) > S.inc * j.p / 100).length;
  const c = tp == 100 ? Math.round(30 * (6 - over) / 6) : 0;
  return { s: a + b + c };
}

function addAl() {
  const p = $("#ap").value, th = parseFloat($("#at").value);
  if (th > 0) { S.alerts.push({ p, th }); save(); draw(); }
}

function ai() {
  const subTabs = `
  <div class="tabs" style="margin-bottom:12px">
    <button class="btn ${aiSubTab == 0 ? "" : "s"}" style="flex:1" onclick="aiSubTab=0;draw()">${t("aiTabChat")}</button>
    <button class="btn ${aiSubTab == 1 ? "" : "s"}" style="flex:1" onclick="aiSubTab=1;draw()">${t("aiTabRate")}</button>
  </div>`;

  if (aiSubTab == 0) {
    return `
    ${subTabs}
    <div class="chat-box">
      <div class="chat-msgs" id="chatBox">
        ${chatLogs.map(m => `<div class="msg ${m.role}">${esc(m.text)}</div>`).join("")}
      </div>
      <div class="chat-bar">
        <input id="chatInput" placeholder="${t("aiPlaceholder")}" onkeydown="if(event.key==='Enter')sendChat()">
        <button class="btn" onclick="sendChat()">${t("send")}</button>
      </div>
    </div>`;
  }

  const h = hs();
  return `
  ${subTabs}
  <div class="card deep">
    <div class="sm">${t("healthScore")}</div>
    <div class="big num">${h.s} / 100</div>
    <div class="bar"><i style="width:${h.s}%"></i></div>
  </div>
  <h2>${t("rateAlert")}</h2>
  <div class="card">
    <div class="row">
      <select id="ap">${["KRW/VND", "USD/KRW", "USD/VND", "KRW/USD"].map(x => `<option>${x}</option>`).join("")}</select>
      <input id="at" type="number" step="any" placeholder="${t("threshold")}">
    </div>
    <button class="btn" onclick="addAl()">${t("setAlert")}</button>
    ${S.alerts.map((a, i) => {
      const [x, y] = a.p.split("/"), r = cv(1, x, y);
      return `<div class="row" style="margin-top:8px">
        <div><b>${a.p} ≥ ${a.th}</b><div class="sm">${r.toFixed(r < 1 ? 5 : 2)} · ${r >= a.th ? t("reached") : t("notReached")}</div></div>
        <a onclick="S.alerts.splice(${i},1);save();draw()">${t("del")}</a>
      </div>`;
    }).join("")}
  </div>
  <p class="sm"><i>${t("aiDisclaimer")}</i></p>`;
}
