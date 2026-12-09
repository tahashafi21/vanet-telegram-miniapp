// Legacy report, Jalali date, draft, canvas and Telegram logic retained during the React UI migration.
export function mountLegacyApp(){

  'use strict';
  const LOGO_DATA = 'data:image/webp;base64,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';
  const $ = (id) => document.getElementById(id);
  const tg = (window.Telegram && window.Telegram.WebApp) ? window.Telegram.WebApp : null;
  const telegramInitData = tg && typeof tg.initData === 'string' ? tg.initData : '';
  // initDataUnsafe is used only to separate local drafts per Telegram account, never for authorization.
  const telegramUserId = tg && tg.initDataUnsafe && tg.initDataUnsafe.user ? String(tg.initDataUnsafe.user.id || '') : '';
  const draftStorageKey = telegramInitData ? `vanDailyReportDraft:telegram:${telegramUserId || 'unknown'}` : 'vanDailyReportDraft';
  const isTelegramMiniApp = !!(tg && telegramInitData);
  const fields = ['studentName','reportDate','studentGrade','studentField','wakeTime','focusLevel','mood','dailyNotes'];
  const list = $('lessonList');
  const canvas = $('reportCanvas');
  const ctx = canvas.getContext('2d');
  let lessonId = 0;
  let lastBlob = null;
  let previewImageUrl = null;
  let saveTimer = null;
  const logo = new Image();
  logo.onload = () => { $('brandLogo').src = LOGO_DATA; renderReport(); };
  logo.src = LOGO_DATA;
  $('brandLogo').src = LOGO_DATA;
  $('heroLogo').src = LOGO_DATA;

  const jalaliFormatter = new Intl.DateTimeFormat('en-u-ca-persian-nu-latn', {year:'numeric',month:'numeric',day:'numeric'});
  function jalaliParts(date) {
    const values={};
    for (const part of jalaliFormatter.formatToParts(date)) {
      if (part.type==='year' || part.type==='month' || part.type==='day') values[part.type]=Number(part.value);
    }
    return {jy:values.year,jm:values.month,jd:values.day};
  }
  function latinDigits(value) {
    return String(value ?? '').replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  }
  function fa(value) { return String(value ?? '').replace(/[0-9]/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]); }
  function parseJalaliDate(value) {
    const normalized=latinDigits(value).trim().replace(/[.\-]/g,'/');
    const m=normalized.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);
    if (!m) return null;
    const jy=Number(m[1]), jm=Number(m[2]), jd=Number(m[3]);
    if (jy<1200 || jy>1600 || jm<1 || jm>12 || jd<1 || jd>31) return null;
    try {
      // Find the first day of the requested Jalali year, then calculate the offset.
      const gregorianYear=jy+621; let yearStart=null;
      for (let i=0;i<16;i++) {
        const candidate=new Date(gregorianYear,2,17+i,12);
        const parts=jalaliParts(candidate);
        if (parts.jy===jy && parts.jm===1 && parts.jd===1) { yearStart=candidate; break; }
      }
      if (!yearStart) return null;
      const offset=(jm<=6 ? (jm-1)*31 : 186+(jm-7)*30)+(jd-1);
      const g=new Date(yearStart.getFullYear(),yearStart.getMonth(),yearStart.getDate()+offset,12);
      const back=jalaliParts(g);
      if (back.jy!==jy || back.jm!==jm || back.jd!==jd) return null;
      return {jy,jm,jd,gy:g.getFullYear(),gm:g.getMonth()+1,gd:g.getDate()};
    } catch { return null; }
  }
  function formatJalaliDate(date) {
    return `${fa(date.jy)}/${fa(String(date.jm).padStart(2,'0'))}/${fa(String(date.jd).padStart(2,'0'))}`;
  }
  function currentJalaliDate(date=new Date()) {
    return formatJalaliDate(jalaliParts(date));
  }
  function dateFa(value) {
    const d=parseJalaliDate(value);
    if (!d) return value ? fa(value) : 'ثبت نشده';
    const months=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
    return `${fa(d.jd)} ${months[d.jm-1]} ${fa(d.jy)}`;
  }
  function formatTimeFa(value) { return value ? fa(value) : 'ثبت نشده'; }
  function durationLabel(hoursValue) {
    const mins = Math.max(0, Math.round((Number(hoursValue)||0)*60));
    const h = Math.floor(mins/60), m = mins%60;
    if (!h && !m) return '۰ دقیقه';
    if (!h) return `${fa(m)} دقیقه`;
    if (!m) return `${fa(h)} ساعت`;
    return `${fa(h)} ساعت و ${fa(m)} دقیقه`;
  }
  function fmtHours(mins) {
    const h = Math.floor(mins/60), m = mins%60;
    if (!h && !m) return '۰ دقیقه';
    if (!h) return `${fa(m)} دقیقه`;
    return m ? `${fa(h)} ساعت و ${fa(m)} دقیقه` : `${fa(h)} ساعت`;
  }
  function getLessons() {
    return [...list.querySelectorAll('.lesson')].map((el, i) => ({
      n: i+1,
      subject: el.querySelector('[data-key="subject"]').value.trim(),
      hours: Math.max(0, Number(el.querySelector('[data-key="hours"]').value)||0),
      questions: Math.max(0, Math.floor(Number(el.querySelector('[data-key="questions"]').value)||0)),
      note: el.querySelector('[data-key="note"]').value.trim()
    }));
  }
  function getData() {
    const lessons = getLessons();
    return {
      name:$('studentName').value.trim(), date:$('reportDate').value, grade:$('studentGrade').value,
      field:$('studentField').value, wakeTime:formatTimeFa($('wakeTime').value),
      focus:Number($('focusLevel').value)||3, mood:$('mood').value, notes:$('dailyNotes').value.trim(), lessons,
      totalMinutes:Math.round(lessons.reduce((s,l)=>s+l.hours*60,0)),
      totalQuestions:lessons.reduce((s,l)=>s+l.questions,0),
      namedLessons:lessons.filter(l=>l.subject).length
    };
  }
  function addLesson(data = {}) {
    lessonId++;
    const el = document.createElement('div');
    el.className = 'lesson'; el.dataset.id = String(lessonId);
    el.innerHTML = `
      <div class="lesson-top"><div class="lesson-title"><span class="lesson-index">${fa(list.children.length+1)}</span><span>درس / فعالیت</span></div><button type="button" class="remove-lesson" aria-label="حذف این درس">حذف ×</button></div>
      <div class="lesson-grid">
        <div class="lesson-field subject"><label>نام درس *</label><input data-key="subject" maxlength="65" placeholder="مثلاً زیست‌شناسی" value=""></div>
        <div class="lesson-field"><label>ساعت مطالعه</label><input data-key="hours" type="number" min="0" max="24" step="0.25" value="0" inputmode="decimal"></div>
        <div class="lesson-field"><label>تعداد تست</label><input data-key="questions" type="number" min="0" max="9999" step="1" value="0" inputmode="numeric"></div>
        <div class="lesson-field note"><label>مبحث / توضیح کوتاه (اختیاری)</label><input data-key="note" maxlength="100" placeholder="مثلاً فصل گوارش، تست زمان‌دار"></div>
      </div>`;
    el.querySelector('[data-key="subject"]').value = data.subject || '';
    el.querySelector('[data-key="hours"]').value = data.hours ?? 0;
    el.querySelector('[data-key="questions"]').value = data.questions ?? 0;
    el.querySelector('[data-key="note"]').value = data.note || '';
    el.querySelector('.remove-lesson').addEventListener('click', () => {
      if (list.children.length > 1) { el.remove(); renumberLessons(); changed(); }
      else { el.querySelectorAll('input').forEach(input => input.value = input.dataset.key === 'subject' || input.dataset.key === 'note' ? '' : '0'); changed(); }
    });
    el.addEventListener('input', changed);
    list.appendChild(el); renumberLessons(); renderReport();
  }
  function renumberLessons() { [...list.children].forEach((el,i) => { el.querySelector('.lesson-index').textContent = fa(i+1); }); }
  function roundedRect(c,x,y,w,h,r,fill,stroke,sw=1) {
    c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath();
    if (fill) { c.fillStyle=fill; c.fill(); } if (stroke) { c.lineWidth=sw; c.strokeStyle=stroke; c.stroke(); }
  }
  function text(c, value, x, y, size=24, color='#11131c', weight=500, align='right') {
    c.save(); c.direction='rtl'; c.textAlign=align; c.textBaseline='middle'; c.fillStyle=color; c.font=`${weight} ${size}px Vazirmatn, Tahoma, Arial, sans-serif`; c.fillText(String(value ?? ''),x,y); c.restore();
  }
  function fittedText(c, value, x, y, maxWidth, size=24, minSize=12, color='#11131c', weight=700) {
    c.save(); c.direction='rtl'; c.textAlign='right'; c.textBaseline='middle'; let current=size;
    do { c.font=`${weight} ${current}px Vazirmatn, Tahoma, Arial, sans-serif`; if(c.measureText(String(value ?? '')).width<=maxWidth || current<=minSize) break; current--; } while(current>=minSize);
    c.fillStyle=color; c.fillText(String(value ?? ''),x,y); c.restore();
  }
  function wrappedLines(c, value, maxWidth, size=22, weight=500, maxLines=4) {
    const raw = String(value || '').trim(); if (!raw) return [];
    c.save(); c.direction='rtl'; c.font=`${weight} ${size}px Vazirmatn, Tahoma, Arial, sans-serif`;
    const words=raw.split(/\s+/); const lines=[]; let line='';
    for (const word of words) {
      const candidate = line ? line+' '+word : word;
      if (c.measureText(candidate).width>maxWidth && line) { lines.push(line); line=word; if(lines.length>=maxLines) break; }
      else line=candidate;
    }
    if (line && lines.length<maxLines) lines.push(line);
    if (lines.length===maxLines && words.join(' ')!==lines.join(' ')) {
      let last=lines[lines.length-1]; while(last && c.measureText(last+'…').width>maxWidth) last=last.slice(0,-1); lines[lines.length-1]=last+'…';
    }
    c.restore(); return lines;
  }
  function lineText(c, value, x, y, width, size=21, color='#50576c', weight=500, maxLines=2, lineH=29) {
    const lines=wrappedLines(c,value,width,size,weight,maxLines); lines.forEach((line,i)=>text(c,line,x,y+i*lineH,size,color,weight,'right')); return lines.length;
  }
  function lightning(c,x,y,scale,color) {
    c.save(); c.translate(x,y); c.scale(scale,scale); c.fillStyle=color; c.beginPath(); c.moveTo(12,0); c.lineTo(0,25); c.lineTo(13,23); c.lineTo(6,43); c.lineTo(27,16); c.lineTo(15,18); c.closePath(); c.fill(); c.restore();
  }
  function renderReport() {
    if (!ctx) return;
    const d = getData();
    const rowStart=670, rowStep=120, rowHeight=105;
    const lessonCount=Math.max(d.lessons.length,1);
    const notesText=d.notes || 'یادداشت تکمیلی ثبت نشده است.';
    const notesLines=wrappedLines(ctx,notesText,850,23,500,5).length || 1;
    const notesTop=rowStart+lessonCount*rowStep+8;
    const notesHeight=Math.max(125,44+notesLines*34);
    const height=Math.max(1350,notesTop+36+notesHeight+150);
    canvas.width=1080; canvas.height=height;
    const c=canvas.getContext('2d');
    c.fillStyle='#08142f'; c.fillRect(0,0,1080,height);
    // Subtle geometric shapes in the Neverest navy and blue palette.
    c.save(); c.globalAlpha=.12; c.fillStyle='#91aaff'; c.beginPath(); c.moveTo(0,0); c.lineTo(330,0); c.lineTo(0,300); c.closePath(); c.fill(); c.beginPath(); c.moveTo(1080,160); c.lineTo(1080,560); c.lineTo(800,560); c.closePath(); c.fill(); c.restore();
    lightning(c,965,90,2.7,'#91aaff'); lightning(c,55,height-170,2.1,'#6886d6');
    roundedRect(c,34,32,1012,height-64,38,'#101e42','#304777',2);
    // Header
    roundedRect(c,54,52,972,228,30,'#162752',null);
    c.save(); c.globalAlpha=.16; c.fillStyle='#91aaff'; c.beginPath(); c.moveTo(560,52); c.lineTo(730,52); c.lineTo(650,280); c.lineTo(480,280); c.closePath(); c.fill(); c.restore();
    lightning(c,875,77,1.7,'#91aaff');
    // Keep the original 2:1 mark ratio and give the navy logo a white field.
    roundedRect(c,58,70,224,122,18,'#ffffff',null);
    if (logo.complete && logo.naturalWidth) { c.drawImage(logo,72,84,196,94); }
    text(c,'NEVEREST',976,98,24,'#b7c6e8',800,'right');
    text(c,'نورست',976,159,66,'#dce6ff',900,'right');
    text(c,'گزارش کار روزانه',976,222,29,'#f4f7ff',800,'right');
    // Student detail panel
    roundedRect(c,62,302,956,119,20,'#1a2d59','#344b7c',2);
    text(c,'دانش‌آموز',982,329,18,'#aab7d4',700,'right');
    fittedText(c,d.name || 'نام دانش‌آموز',982,371,274,29,16,d.name?'#f4f7ff':'#929aa7',900);
    c.strokeStyle='#344b7c'; c.lineWidth=2; c.beginPath(); c.moveTo(674,320); c.lineTo(674,403); c.moveTo(370,320); c.lineTo(370,403); c.stroke();
    text(c,'پایه و رشته',645,329,17,'#aab7d4',700,'right');
    fittedText(c,`${d.grade} · ${d.field}`,645,371,250,22,13,'#edf2ff',800);
    text(c,'تاریخ گزارش',342,329,17,'#aab7d4',700,'right');
    fittedText(c,dateFa(d.date),342,371,252,21,14,'#edf2ff',800);
    // Statistics tiles
    const stats=[
      {x:62,w:222,label:'مجموع مطالعه',value:fmtHours(d.totalMinutes),color:'#91aaff'},
      {x:300,w:222,label:'تعداد تست',value:fa(d.totalQuestions),color:'#6886d6'},
      {x:538,w:222,label:'تعداد درس',value:fa(d.namedLessons),color:'#dce6ff'},
      {x:776,w:242,label:'ساعت بیدارشدن',value:d.wakeTime,color:'#7e8795'}
    ];
    for(const s of stats){
      roundedRect(c,s.x,441,s.w,125,18,'#1a2d59','#344b7c',2);
      roundedRect(c,s.x+12,454,7,98,4,s.color,null);
      text(c,s.label,s.x+s.w-20,469,18,'#aab7d4',700,'right');
      fittedText(c,s.value,s.x+s.w-20,520,s.w-42,28,15,'#f4f7ff',900);
    }
    text(c,'کارهایی که امروز انجام دادی',1015,610,27,'#f4f7ff',900,'right');
    roundedRect(c,62,632,120,4,2,'#91aaff',null);
    const lessonsToDraw = d.lessons.length ? d.lessons : [{subject:'نام درس را وارد کن',hours:0,questions:0,note:''}];
    lessonsToDraw.forEach((l,i)=>{
      const y=rowStart+i*rowStep;
      roundedRect(c,62,y,956,rowHeight,17,'#162752','#344b7c',2);
      roundedRect(c,78,y+16,48,48,14,i%2===0?'#91aaff':'#6886d6',null);
      text(c,fa(i+1),102,y+40,22,'#211b0e',900,'center');
      const subject = l.subject || 'نام درس';
      fittedText(c,subject,987,y+28,835,25,17,l.subject?'#f4f7ff':'#929aa7',900);
      const detail=`زمان مطالعه: ${durationLabel(l.hours)}   ·   تست: ${fa(l.questions)}`;
      text(c,detail,987,y+69,18,'#b4bbc5',600,'right');
      if(l.note) fittedText(c,l.note,987,y+92,850,15,11,'#dce6ff',700);
    });
    // Focus and daily notes
    let y=notesTop;
    text(c,'یادداشت و جمع‌بندی روز',1015,y,25,'#f4f7ff',900,'right');
    text(c,`تمرکز ${fa(d.focus)} از ۵  ·  ${d.mood}`,75,y,18,'#dce6ff',800,'left');
    y+=23;
    roundedRect(c,62,y,956,notesHeight,18,'#1a2d59','#506aa8',2);
    const noteLines=wrappedLines(c,notesText,875,22,500,5);
    noteLines.forEach((line,i)=>text(c,line,982,y+34+i*34,22,'#ece7db',500,'right'));
    // Footer bar at the bottom of the printable page
    const footerY=height-104;
    roundedRect(c,62,footerY,956,62,17,'#162752',null);
    lightning(c,91,footerY+10,1.05,'#91aaff');
    text(c,'نورست | NEVEREST',540,footerY+31,23,'#f4f7ff',900,'center');
    text(c,'گزارش‌یار نورست',1000,height-54,13,'#a5b9ee',700,'right');
    lastBlob=null;
    if (previewImageUrl) { URL.revokeObjectURL(previewImageUrl); previewImageUrl=null; }
    const imageView=$('reportImageView');
    if (imageView) { imageView.removeAttribute('src'); imageView.style.display='none'; }
    canvas.style.display='block';
  }
  function changed() {
    renderReport();
    clearTimeout(saveTimer); saveTimer=setTimeout(saveDraft,250);
    if (isTelegramMiniApp && tg && typeof tg.enableClosingConfirmation === 'function' && typeof tg.isVersionAtLeast === 'function' && tg.isVersionAtLeast('6.2')) {
      try { tg.enableClosingConfirmation(); } catch(e) {}
    }
  }
  function showStatus(message,error=false) {
    const className='status show'+(error?' error':'');
    const el=$('status'); el.textContent=message; el.className=className;
    const previewStatus=$('previewStatus');
    if (previewStatus && $('previewPanel').classList.contains('is-visible')) { previewStatus.textContent=message; previewStatus.className=className; }
  }
  function saveDraft() {
    try {
      const state={}; fields.forEach(id=>state[id]=$(id).value); state.lessons=getLessons();
      localStorage.setItem(draftStorageKey,JSON.stringify(state));
    } catch(e) { /* local storage may be disabled */ }
  }
  function loadDraft() {
    try {
      const raw=localStorage.getItem(draftStorageKey); if(!raw) return false;
      const state=JSON.parse(raw); if(!state || typeof state!=='object') return false;
      fields.forEach(id=>{ if(state[id]!==undefined) $(id).value=state[id]; });
      if (state.reportDate) {
        const oldDate=String(state.reportDate);
        if (/^\d{4}-\d{2}-\d{2}$/.test(oldDate)) {
          const [gy,gm,gd]=oldDate.split('-').map(Number);
          $('reportDate').value=formatJalaliDate(jalaliParts(new Date(gy,gm-1,gd,12)));
        } else {
          const parsed=parseJalaliDate(oldDate);
          if (parsed) $('reportDate').value=formatJalaliDate(parsed);
        }
      }
      list.innerHTML=''; (Array.isArray(state.lessons)&&state.lessons.length?state.lessons:[{}]).forEach(l=>addLesson(l));
      return true;
    } catch(e) { return false; }
  }
  function updateTelegramControls() {
    if (!isTelegramMiniApp || !tg) return;
    const previewVisible = $('previewPanel').classList.contains('is-visible');
    try {
      if (tg.MainButton) tg.MainButton.hide();
      if (tg.BackButton) {
        if (previewVisible) tg.BackButton.show(); else tg.BackButton.hide();
      }
    } catch(e) {}
  }

  function initializeTelegramMiniApp() {
    if (!isTelegramMiniApp || !tg) return;
    document.documentElement.classList.add('telegram-mini-app');
    try {
      if (typeof tg.setHeaderColor === 'function') tg.setHeaderColor('#08142f');
      if (typeof tg.setBackgroundColor === 'function') tg.setBackgroundColor('#08142f');
      if (typeof tg.setBottomBarColor === 'function' && typeof tg.isVersionAtLeast === 'function' && tg.isVersionAtLeast('7.10')) tg.setBottomBarColor('#08142f');
      if (typeof tg.expand === 'function') tg.expand();
      if (tg.BackButton && typeof tg.BackButton.onClick === 'function') {
        tg.BackButton.onClick(() => {
          const preview = $('previewPanel');
          if (preview.classList.contains('is-visible')) {
            preview.classList.remove('is-visible');
            updateTelegramControls();
            $('makeImage').focus();
          } else if (typeof tg.close === 'function') {
            tg.close();
          }
        });
      }
      if (typeof tg.ready === 'function') tg.ready();
      updateTelegramControls();
    } catch(e) {
      try { if (typeof tg.ready === 'function') tg.ready(); } catch(_) {}
    }
  }

  function validData() {
    const d=getData();
    if(!d.name) { showStatus('اول نام و نام خانوادگی دانش‌آموز رو وارد کن.',true); $('studentName').focus(); return false; }
    if(!parseJalaliDate(d.date)) { showStatus('تاریخ شمسی رو به شکل ۱۴۰۵/۰۸/۰۷ وارد کن.',true); $('reportDate').focus(); return false; }
    if(!d.lessons.some(l=>l.subject)) { showStatus('حداقل نام یک درس رو وارد کن.',true); list.querySelector('[data-key="subject"]').focus(); return false; }
    if(d.lessons.some(l=>l.hours>24)) { showStatus('زمان مطالعهٔ هر درس باید حداکثر ۲۴ ساعت باشه.',true); return false; }
    if(!$('wakeTime').value) { showStatus('ساعت بیدارشدنت رو وارد کن.',true); $('wakeTime').focus(); return false; }
    return true;
  }
  async function ensureBrandFont() {
    try { if (document.fonts && document.fonts.load) { await Promise.allSettled([document.fonts.load('400 24px Vazirmatn'),document.fonts.load('900 24px Vazirmatn')]); } } catch(e) {}
  }
  function canvasBlob() { return new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.94)); }
  function safeFilename() {
    const d=getData(); const clean=(d.name||'danesh-amooz').replace(/[\\/:*?"<>|\s]+/g,'-').slice(0,40);
    const parsed=parseJalaliDate(d.date); const dateToken=parsed?`${parsed.jy}-${String(parsed.jm).padStart(2,'0')}-${String(parsed.jd).padStart(2,'0')}`:'date';
    return `gozaresh-vant-${clean}-${dateToken}.jpg`;
  }
  function startBlobDownload(blob) {
    const url=URL.createObjectURL(blob);
    const link=document.createElement('a');
    link.href=url;
    link.download=safeFilename();
    link.rel='noopener';
    link.style.display='none';
    document.body.appendChild(link);
    // Keep this click synchronous with the user's tap. Telegram's Android WebView
    // may ignore delayed/synthetic downloads after an awaited Promise.
    link.click();
    link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  function downloadReport() {
    if(!validData()) return;
    if(!lastBlob) {
      showStatus('اول «ساخت پیش‌نمایش نهایی» رو بزن؛ بعد دانلود رو انتخاب کن.',true);
      return;
    }
    startBlobDownload(lastBlob);
    showStatus('درخواست ذخیرهٔ تصویر انجام شد. پوشهٔ Downloads رو بررسی کن؛ اگر چیزی ذخیره نشد، روی خود عکس چند لحظه نگه دار و «ذخیره تصویر» رو انتخاب کن.');
  }
  function shareReport() {
    // Immediate visible feedback confirms the tap reached this handler.
    showStatus('درخواست اشتراک‌گذاری دریافت شد؛ در حال بررسی امکان ارسال عکس…');
    if(!validData()) return;
    if(!lastBlob) {
      showStatus('اول «ساخت پیش‌نمایش نهایی» رو بزن؛ بعد اشتراک‌گذاری رو انتخاب کن.',true);
      return;
    }
    if(typeof navigator.share!=='function' || typeof navigator.canShare!=='function' || typeof File!=='function') {
      startBlobDownload(lastBlob);
      showStatus('اشتراک‌گذاری مستقیم در این محیط در دسترس نیست؛ تصویر برای ذخیره دانلود شد. اگر دانلود شروع نشد، روی خود عکس نگه دار و «ذخیره تصویر» رو بزن.');
      return;
    }
    const file=new File([lastBlob],safeFilename(),{type:'image/jpeg'});
    let canShareFile=false;
    try { canShareFile=navigator.canShare({files:[file]}); } catch(e) {}
    if(!canShareFile) {
      startBlobDownload(lastBlob);
      showStatus('این محیط ارسال مستقیم فایل رو پشتیبانی نمی‌کنه؛ تصویر برای ذخیره دانلود شد. اگر دانلود شروع نشد، روی خود عکس نگه دار و «ذخیره تصویر» رو بزن.');
      return;
    }
    // Call share() before any await/timer so the user activation is preserved.
    try {
      const sharePromise=navigator.share({files:[file],title:'گزارش کار روزانه نورست',text:'گزارش کار روزانه من'});
      Promise.resolve(sharePromise).then(()=>{
        showStatus('پنجرهٔ اشتراک‌گذاری باز شد؛ برنامهٔ موردنظرت رو انتخاب کن.');
      }).catch(error=>{
        if(error && error.name==='AbortError') return;
        // If the Web Share sheet exists but rejects the file, fall back to
        // downloading the JPEG instead of leaving the user with no result.
        startBlobDownload(lastBlob);
        showStatus('اشتراک‌گذاری در این محیط انجام نشد؛ درخواست ذخیرهٔ عکس صادر شد. پوشهٔ Downloads رو بررسی کن؛ اگر ذخیره نشد، روی خود عکس نگه دار و «ذخیره تصویر» رو بزن.',true);
      });
    } catch(error) {
      startBlobDownload(lastBlob);
      showStatus('اشتراک‌گذاری در این محیط انجام نشد؛ درخواست ذخیرهٔ عکس صادر شد. پوشهٔ Downloads رو بررسی کن؛ اگر ذخیره نشد، روی خود عکس نگه دار و «ذخیره تصویر» رو بزن.',true);
    }
  }
  function clearForm() {
    if(!confirm('همهٔ اطلاعات فرم پاک بشه و گزارش تازه‌ای شروع کنیم؟')) return;
    $('previewPanel').classList.remove('is-visible');
    updateTelegramControls();
    if (isTelegramMiniApp && tg && typeof tg.disableClosingConfirmation === 'function' && typeof tg.isVersionAtLeast === 'function' && tg.isVersionAtLeast('6.2')) { try { tg.disableClosingConfirmation(); } catch(e) {} }
    fields.forEach(id=>{ const el=$(id); if(id==='reportDate') el.value=currentJalaliDate(); else if(id==='studentGrade') el.value='دوازدهم'; else if(id==='studentField') el.value='تجربی'; else if(id==='wakeTime') el.value='07:00'; else if(id==='focusLevel') el.value='3'; else if(id==='mood') el.value='معمولی'; else el.value=''; });
    list.innerHTML=''; addLesson(); try{localStorage.removeItem(draftStorageKey)}catch(e){}; showStatus('فرم پاک شد. گزارش جدیدت رو وارد کن.'); renderReport();
  }
  $('addLesson').addEventListener('click',()=>{ if(list.children.length>=15){showStatus('برای خوانا موندن تصویر، حداکثر ۱۵ ردیف درس می‌تونی اضافه کنی.',true);return;} addLesson(); changed(); });
  $('makeImage').addEventListener('click',async()=>{
    if(!validData()) return;
    const preview=$('previewPanel'); preview.classList.add('is-visible');
    await ensureBrandFont(); renderReport(); const blob=await canvasBlob();
    if(blob){
      lastBlob=blob;
      if (previewImageUrl) URL.revokeObjectURL(previewImageUrl);
      previewImageUrl=URL.createObjectURL(blob);
      const imageView=$('reportImageView');
      imageView.src=previewImageUrl;
      imageView.style.display='block';
      canvas.style.display='none';
      updateTelegramControls();
      if(isTelegramMiniApp && tg.HapticFeedback && typeof tg.HapticFeedback.notificationOccurred==='function') { try { tg.HapticFeedback.notificationOccurred('success'); } catch(e) {} }
      preview.scrollIntoView({behavior:'smooth',block:'start'});
      showStatus('پیش‌نمایش آماده شد؛ حالا می‌تونی عکس رو دانلود یا اشتراک‌گذاری کنی. اگر دانلود کار نکرد، روی خود عکس چند لحظه نگه دار و «ذخیره تصویر» رو بزن.');
    }
    else showStatus('ساخت تصویر انجام نشد؛ دوباره تلاش کن.',true);
  });
  $('downloadImage').addEventListener('click',downloadReport);
  $('shareImage').addEventListener('click',shareReport);
  $('clearForm').addEventListener('click',clearForm);
  fields.forEach(id=>$(id).addEventListener('input',changed));
  $('reportDate').value=currentJalaliDate();
  $('todayDate').addEventListener('click',()=>{ $('reportDate').value=currentJalaliDate(); changed(); });
  $('reportDate').addEventListener('blur',()=>{ const parsed=parseJalaliDate($('reportDate').value); if(parsed) $('reportDate').value=formatJalaliDate(parsed); changed(); });
  if(!loadDraft()) addLesson();
  renderReport();
  initializeTelegramMiniApp();

}
