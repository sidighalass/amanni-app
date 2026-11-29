
const currencies = {
  MRU: ["الأوقية الموريتانية", 40],
  USD: ["الدولار الأمريكي", 1],
  EUR: ["اليورو", 0.85],
  GBP: ["الجنيه الإسترليني", 0.74],
  SAR: ["الريال السعودي", 3.75],
  AED: ["الدرهم الإماراتي", 3.67],
  QAR: ["الريال القطري", 3.64],
  KWD: ["الدينار الكويتي", 0.31],
  BHD: ["الدينار البحريني", 0.38],
  OMR: ["الريال العماني", 0.385],
  EGP: ["الجنيه المصري", 50],
  MAD: ["الدرهم المغربي", 9.5],
  DZD: ["الدينار الجزائري", 135],
  TND: ["الدينار التونسي", 3.1],
  LYD: ["الدينار الليبي", 4.8],
  XOF: ["فرنك غرب إفريقيا", 600],
  XAF: ["فرنك وسط إفريقيا", 600],
  CHF: ["الفرنك السويسري", 0.80],
  CAD: ["الدولار الكندي", 1.40],
  AUD: ["الدولار الأسترالي", 1.53],
  NZD: ["الدولار النيوزيلندي", 1.65],
  JPY: ["الين الياباني", 150],
  CNY: ["اليوان الصيني", 7.2],
  INR: ["الروبية الهندية", 85],
  PKR: ["الروبية الباكستانية", 280],
  BDT: ["التاكا البنغلاديشية", 120],
  LKR: ["الروبية السريلانكية", 300],
  NPR: ["الروبية النيبالية", 136],
  TRY: ["الليرة التركية", 42],
  RUB: ["الروبل الروسي", 90],
  BRL: ["الريال البرازيلي", 5.7],
  MXN: ["البيزو المكسيكي", 20],
  ARS: ["البيزو الأرجنتيني", 1000],
  CLP: ["البيزو التشيلي", 950],
  COP: ["البيزو الكولومبي", 4100],
  ZAR: ["الراند الجنوب إفريقي", 18],
  NGN: ["النيرة النيجيرية", 1500],
  GHS: ["السيدي الغاني", 15],
  KES: ["الشلن الكيني", 130],
  UGX: ["الشلن الأوغندي", 3700],
  TZS: ["الشلن التنزاني", 2500],
  ETB: ["البير الإثيوبي", 130],
  RWF: ["الفرنك الرواندي", 1400],
  SOS: ["الشلن الصومالي", 570],
  SDG: ["الجنيه السوداني", 600],
  ILS: ["الشيكل الإسرائيلي", 3.7],
  KRW: ["الوون الكوري", 1400],
  SGD: ["الدولار السنغافوري", 1.35],
  HKD: ["دولار هونغ كونغ", 7.8],
  SEK: ["الكرونة السويدية", 10.5],
  NOK: ["الكرونة النرويجية", 10.8],
  DKK: ["الكرونة الدنماركية", 6.4],
  PLN: ["الزلوتي البولندي", 4],
  CZK: ["الكورونا التشيكية", 23],
  HUF: ["الفورنت المجري", 360],
  UAH: ["الهريفنيا الأوكرانية", 41],
  THB: ["البات التايلاندي", 34],
  IDR: ["الروبية الإندونيسية", 16000],
  MYR: ["الرينغيت الماليزي", 4.4],
  PHP: ["البيزو الفلبيني", 57],
  VND: ["الدونغ الفيتنامي", 25000]
};

const from = document.getElementById("from");
const to = document.getElementById("to");
const amount = document.getElementById("amount");
const result = document.getElementById("result");

function fillCurrencies() {
  Object.entries(currencies).forEach(([code, data]) => {
    from.add(new Option(`${data[0]} (${code})`, code));
    to.add(new Option(`${data[0]} (${code})`, code));
  });

  from.value = "USD";
  to.value = "MRU";
}

function convert() {
  const value = Number(amount.value);
  const a = from.value;
  const b = to.value;

  if (!amount.value || !Number.isFinite(value) || value <= 0) {
    result.textContent = "⚠️ أدخل مبلغاً صحيحاً";
    return;
  }

  const converted =
    (value / currencies[a][1]) * currencies[b][1];

  const formatted = converted.toLocaleString("en-US", {
    maximumFractionDigits: 2
  });

  result.textContent = `${formatted} ${b}`;

  addHistory(`${value} ${a} = ${formatted} ${b}`);
}

function swapCurrencies() {
  const old = from.value;
  from.value = to.value;
  to.value = old;

  result.textContent = "اضغط تحويل الآن";
}

function addHistory(text) {
  let history = JSON.parse(
    localStorage.getItem("currencyHistory") || "[]"
  );

  history.unshift(text);
  history = history.slice(0, 10);

  localStorage.setItem(
    "currencyHistory",
    JSON.stringify(history)
  );

  showHistory();
}

function showHistory() {
  const history = JSON.parse(
    localStorage.getItem("currencyHistory") || "[]"
  );

  document.getElementById("history").textContent = "";

  history.forEach(item => {
    const div = document.createElement("div");
    div.className = "history-item";
    div.textContent = item;
    document.getElementById("history").appendChild(div);
  });
}

function clearHistory() {
  localStorage.removeItem("currencyHistory");
  showHistory();
}

function copyResult() {
  navigator.clipboard.writeText(result.textContent)
    .then(() => alert("تم نسخ النتيجة"));
}

fillCurrencies();
showHistory();

result.textContent = "أدخل المبلغ واضغط تحويل الآن";
