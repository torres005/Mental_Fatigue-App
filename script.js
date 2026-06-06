// ═══════════════════════════════════════════
//  MINDPREP — script.js
//  Student Mental Wellness Companion
// ═══════════════════════════════════════════

// ── Data ──────────────────────────────────

const MOODS = [
  { n: 1,  e: '😰', label: "Completely overwhelmed — can't breathe" },
  { n: 2,  e: '😢', label: 'Very distressed, feeling hopeless' },
  { n: 3,  e: '😟', label: 'Low and anxious today' },
  { n: 4,  e: '😕', label: 'Struggling a bit, not great' },
  { n: 5,  e: '😐', label: 'Neutral — getting through the day' },
  { n: 6,  e: '🙂', label: 'Okay — managing alright' },
  { n: 7,  e: '😊', label: 'Good — feeling capable' },
  { n: 8,  e: '😁', label: 'Really good — motivated' },
  { n: 9,  e: '🤩', label: 'Great — high energy and focus' },
  { n: 10, e: '🦁', label: 'Unstoppable — peak performance mode!' },
];

const TRIGGERS = [
  { id: 'syllabus',   label: '📚 Vast Syllabus',           emoji: '📚' },
  { id: 'time',       label: '⏰ Running Out of Time',      emoji: '⏰' },
  { id: 'comparison', label: '🔁 Comparison with Peers',    emoji: '🔁' },
  { id: 'parents',    label: '👨‍👩‍👦 Parental Pressure',       emoji: '👨‍👩‍👦' },
  { id: 'mock',       label: '📉 Bad Mock Test Score',      emoji: '📉' },
  { id: 'sleep',      label: '😴 Poor Sleep',               emoji: '😴' },
  { id: 'doubt',      label: '🤔 Self-Doubt',               emoji: '🤔' },
  { id: 'money',      label: '💸 Financial Pressure',       emoji: '💸' },
  { id: 'burnout',    label: '🔋 Burnout & Exhaustion',     emoji: '🔋' },
  { id: 'distraction',label: '📱 Social Media / FOMO',      emoji: '📱' },
  { id: 'health',     label: '🤒 Health Issues',            emoji: '🤒' },
  { id: 'result',     label: '😱 Fear of Result',           emoji: '😱' },
  { id: 'coaching',   label: '🏫 Coaching Pressure',        emoji: '🏫' },
  { id: 'future',     label: '🌫️ Uncertain Future',         emoji: '🌫️' },
];

const PROMPTS = [
  { emoji: '🌤️', short: 'Morning',    text: "What is one thing I'm grateful for today, even if it's small?" },
  { emoji: '😤', short: 'Frustration',text: 'What frustrated me today, and why do I think it triggered me so strongly?' },
  { emoji: '💪', short: 'Strength',   text: "What's a challenge I've already overcome this week? What does that say about me?" },
  { emoji: '😰', short: 'Anxiety',    text: 'What exact thought is making me anxious right now? Is it fact or assumption?' },
  { emoji: '🎯', short: 'Goal',       text: "Why did I choose this exam in the first place? What's the life I'm building?" },
  { emoji: '🌙', short: 'Evening',    text: "What will I do differently tomorrow? What small win can I celebrate from today?" },
  { emoji: '🤍', short: 'Self-care',  text: "What does my mind and body need right now that I've been ignoring?" },
  { emoji: '✍️', short: 'Free write', text: 'Write whatever is in your head right now, no filter.' },
];

const TECHNIQUES = {
  '478': {
    name: '4-7-8',
    phases: [
      { label: 'Inhale', dur: 4, emoji: '🌬️', cls: 'inhale' },
      { label: 'Hold',   dur: 7, emoji: '⏸️', cls: 'hold' },
      { label: 'Exhale', dur: 8, emoji: '🍃', cls: 'exhale' },
    ],
  },
  'box': {
    name: 'Box Breathing',
    phases: [
      { label: 'Inhale', dur: 4, emoji: '⬆️', cls: 'inhale' },
      { label: 'Hold',   dur: 4, emoji: '⏸️', cls: 'hold' },
      { label: 'Exhale', dur: 4, emoji: '⬇️', cls: 'exhale' },
      { label: 'Hold',   dur: 4, emoji: '⏸️', cls: 'hold' },
    ],
  },
  'deep': {
    name: '4-4-6',
    phases: [
      { label: 'Inhale', dur: 4, emoji: '🌬️', cls: 'inhale' },
      { label: 'Hold',   dur: 4, emoji: '⏸️', cls: 'hold' },
      { label: 'Exhale', dur: 6, emoji: '🌿', cls: 'exhale' },
    ],
  },
};

const AFFIRMATIONS = [
  { quote: 'Your rank does not define your worth. Your effort does.',                                      author: '— For every exam warrior' },
  { quote: "Arjuna didn't give up at Kurukshetra. You won't give up at your exam center.",                 author: '— Inspired by Bhagavad Gita' },
  { quote: "A bad mock score is not a preview of your result. It's a practice round.",                     author: '— MindPrep Insight' },
  { quote: 'You are not behind. You are on your own timeline.',                                            author: '— For every late-night studier' },
  { quote: 'Taking care of your mind IS studying. Rest is productive.',                                    author: '— MindPrep Science' },
  { quote: 'Failures are data, not verdicts.',                                                             author: '— Every great scientist' },
  { quote: 'The pressure you feel is the weight of your ambition. It means you care.',                     author: '— MindPrep' },
  { quote: "One difficult chapter doesn't end the book. Keep going.",                                      author: '— For every dropper who doubts' },
];

const HELPLINES = [
  { name: 'iCall (TISS)',           desc: 'Free psychological counselling for students & youth',       number: '9152987821',  emoji: '🧠' },
  { name: 'Vandrevala Foundation',  desc: '24×7 mental health helpline, available in Hindi & English', number: '1860-2662-345',emoji: '💙' },
  { name: 'AASRA',                  desc: '24-hour suicide prevention & crisis helpline',               number: '9820466627',  emoji: '🤝' },
  { name: 'Snehi',                  desc: 'Emotional support & counselling helpline',                   number: '044-24640050', emoji: '💚' },
  { name: 'Fortis Stress Helpline', desc: 'Mental health professionals available round the clock',      number: '8376804102',  emoji: '🏥' },
  { name: 'iMind (NIMHANS)',        desc: 'National helpline for mental health, free of charge',        number: '080-46110007', emoji: '🇮🇳' },
];

const WELLNESS_CARDS = [
  { icon: '🧘', title: '5-Minute Body Scan',     desc: 'Release physical exam tension stored in your shoulders and jaw.',            tag: 'Anxiety',      tagColor: '#6366f1', key: 'body-scan' },
  { icon: '📵', title: 'Digital Detox Window',   desc: 'A 45-minute phone-free study window to boost deep focus.',                  tag: 'Focus',        tagColor: '#10b981', key: 'detox' },
  { icon: '🌞', title: 'Morning Routine Reset',  desc: 'A 10-minute morning ritual for exam days that stabilizes your mood.',       tag: 'Daily Habit',  tagColor: '#f59e0b', key: 'morning' },
  { icon: '🍵', title: 'Anti-Burnout Protocol',  desc: 'Signs of burnout and a 3-step recovery plan designed for students.',        tag: 'Burnout',      tagColor: '#f43f5e', key: 'burnout' },
  { icon: '😴', title: 'Sleep Before Exams',     desc: 'Why sleeping 7 hrs beats staying up and how to wind down fast.',            tag: 'Sleep',        tagColor: '#8b5cf6', key: 'sleep' },
  { icon: '🤝', title: 'Talk It Out',            desc: 'How to speak to parents or friends about pressure without conflict.',       tag: 'Relationships',tagColor: '#0ea5e9', key: 'talk' },
];

const WELLNESS_CONTENT = {
  'body-scan': {
    title: '5-Minute Body Scan',
    content: `<p>When stressed, we hold tension in our bodies — tightened jaw, hunched shoulders, shallow breath. A body scan releases this physical burden.</p>
      <h4>How to do it:</h4>
      <p><strong>1.</strong> Sit comfortably with your eyes closed. Take two slow breaths.<br/>
      <strong>2.</strong> Start at your feet — notice any tension, consciously relax them.<br/>
      <strong>3.</strong> Slowly move upward: calves → thighs → stomach → chest → shoulders → neck → jaw → forehead.<br/>
      <strong>4.</strong> At each area, breathe in, and as you exhale, imagine the tension melting away.<br/>
      <strong>5.</strong> End with 3 deep breaths.</p>
      <p><em>Even 5 minutes before a paper can reduce test anxiety by ~30% (research-backed).</em></p>`,
  },
  'detox': {
    title: 'The 45-Minute Deep Work Window',
    content: `<p>Every Instagram scroll is a context switch that costs 20+ minutes of concentration to recover from.</p>
      <h4>Protocol:</h4>
      <p><strong>1.</strong> Put your phone in another room.<br/>
      <strong>2.</strong> Set a physical timer for 45 minutes.<br/>
      <strong>3.</strong> Write down ONE specific task before starting.<br/>
      <strong>4.</strong> After 45 min, take a 10-min break — walk, stretch, hydrate.<br/>
      <strong>5.</strong> Repeat 3–4 cycles per day maximum.</p>`,
  },
  'morning': {
    title: '10-Minute Exam Day Morning Ritual',
    content: `<p>How you start your morning sets the hormonal tone for your entire day.</p>
      <h4>The 10-minute routine:</h4>
      <p><strong>2 min:</strong> Wake without phone. Drink a glass of water immediately.<br/>
      <strong>3 min:</strong> Do 10 slow deep breaths while sitting upright in bed.<br/>
      <strong>2 min:</strong> Write ONE thing you're grateful for and ONE thing you will do well today.<br/>
      <strong>3 min:</strong> Light stretching — neck rolls, shoulder circles, forward fold.</p>`,
  },
  'burnout': {
    title: 'Anti-Burnout Protocol',
    content: `<h4>Signs you may be burning out:</h4>
      <p>• Reading the same paragraph 5 times without absorbing it<br/>
      • Feeling emotionally numb or "what's the point"<br/>
      • Difficulty getting out of bed despite adequate sleep</p>
      <h4>3-Step Recovery:</h4>
      <p><strong>Step 1 — Stop. Literally.</strong> Take 24–48 hours completely off.<br/>
      <strong>Step 2 — Rebuild small.</strong> Start with just 1 hour of study the next day.<br/>
      <strong>Step 3 — Restructure.</strong> Add mandatory breaks every 45 minutes.</p>`,
  },
  'sleep': {
    title: 'Sleep Science for Exam Students',
    content: `<p>Pulling an all-nighter reduces your memory consolidation capacity by up to 40%.</p>
      <h4>Sleep rules during prep:</h4>
      <p>• <strong>7–8 hours minimum.</strong> This is non-negotiable.<br/>
      • <strong>Same sleep/wake time daily</strong> — even weekends.<br/>
      • <strong>No screens 45 min before bed.</strong> Blue light suppresses melatonin.<br/>
      • <strong>Use your journal before sleep</strong> — dump your worries on paper.</p>`,
  },
  'talk': {
    title: 'Talking About Pressure Without Conflict',
    content: `<h4>How to talk to parents:</h4>
      <p>• Use "I feel" not "You always".<br/>
      • Tell them specifically what you need.<br/>
      • Show them your effort, not just your scores.</p>
      <h4>How to talk to friends:</h4>
      <p>• Find one friend who's a safe space — not a competitor, but a supporter.<br/>
      • Talking 15 minutes about stress is more effective than 2 hours of distracted studying.</p>`,
  },
};

const MENTOR_QUOTES = [
  { quote: '"I failed my UPSC Prelims twice. Both times, I took a week off and came back stronger. The biggest lesson was learning that I am more than my exam."', name: 'IAS Officer, 2019 Batch' },
  { quote: '"During my JEE drop year, I hit rock bottom in January. What saved me wasn\'t a new study strategy — it was 20 minutes of daily journaling and 8 hours of sleep."', name: 'IIT Bombay student, AIR 847' },
  { quote: '"Parents, your child\'s mental health is the most important thing they need right now. A stressed mind cannot retain what a calm mind can."', name: 'Senior Counsellor, Kota' },
  { quote: '"My NEET rank wasn\'t what I wanted. But the person I became during preparation — disciplined, resilient, empathetic — that\'s what actually got me through MBBS."', name: 'MBBS Student, AIIMS Delhi' },
];

const TIPS = [
  { q: 'Why do I feel more anxious closer to the exam?',           a: "This is called anticipatory anxiety — your brain perceives the exam as a threat and activates the stress response. It's completely normal. The key is to redirect that energy: make a specific study plan for each remaining day. Use our breathing exercises 2–3 times daily in this phase." },
  { q: 'I compare myself to others constantly. How do I stop?',    a: "Comparison is the brain's way of benchmarking. To manage it: (1) Curate your environment — unfollow peers who trigger comparison. (2) Track your own progress against yourself, not others. (3) Write down 3 things you uniquely bring to your preparation every evening." },
  { q: "My parents don't understand my pressure. What do I do?",   a: "Most Indian parents express love through concern, which can come across as pressure. Try showing them your effort and study schedule. Have one calm conversation where you say: 'I need X to perform well.' Most parents respond well when they feel included, not shut out." },
  { q: "What should I do on a day I can't focus at all?",          a: "Don't fight it. Instead: (1) Do a 5-min breathing exercise. (2) Study only your easiest, most enjoyable topic for 25 minutes. (3) Take a 20-minute walk without your phone. Often, this sequence resets the day. If not, let it be a rest day — one day won't break your preparation." },
  { q: 'How do I deal with a bad mock test score?',                a: 'A mock score is diagnostic data, not destiny. After a disappointing score: (1) Give yourself 30 minutes to feel disappointed — don\'t suppress it. (2) Do an error analysis: categorize mistakes as concept gaps, silly errors, or time management. (3) Make a specific improvement plan for each category.' },
  { q: "I haven't told anyone about my mental state. Is that normal?", a: "Yes, it's extremely common — but it's not healthy in the long run. Suppressed emotions don't disappear; they compound. Start with journaling (just for yourself), then perhaps a trusted friend, then consider speaking to a counsellor or calling a helpline. Vulnerability is not weakness." },
];

// ── State ──────────────────────────────────

let selectedMood     = null;
let selectedTriggers = new Set();
let currentTech      = '478';
let breatheRunning   = false;
let breatheTimer     = null;
let currentPromptIdx = 7;
let currentAffIdx    = 0;

// ── LocalStorage Helpers ───────────────────

function ls(key, def = null) {
  try { const v = localStorage.getItem('mp_' + key); return v ? JSON.parse(v) : def; } catch { return def; }
}
function ss(key, val) {
  try { localStorage.setItem('mp_' + key, JSON.stringify(val)); } catch {}
}
function getHistory()  { return ls('history', []); }
function getJournals() { return ls('journals', []); }
function getStreak()   { return ls('streak', { count: 0, last: null }); }

// ── Init ───────────────────────────────────

window.onload = function () {
  renderDate();
  renderStreak();
  renderMoodScale();
  renderTriggers();
  renderPrompts();
  renderAffirmations();
  renderTips();
  renderHelplines();
  renderWellnessGrid();
  renderMentorQuotes();
  renderInsights();
  checkTodayCheckIn();
  setupCharCounters();
};

// ── Date & Streak ──────────────────────────

function renderDate() {
  document.getElementById('date-badge').textContent =
    new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
}

function renderStreak() {
  document.getElementById('streak-count').textContent = getStreak().count || 0;
}

function updateStreak() {
  const s     = getStreak();
  const today = new Date().toDateString();
  if (s.last === today) return;
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  s.count = s.last === yesterday ? (s.count || 0) + 1 : 1;
  s.last  = today;
  ss('streak', s);
  renderStreak();
}

// ── Mood Scale ─────────────────────────────

function renderMoodScale() {
  document.getElementById('mood-scale').innerHTML = MOODS.map(m => `
    <button class="mood-btn" data-n="${m.n}" onclick="selectMood(${m.n})">
      <span class="mood-emoji">${m.e}</span>
      <span class="mood-num">${m.n}</span>
    </button>`).join('');
}

function selectMood(n) {
  selectedMood = n;
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
  document.querySelector(`.mood-btn[data-n="${n}"]`).classList.add('selected');
  const m = MOODS.find(x => x.n === n);
  document.getElementById('mood-label-display').textContent = m ? m.label : '';
}

// ── Triggers ───────────────────────────────

function renderTriggers() {
  document.getElementById('trigger-grid').innerHTML = TRIGGERS.map(t => `
    <button class="trigger-chip" data-id="${t.id}" onclick="toggleTrigger('${t.id}', this)">
      ${t.emoji} ${t.label.split(' ').slice(1).join(' ')}
    </button>`).join('');
}

function toggleTrigger(id, el) {
  if (selectedTriggers.has(id)) { selectedTriggers.delete(id); el.classList.remove('sel'); }
  else                          { selectedTriggers.add(id);    el.classList.add('sel'); }
}

// ── Check-In ───────────────────────────────

function checkTodayCheckIn() {
  const today = new Date().toDateString();
  const entry = getHistory().find(e => new Date(e.date).toDateString() === today);
  if (entry) {
    showTodayBanner(entry);
    document.getElementById('checkin-form').classList.add('hidden');
    document.getElementById('already-checked-in').classList.remove('hidden');
    showWellnessSuggestion(entry.mood);
  }
}

function showTodayBanner(entry) {
  const m = MOODS.find(x => x.n === entry.mood);
  document.getElementById('today-emoji').textContent = m ? m.e : '😐';
  document.getElementById('today-value').textContent = `${m ? m.label : ''} (${entry.mood}/10)`;
  document.getElementById('today-triggers-display').textContent =
    entry.triggers.length > 0 ? '⚡ ' + entry.triggers.slice(0, 3).join(', ') : 'No triggers logged';
}

function resetCheckIn() {
  document.getElementById('checkin-form').classList.remove('hidden');
  document.getElementById('already-checked-in').classList.add('hidden');
  document.getElementById('wellness-suggestion').classList.add('hidden');
}

function submitCheckIn() {
  if (!selectedMood) { showToast('⚠️', 'Please select a mood first!'); return; }
  const h     = getHistory();
  const today = new Date().toDateString();
  const entry = {
    date:     new Date().toISOString(),
    mood:     selectedMood,
    triggers: [...selectedTriggers],
    note:     document.getElementById('quick-note').value.trim(),
  };
  const idx = h.findIndex(e => new Date(e.date).toDateString() === today);
  if (idx >= 0) h[idx] = entry; else h.unshift(entry);
  ss('history', h.slice(0, 90));
  updateStreak();
  showTodayBanner(entry);
  document.getElementById('checkin-form').classList.add('hidden');
  document.getElementById('already-checked-in').classList.remove('hidden');
  showWellnessSuggestion(selectedMood);
  renderInsights();
  showToast('✅', "Check-in saved! Take care of yourself today.");
}

function showWellnessSuggestion(mood) {
  const el  = document.getElementById('wellness-suggestion');
  const txt = document.getElementById('suggestion-text');
  el.classList.remove('hidden');
  let msg = '';
  if (mood <= 3)
    msg = '<strong style="color:var(--rose)">You\'re going through something really hard right now.</strong> Please don\'t carry this alone. Consider talking to someone you trust, or call iCall at <strong>9152987821</strong>. Meanwhile, try one round of 4-7-8 breathing and write in your journal for 10 minutes.';
  else if (mood <= 5)
    msg = '<strong style="color:var(--amber)">You\'re doing okay, but you could use some extra care.</strong> A 5-minute breathing exercise and 10 minutes of journaling can help shift your energy. Consider a short walk — even 15 minutes outside dramatically improves mood.';
  else if (mood <= 7)
    msg = "<strong style=\"color:var(--indigo)\">You're in a stable, functional place</strong> — this is the ideal state for focused study. Protect this energy: take a scheduled break every 45 minutes, drink water, and avoid comparing your progress to others today.";
  else
    msg = "<strong style=\"color:var(--emerald)\">You're feeling great!</strong> 🌟 This is your peak performance window. Tackle your hardest topics now while your mind is sharp. Make sure to lock in this state with a good night's sleep tonight.";
  txt.innerHTML = msg;
}

// ── Breathing Engine ───────────────────────

function selectTech(key) {
  currentTech = key;
  document.querySelectorAll('.tech-card').forEach(c => c.classList.remove('active'));
  document.getElementById('tech-' + key).classList.add('active');
  if (breatheRunning) stopBreathe();
}

function toggleBreathe() {
  if (breatheRunning) stopBreathe(); else startBreathe();
}

function startBreathe() {
  breatheRunning = true;
  document.getElementById('breathe-start-btn').textContent = '⏹ Stop';
  const tech = TECHNIQUES[currentTech];
  let cycle = 0, phaseIdx = 0, secs = 0;
  let phase = tech.phases[0];

  function updateDisplay() {
    const circle = document.getElementById('breath-circle');
    circle.className = 'breath-circle ' + phase.cls;
    document.getElementById('breath-emoji').textContent = phase.emoji;
    document.getElementById('breath-word').textContent  = phase.label;
    document.getElementById('breath-count').textContent = phase.dur - secs;
    document.getElementById('breath-progress').textContent = `Cycle ${cycle + 1} · ${phase.label}`;
  }

  updateDisplay();
  breatheTimer = setInterval(() => {
    secs++;
    if (secs >= phase.dur) {
      secs = 0; phaseIdx++;
      if (phaseIdx >= tech.phases.length) { phaseIdx = 0; cycle++; }
      phase = tech.phases[phaseIdx];
    }
    updateDisplay();
  }, 1000);
}

function stopBreathe() {
  clearInterval(breatheTimer);
  breatheRunning = false;
  document.getElementById('breathe-start-btn').textContent = '▶ Start';
  const circle = document.getElementById('breath-circle');
  circle.className = 'breath-circle';
  document.getElementById('breath-word').textContent    = 'Ready';
  document.getElementById('breath-count').textContent   = '—';
  document.getElementById('breath-emoji').textContent   = '🌿';
  document.getElementById('breath-progress').textContent = 'Choose a technique and press Start';
}

// ── Journal ────────────────────────────────

function renderPrompts() {
  document.getElementById('prompt-cards').innerHTML = PROMPTS.map((p, i) => `
    <div class="prompt-card ${i === currentPromptIdx ? 'active' : ''}" onclick="selectPrompt(${i})">
      <div class="prompt-emoji">${p.emoji}</div>
      <div class="prompt-text">${p.short}</div>
    </div>`).join('');
  document.getElementById('active-prompt-display').textContent =
    PROMPTS[currentPromptIdx].emoji + ' ' + PROMPTS[currentPromptIdx].text;
}

function selectPrompt(i) {
  currentPromptIdx = i;
  document.querySelectorAll('.prompt-card').forEach((c, j) => c.classList.toggle('active', j === i));
  document.getElementById('active-prompt-display').textContent = PROMPTS[i].emoji + ' ' + PROMPTS[i].text;
  document.getElementById('journal-text').focus();
}

function saveJournalEntry() {
  const text = document.getElementById('journal-text').value.trim();
  if (text.length < 10) { showToast('⚠️', 'Write at least a few words first.'); return; }
  const journals = getJournals();
  journals.unshift({
    date:        new Date().toISOString(),
    prompt:      PROMPTS[currentPromptIdx].text,
    promptEmoji: PROMPTS[currentPromptIdx].emoji,
    text,
  });
  ss('journals', journals.slice(0, 60));
  document.getElementById('journal-text').value = '';
  document.getElementById('journal-char').textContent = '0 characters';
  renderJournalEntries();
  renderInsights();
  showToast('📔', "Journal entry saved. Keep going — you're doing great.");
}

function renderJournalEntries() {
  const journals = getJournals();
  const list     = document.getElementById('journal-entries-list');
  document.getElementById('entries-count').textContent = journals.length + ' entries';
  if (!journals.length) {
    list.innerHTML = '<div style="text-align:center;padding:32px;color:var(--txt3);font-size:13px">No entries yet. Write your first one above ✨</div>';
    return;
  }
  list.innerHTML = journals.slice(0, 10).map(e => {
    const d = new Date(e.date);
    return `<div class="entry-item">
      <div class="entry-date-block">
        <div class="entry-day">${d.getDate()}</div>
        <div class="entry-mon">${d.toLocaleString('en-IN', { month: 'short' })}</div>
      </div>
      <div class="entry-body">
        <div class="entry-prompt">${e.promptEmoji} ${e.prompt.length > 40 ? e.prompt.slice(0, 40) + '…' : e.prompt}</div>
        <div class="entry-text">${e.text}</div>
      </div>
    </div>`;
  }).join('');
}

// ── Insights ───────────────────────────────

function renderInsights() {
  const h = getHistory();
  const j = getJournals();
  document.getElementById('stat-checkins').textContent = h.length;
  document.getElementById('stat-journals').textContent = j.length;
  if (h.length > 0) {
    const avg = (h.reduce((s, e) => s + e.mood, 0) / h.length).toFixed(1);
    const m   = MOODS.find(x => x.n === Math.round(parseFloat(avg)));
    const el  = document.getElementById('stat-avg-mood');
    el.textContent = (m ? m.e : '') + ' ' + avg;
    el.style.fontSize = '20px';
  }
  renderMoodChart(h);
  renderTriggerInsights(h);
  renderJournalEntries();
}

function renderMoodChart(h) {
  const svg    = document.getElementById('mood-chart');
  const xlabel = document.getElementById('chart-x-labels');
  if (h.length < 2) {
    svg.innerHTML = `<text x="380" y="90" fill="#4b5563" text-anchor="middle" font-size="13" font-family="Inter">Log your mood daily to see your trend here.</text>`;
    xlabel.innerHTML = '';
    return;
  }
  const days = 14;
  const pts  = [];
  for (let i = days - 1; i >= 0; i--) {
    const d     = new Date(Date.now() - i * 86400000).toDateString();
    const entry = h.find(e => new Date(e.date).toDateString() === d);
    pts.push({ date: d, mood: entry ? entry.mood : null });
  }
  const W = 760, H = 160, pad = { l: 20, r: 20, t: 20, b: 20 };
  const innerW = W - pad.l - pad.r, innerH = H - pad.t - pad.b;
  const stepX  = innerW / (days - 1);

  let gridLines = '';
  [2, 4, 6, 8, 10].forEach(v => {
    const y = pad.t + innerH - (v / 10) * innerH;
    gridLines += `<line x1="${pad.l}" y1="${y}" x2="${W - pad.r}" y2="${y}" stroke="#1f2937" stroke-width="1"/>`;
    gridLines += `<text x="${pad.l - 4}" y="${y + 4}" fill="#4b5563" font-size="9" text-anchor="end">${v}</text>`;
  });

  const existing = pts
    .map((p, i) => p.mood !== null ? { x: pad.l + i * stepX, y: pad.t + innerH - (p.mood / 10) * innerH, i } : null)
    .filter(Boolean);

  if (!existing.length) {
    svg.innerHTML = `<text x="380" y="90" fill="#4b5563" text-anchor="middle" font-size="13">Log your mood daily to see your trend here.</text>`;
    return;
  }

  let pathD = '', areaD = '';
  existing.forEach((p, i) => { pathD += (i === 0 ? 'M' : 'L') + `${p.x} ${p.y}`; });
  areaD = pathD + `L${existing[existing.length - 1].x} ${pad.t + innerH} L${existing[0].x} ${pad.t + innerH} Z`;

  const dots = existing.map(p => {
    const col = pts[p.i].mood <= 3 ? '#f43f5e' : pts[p.i].mood <= 5 ? '#f59e0b' : pts[p.i].mood <= 7 ? '#6366f1' : '#10b981';
    return `<circle cx="${p.x}" cy="${p.y}" r="5" fill="${col}" stroke="#0d1117" stroke-width="2"/>`;
  }).join('');

  svg.innerHTML = `
    <defs><linearGradient id="moodGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#6366f1" stop-opacity="0"/>
    </linearGradient></defs>
    ${gridLines}
    <path d="${areaD}" fill="url(#moodGrad)"/>
    <path d="${pathD}" fill="none" stroke="#6366f1" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    ${dots}`;

  xlabel.innerHTML = pts
    .filter((_, i) => i % 2 === 1 || i === days - 1)
    .map(p => { const d = new Date(p.date); return `<span>${d.getDate()} ${d.toLocaleString('en-IN', { month: 'short' })}</span>`; })
    .join('');
  document.getElementById('chart-range-label').textContent = `${h.length} check-ins total`;
}

function renderTriggerInsights(h) {
  const c = document.getElementById('trigger-insight-list');
  if (!h.length) {
    c.innerHTML = '<div style="text-align:center;padding:20px;color:var(--txt3);font-size:13px">Track check-ins with triggers to see patterns here.</div>';
    return;
  }
  const counts = {};
  h.forEach(e => (e.triggers || []).forEach(t => { counts[t] = (counts[t] || 0) + 1; }));
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
  if (!sorted.length) {
    c.innerHTML = '<div style="text-align:center;padding:20px;color:var(--txt3);font-size:13px">No triggers logged yet.</div>';
    return;
  }
  const max = sorted[0][1];
  c.innerHTML = sorted.map(([id, cnt]) => {
    const t   = TRIGGERS.find(x => x.id === id);
    const pct = Math.round((cnt / max) * 100);
    return `<div class="trigger-insight-item">
      <span style="font-size:18px">${t ? t.emoji : '⚡'}</span>
      <span class="trigger-insight-name">${t ? t.label.split(' ').slice(1).join(' ') : id}</span>
      <div class="trigger-bar-wrap"><div class="trigger-bar-fill" style="width:${pct}%"></div></div>
      <span class="trigger-count">${cnt}×</span>
    </div>`;
  }).join('');
}

// ── Affirmations ───────────────────────────

function renderAffirmations() {
  currentAffIdx = Math.floor(Math.random() * AFFIRMATIONS.length);
  updateAffirmation();
}

function updateAffirmation() {
  const a = AFFIRMATIONS[currentAffIdx];
  document.getElementById('aff-quote').textContent  = `"${a.quote}"`;
  document.getElementById('aff-author').textContent = a.author;
  document.getElementById('aff-nav').innerHTML =
    AFFIRMATIONS.map((_, i) => `<div class="aff-dot ${i === currentAffIdx ? 'active' : ''}" onclick="goAff(${i})"></div>`).join('');
}

function goAff(i) { currentAffIdx = i; updateAffirmation(); }

// ── Tips Accordion ─────────────────────────

function renderTips() {
  document.getElementById('tips-accordion').innerHTML = TIPS.map((t, i) => `
    <div class="tip-item" id="tip-${i}">
      <div class="tip-header" onclick="toggleTip(${i})">
        <span>${t.q}</span><span class="tip-chevron">▾</span>
      </div>
      <div class="tip-body"><div class="tip-body-inner">${t.a}</div></div>
    </div>`).join('');
}

function toggleTip(i) { document.getElementById('tip-' + i).classList.toggle('open'); }

// ── Helplines ──────────────────────────────

function renderHelplines() {
  document.getElementById('helplines-container').innerHTML = HELPLINES.map(h => `
    <div class="helpline-card">
      <div class="helpline-icon-wrap">${h.emoji}</div>
      <div>
        <div class="helpline-name">${h.name}</div>
        <div class="helpline-desc">${h.desc}</div>
      </div>
      <div class="helpline-number">${h.number}</div>
    </div>`).join('');
}

// ── Wellness Grid & Modal ──────────────────

function renderWellnessGrid() {
  document.getElementById('wellness-grid').innerHTML = WELLNESS_CARDS.map(w => `
    <div class="wellness-card" onclick="openWellnessModal('${w.key}')">
      <div class="wc-icon">${w.icon}</div>
      <div class="wc-title">${w.title}</div>
      <div class="wc-desc">${w.desc}</div>
      <span class="wc-tag" style="background:${w.tagColor}22;color:${w.tagColor};border:1px solid ${w.tagColor}44">${w.tag}</span>
    </div>`).join('');
}

function openWellnessModal(key) {
  const content = WELLNESS_CONTENT[key];
  const card    = WELLNESS_CARDS.find(w => w.key === key);
  if (!content) return;
  document.getElementById('modal-content').innerHTML = `
    <div class="modal-title">${card?.icon || '💡'} ${content.title}</div>
    <div class="wellness-content">${content.content}</div>
    <button class="btn-primary" style="width:100%;padding:12px" onclick="document.getElementById('wellness-modal').classList.remove('open')">Got it ✓</button>`;
  document.getElementById('wellness-modal').classList.add('open');
}

function closeWellnessModal(e) {
  if (e.target.id === 'wellness-modal') document.getElementById('wellness-modal').classList.remove('open');
}

// ── Mentor Quotes ──────────────────────────

function renderMentorQuotes() {
  document.getElementById('mentor-quotes-container').innerHTML = MENTOR_QUOTES.map(q => `
    <div style="padding:18px;border-radius:var(--rs);border:1px solid var(--border);background:rgba(99,102,241,.04);margin-bottom:10px;">
      <div style="font-size:13px;color:var(--txt2);line-height:1.8;margin-bottom:8px;font-style:italic">${q.quote}</div>
      <div style="font-size:11px;font-weight:700;color:var(--indigo);text-transform:uppercase;letter-spacing:.06em">${q.name}</div>
    </div>`).join('');
}

// ── Tab Switching ──────────────────────────

function switchTab(id, btn) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('panel-' + id).classList.add('active');
  btn.classList.add('active');
  if (id === 'insights') renderInsights();
  if (id === 'journal')  renderJournalEntries();
}

// ── Char Counters ──────────────────────────

function setupCharCounters() {
  const quick = document.getElementById('quick-note');
  const jt    = document.getElementById('journal-text');
  quick.addEventListener('input', () => {
    const l = quick.value.length;
    document.getElementById('quick-char').textContent = `${l} / 280`;
    if (l > 280) quick.value = quick.value.slice(0, 280);
  });
  jt.addEventListener('input', () => {
    document.getElementById('journal-char').textContent = `${jt.value.length} characters`;
  });
}

// ── Toast ──────────────────────────────────

let _toastTimer = null;
function showToast(icon, msg) {
  const t = document.getElementById('toast');
  document.getElementById('toast-icon').textContent = icon;
  document.getElementById('toast-msg').textContent  = msg;
  t.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('show'), 3500);
}
