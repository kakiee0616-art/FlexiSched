const API_SCHEDULES = "/api/schedules";
const API_ALERTS = "/api/alerts";
const API_RESCHEDULE = "/api/reschedule";

const ACCOUNTS_STORAGE_KEY = "flexisched_accounts_v2";
const ACTIVE_EMAIL_KEY = "flexisched_active_email_v2";
const LOCAL_SCHEDULES_KEY = "flexisched_local_schedules_v1";

const SVG_ICONS = {
  sun: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>`,
  moon: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>`,
  bell: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg>`,
  pin: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
  clock: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
  flag: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" x2="4" y1="22" y2="15"></line></svg>`,
  checkCycle: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path><path d="M16 16h5v5"></path></svg>`,
  edit: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"></path><path d="m15 5 4 4"></path></svg>`,
  trash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path><line x1="10" x2="10" y1="11" y2="17"></line><line x1="14" x2="14" y1="11" y2="17"></line></svg>`
};

const SIDEBAR_TIPS = [
  "Click any date in Monthly view to jump straight to that day's timeline.",
  "Use Emergency rescheduler when a sudden delay shifts part of your day.",
  "FlexiSched warns you live if a new time slot overlaps an existing entry.",
  "Tap the menu button on smaller screens to open or close the navigation drawer."
];

const GUIDE_STEPS = [
  {
    stepLabel: "1 · Create & Check Overlaps",
    heading: "Add schedules with live conflict detection",
    description: "Create classes, academic tasks, exams, personal items, or emergency blocks. FlexiSched checks time overlaps as you type so your day stays realistic.",
    bullets: [
      "Pick a Category to set default alert lead time (Class: 15m, Academic task: 60m, Exam: 120m, Personal: 10m, Emergency: at start).",
      "Watch the live overlap box below the form before clicking Create schedule.",
      "Use Manage schedules to filter, search, toggle completion, edit, or delete entries."
    ],
    actionLabel: "Open Add schedule",
    actionPage: "add"
  },
  {
    stepLabel: "2 · Daily, Weekly & Monthly",
    heading: "Switch between zoom levels effortlessly",
    description: "Inspect hour-by-hour items in Daily view, compare your 7-day load in Weekly view, or scan full months in Monthly view.",
    bullets: [
      "Use Previous, Today, and Next controls or jump straight to a specific date.",
      "Click any day cell in Monthly view to open that exact date in Daily view.",
      "Spot overlap warnings early on Daily and Weekly views."
    ],
    actionLabel: "Go to Daily view",
    actionPage: "daily"
  },
  {
    stepLabel: "3 · On-Screen Alerts",
    heading: "Stay ahead of upcoming activities",
    description: "Alerts surface automatically as start times approach and highlight items that become overdue if left open.",
    bullets: [
      "Top toast banners show active reminders with a quick Dismiss button.",
      "The bell icon in the top bar refreshes alerts and highlights pending notifications.",
      "Need a dismissed reminder back? Open your profile menu and click Restore dismissed alerts."
    ],
    actionLabel: "Go to Today's overview",
    actionPage: "overview"
  },
  {
    stepLabel: "4 · Emergency Rescheduler",
    heading: "Shift a time window when plans change",
    description: "When a class is cancelled, travel is delayed, or an emergency hits, shift open schedules later or earlier in one step.",
    bullets: [
      "Choose the target date and time window to affect.",
      "Pick a preset shift (15m, 30m, 1h, 2h) or type custom minutes and choose Later or Earlier.",
      "Enable Override conflicts only if you intentionally want items pushed past existing entries."
    ],
    actionLabel: "Open Emergency rescheduler",
    actionPage: "rescheduler"
  }
];

let activePage = "overview";
let currentDay = todayDate();
let currentWeekAnchor = todayDate();
let currentMonthAnchor = new Date(todayDate().getFullYear(), todayDate().getMonth(), 1);
let schedulesCache = [];
let shiftDirection = "later";
let dismissedAlertSet = new Set();
let sidebarTipIndex = 0;
let authMode = "login";
let guideStepIndex = 0;
let backendAvailable = true;

// Mobile Drawer Helpers
function openMobileSidebar() {
  const sidebar = document.querySelector(".sidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  const btn = document.getElementById("mobileMenuBtn");
  if (!sidebar || !backdrop || window.innerWidth > 768) {
    closeMobileSidebar();
    return;
  }
  sidebar.classList.add("mobile-open");
  backdrop.classList.remove("hidden");
  if (btn) btn.setAttribute("aria-expanded", "true");
}

function closeMobileSidebar() {
  const sidebar = document.querySelector(".sidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  const btn = document.getElementById("mobileMenuBtn");
  if (sidebar) sidebar.classList.remove("mobile-open");
  if (backdrop) backdrop.classList.add("hidden");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

// Local Storage Fallback for Static Hosting (e.g. GitHub Pages)
function getAlertLeadMinutes(category) {
  const map = {
    "Class": 15,
    "Academic Task": 60,
    "Exam": 120,
    "Personal": 10,
    "Emergency": 0
  };
  return Object.prototype.hasOwnProperty.call(map, category) ? map[category] : 15;
}

function computeEffectivePriority(item) {
  if (item.category === "Emergency" && item.priority !== "Critical") return "High";
  return item.priority || "Medium";
}

function enrichSchedule(raw) {
  return {
    id: Number(raw.id),
    title: raw.title || "Untitled",
    category: raw.category || "Class",
    date: raw.date || isoDate(todayDate()),
    startTime: (raw.startTime || "08:00").slice(0, 5),
    endTime: (raw.endTime || "09:00").slice(0, 5),
    priority: raw.priority || "Medium",
    status: raw.status || "Pending",
    location: raw.location || "",
    notes: raw.notes || "",
    alertLeadMinutes: raw.alertLeadMinutes ?? getAlertLeadMinutes(raw.category),
    effectivePriority: raw.effectivePriority || computeEffectivePriority(raw)
  };
}

function readLocalStore() {
  try {
    const parsed = JSON.parse(localStorage.getItem(LOCAL_SCHEDULES_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.map(enrichSchedule) : [];
  } catch {
    return [];
  }
}

function writeLocalStore(list) {
  localStorage.setItem(LOCAL_SCHEDULES_KEY, JSON.stringify(list.map(enrichSchedule)));
}

function filterAndSortLocalSchedules(list, params) {
  const search = (params.get("search") || "").trim().toLowerCase();
  const category = params.get("category") || "ALL";
  const status = params.get("status") || "ALL";
  const fromDate = params.get("fromDate") || "";
  const toDate = params.get("toDate") || "";
  const sortBy = params.get("sortBy") || "date";
  const order = params.get("order") === "desc" ? -1 : 1;

  const prioRank = { Low: 1, Medium: 2, High: 3, Critical: 4 };

  return list
    .filter((s) => {
      if (category !== "ALL" && s.category !== category) return false;
      if (status !== "ALL" && s.status !== status) return false;
      if (fromDate && s.date < fromDate) return false;
      if (toDate && s.date > toDate) return false;
      if (search) {
        const hay = `${s.title} ${s.location} ${s.notes} ${s.category}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "priority") {
        return ((prioRank[a.effectivePriority] || 2) - (prioRank[b.effectivePriority] || 2)) * order;
      }
      if (sortBy === "title") {
        return a.title.localeCompare(b.title) * order;
      }
      const ka = `${a.date}T${a.startTime}`;
      const kb = `${b.date}T${b.startTime}`;
      return ka.localeCompare(kb) * order;
    });
}

function computeLocalAlerts(list) {
  const now = new Date();
  const tIso = isoDate(now);
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const alerts = [];

  for (const s of list) {
    if (s.date !== tIso || s.status === "Completed" || s.status === "Cancelled") continue;
    const startM = timeToMinutes(s.startTime);
    const endM = timeToMinutes(s.endTime);
    if (endM !== null && endM < nowMins) {
      alerts.push(`Overdue: '${s.title}' ended at ${s.endTime.slice(0, 5)} today.`);
    } else if (startM !== null) {
      const diff = startM - nowMins;
      const lead = Number(s.alertLeadMinutes ?? getAlertLeadMinutes(s.category));
      if (diff >= 0 && diff <= lead) {
        alerts.push(`Upcoming (${s.startTime.slice(0, 5)}): '${s.title}' starts in ${diff} min.`);
      }
    }
  }
  return alerts;
}

function addMinutesToTimeStr(timeStr, deltaMins) {
  const base = timeToMinutes(timeStr);
  if (base === null) return timeStr;
  const clamped = Math.max(0, Math.min(23 * 60 + 59, base + deltaMins));
  const hh = String(Math.floor(clamped / 60)).padStart(2, "0");
  const mm = String(clamped % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

function timeToMinutes(timeStr) {
  if (!timeStr) return null;
  const parts = timeStr.slice(0, 5).split(":").map(Number);
  if (parts.length < 2 || Number.isNaN(parts[0]) || Number.isNaN(parts[1])) return null;
  return parts[0] * 60 + parts[1];
}

function formatCountdown(diffMins) {
  if (diffMins <= 0) return "starting now";
  if (diffMins < 60) return `in ${diffMins}m`;
  const hrs = Math.floor(diffMins / 60);
  const mins = diffMins % 60;
  return mins > 0 ? `in ${hrs}h ${mins}m` : `in ${hrs}h`;
}

function renderSidebarWidget() {
  const labelEl = document.getElementById("sidebarStatusLabel");
  const nextBtn = document.getElementById("nextSidebarTipBtn");
  const bodyEl = document.getElementById("sidebarTipText");
  const summaryEl = document.getElementById("sidebarDaySummary");
  if (!labelEl || !nextBtn || !bodyEl || !summaryEl) return;

  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const tIso = isoDate(todayDate());

  const todayItems = schedulesCache.filter((s) => s.date === tIso);
  const completedCount = todayItems.filter((s) => s.status === "Completed").length;
  const openItems = todayItems.filter((s) => s.status !== "Completed" && s.status !== "Cancelled");
  const pct = todayItems.length ? Math.round((completedCount / todayItems.length) * 100) : 0;

  summaryEl.textContent = `${openItems.length} open today · ${pct}% done`;

  const upcomingToday = openItems
    .filter((s) => {
      const startMins = timeToMinutes(s.startTime);
      return startMins !== null && startMins >= nowMins;
    })
    .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));

  if (upcomingToday.length > 0) {
    const nextItem = upcomingToday[0];
    const startMins = timeToMinutes(nextItem.startTime);
    const countdown = formatCountdown(startMins - nowMins);
    const locText = nextItem.location ? ` · ${nextItem.location}` : "";

    labelEl.textContent = "Up next";
    nextBtn.classList.add("hidden");
    bodyEl.innerHTML = `<strong class="sidebar-next-title">${escapeHtml(nextItem.title)}</strong><br/>${nextItem.startTime.slice(0, 5)} (${countdown})${escapeHtml(locText)}`;
  } else {
    labelEl.textContent = "Quick tip";
    nextBtn.classList.remove("hidden");
    bodyEl.textContent = SIDEBAR_TIPS[sidebarTipIndex];
  }
}

function renderGuideModal() {
  const step = GUIDE_STEPS[guideStepIndex] || GUIDE_STEPS[0];
  const dotsEl = document.getElementById("guideDots");
  const bodyEl = document.getElementById("guideStepContent");
  const prevBtn = document.getElementById("guidePrevBtn");
  const nextBtn = document.getElementById("guideNextBtn");
  const actionBtn = document.getElementById("guideActionBtn");
  if (!dotsEl || !bodyEl || !prevBtn || !nextBtn || !actionBtn) return;

  dotsEl.innerHTML = GUIDE_STEPS.map(
    (s, idx) => `<button type="button" class="guide-tab-btn ${idx === guideStepIndex ? "active" : ""}" onclick="setGuideStep(${idx})">${escapeHtml(s.stepLabel)}</button>`
  ).join("");

  bodyEl.innerHTML = `
    <h3 class="guide-step-heading">${escapeHtml(step.heading)}</h3>
    <p class="guide-step-desc">${escapeHtml(step.description)}</p>
    <ul class="guide-bullets">
      ${step.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
    </ul>
  `;

  prevBtn.disabled = guideStepIndex === 0;
  nextBtn.textContent = guideStepIndex === GUIDE_STEPS.length - 1 ? "Done" : "Next";

  if (step.actionLabel && step.actionPage) {
    actionBtn.textContent = step.actionLabel;
    actionBtn.classList.remove("hidden");
    actionBtn.onclick = () => {
      closeGuideModal();
      if (step.actionPage === "add") openAddForm();
      else navigateTo(step.actionPage);
    };
  } else {
    actionBtn.classList.add("hidden");
    actionBtn.onclick = null;
  }
}

window.setGuideStep = function (idx) {
  guideStepIndex = Math.max(0, Math.min(GUIDE_STEPS.length - 1, idx));
  renderGuideModal();
};

window.openGuideModal = function (startIndex = 0) {
  closeMobileSidebar();
  guideStepIndex = Math.max(0, Math.min(GUIDE_STEPS.length - 1, startIndex));
  renderGuideModal();
  const modal = document.getElementById("guideModal");
  if (modal) modal.classList.remove("hidden");
};

window.closeGuideModal = function () {
  const modal = document.getElementById("guideModal");
  if (modal) modal.classList.add("hidden");
};

function getAccounts() {
  try {
    const raw = JSON.parse(localStorage.getItem(ACCOUNTS_STORAGE_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveAccounts(list) {
  localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(list.slice(0, 8)));
}

function setAuthFeedback(text, isError = true) {
  const el = document.getElementById("authFeedback");
  if (!el) return;
  if (!text) {
    el.textContent = "";
    el.className = "auth-feedback hidden";
    return;
  }
  el.textContent = text;
  el.className = `auth-feedback ${isError ? "error" : "success"}`;
}

function deriveFirstNameFromEmail(email) {
  const localPart = String(email || "").split("@")[0] || "Student";
  const cleaned = localPart.replace(/[._-]+/g, " ").trim();
  const firstToken = cleaned.split(/\s+/)[0] || "Student";
  return firstToken.charAt(0).toUpperCase() + firstToken.slice(1);
}

function buildFullName(firstName, lastName, email) {
  const f = String(firstName || "").trim() || deriveFirstNameFromEmail(email);
  const l = String(lastName || "").trim();
  return l ? `${f} ${l}` : f;
}

function resolveNickname(nickname, firstName, email) {
  const n = String(nickname || "").trim();
  if (n) return n;
  const f = String(firstName || "").trim();
  if (f) return f;
  return deriveFirstNameFromEmail(email);
}

function setAuthMode(mode) {
  authMode = mode === "signup" ? "signup" : "login";
  const isSignup = authMode === "signup";

  document.getElementById("tabLoginBtn").classList.toggle("active", !isSignup);
  document.getElementById("tabLoginBtn").setAttribute("aria-selected", String(!isSignup));
  document.getElementById("tabSignupBtn").classList.toggle("active", isSignup);
  document.getElementById("tabSignupBtn").setAttribute("aria-selected", String(isSignup));

  document.getElementById("signupNameGroup").classList.toggle("hidden", !isSignup);
  document.getElementById("authHeading").textContent = isSignup ? "Create your account" : "Welcome back";
  document.getElementById("authSub").textContent = isSignup
    ? "Enter your first and last name, a nickname for greetings, and your email."
    : "Log in with your email or continue with Google or Facebook.";
  document.getElementById("authSubmitBtn").textContent = isSignup ? "Create account & continue →" : "Log in to FlexiSched →";
  setAuthFeedback("");
}

function renderSavedAccountsChips() {
  const accounts = getAccounts();
  const section = document.getElementById("savedUsersSection");
  const container = document.getElementById("savedUsersChips");
  if (!section || !container) return;

  if (!accounts.length) {
    section.classList.add("hidden");
    container.innerHTML = "";
    return;
  }

  section.classList.remove("hidden");
  container.innerHTML = accounts
    .map((acc) => {
      const label = acc.nickname || buildFullName(acc.firstName, acc.lastName, acc.email);
      return `<button type="button" class="chip-btn saved-user-chip" data-email="${escapeHtml(acc.email)}">${escapeHtml(label)} · ${escapeHtml(acc.email)}</button>`;
    })
    .join("");

  container.querySelectorAll(".saved-user-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      setAuthMode("login");
      document.getElementById("authEmailInput").value = chip.dataset.email;
      const found = getAccounts().find((a) => a.email.toLowerCase() === chip.dataset.email.toLowerCase());
      document.getElementById("authPasswordInput").value = found && found.password ? found.password : "";
      setAuthFeedback("");
    });
  });
}

function showLoginScreen(prefillEmail = "") {
  closeProfileMenu();
  closeGuideModal();
  closeMobileSidebar();
  document.getElementById("appShell").classList.add("hidden");
  const overlay = document.getElementById("loginOverlay");
  overlay.classList.remove("hidden");
  overlay.style.animation = "none";
  void overlay.offsetWidth;
  overlay.style.animation = "";

  setAuthMode("login");
  renderSavedAccountsChips();

  const accounts = getAccounts();
  document.getElementById("authFirstNameInput").value = "";
  document.getElementById("authLastNameInput").value = "";
  document.getElementById("authNicknameInput").value = "";
  document.getElementById("authEmailInput").value = prefillEmail || (accounts[0] ? accounts[0].email : "");
  document.getElementById("authPasswordInput").value = "";
}

function loginSuccess(account) {
  closeMobileSidebar();
  localStorage.setItem(ACTIVE_EMAIL_KEY, account.email);
  applyProfileToUI(account);
  updateClock();
  document.getElementById("loginOverlay").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");
  restartPageAnimation(activePage);
  loadSchedulesAndAlerts();
}

function handleAuthSubmit(e) {
  e.preventDefault();
  setAuthFeedback("");

  const firstName = document.getElementById("authFirstNameInput").value.trim();
  const lastName = document.getElementById("authLastNameInput").value.trim();
  const nickname = document.getElementById("authNicknameInput").value.trim();
  const email = document.getElementById("authEmailInput").value.trim().toLowerCase();
  const password = document.getElementById("authPasswordInput").value;

  if (!email || !password) {
    setAuthFeedback("Please enter both your email and password.", true);
    return;
  }

  const accounts = getAccounts();
  const existingIdx = accounts.findIndex((a) => a.email.toLowerCase() === email);

  if (authMode === "signup") {
    if (existingIdx >= 0) {
      setAuthFeedback("An account with this email already exists. Switch to Log in.", true);
      return;
    }
    if (!firstName || !lastName) {
      setAuthFeedback("Please enter both your First Name and Last Name.", true);
      return;
    }
    const newAccount = {
      firstName,
      lastName,
      nickname: resolveNickname(nickname, firstName, email),
      email,
      password,
      provider: "Email"
    };
    accounts.unshift(newAccount);
    saveAccounts(accounts);
    loginSuccess(newAccount);
    return;
  }

  if (existingIdx < 0) {
    setAuthFeedback("No account found with that email. Switch to Sign up to create one.", true);
    return;
  }

  const acc = accounts[existingIdx];
  if (!acc.password || acc.password !== password) {
    setAuthFeedback("Incorrect password for this account.", true);
    return;
  }

  acc.nickname = resolveNickname(acc.nickname, acc.firstName, acc.email);
  accounts.splice(existingIdx, 1);
  accounts.unshift(acc);
  saveAccounts(accounts);
  loginSuccess(acc);
}

function handleProviderLogin(providerName) {
  const providerMap = {
    "Google": {
      firstName: "Google",
      lastName: "User",
      nickname: "Google User",
      email: "user.google@flexisched.app"
    },
    "Facebook": {
      firstName: "Facebook",
      lastName: "User",
      nickname: "Facebook User",
      email: "user.fb@flexisched.app"
    }
  };
  const preset = providerMap[providerName] || {
    firstName: "Account",
    lastName: "User",
    nickname: "Account User",
    email: "account@flexisched.app"
  };

  const accounts = getAccounts();
  const idx = accounts.findIndex((a) => a.email.toLowerCase() === preset.email.toLowerCase());
  const account = idx >= 0
    ? { ...accounts[idx], provider: providerName }
    : { ...preset, password: "", provider: providerName };

  if (idx >= 0) accounts.splice(idx, 1);
  accounts.unshift(account);
  saveAccounts(accounts);
  loginSuccess(account);
}

function getActiveAccount() {
  const activeEmail = localStorage.getItem(ACTIVE_EMAIL_KEY);
  if (!activeEmail) return null;
  return getAccounts().find((a) => a.email.toLowerCase() === activeEmail.toLowerCase()) || null;
}

function initSessionOrLogin() {
  closeMobileSidebar();
  const match = getActiveAccount();
  if (!match) {
    showLoginScreen();
    return false;
  }
  applyProfileToUI(match);
  document.getElementById("loginOverlay").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");
  return true;
}

function getInitials(account) {
  const label = resolveNickname(account?.nickname, account?.firstName, account?.email);
  const parts = String(label || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "ST";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function applyProfileToUI(account) {
  const fullName = buildFullName(account.firstName, account.lastName, account.email);
  const nickname = resolveNickname(account.nickname, account.firstName, account.email);
  const initials = getInitials(account);

  const badge = document.getElementById("profileBadgeBtn");
  const popInit = document.getElementById("popoverInitials");
  const popName = document.getElementById("popoverStudentName");
  const popEmail = document.getElementById("popoverStudentEmail");
  const firstInput = document.getElementById("profFirstNameInput");
  const lastInput = document.getElementById("profLastNameInput");
  const nickInput = document.getElementById("profNicknameInput");

  if (badge) badge.textContent = initials;
  if (popInit) popInit.textContent = initials;
  if (popName) popName.textContent = fullName;
  if (popEmail) popEmail.textContent = `Calls you: ${nickname} · ${account.email}`;
  if (firstInput) firstInput.value = account.firstName || "";
  if (lastInput) lastInput.value = account.lastName || "";
  if (nickInput) nickInput.value = nickname;
}

function updateProfileStats() {
  const tIso = isoDate(todayDate());
  const todayItems = schedulesCache.filter((s) => s.date === tIso);
  const doneToday = todayItems.filter((s) => s.status === "Completed").length;
  const conflicts = findOverlaps(todayItems).length;

  const totalEl = document.getElementById("popTotalSched");
  const doneEl = document.getElementById("popTodayDone");
  const confEl = document.getElementById("popConflicts");
  if (totalEl) totalEl.textContent = schedulesCache.length;
  if (doneEl) doneEl.textContent = doneToday;
  if (confEl) confEl.textContent = conflicts;
}

window.closeProfileMenu = function () {
  const pop = document.getElementById("profilePopover");
  const btn = document.getElementById("profileBadgeBtn");
  if (pop) pop.classList.add("hidden");
  if (btn) btn.setAttribute("aria-expanded", "false");
};

function initTheme() {
  const savedTheme = localStorage.getItem("flexisched_theme");
  const isDark = savedTheme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  updateThemeButtonIcon(isDark);
}

function updateThemeButtonIcon(isDark) {
  const iconSvg = isDark ? SVG_ICONS.sun : SVG_ICONS.moon;
  const btn = document.getElementById("themeToggleBtn");
  const loginBtn = document.getElementById("loginThemeToggleBtn");
  if (btn) btn.innerHTML = iconSvg;
  if (loginBtn) loginBtn.innerHTML = iconSvg;
}

function toggleDarkMode() {
  const nextDark = !document.body.classList.contains("dark-mode");
  document.body.classList.toggle("dark-mode", nextDark);
  localStorage.setItem("flexisched_theme", nextDark ? "dark" : "light");
  updateThemeButtonIcon(nextDark);
}

function todayDate() {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function isoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatLongDate(d) {
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}

function showMsg(text, type = "success") {
  const el = document.getElementById("globalMessage");
  el.textContent = text;
  el.className = `msg-banner ${type}`;
}

function clearMsg() {
  const el = document.getElementById("globalMessage");
  el.className = "msg-banner hidden";
  el.textContent = "";
}

function updateClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const period = now.getHours() < 12 ? "Good morning" : now.getHours() < 18 ? "Good afternoon" : "Good evening";
  const account = getActiveAccount();
  const callName = account ? resolveNickname(account.nickname, account.firstName, account.email) : "";

  const gTitle = document.getElementById("greetingTitle");
  if (gTitle) {
    gTitle.textContent = callName ? `${period}, ${callName} — here is your day.` : `${period} — here is your day.`;
  }
  const hClock = document.getElementById("heroClock");
  if (hClock) hClock.textContent = `${hh}:${mm}`;
  const tDate = document.getElementById("topbarDate");
  if (tDate) tDate.textContent = formatLongDate(now);
  const rSub = document.getElementById("reschedDateSub");
  if (rSub) rSub.textContent = formatLongDate(now);
  renderSidebarWidget();
}

function restartPageAnimation(pageId) {
  const section = document.getElementById(`page-${pageId}`);
  if (!section) return;
  section.style.animation = "none";
  void section.offsetWidth;
  section.style.animation = "";
}

window.navigateTo = function (page) {
  closeMobileSidebar();
  activePage = page;
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === page);
  });
  document.querySelectorAll(".page-view").forEach((sec) => {
    sec.classList.toggle("hidden", sec.id !== `page-${page}`);
  });
  restartPageAnimation(page);

  const titles = {
    overview: "Today's overview",
    all: "Manage schedules",
    daily: "Daily view",
    weekly: "Weekly view",
    monthly: "Monthly view",
    add: "Add schedule",
    rescheduler: "Emergency rescheduler"
  };
  document.getElementById("pageHeaderTitle").textContent = titles[page] || "FlexiSched";

  if (page === "rescheduler") {
    document.getElementById("rDate").value = isoDate(currentDay);
    renderReschedDayList();
  }
  renderAllViews();
};

window.openAddForm = function (prefillDate = null) {
  closeMobileSidebar();
  document.getElementById("editId").value = "";
  document.getElementById("formPageTitle").textContent = "Add a schedule";
  document.getElementById("saveScheduleBtn").textContent = "Create schedule";
  document.getElementById("fTitle").value = "";
  document.getElementById("fCategory").value = "Class";
  document.getElementById("fDate").value = prefillDate || isoDate(currentDay);
  document.getElementById("fStart").value = "08:00";
  document.getElementById("fEnd").value = "09:00";
  document.getElementById("fPriority").value = "Medium";
  document.getElementById("fStatus").value = "Pending";
  document.getElementById("fLocation").value = "";
  document.getElementById("fNotes").value = "";
  updateLiveOverlapCheck();
  navigateTo("add");
};

window.editScheduleById = function (id) {
  const item = schedulesCache.find((s) => s.id === id);
  if (!item) return;
  document.getElementById("editId").value = item.id;
  document.getElementById("formPageTitle").textContent = "Edit schedule";
  document.getElementById("saveScheduleBtn").textContent = "Save changes";
  document.getElementById("fTitle").value = item.title;
  document.getElementById("fCategory").value = item.category;
  document.getElementById("fDate").value = item.date;
  document.getElementById("fStart").value = item.startTime.slice(0, 5);
  document.getElementById("fEnd").value = item.endTime.slice(0, 5);
  document.getElementById("fPriority").value = item.priority;
  document.getElementById("fStatus").value = item.status;
  document.getElementById("fLocation").value = item.location || "";
  document.getElementById("fNotes").value = item.notes || "";
  updateLiveOverlapCheck();
  navigateTo("add");
};

async function saveSchedulePayload(editId, payload) {
  if (backendAvailable) {
    try {
      const res = await fetch(editId ? `${API_SCHEDULES}/${editId}` : API_SCHEDULES, {
        method: editId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false, error: data.error || "Could not save schedule." };
      }
      return { ok: true, message: editId ? "Schedule updated." : "Schedule created." };
    } catch {
      backendAvailable = false;
    }
  }

  const all = readLocalStore();
  if (payload.startTime >= payload.endTime) {
    return { ok: false, error: "End time must be later than start time." };
  }
  if (payload.status !== "Cancelled") {
    const numId = editId ? Number(editId) : 0;
    const clash = all.find(
      (item) =>
        item.id !== numId &&
        item.status !== "Cancelled" &&
        item.date === payload.date &&
        payload.startTime < item.endTime &&
        item.startTime < payload.endTime
    );
    if (clash) {
      return { ok: false, error: `Time conflict with '${clash.title}' (${clash.startTime} – ${clash.endTime}).` };
    }
  }

  if (editId) {
    const idx = all.findIndex((s) => s.id === Number(editId));
    if (idx >= 0) {
      all[idx] = enrichSchedule({ ...all[idx], ...payload, id: Number(editId) });
    }
  } else {
    const maxId = all.reduce((m, s) => Math.max(m, Number(s.id) || 0), 0);
    all.push(enrichSchedule({ ...payload, id: maxId + 1 }));
  }
  writeLocalStore(all);
  return { ok: true, message: editId ? "Schedule updated." : "Schedule created." };
}

window.toggleCompleteById = async function (id) {
  const item = schedulesCache.find((s) => s.id === id);
  if (!item) return;
  const nextStatus = item.status === "Completed" ? "Pending" : "Completed";
  const result = await saveSchedulePayload(id, {
    title: item.title,
    category: item.category,
    date: item.date,
    startTime: item.startTime.slice(0, 5),
    endTime: item.endTime.slice(0, 5),
    priority: item.priority,
    status: nextStatus,
    location: item.location || "",
    notes: item.notes || ""
  });
  if (!result.ok) {
    showMsg(result.error || "Failed to update status.", "error");
    return;
  }
  showMsg(`Marked '${item.title}' as ${nextStatus}.`, "success");
  await loadSchedulesAndAlerts();
};

window.deleteById = async function (id) {
  if (backendAvailable) {
    try {
      const res = await fetch(`${API_SCHEDULES}/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        showMsg(data.error || "Failed to delete schedule.", "error");
        return;
      }
      showMsg("Schedule removed.", "success");
      await loadSchedulesAndAlerts();
      return;
    } catch {
      backendAvailable = false;
    }
  }

  const next = readLocalStore().filter((s) => s.id !== Number(id));
  writeLocalStore(next);
  showMsg("Schedule removed.", "success");
  await loadSchedulesAndAlerts();
};

async function loadSchedulesAndAlerts() {
  if (!localStorage.getItem(ACTIVE_EMAIL_KEY)) return;

  const params = new URLSearchParams({
    search: document.getElementById("filterSearch").value || document.getElementById("globalSearch").value,
    category: document.getElementById("filterCategory").value,
    status: document.getElementById("filterStatus").value,
    fromDate: document.getElementById("filterFromDate").value,
    toDate: document.getElementById("filterToDate").value,
    sortBy: document.getElementById("filterSortBy").value,
    order: document.getElementById("filterOrder").value
  });

  if (backendAvailable) {
    try {
      const res = await fetch(`${API_SCHEDULES}?${params.toString()}`);
      if (res.ok) {
        const rawList = await res.json();
        schedulesCache = Array.isArray(rawList) ? rawList.map(enrichSchedule) : [];
        writeLocalStore(schedulesCache);
        renderAllViews();

        const aRes = await fetch(API_ALERTS);
        if (aRes.ok) {
          const alerts = await aRes.json();
          renderAlerts(Array.isArray(alerts) ? alerts : []);
        }
        return;
      }
    } catch {
      backendAvailable = false;
    }
  }

  const localAll = readLocalStore();
  schedulesCache = filterAndSortLocalSchedules(localAll, params);
  renderAllViews();
  renderAlerts(computeLocalAlerts(localAll));
}

function renderAlerts(alerts) {
  const visible = alerts.filter((a) => !dismissedAlertSet.has(a));
  const dot = document.getElementById("bellCount");
  dot.classList.toggle("hidden", visible.length === 0);

  const area = document.getElementById("alertToastArea");
  area.innerHTML = visible
    .slice(0, 3)
    .map(
      (msg) => `
      <div class="toast-item">
        <span class="toast-msg-row">${SVG_ICONS.bell}<span>${escapeHtml(msg)}</span></span>
        <button type="button" class="btn-outline-sm nowrap-btn" onclick="dismissAlert('${escapeJs(msg)}')">Dismiss</button>
      </div>
    `
    )
    .join("");
}

window.dismissAlert = function (msg) {
  dismissedAlertSet.add(msg);
  loadSchedulesAndAlerts();
};

function findOverlaps(list) {
  const active = list.filter((s) => s.status !== "Cancelled");
  const conflicts = [];
  for (let i = 0; i < active.length; i++) {
    for (let j = i + 1; j < active.length; j++) {
      const a = active[i];
      const b = active[j];
      if (a.date === b.date && a.startTime < b.endTime && b.startTime < a.endTime) {
        conflicts.push(`'${a.title}' (${a.startTime.slice(0, 5)} – ${a.endTime.slice(0, 5)}) overlaps '${b.title}' (${b.startTime.slice(0, 5)} – ${b.endTime.slice(0, 5)}) on ${a.date}`);
      }
    }
  }
  return conflicts;
}

function renderAllViews() {
  renderOverview();
  renderAllSchedulesTable();
  renderDailyView();
  renderWeeklyView();
  renderMonthlyView();
  renderReschedDayList();
  renderSidebarWidget();
  updateProfileStats();
}

function renderOverview() {
  const tIso = isoDate(todayDate());
  const todayItems = schedulesCache.filter((s) => s.date === tIso);
  const completed = todayItems.filter((s) => s.status === "Completed").length;
  const open = todayItems.filter((s) => s.status !== "Completed" && s.status !== "Cancelled").length;
  const nowStr = new Date().toTimeString().slice(0, 5);
  const overdue = todayItems.filter((s) => s.status !== "Completed" && s.status !== "Cancelled" && s.endTime.slice(0, 5) < nowStr).length;
  const conflicts = findOverlaps(todayItems);
  const pct = todayItems.length ? Math.round((completed / todayItems.length) * 100) : 0;

  document.getElementById("greetingSub").textContent = `${formatLongDate(todayDate())}. You have ${open} open item(s) and ${completed} completed. Alerts appear automatically as each schedule approaches.`;
  document.getElementById("heroPlanned").textContent = `${todayItems.length} schedule(s)`;
  document.getElementById("heroConflicts").textContent = `${conflicts.length}`;
  document.getElementById("progressPercent").textContent = `${pct}%`;
  document.getElementById("progressFraction").textContent = `${completed} of ${todayItems.length} done`;

  document.getElementById("kpiPlanned").textContent = todayItems.length;
  document.getElementById("kpiPlannedSub").textContent = `${pct}% completed`;
  document.getElementById("kpiOpen").textContent = open;
  document.getElementById("kpiDone").textContent = completed;
  document.getElementById("kpiOverdue").textContent = overdue;
  document.getElementById("kpiOverdueSub").textContent = `${conflicts.length} overlap(s) today`;

  const banner = document.getElementById("overviewOverlapBanner");
  if (conflicts.length > 0) {
    banner.classList.remove("hidden");
    banner.innerHTML = `<div class="overlap-banner-title">Overlapping schedules detected today</div>${conflicts.map((c) => `<div>• ${escapeHtml(c)}</div>`).join("")}`;
  } else {
    banner.classList.add("hidden");
  }

  document.getElementById("overviewTimelineCount").textContent = `${todayItems.length} item(s)`;
  document.getElementById("overviewTimelineList").innerHTML = renderTimelineCards(todayItems, false);

  const upcoming7 = schedulesCache
    .filter((s) => s.date > tIso)
    .slice(0, 5);
  document.getElementById("next7List").innerHTML = upcoming7.length
    ? upcoming7
        .map((s) => {
          const dt = new Date(`${s.date}T00:00:00`);
          const mon = dt.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
          const dayNum = dt.getDate();
          return `
          <div class="next7-item">
            <div class="date-box-badge"><span>${mon}</span><strong>${dayNum}</strong></div>
            <div>
              <div class="next7-title">${escapeHtml(s.title)}</div>
              <div class="muted-xs">${s.startTime.slice(0, 5)} · ${escapeHtml(s.category)}</div>
            </div>
          </div>`;
        })
        .join("")
    : `<div class="muted-xs">No upcoming schedules after today.</div>`;
}

function renderTimelineCards(list, showEffectivePriority) {
  if (!list.length) return `<div class="muted-sm">No schedules for this day.</div>`;
  return list
    .map((s) => {
      const mins = calcDurationMinutes(s.startTime, s.endTime);
      return `
      <div class="timeline-row">
        <div class="time-col"><strong>${s.startTime.slice(0, 5)}</strong><span>${s.endTime.slice(0, 5)}</span></div>
        <div>
          <div class="sched-title-link">${escapeHtml(s.title)}</div>
          <div>
            <span class="pill cat cat-${escapeHtml(s.category)}">${escapeHtml(s.category)}</span>
            <span class="pill prio-${escapeHtml(s.priority)}">${escapeHtml(s.priority)} priority</span>
            <span class="pill status-${escapeHtml(s.status)}">${escapeHtml(s.status)}</span>
            ${showEffectivePriority ? `<span class="pill alert-pill">${s.alertLeadMinutes} min before alert</span>` : ""}
          </div>
          <div class="sched-sub-meta">
            ${s.location ? `<span class="inline-meta">${SVG_ICONS.pin}${escapeHtml(s.location)}</span> · ` : ""}
            <span class="inline-meta">${SVG_ICONS.clock}${mins} min</span>
            ${showEffectivePriority
              ? ` · <span class="inline-meta">${SVG_ICONS.flag}Effective priority: <strong>${escapeHtml(s.effectivePriority)}</strong></span>`
              : ` · <span class="inline-meta">${SVG_ICONS.bell}${s.alertLeadMinutes} min before</span>`}
          </div>
          ${s.notes ? `<div class="sched-notes-line">${escapeHtml(s.notes)}</div>` : ""}
        </div>
        <div class="row-actions">
          <button type="button" class="mini-act-btn" title="Toggle complete" onclick="toggleCompleteById(${s.id})">${SVG_ICONS.checkCycle}</button>
          <button type="button" class="mini-act-btn" title="Edit" onclick="editScheduleById(${s.id})">${SVG_ICONS.edit}</button>
          <button type="button" class="mini-act-btn" title="Delete" onclick="deleteById(${s.id})">${SVG_ICONS.trash}</button>
        </div>
      </div>`;
    })
    .join("");
}

function calcDurationMinutes(start, end) {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  return Math.max(0, eh * 60 + em - (sh * 60 + sm));
}

function renderAllSchedulesTable() {
  document.getElementById("showingCountText").textContent = `Showing ${schedulesCache.length} schedule(s)`;
  document.getElementById("allSchedulesTbody").innerHTML = schedulesCache
    .map((s) => {
      const dt = new Date(`${s.date}T00:00:00`);
      const mDay = dt.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      const wk = dt.toLocaleDateString("en-US", { weekday: "short" });
      return `
      <tr>
        <td><strong>${mDay}</strong><div class="muted-xs">${wk}</div></td>
        <td>${s.startTime.slice(0, 5)} – ${s.endTime.slice(0, 5)}</td>
        <td>
          <strong>${escapeHtml(s.title)}</strong>
          <div class="muted-xs">${s.location ? `${escapeHtml(s.location)} · ` : ""}${escapeHtml(s.notes || "")}</div>
        </td>
        <td><span class="pill cat cat-${escapeHtml(s.category)}">${escapeHtml(s.category)}</span></td>
        <td><span class="pill prio-${escapeHtml(s.priority)}">${escapeHtml(s.priority)}</span></td>
        <td><span class="pill status-${escapeHtml(s.status)}">${escapeHtml(s.status)}</span></td>
        <td class="text-right">
          <button type="button" class="mini-act-btn" title="Toggle complete" onclick="toggleCompleteById(${s.id})">${SVG_ICONS.checkCycle}</button>
          <button type="button" class="mini-act-btn" title="Edit" onclick="editScheduleById(${s.id})">${SVG_ICONS.edit}</button>
          <button type="button" class="mini-act-btn" title="Delete" onclick="deleteById(${s.id})">${SVG_ICONS.trash}</button>
        </td>
      </tr>`;
    })
    .join("");
}

function renderDailyView() {
  const dIso = isoDate(currentDay);
  const dayItems = schedulesCache.filter((s) => s.date === dIso);
  const totalMins = dayItems.reduce((acc, s) => acc + calcDurationMinutes(s.startTime, s.endTime), 0);
  const conflicts = findOverlaps(dayItems);

  document.getElementById("dailyHeading").textContent = formatLongDate(currentDay);
  document.getElementById("dailyStripDate").textContent = formatLongDate(currentDay);
  document.getElementById("dailyStripWeekday").textContent = currentDay.toLocaleDateString("en-US", { weekday: "long" }).toUpperCase();
  document.getElementById("dailyJumpDate").value = dIso;
  document.getElementById("dailySummaryLine").textContent = `${dayItems.length} item(s) · ${Math.floor(totalMins / 60)}h ${totalMins % 60}m planned · ${conflicts.length} overlap(s)`;
  document.getElementById("dailyEntriesCount").textContent = `${dayItems.length} entries`;

  const banner = document.getElementById("dailyOverlapBanner");
  if (conflicts.length > 0) {
    banner.classList.remove("hidden");
    banner.innerHTML = `<div class="overlap-banner-title">Time overlap warning</div>${conflicts.map((c) => `<div>• ${escapeHtml(c)}</div>`).join("")}`;
  } else {
    banner.classList.add("hidden");
  }

  document.getElementById("dailyTimelineList").innerHTML = renderTimelineCards(dayItems, true);
}

function getMondayOfWeek(d) {
  const copy = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const day = copy.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  copy.setDate(copy.getDate() + diff);
  return copy;
}

function renderWeeklyView() {
  const mon = getMondayOfWeek(currentWeekAnchor);
  const sun = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + 6);
  const monIso = isoDate(mon);
  const sunIso = isoDate(sun);
  const weekItems = schedulesCache.filter((s) => s.date >= monIso && s.date <= sunIso);
  const conflicts = findOverlaps(weekItems);
  const todayIso = isoDate(todayDate());

  const rangeLabel = `${mon.toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${formatLongDate(sun)}`;
  document.getElementById("weeklyHeading").textContent = rangeLabel;
  document.getElementById("weeklyStripRange").textContent = rangeLabel;
  document.getElementById("weeklyJumpDate").value = monIso;
  document.getElementById("weeklySummaryLine").textContent = `${weekItems.length} item(s) this week · ${conflicts.length} overlap(s)`;

  const banner = document.getElementById("weeklyOverlapBanner");
  if (conflicts.length > 0) {
    banner.classList.remove("hidden");
    banner.innerHTML = `<div class="overlap-banner-title">Overlaps found this week</div>${conflicts.map((c) => `<div>• ${escapeHtml(c)}</div>`).join("")}`;
  } else {
    banner.classList.add("hidden");
  }

  let html = "";
  for (let i = 0; i < 7; i++) {
    const colDate = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i);
    const colIso = isoDate(colDate);
    const isToday = colIso === todayIso;
    const items = weekItems.filter((s) => s.date === colIso);
    const wkShort = colDate.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();

    html += `
      <div class="week-col ${isToday ? "today-col" : ""}">
        <div class="week-col-head">
          <span>${wkShort} ${isToday ? '<span class="today-chip">TODAY</span>' : ""}</span>
          <span>${colDate.getDate()}</span>
        </div>
        ${
          items.length
            ? items
                .map(
                  (ev) => `
              <div class="week-event-card cat-${escapeHtml(ev.category)}">
                <div>• ${ev.startTime.slice(0, 5)}</div>
                <strong>${escapeHtml(ev.title)}</strong>
              </div>`
                )
                .join("")
            : `<div class="muted-xs" style="text-align:center;margin-top:40px;">— free</div>`
        }
      </div>`;
  }
  document.getElementById("weekColumnsGrid").innerHTML = html;
}

function renderMonthlyView() {
  const year = currentMonthAnchor.getFullYear();
  const month = currentMonthAnchor.getMonth();
  const monthName = currentMonthAnchor.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  document.getElementById("monthlyHeading").textContent = monthName;
  document.getElementById("monthlyStripLabel").textContent = monthName;
  document.getElementById("monthlyJumpPicker").value = `${year}-${String(month + 1).padStart(2, "0")}`;

  const monthPrefix = `${year}-${String(month + 1).padStart(2, "0")}`;
  const monthItems = schedulesCache.filter((s) => s.date.startsWith(monthPrefix));
  document.getElementById("monthlySummaryLine").textContent = `${monthItems.length} item(s) this month`;

  const firstDay = new Date(year, month, 1);
  const startGrid = getMondayOfWeek(firstDay);
  const todayIso = isoDate(todayDate());

  let cellsHtml = "";
  for (let i = 0; i < 35; i++) {
    const cellDate = new Date(startGrid.getFullYear(), startGrid.getMonth(), startGrid.getDate() + i);
    const cellIso = isoDate(cellDate);
    const isToday = cellIso === todayIso;
    const evs = schedulesCache.filter((s) => s.date === cellIso);

    cellsHtml += `
      <div class="month-cell" onclick="openDayFromMonth('${cellIso}')">
        <div class="month-day-num ${isToday ? "today-num" : ""}">${cellDate.getDate()}</div>
        ${evs
          .slice(0, 3)
          .map((e) => `<div class="month-mini-ev cat-${escapeHtml(e.category)}">• ${e.startTime.slice(0, 5)} ${escapeHtml(e.title)}</div>`)
          .join("")}
        ${evs.length > 3 ? `<div class="muted-xs">+${evs.length - 3} more</div>` : ""}
      </div>`;
  }
  document.getElementById("monthCellsGrid").innerHTML = cellsHtml;
}

window.openDayFromMonth = function (dateIso) {
  const [y, m, d] = dateIso.split("-").map(Number);
  currentDay = new Date(y, m - 1, d);
  navigateTo("daily");
};

function updateLiveOverlapCheck() {
  const editId = Number(document.getElementById("editId").value || 0);
  const d = document.getElementById("fDate").value;
  const s = document.getElementById("fStart").value;
  const e = document.getElementById("fEnd").value;
  const st = document.getElementById("fStatus").value;
  const box = document.getElementById("liveOverlapBox");

  if (!d || !s || !e || st === "Cancelled" || s >= e) {
    box.className = "live-check-ok";
    box.textContent = "No overlap found for this time slot.";
    return;
  }

  const clash = schedulesCache.find(
    (item) => item.id !== editId && item.status !== "Cancelled" && item.date === d && s < item.endTime.slice(0, 5) && item.startTime.slice(0, 5) < e
  );

  if (clash) {
    box.className = "live-check-warn";
    box.textContent = `Overlaps with '${clash.title}' (${clash.startTime.slice(0, 5)} – ${clash.endTime.slice(0, 5)}) on ${d}.`;
  } else {
    box.className = "live-check-ok";
    box.textContent = "No overlap found for this time slot.";
  }
}

function renderReschedDayList() {
  const targetDate = document.getElementById("rDate").value || isoDate(currentDay);
  const winStart = document.getElementById("rWinStart").value || "00:00";
  const winEnd = document.getElementById("rWinEnd").value || "23:59";
  const list = schedulesCache.filter((s) => s.date === targetDate);
  const container = document.getElementById("reschedDayList");

  if (!list.length) {
    container.innerHTML = `<div class="muted-xs">No schedules on ${targetDate}.</div>`;
    return;
  }

  container.innerHTML = list
    .map((s) => {
      const st = s.startTime.slice(0, 5);
      const inWin = s.status !== "Completed" && s.status !== "Cancelled" && st >= winStart && st <= winEnd;
      return `<div class="mini-day-row ${inWin ? "in-window" : ""}"><span>${st} – ${s.endTime.slice(0, 5)}</span><span>${escapeHtml(s.title)}</span></div>`;
    })
    .join("");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeJs(str) {
  return String(str || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

// Mobile Drawer Listeners
document.getElementById("mobileMenuBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  if (window.innerWidth > 768) {
    closeMobileSidebar();
    return;
  }
  const sidebar = document.querySelector(".sidebar");
  if (sidebar && sidebar.classList.contains("mobile-open")) {
    closeMobileSidebar();
  } else {
    openMobileSidebar();
  }
});

document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    closeMobileSidebar();
  }
});

// Auth & Profile Event Listeners
document.getElementById("tabLoginBtn").addEventListener("click", () => setAuthMode("login"));
document.getElementById("tabSignupBtn").addEventListener("click", () => setAuthMode("signup"));
document.getElementById("authForm").addEventListener("submit", handleAuthSubmit);

document.querySelectorAll(".provider-btn").forEach((btn) => {
  btn.addEventListener("click", () => handleProviderLogin(btn.dataset.provider));
});

document.getElementById("signOutBtn").addEventListener("click", () => {
  const currentEmail = localStorage.getItem(ACTIVE_EMAIL_KEY) || "";
  localStorage.removeItem(ACTIVE_EMAIL_KEY);
  showLoginScreen(currentEmail);
});

document.getElementById("profileBadgeBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  const pop = document.getElementById("profilePopover");
  const isOpen = !pop.classList.contains("hidden");
  pop.classList.toggle("hidden", isOpen);
  e.currentTarget.setAttribute("aria-expanded", String(!isOpen));
});

document.getElementById("profilePopover").addEventListener("click", (e) => {
  e.stopPropagation();
});

document.addEventListener("click", () => {
  closeProfileMenu();
});

document.getElementById("saveProfileBtn").addEventListener("click", () => {
  const activeEmail = localStorage.getItem(ACTIVE_EMAIL_KEY);
  if (!activeEmail) return;
  const accounts = getAccounts();
  const idx = accounts.findIndex((a) => a.email.toLowerCase() === activeEmail.toLowerCase());
  if (idx < 0) return;

  const nextFirst = document.getElementById("profFirstNameInput").value.trim() || deriveFirstNameFromEmail(activeEmail);
  const nextLast = document.getElementById("profLastNameInput").value.trim();
  const nextNick = resolveNickname(document.getElementById("profNicknameInput").value.trim(), nextFirst, activeEmail);

  accounts[idx].firstName = nextFirst;
  accounts[idx].lastName = nextLast;
  accounts[idx].nickname = nextNick;
  saveAccounts(accounts);

  applyProfileToUI(accounts[idx]);
  updateClock();
  showMsg(`Profile updated. We'll call you ${nextNick}.`, "success");
  closeProfileMenu();
});

document.getElementById("restoreAlertsBtn").addEventListener("click", () => {
  dismissedAlertSet.clear();
  showMsg("Dismissed alerts restored.", "success");
  closeProfileMenu();
  loadSchedulesAndAlerts();
});

// Quick Guide Tutorial Listeners
document.getElementById("guideBtn").addEventListener("click", () => openGuideModal(0));
document.getElementById("closeGuideBtn").addEventListener("click", closeGuideModal);
document.getElementById("guidePrevBtn").addEventListener("click", () => setGuideStep(guideStepIndex - 1));
document.getElementById("guideNextBtn").addEventListener("click", () => {
  if (guideStepIndex >= GUIDE_STEPS.length - 1) closeGuideModal();
  else setGuideStep(guideStepIndex + 1);
});

document.getElementById("guideModal").addEventListener("click", (e) => {
  if (e.target.id === "guideModal") closeGuideModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const modal = document.getElementById("guideModal");
    if (modal && !modal.classList.contains("hidden")) {
      closeGuideModal();
    } else {
      closeMobileSidebar();
    }
  }
});

document.getElementById("nextSidebarTipBtn").addEventListener("click", () => {
  sidebarTipIndex = (sidebarTipIndex + 1) % SIDEBAR_TIPS.length;
  renderSidebarWidget();
});

document.getElementById("themeToggleBtn").addEventListener("click", toggleDarkMode);
document.getElementById("loginThemeToggleBtn").addEventListener("click", toggleDarkMode);

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.page === "add") openAddForm();
    else navigateTo(btn.dataset.page);
  });
});

document.getElementById("topNewBtn").addEventListener("click", () => openAddForm());
document.getElementById("bellBtn").addEventListener("click", () => loadSchedulesAndAlerts());
document.getElementById("globalSearch").addEventListener("input", () => {
  document.getElementById("filterSearch").value = document.getElementById("globalSearch").value;
  loadSchedulesAndAlerts();
});

["filterSearch", "filterCategory", "filterStatus", "filterFromDate", "filterToDate", "filterSortBy", "filterOrder"].forEach((id) => {
  document.getElementById(id).addEventListener("input", loadSchedulesAndAlerts);
  document.getElementById(id).addEventListener("change", loadSchedulesAndAlerts);
});

document.getElementById("applyFilterBtn").addEventListener("click", loadSchedulesAndAlerts);
document.getElementById("clearFilterBtn").addEventListener("click", () => {
  ["filterSearch", "globalSearch", "filterFromDate", "filterToDate"].forEach((id) => (document.getElementById(id).value = ""));
  document.getElementById("filterCategory").value = "ALL";
  document.getElementById("filterStatus").value = "ALL";
  document.getElementById("filterSortBy").value = "date";
  document.getElementById("filterOrder").value = "asc";
  loadSchedulesAndAlerts();
});

document.getElementById("jumpTodayBtn").addEventListener("click", () => {
  currentDay = todayDate();
  navigateTo("daily");
});

document.getElementById("prevDayBtn").addEventListener("click", () => { currentDay.setDate(currentDay.getDate() - 1); renderDailyView(); });
document.getElementById("nextDayBtn").addEventListener("click", () => { currentDay.setDate(currentDay.getDate() + 1); renderDailyView(); });
document.getElementById("dailyTodayBtn").addEventListener("click", () => { currentDay = todayDate(); renderDailyView(); });
document.getElementById("dailyGoBtn").addEventListener("click", () => {
  const v = document.getElementById("dailyJumpDate").value;
  if (v) { const [y, m, d] = v.split("-").map(Number); currentDay = new Date(y, m - 1, d); renderDailyView(); }
});

document.getElementById("prevWeekBtn").addEventListener("click", () => { currentWeekAnchor.setDate(currentWeekAnchor.getDate() - 7); renderWeeklyView(); });
document.getElementById("nextWeekBtn").addEventListener("click", () => { currentWeekAnchor.setDate(currentWeekAnchor.getDate() + 7); renderWeeklyView(); });
document.getElementById("thisWeekBtn").addEventListener("click", () => { currentWeekAnchor = todayDate(); renderWeeklyView(); });
document.getElementById("weeklyGoBtn").addEventListener("click", () => {
  const v = document.getElementById("weeklyJumpDate").value;
  if (v) { const [y, m, d] = v.split("-").map(Number); currentWeekAnchor = new Date(y, m - 1, d); renderWeeklyView(); }
});

document.getElementById("prevMonthBtn").addEventListener("click", () => { currentMonthAnchor = new Date(currentMonthAnchor.getFullYear(), currentMonthAnchor.getMonth() - 1, 1); renderMonthlyView(); });
document.getElementById("nextMonthBtn").addEventListener("click", () => { currentMonthAnchor = new Date(currentMonthAnchor.getFullYear(), currentMonthAnchor.getMonth() + 1, 1); renderMonthlyView(); });
document.getElementById("thisMonthBtn").addEventListener("click", () => { const t = todayDate(); currentMonthAnchor = new Date(t.getFullYear(), t.getMonth(), 1); renderMonthlyView(); });
document.getElementById("monthlyGoBtn").addEventListener("click", () => {
  const v = document.getElementById("monthlyJumpPicker").value;
  if (v) { const [y, m] = v.split("-").map(Number); currentMonthAnchor = new Date(y, m - 1, 1); renderMonthlyView(); }
});

["fDate", "fStart", "fEnd", "fStatus"].forEach((id) => {
  document.getElementById(id).addEventListener("input", updateLiveOverlapCheck);
  document.getElementById(id).addEventListener("change", updateLiveOverlapCheck);
});

document.getElementById("cancelFormBtn").addEventListener("click", () => navigateTo("all"));

document.getElementById("schedForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearMsg();
  const editId = document.getElementById("editId").value;
  const payload = {
    title: document.getElementById("fTitle").value,
    category: document.getElementById("fCategory").value,
    date: document.getElementById("fDate").value,
    startTime: document.getElementById("fStart").value,
    endTime: document.getElementById("fEnd").value,
    priority: document.getElementById("fPriority").value,
    status: document.getElementById("fStatus").value,
    location: document.getElementById("fLocation").value,
    notes: document.getElementById("fNotes").value
  };

  const result = await saveSchedulePayload(editId, payload);
  if (!result.ok) {
    showMsg(result.error || "Could not save schedule.", "error");
    return;
  }
  showMsg(result.message, "success");
  await loadSchedulesAndAlerts();
  navigateTo("all");
});

document.querySelectorAll(".chip-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById("rShift").value = btn.dataset.mins;
  });
});

document.getElementById("dirLaterBtn").addEventListener("click", () => {
  shiftDirection = "later";
  document.getElementById("dirLaterBtn").classList.add("active");
  document.getElementById("dirEarlierBtn").classList.remove("active");
});

document.getElementById("dirEarlierBtn").addEventListener("click", () => {
  shiftDirection = "earlier";
  document.getElementById("dirEarlierBtn").classList.add("active");
  document.getElementById("dirLaterBtn").classList.remove("active");
});

["rDate", "rWinStart", "rWinEnd"].forEach((id) => {
  document.getElementById(id).addEventListener("change", renderReschedDayList);
});

document.getElementById("reschedForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearMsg();
  const payload = {
    date: document.getElementById("rDate").value,
    windowStart: document.getElementById("rWinStart").value,
    windowEnd: document.getElementById("rWinEnd").value,
    shiftMinutes: Number(document.getElementById("rShift").value),
    direction: shiftDirection,
    reason: document.getElementById("rReason").value,
    override: String(document.getElementById("rOverride").checked)
  };

  if (backendAvailable) {
    try {
      const res = await fetch(API_RESCHEDULE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        showMsg(data.error || "Reschedule failed.", "error");
        return;
      }
      showMsg(data.message || "Schedules shifted.", "success");
      await loadSchedulesAndAlerts();
      navigateTo("daily");
      return;
    } catch {
      backendAvailable = false;
    }
  }

  const all = readLocalStore();
  const delta = (payload.direction === "earlier" ? -1 : 1) * Math.abs(Number(payload.shiftMinutes) || 0);
  let movedCount = 0;

  const updated = all.map((s) => {
    const st = s.startTime.slice(0, 5);
    const inWin =
      s.date === payload.date &&
      s.status !== "Completed" &&
      s.status !== "Cancelled" &&
      st >= payload.windowStart &&
      st <= payload.windowEnd;
    if (!inWin) return s;
    movedCount++;
    return enrichSchedule({
      ...s,
      startTime: addMinutesToTimeStr(s.startTime, delta),
      endTime: addMinutesToTimeStr(s.endTime, delta),
      notes: s.notes ? `${s.notes} [Rescheduled: ${payload.reason}]` : `[Rescheduled: ${payload.reason}]`
    });
  });

  if (payload.override !== "true") {
    const dayActive = updated.filter((s) => s.date === payload.date);
    const clashes = findOverlaps(dayActive);
    if (clashes.length > 0) {
      showMsg(`Shift blocked due to overlap: ${clashes[0]}`, "error");
      return;
    }
  }

  writeLocalStore(updated);
  showMsg(`Shifted ${movedCount} schedule(s) (${payload.reason}).`, "success");
  await loadSchedulesAndAlerts();
  navigateTo("daily");
});

initTheme();
closeMobileSidebar();
renderSidebarWidget();
if (initSessionOrLogin()) {
  loadSchedulesAndAlerts();
}
updateClock();
setInterval(updateClock, 30000);
setInterval(loadSchedulesAndAlerts, 30000);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((err) => {
      console.error("Service worker registration failed:", err);
    });
  });
}