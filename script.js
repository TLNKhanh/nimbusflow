(function () {
  const dict = {
    en: {
      skip: "Skip to content", navFeatures: "Features", navInsights: "Insights", navPricing: "Pricing",
      langLabel: "Language", ctaStart: "Start free", ctaTour: "See how it works",
      heroEyebrow: "Automation for operations teams",
      heroTitle: "Your workflows run on schedule. Your team hears about the exceptions.",
      heroLede: "NimbusFlow connects the tools you already use, runs jobs on a schedule or on events, and posts to Slack or email only when a number drifts out of range.",
      heroCaption: "Nightly sync: 14,209 orders reconciled, 3 flagged for review.",
      featTitle: "Built for the messy middle between tools",
      f1h: "Threshold alerts", f1p: "Set a band around any metric. You get one message when it leaves the band, not one per run.",
      f2h: "Timezone-aware schedules", f2p: "Run the Berlin invoice export at 06:00 CET and the Dubai stock count at 06:00 GST, from one workflow.",
      f3h: "Run history you can audit", f3p: "Every step stores its input and output hash, so you can show an auditor exactly what changed and when.",
      insTitle: "Weekly run volume", insEmptyBtn: "Show empty state", insShowBtn: "Show sample data",
      insEmpty: "No runs in this period yet. Connect a source to see volume here.",
      insDesc: "Bar chart of successful and failed workflow runs for the last seven days.",
      priceTitle: "Start with the free plan", planFree: "Free", planFreeP: "2 workflows, 1,000 runs a month, email alerts.",
      planTeam: "Team", planTeamP: "Unlimited workflows, Slack alerts, 90-day audit log.", perMonth: "/ month",
      stressTitle: "Product name stress sample",
      stressName: "Nightly reconciliation for multi-region Shopify and Stripe settlements, EU/UK/US",
      stressBody: "Runs at 02:30 local time for each region and writes a diff to Google Sheets.",
      stressBtn: "Schedule Abrechnungsabgleich für alle Regionen",
      footerNote: "Hosted on GitHub Pages."
    },
    de: {
      skip: "Zum Inhalt springen", navFeatures: "Funktionen", navInsights: "Auswertungen", navPricing: "Preise",
      langLabel: "Sprache", ctaStart: "Kostenlos starten", ctaTour: "So funktioniert es",
      heroEyebrow: "Automatisierung für Betriebsteams",
      heroTitle: "Ihre Workflows laufen nach Zeitplan. Ihr Team erfährt nur von Ausnahmen.",
      heroLede: "NimbusFlow verbindet die Tools, die Sie bereits nutzen, startet Jobs nach Zeitplan oder Ereignis und meldet sich in Slack oder per E-Mail erst, wenn eine Kennzahl aus dem Rahmen läuft.",
      heroCaption: "Nächtlicher Abgleich: 14.209 Bestellungen abgeglichen, 3 zur Prüfung markiert.",
      featTitle: "Gebaut für die Lücken zwischen Ihren Tools",
      f1h: "Schwellenwert-Alarme", f1p: "Legen Sie einen Korridor für jede Kennzahl fest. Sie erhalten eine Meldung, wenn er verlassen wird, nicht bei jedem Lauf.",
      f2h: "Zeitzonenbewusste Pläne", f2p: "Export der Berliner Rechnungen um 06:00 MEZ und Lagerzählung in Dubai um 06:00 GST, aus einem Workflow.",
      f3h: "Prüfbarer Laufverlauf", f3p: "Jeder Schritt speichert Ein- und Ausgabe-Hash, damit Sie einem Prüfer genau zeigen können, was sich wann geändert hat.",
      insTitle: "Laufvolumen dieser Woche", insEmptyBtn: "Leerzustand anzeigen", insShowBtn: "Beispieldaten anzeigen",
      insEmpty: "In diesem Zeitraum gibt es noch keine Läufe. Verbinden Sie eine Quelle, um das Volumen zu sehen.",
      insDesc: "Balkendiagramm erfolgreicher und fehlgeschlagener Workflow-Läufe der letzten sieben Tage.",
      priceTitle: "Mit dem kostenlosen Tarif starten", planFree: "Kostenlos", planFreeP: "2 Workflows, 1.000 Läufe im Monat, E-Mail-Alarme.",
      planTeam: "Team", planTeamP: "Unbegrenzte Workflows, Slack-Alarme, 90 Tage Auditprotokoll.", perMonth: "/ Monat",
      stressTitle: "Stresstest Produktname",
      stressName: "Nächtlicher Abgleich mehrregionaler Shopify- und Stripe-Abrechnungen, EU/UK/US",
      stressBody: "Läuft um 02:30 Ortszeit für jede Region und schreibt die Differenz nach Google Sheets.",
      stressBtn: "Schedule Abrechnungsabgleich für alle Regionen",
      footerNote: "Gehostet auf GitHub Pages."
    },
    ar: {
      skip: "انتقل إلى المحتوى", navFeatures: "الميزات", navInsights: "التحليلات", navPricing: "الأسعار",
      langLabel: "اللغة", ctaStart: "ابدأ مجانًا", ctaTour: "شاهد كيف يعمل",
      heroEyebrow: "أتمتة لفرق العمليات",
      heroTitle: "تعمل سير عملك حسب الجدول، ويعلم فريقك بالاستثناءات فقط.",
      heroLede: "يربط NimbusFlow الأدوات التي تستخدمها، ويشغّل المهام حسب جدول زمني أو حدث، ويرسل تنبيهات إلى Slack أو البريد الإلكتروني فقط عندما يخرج رقم عن النطاق.",
      heroCaption: "المزامنة الليلية: تمت تسوية 14,209 طلبًا، وتم وضع 3 للمراجعة.",
      featTitle: "صُمّم للفجوات بين أدواتك",
      f1h: "تنبيهات العتبات", f1p: "حدد نطاقًا لأي مقياس. تحصل على رسالة واحدة عند خروجه من النطاق، لا رسالة لكل تشغيل.",
      f2h: "جداول تراعي المناطق الزمنية", f2p: "نفّذ تصدير فواتير برلين عند 06:00 بتوقيت وسط أوروبا، وجرد دبي عند 06:00 بتوقيت الخليج، من سير عمل واحد.",
      f3h: "سجل تشغيل قابل للتدقيق", f3p: "تخزن كل خطوة تجزئة المدخلات والمخرجات، لتُظهر للمدقق بالضبط ما الذي تغيّر ومتى.",
      insTitle: "حجم التشغيل الأسبوعي", insEmptyBtn: "عرض الحالة الفارغة", insShowBtn: "عرض بيانات تجريبية",
      insEmpty: "لا توجد عمليات تشغيل في هذه الفترة بعد. اربط مصدرًا لرؤية الحجم هنا.",
      insDesc: "مخطط أعمدة لعمليات سير العمل الناجحة والفاشلة خلال الأيام السبعة الماضية.",
      priceTitle: "ابدأ بالخطة المجانية", planFree: "مجاني", planFreeP: "سيرا عمل، و1,000 تشغيل شهريًا، وتنبيهات بالبريد.",
      planTeam: "الفريق", planTeamP: "سير عمل غير محدود، وتنبيهات Slack، وسجل تدقيق لمدة 90 يومًا.", perMonth: "/ شهريًا",
      stressTitle: "عينة اختبار طول اسم المنتج",
      stressName: "مطابقة ليلية لتسويات Shopify وStripe متعددة المناطق، EU/UK/US",
      stressBody: "يعمل الساعة 02:30 بالتوقيت المحلي لكل منطقة ويكتب الفروقات إلى Google Sheets.",
      stressBtn: "Schedule Abrechnungsabgleich für alle Regionen",
      footerNote: "مستضاف على GitHub Pages."
    }
  };

  const html = document.documentElement;
  const select = document.getElementById("lang");

  function applyLang(code) {
    const t = dict[code] || dict.en;
    html.lang = code;
    html.dir = code === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (t[key] !== undefined) el.textContent = t[key];
    });
    select.value = code;
    try { localStorage.setItem("nf-lang", code); } catch (e) {}
    syncToggleLabel();
  }

  select.addEventListener("change", function () { applyLang(select.value); });

  /* Chart: data is rendered only when non-empty */
  const data = [
    { day: "Mon", ok: 412, fail: 6 }, { day: "Tue", ok: 438, fail: 4 },
    { day: "Wed", ok: 401, fail: 11 }, { day: "Thu", ok: 456, fail: 3 },
    { day: "Fri", ok: 468, fail: 7 }, { day: "Sat", ok: 190, fail: 1 },
    { day: "Sun", ok: 176, fail: 2 }
  ];
  const svg = document.getElementById("chart");
  const card = document.getElementById("chartCard");
  const emptyMsg = card.querySelector(".chart-empty");
  const toggle = document.getElementById("toggleData");
  let showEmpty = false;

  function renderChart(rows) {
    const W = 560, H = 240, pad = 28;
    const max = Math.max.apply(null, rows.map(function (r) { return r.ok + r.fail; }));
    const slot = (W - pad * 2) / rows.length;
    const bw = slot * 0.6;
    let out = "";
    rows.forEach(function (r, i) {
      const x = pad + i * slot + (slot - bw) / 2;
      const hOk = ((r.ok) / max) * (H - pad * 2);
      const hFail = ((r.fail) / max) * (H - pad * 2);
      const yOk = H - pad - hOk;
      out += '<rect class="bar-ok" x="' + x.toFixed(1) + '" y="' + yOk.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + hOk.toFixed(1) + '"><title>' + r.day + ': ' + r.ok + ' ok</title></rect>';
      out += '<rect class="bar-fail" x="' + x.toFixed(1) + '" y="' + (yOk - hFail).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + hFail.toFixed(1) + '"><title>' + r.day + ': ' + r.fail + ' failed</title></rect>';
      out += '<text class="chart-axis" x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + r.day + '</text>';
    });
    svg.innerHTML = out;
  }

  function syncChart() {
    card.classList.toggle("is-empty", showEmpty);
    emptyMsg.hidden = !showEmpty;
    if (showEmpty) { svg.innerHTML = ""; } else { renderChart(data); }
    svg.setAttribute("aria-hidden", showEmpty ? "true" : "false");
  }

  function syncToggleLabel() {
    const t = dict[html.lang] || dict.en;
    toggle.textContent = showEmpty ? (t.insShowBtn || "Show sample data") : (t.insEmptyBtn || "Show empty state");
    toggle.setAttribute("aria-pressed", String(showEmpty));
  }

  toggle.addEventListener("click", function () {
    showEmpty = !showEmpty;
    syncChart();
    syncToggleLabel();
  });

  let initial = "en";
  try { initial = localStorage.getItem("nf-lang") || (navigator.language || "en").slice(0, 2); } catch (e) {}
  if (!dict[initial]) initial = "en";
  applyLang(initial);
  syncChart();
})();
