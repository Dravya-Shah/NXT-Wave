/* =========================================================================
   EVERGREEN COUNTDOWN TIMER
   ========================================================================= */

function initCountdown() {
  const daysSpan = document.getElementById('timer-days');
  const hoursSpan = document.getElementById('timer-hours');
  const minutesSpan = document.getElementById('timer-minutes');
  const secondsSpan = document.getElementById('timer-seconds');

  // Load or initialize countdown end timestamp in localStorage
  let countdownEnd = localStorage.getItem('challenge_countdown_end');
  const now = new Date().getTime();

  // If no timer exists or the timer expired, set a new 3-day timer
  if (!countdownEnd || parseInt(countdownEnd) < now) {
    countdownEnd = now + (2 * 24 * 60 * 60 * 1000) + (23 * 60 * 60 * 1000) + (59 * 60 * 1000) + (50 * 1000); // 2d 23h 59m 50s (approx 3 days)
    localStorage.setItem('challenge_countdown_end', countdownEnd.toString());
  }

  function updateTimer() {
    const current = new Date().getTime();
    let timeLeft = parseInt(countdownEnd) - current;

    if (timeLeft <= 0) {
      // Reset ever-green countdown to 3 days
      const newEnd = current + (3 * 24 * 60 * 60 * 1000);
      localStorage.setItem('challenge_countdown_end', newEnd.toString());
      countdownEnd = newEnd.toString();
      timeLeft = 3 * 24 * 60 * 60 * 1000;
    }

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    if (daysSpan) daysSpan.textContent = days.toString().padStart(2, '0');
    if (hoursSpan) hoursSpan.textContent = hours.toString().padStart(2, '0');
    if (minutesSpan) minutesSpan.textContent = minutes.toString().padStart(2, '0');
    if (secondsSpan) secondsSpan.textContent = seconds.toString().padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* =========================================================================
   LIVE CERTIFICATE SYNC
   ========================================================================= */

function syncCertificateName(name) {
  const previewName = document.getElementById('cert-name-preview');
  if (name.trim() === '') {
    previewName.textContent = "YOUR NAME HERE";
  } else {
    previewName.textContent = name;
  }
}

// Generate secure fake cryptographic hash based on name
function generateSecureHash(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    const char = name.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  const code = Math.abs(hash).toString(16).toUpperCase().substring(0, 6);
  return `CRED-AI-${code}`;
}

/* =========================================================================
   LIVE LEADERBOARD ENGINE
   ========================================================================= */

const initialLeaderboard = [
  { name: "Ananya Sen", university: "IIT Kharagpur", referrals: 12, points: 1200, isYou: false },
  { name: "Dev Patel", university: "VIT Vellore", referrals: 8, points: 800, isYou: false },
  { name: "Sneha Reddy", university: "BITS Pilani", referrals: 5, points: 500, isYou: false },
  { name: "Amit Sharma", university: "Delhi University", referrals: 3, points: 300, isYou: false },
  { name: "Priya Das", university: "SRM Chennai", referrals: 2, points: 200, isYou: false }
];

function loadLeaderboard() {
  const container = document.getElementById('leaderboard-items');
  container.innerHTML = '';

  let list = [...initialLeaderboard];

  // Inject registered user if exists
  const isRegistered = localStorage.getItem('challenge_registered') === 'true';
  if (isRegistered) {
    const userReg = JSON.parse(localStorage.getItem('challenge_user_data') || '{}');
    const userRefs = parseInt(localStorage.getItem('challenge_user_refs') || '0');
    
    // Check if user already in list to avoid duplicates
    const userRow = {
      name: userReg.name || "You",
      university: userReg.university || "My University",
      referrals: userRefs,
      points: userRefs * 100,
      isYou: true
    };
    
    list.push(userRow);
  }

  // Sort by referrals descending
  list.sort((a, b) => b.referrals - a.referrals);

  list.forEach((item, index) => {
    const rank = index + 1;
    const itemEl = document.createElement('div');
    itemEl.className = `leaderboard-item ${item.isYou ? 'you-row' : ''}`;
    
    let rankClass = `rank-badge`;
    if (rank <= 3) rankClass += ` rank-${rank}`;

    itemEl.innerHTML = `
      <div class="leaderboard-left">
        <div class="${rankClass}">${rank}</div>
        <div class="leaderboard-name">
          ${item.name} ${item.isYou ? '<strong>(You)</strong>' : ''}
          <span>${item.university}</span>
        </div>
      </div>
      <div class="leaderboard-right">
        <span class="referral-count">${item.referrals} referrals</span>
        <span class="leaderboard-score">${item.points} pts</span>
      </div>
    `;
    container.appendChild(itemEl);
  });
}

/* =========================================================================
   STREAK JOURNEY SIMULATOR
   ========================================================================= */

const dayBlueprints = {
  1: {
    title: "Day 1: Prompt Engineering Mastery",
    desc: "Understand how to force ChatGPT to generate professional-grade business outputs using advanced structural frameworks like RTF (Role, Task, Format) and Few-Shot reasoning. Learn constraints-mapping to eliminate hallucinated data.",
    rewardId: "reward-1"
  },
  2: {
    title: "Day 2: Midjourney & High-Converting Visual Design",
    desc: "Discover how to draft ultra-realistic commercial designs and marketing banners. Translate complex creative briefs into strict Midjourney prompting structures, leveraging parameters (--ar, --v, --stylize) to lock in styling.",
    rewardId: "reward-2"
  },
  3: {
    title: "Day 3: Zero-Code Workflow Automation",
    desc: "Connect Make.com and ChatGPT APIs to build automated engines. Design a workflow that scrapes incoming customer service requests, summarizes them, and pushes automated drafts directly to Slack or email templates.",
    rewardId: "reward-3"
  },
  4: {
    title: "Day 4: Custom GPT Architects & Knowledge Vectors",
    desc: "Build highly specialized custom GPT systems. Learn how to securely connect custom data vectors (e.g. university courses, company employee guides) to provide instant customized chat responses.",
    rewardId: "reward-4"
  },
  5: {
    title: "Day 5: AI Web App Deployment & Code Assistants",
    desc: "Learn to build complete functional HTML/JS web tools in minutes. Direct Cursor and Replit to write code, resolve bugs, and deploy live utilities to the web with zero background in syntax structure.",
    rewardId: "reward-5"
  },
  6: {
    title: "Day 6: Autonomous Research Agents & Scraping",
    desc: "Deploy autonomous AI agents that run research cycles on auto-pilot. Retrieve real-time competitor prices, summarize current technology trends, and compile clean PDF newsletters while you sleep.",
    rewardId: "reward-6"
  },
  7: {
    title: "Day 7: Monetizing AI Skills & Certified Exit",
    desc: "Translate knowledge into cash flow. Set up high-converting portfolios on freelance networks, construct cold pitch proposals for local businesses, and unlock your cryptographically verified official certificate!",
    rewardId: "reward-7"
  }
};

function selectStreakDay(dayNum) {
  // Update selected day details
  const blueprint = dayBlueprints[dayNum];
  if (!blueprint) return;

  document.getElementById('streak-info-title').textContent = blueprint.title;
  document.getElementById('streak-info-desc').textContent = blueprint.desc;

  // Toggle active day dot styles
  for (let i = 1; i <= 7; i++) {
    const dot = document.getElementById(`day-dot-${i}`) || (i === 1 ? document.querySelector('.day-dot') : null);
    if (!dot) continue;

    if (i === dayNum) {
      dot.classList.add('active-day');
    } else {
      dot.classList.remove('active-day');
    }
  }
}

function simulateStreak(dayNum) {
  const isRegistered = localStorage.getItem('challenge_registered') === 'true';
  if (!isRegistered) {
    openRegisterModal();
    return;
  }

  // Get current completed streak progress from storage
  let currentStreak = parseInt(localStorage.getItem('challenge_streak_progress') || '1');

  // Allow clicking days up to currentStreak or directly next day to unlock
  if (dayNum > currentStreak + 1) {
    alert("🔒 Day locked! Complete your active challenges sequentially to build your streak.");
    return;
  }

  if (dayNum === currentStreak + 1) {
    // Progress unlocked!
    currentStreak = dayNum;
    localStorage.setItem('challenge_streak_progress', currentStreak.toString());
  }

  updateStreakUI(currentStreak, dayNum);
}

function updateStreakUI(streakVal, selectedDay = null) {
  // Streak Count badge text
  document.getElementById('active-streak-count').textContent = `Streak: ${streakVal} Days`;
  
  // Progress Bar width calculation (1 day = 0%, 7 days = 100%)
  const percentage = ((streakVal - 1) / 6) * 100;
  document.getElementById('streak-progress-fill').style.width = `${percentage}%`;

  // Update dots states
  for (let i = 1; i <= 7; i++) {
    const dot = document.getElementById(`day-dot-${i}`) || (i === 1 ? document.querySelector('.day-dot') : null);
    if (!dot) continue;

    // Remove locked/completed/active
    dot.className = 'day-dot';

    if (i < streakVal) {
      dot.classList.add('completed-day');
    } else if (i === streakVal) {
      dot.classList.add('active-day');
    } else {
      dot.classList.add('locked-day');
    }
  }

  // Unlock Milestone Rewards
  if (streakVal >= 1) {
    document.getElementById('reward-1').classList.remove('opacity-50');
    document.getElementById('reward-1').classList.add('reward-unlocked');
  }
  if (streakVal >= 3) {
    document.getElementById('reward-3').classList.remove('opacity-50');
    document.getElementById('reward-3').classList.add('reward-unlocked');
  }
  if (streakVal >= 7) {
    document.getElementById('reward-7').classList.remove('opacity-50');
    document.getElementById('reward-7').classList.add('reward-unlocked');
    
    // Remove watermark on certificate!
    const watermark = document.querySelector('.cert-watermark');
    if (watermark) watermark.style.display = 'none';
    
    const securityCaption = document.querySelector('.certificate-security-caption');
    if (securityCaption) {
      securityCaption.innerHTML = `
        <span class="sec-icon" style="color:var(--accent-emerald);">🎉</span>
        <p style="color:var(--text-main);">
          <strong>Challenge Completed!</strong> Your verified credentials has been successfully published to the registry ledger. You can now download your official high-resolution certificate.
        </p>
      `;
    }
  }

  // Select day details
  selectStreakDay(selectedDay || streakVal);
}

/* =========================================================================
   REGISTRATION CONTROLLER
   ========================================================================= */

function updateGrowthDashboardStats() {
  const openedDynamic = localStorage.getItem('challenge_opened_form_dynamic') === 'true';
  const registeredDynamic = localStorage.getItem('challenge_registered_dynamic') === 'true';

  const openedCount = 1890 + (openedDynamic ? 1 : 0);
  const registeredCount = 930 + (registeredDynamic ? 1 : 0);

  const openedPercent = (openedCount / 4200) * 100;
  const regPercent = (registeredCount / 4200) * 100;

  // Update Metrics Cards in Analyst Portal
  const registeredCard = document.getElementById('dash-stat-registered');
  const regPercentCard = document.getElementById('dash-stat-reg-percent');

  if (registeredCard) registeredCard.textContent = registeredCount.toLocaleString();
  if (regPercentCard) regPercentCard.textContent = `${regPercent.toFixed(2)}% Visit-to-Reg Conversion`;

  // Update SVG Funnel Text Nodes
  const funnelTextOpened = document.getElementById('funnel-text-opened');
  const funnelTextRegistered = document.getElementById('funnel-text-registered');

  if (funnelTextOpened) funnelTextOpened.textContent = `2. Opened Form: ${openedCount.toLocaleString()} (${openedPercent.toFixed(1)}%)`;
  if (funnelTextRegistered) funnelTextRegistered.textContent = `3. Registered: ${registeredCount.toLocaleString()} (${regPercent.toFixed(1)}%)`;
}

function redirectToGoogleForm() {
  localStorage.setItem('challenge_opened_form_dynamic', 'true');
  updateGrowthDashboardStats();
  window.open('https://docs.google.com/forms/d/e/1FAIpQLSfrA-e2AbxiQ77TaRJytjsC0ILkxpSkZ5Zm5kxl0ghxK_ikzA/viewform', '_blank');
}

function openRegisterModal() {
  document.getElementById('register-modal').classList.add('modal-open');
}

function closeRegisterModal() {
  document.getElementById('register-modal').classList.remove('modal-open');
}

function openSuccessModal() {
  document.getElementById('success-modal').classList.add('modal-open');
}

function closeSuccessModal() {
  document.getElementById('success-modal').classList.remove('modal-open');
}

function handleRegistrationSubmit(e) {
  e.preventDefault();
  
  const name = document.getElementById('student-name').value.trim();
  const email = document.getElementById('student-email').value.trim();
  const university = document.getElementById('student-university').value.trim();
  const whatsapp = document.getElementById('student-whatsapp').value.trim();

  if (!name || !email || !university || !whatsapp) {
    alert("Please fill in all details accurately to secure your registration!");
    return;
  }

  const userData = { name, email, university, whatsapp };
  localStorage.setItem('challenge_registered', 'true');
  localStorage.setItem('challenge_registered_dynamic', 'true'); // Dynamic tracker!
  localStorage.setItem('challenge_user_data', JSON.stringify(userData));
  localStorage.setItem('challenge_streak_progress', '1'); // Start Day 1
  localStorage.setItem('challenge_user_refs', '0'); // Start referrals

  // Sync Certificate details
  document.getElementById('cert-name-preview').textContent = name;
  const hashId = generateSecureHash(name);
  document.getElementById('cert-id-preview').textContent = hashId;

  // Add customized values inside Success modal
  document.getElementById('success-name-display').textContent = name;
  document.getElementById('custom-referral-input').value = `https://aiacademy.edu/challenge?ref=${hashId.split('-')[2]}`;

  closeRegisterModal();
  openSuccessModal();

  // Reload Leaderboard, Streaks, & Growth Dashboard
  loadLeaderboard();
  updateStreakUI(1);
  updateGrowthDashboardStats();
}

function copyReferralLink() {
  const input = document.getElementById('custom-referral-input');
  input.select();
  input.setSelectionRange(0, 99999); // For mobile devices
  
  try {
    navigator.clipboard.writeText(input.value);
    alert("🔗 Referral link copied to clipboard! Share it with friends to earn leaderboard points.");
    
    // Simulate referral increment
    let refs = parseInt(localStorage.getItem('challenge_user_refs') || '0');
    refs += 1;
    localStorage.setItem('challenge_user_refs', refs.toString());
    loadLeaderboard();
  } catch (err) {
    alert("Failed to copy link automatically. Please manually highlight and copy.");
  }
}

function copyText(id) {
  const input = document.getElementById(id);
  input.select();
  input.setSelectionRange(0, 99999);
  
  try {
    navigator.clipboard.writeText(input.value);
    alert("📋 Clipboard copied!");
  } catch (err) {
    alert("Failed to copy automatically.");
  }
}

function completeOnboardingStep1() {
  // If user joins WhatsApp group, give them a mock referral point boost!
  let refs = parseInt(localStorage.getItem('challenge_user_refs') || '0');
  if (refs === 0) {
    refs = 2; // Instant reward for joining
    localStorage.setItem('challenge_user_refs', refs.toString());
    setTimeout(() => {
      loadLeaderboard();
      alert("🟢 WhatsApp Cohort Joined! You earned +200 bonus status points on the Referral Leaderboard!");
    }, 1000);
  }
}

/* =========================================================================
   FAQ ENGINE
   ========================================================================= */

function toggleFaq(btn) {
  const item = btn.parentElement;
  const isOpen = item.classList.contains('faq-open');
  
  // Close all open FAQs
  document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('faq-open'));

  if (!isOpen) {
    item.classList.add('faq-open');
  }
}

/* =========================================================================
   VIEW CONTROLLER (LANDING VS DASHBOARD PORTAL)
   ========================================================================= */

function switchView(viewName) {
  const landingSec = document.getElementById('student-landing-page');
  const dashboardSec = document.getElementById('growth-analyst-portal');
  const btnLanding = document.getElementById('btn-view-landing');
  const btnDashboard = document.getElementById('btn-view-dashboard');

  if (viewName === 'landing') {
    landingSec.classList.add('active');
    dashboardSec.classList.remove('active');
    btnLanding.classList.add('active');
    btnDashboard.classList.remove('active');
    
    // Reset view position
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (viewName === 'dashboard') {
    landingSec.classList.remove('active');
    dashboardSec.classList.add('active');
    btnLanding.classList.remove('active');
    btnDashboard.classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Auto-select Funnel attended stage since it's the biggest drop-off
    setTimeout(() => {
      selectFunnelStage('attended');
    }, 200);
  }
}

/* =========================================================================
   PART 3: INTERACTIVE FUNNEL INSIGHTS ENGINE
   ========================================================================= */

const funnelInsights = {
  visits: {
    title: "1. Landing Page Visits",
    volume: "4,200 Students",
    percentage: "100% (Base Traffic Level)",
    status: "Baseline Stage",
    icon: "📈",
    why: "Represents top-of-funnel student traffic. Users are driven primarily by micro-influencer referral shares, university community links, organic search trends, and social media reels.",
    psychology: "Curiosity and interest in leveling up career prospects. High receptivity to headlines emphasizing fast, practical outcomes ('15 minutes a day', 'Zero Coding Required').",
    remedy: "Optimize organic acquisition strategies. Partner with collegiate club leads to leverage local student WhatsApp communities. Incentivize student leads to run mass classroom announcements for low-cost organic visibility."
  },
  opened: {
    title: "2. Form Opened Rate",
    volume: "1,890 Students",
    percentage: "45.0% of visits",
    status: "Normal Engagement Drop",
    icon: "🖱️",
    why: "55% of users exit without opening the form. Friction triggers include page load speeds, immediate commitment fear, or initial distraction before clicking 'Claim Spot'.",
    psychology: "Interest is present but user motivation is passive. If the hero value proposition doesn't trigger instant FOMO within 3 seconds, they lose focus and bounce.",
    remedy: "Deploy a highly visible, floating sticky bottom-bar CTA button on mobile views that follows scroll. Elevate page speeds by utilizing highly compressed SVG vectors instead of heavy image payloads."
  },
  registered: {
    title: "3. Confirmed Registrations",
    volume: "930 Students",
    percentage: "22.1% of visits | 49.2% of form openings",
    status: "Solid Intent Conversion",
    icon: "✅",
    why: "50.8% of openers exit the form without submitting. Friction variables include: fear of phone/SMS spam, request for college names, or forms looking too long.",
    psychology: "Worry about digital friction and privacy spam. High interest in the certificate, but easily intimidated by complex text inputs.",
    remedy: "Clearly position a trust badge directly below the form: '🔒 Zero SPAM Guarantee. WhatsApp used strictly for daily curriculum delivery.' Shorten fields to name, email, college, and phone only."
  },
  attended: {
    title: "⚠️ 4. Attended Day 1 (Critical Leak)",
    volume: "390 Students",
    percentage: "9.3% of visits | 41.9% of registrations",
    status: "CRITICAL FAILURE LEAKAGE (58.1% drop-off)",
    icon: "🚨",
    why: "<strong>The single biggest conversion drop-off point in the funnel.</strong> 540 registered students never showed up for Day 1. Core causes: (1) Long gap between sign-up and course release, (2) zero emotional investment in free offers, (3) forgotten enrollment details, or (4) WhatsApp cohorts muted or ignored.",
    psychology: "<strong>'Passive enrollment amnesia.'</strong> Signing up was easy and free, so it carries zero perceived economic loss if skipped. Without an immediate hook, the course is filed away as 'future chore' and forgotten.",
    remedy: "<strong>Deploy 'Instant Active Gratification' & 'Gamified Onboarding' (Experiment #2):</strong><br>1. Immediately upon form submission, prompt the user to claim an exclusive 'AI Prompt Swipe File' which requires joining the WhatsApp group and replying with their personalized code.<br>2. Run a automated **24-hour warm-up loop** on WhatsApp, pushing a short 60-second video demonstrating an immediate time-saving hack, forcing a micro-interaction check-in.<br>3. Send highly visual count-down graphics 3 hours, 1 hour, and 15 minutes before the challenge goes live."
  },
  completed: {
    title: "5. 7-Day Completion Rate",
    volume: "130 Students",
    percentage: "3.1% of visits | 14.0% of registrations | 33.3% of Day 1",
    status: "High Multi-Day Friction",
    icon: "🏃‍♂️",
    why: "66.7% of Day 1 attendees fade out over the course of the week. Friction factors: Course exhaustion, daily time constraints, and lack of accountability.",
    psychology: "Declining cognitive energy. Initial excitement on Day 1 is replaced by daily life friction (assignments, lectures) by Day 3. If tasks take more than 15 minutes, they drop out.",
    remedy: "Enforce daily gamified accountability: (1) Display a dynamic streak progress bar on WhatsApp, (2) automated friendly WhatsApp pings if a streak is about to break, and (3) tier-based milestone unlocks (e.g. Day 3 unlocks Custom GPT bundle) to incentivize continuous micro-achievements."
  },
  paid: {
    title: "⚡ 6. Paid Upsell Conversion",
    volume: "48 Students",
    percentage: "1.14% of visits | 5.16% of registrations | 36.92% of completions",
    status: "Excellent Upsell Efficiency",
    icon: "💎",
    why: "Shows that students who actually complete the challenge are highly qualified leads. An incredible 36.92% of graduates convert to a paid product.",
    psychology: "High value appreciation. Having experienced 7 days of extreme, structured micro-learning value, they fully trust the instructors' credibility and are ready to buy the long-term career bootcamps.",
    remedy: "Lock in conversion rates by offering: (1) Immediate discount voucher valid for 48 hours post-challenge, (2) student-friendly installment billing plans, and (3) high-impact, founder-led Q&A webinars focusing on career placement outcomes."
  }
};

function selectFunnelStage(stageId) {
  const openedDynamic = localStorage.getItem('challenge_opened_form_dynamic') === 'true';
  const registeredDynamic = localStorage.getItem('challenge_registered_dynamic') === 'true';

  const openedCount = 1890 + (openedDynamic ? 1 : 0);
  const registeredCount = 930 + (registeredDynamic ? 1 : 0);

  const openedPercent = (openedCount / 4200) * 100;
  const regPercent = (registeredCount / 4200) * 100;
  const formConv = (registeredCount / openedCount) * 100;

  // Clone base details
  const data = JSON.parse(JSON.stringify(funnelInsights[stageId]));
  
  // Dynamically inject values
  if (stageId === 'opened') {
    data.volume = `${openedCount.toLocaleString()} Students`;
    data.percentage = `${openedPercent.toFixed(1)}% of visits`;
  } else if (stageId === 'registered') {
    data.volume = `${registeredCount.toLocaleString()} Students`;
    data.percentage = `${regPercent.toFixed(1)}% of visits | ${formConv.toFixed(1)}% of form openings`;
  }

  if (!data) return;

  // Toggle active styling on SVG polygons
  document.querySelectorAll('.funnel-polygon').forEach(poly => {
    poly.classList.remove('active');
  });

  const activePoly = document.querySelector(`.stage-${stageId}`);
  if (activePoly) activePoly.classList.add('active');

  const card = document.getElementById('funnel-insight-card');
  
  // Highlight border if stage is attended (critical)
  let borderClass = stageId === 'attended' ? 'border-alert' : (stageId === 'paid' ? 'border-emerald' : 'border-cyan');

  card.className = `card insight-analysis-card ${borderClass}`;

  card.innerHTML = `
    <div class="funnel-insight-box">
      <div class="insight-header-tier">
        <h3>${data.icon} ${data.title}</h3>
        <div class="tier-stats-row">
          <span>Cohort Volume: <strong>${data.volume}</strong></span>
          <span>•</span>
          <span>Efficiency: <strong>${data.percentage}</strong></span>
        </div>
      </div>

      <div class="stats-highlight-row">
        <div class="stats-col">
          <h5>Tier Efficiency Status</h5>
          <span class="${stageId === 'attended' ? 'text-alert' : (stageId === 'paid' ? 'text-emerald' : 'text-cyan')}">${data.status}</span>
        </div>
      </div>

      <div class="insight-block">
        <h4>🔍 Context & Cause</h4>
        <p>${data.why}</p>
      </div>

      <div class="insight-block">
        <h4>🧠 User Psychology Bottleneck</h4>
        <p>${data.psychology}</p>
      </div>

      <div class="insight-block">
        <h4>🟢 Strategic Growth Remedy</h4>
        <p>${data.remedy}</p>
      </div>
    </div>
  `;
}

/* =========================================================================
   COMPETITOR TABS
   ========================================================================= */

function switchCompetitorTab(btn, tabId) {
  // Deactivate all buttons
  const tabsContainer = btn.closest('.competitor-tabs-container');
  tabsContainer.querySelectorAll('.tab-header-btn').forEach(b => {
    b.classList.remove('active');
  });
  
  // Activate selected button
  btn.classList.add('active');

  // Hide all contents
  tabsContainer.querySelectorAll('.tab-content').forEach(c => {
    c.classList.remove('active');
  });

  // Show selected content
  tabsContainer.querySelector(`#${tabId}`).classList.add('active');
}

/* =========================================================================
   INITIALIZATION
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Evergreen Timer
  initCountdown();

  // 2. Load Mock Leaderboard
  loadLeaderboard();

  // 3. Initialize Streak state
  const isRegistered = localStorage.getItem('challenge_registered') === 'true';
  if (isRegistered) {
    const userReg = JSON.parse(localStorage.getItem('challenge_user_data') || '{}');
    const userStreak = parseInt(localStorage.getItem('challenge_streak_progress') || '1');
    
    // Set cert name
    document.getElementById('cert-name-preview').textContent = userReg.name;
    document.getElementById('cert-id-preview').textContent = generateSecureHash(userReg.name);
    
    updateStreakUI(userStreak);
  } else {
    // Standard initial load state
    updateStreakUI(1);
  }

  // 4. Load Dynamic growth dashboard stats
  updateGrowthDashboardStats();

  // 5. Detect Google Form Return Submission Hook (?submitted=true)
  const urlParams = new URLSearchParams(window.location.search);
  const hasSubmitted = urlParams.get('submitted') === 'true';
  
  if (hasSubmitted && !isRegistered) {
    // Customize registration modal dynamically for name activation
    const modalTitle = document.querySelector('#register-modal .modal-header h3');
    const modalDesc = document.querySelector('#register-modal .modal-header p');
    
    if (modalTitle) modalTitle.textContent = "Activate Your AI Dashboard ⚡";
    if (modalDesc) modalDesc.textContent = "Congratulations on completing your Google Form registration! Enter your name below to instantly generate your verified certificate and start your streak.";

    // Pre-fill hidden fields to bypass HTML5 validation and hide their containers
    const emailInput = document.getElementById('student-email');
    const uniInput = document.getElementById('student-university');
    const whatsappInput = document.getElementById('student-whatsapp');

    if (emailInput) {
      emailInput.value = "registered@googleform.com";
      emailInput.removeAttribute('required');
      emailInput.closest('.form-group').style.display = 'none';
    }
    if (uniInput) {
      uniInput.value = "Verified Alumnus";
      uniInput.removeAttribute('required');
      uniInput.closest('.form-group').style.display = 'none';
    }
    if (whatsappInput) {
      whatsappInput.value = "9999999999";
      whatsappInput.removeAttribute('required');
      // WhatsApp parent is .phone-input-wrapper inside .form-group
      whatsappInput.closest('.phone-input-wrapper').closest('.form-group').style.display = 'none';
    }

    // Hide terms checkbox container
    const termsCheckbox = document.getElementById('terms-agree');
    if (termsCheckbox) {
      termsCheckbox.checked = true;
      termsCheckbox.closest('.checkbox-group').style.display = 'none';
    }

    // Update submit button text
    const submitBtn = document.querySelector('#register-modal form button[type="submit"]');
    if (submitBtn) {
      submitBtn.innerHTML = "Activate Dashboard & Certificate &rarr;";
    }

    // Hide Google Form backup link (since they already submitted it!)
    const backupLink = document.querySelector('#register-modal form div[style*="text-align: center"]');
    if (backupLink) {
      backupLink.style.display = 'none';
    }

    // Auto-open modal with a 500ms smooth delay
    setTimeout(() => {
      openRegisterModal();
    }, 500);
  }
});
