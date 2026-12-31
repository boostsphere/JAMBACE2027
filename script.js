
"use strict";

/* =========================================
   JAMB ACE 2027
   Complete study tracker + backup system
========================================= */

const STORAGE_KEY = "jambAce2027Data";
const BACKUP_VERSION = 1;

const SUBJECTS = {
  English: {
    name: "Use of English",
    icon: "fa-language",
    color: "#4263eb",
    background: "#edf1ff",
    description: "Grammar, comprehension, vocabulary and oral English."
  },
  Mathematics: {
    name: "Mathematics",
    icon: "fa-calculator",
    color: "#13a879",
    background: "#e8faf3",
    description: "Algebra, geometry, statistics and calculations."
  },
  Physics: {
    name: "Physics",
    icon: "fa-atom",
    color: "#8254d8",
    background: "#f2ecff",
    description: "Mechanics, electricity, waves and modern physics."
  },
  Chemistry: {
    name: "Chemistry",
    icon: "fa-flask",
    color: "#ed963c",
    background: "#fff3e6",
    description: "Atomic structure, reactions, organic and physical chemistry."
  }
};

/* =========================================
   STARTER TOPICS
========================================= */

const STARTER_TOPICS = [
  ["English", "Comprehension"],
  ["English", "Lexis and Structure"],
  ["English", "Sentence Interpretation"],
  ["English", "Antonyms and Synonyms"],
  ["English", "Oral English"],
  ["English", "Registers"],
  ["English", "Idioms and Expressions"],
  ["English", "Parts of Speech"],
  ["English", "Concord"],
  ["English", "Punctuation"],
  ["English", "Tenses"],
  ["English", "Question Tags"],

  ["Mathematics", "Number Bases"],
  ["Mathematics", "Fractions and Decimals"],
  ["Mathematics", "Indices and Logarithms"],
  ["Mathematics", "Sets"],
  ["Mathematics", "Algebraic Expressions"],
  ["Mathematics", "Linear Equations"],
  ["Mathematics", "Quadratic Equations"],
  ["Mathematics", "Simultaneous Equations"],
  ["Mathematics", "Sequences and Series"],
  ["Mathematics", "Geometry"],
  ["Mathematics", "Trigonometry"],
  ["Mathematics", "Statistics"],
  ["Mathematics", "Probability"],

  ["Physics", "Measurement and Units"],
  ["Physics", "Scalars and Vectors"],
  ["Physics", "Motion"],
  ["Physics", "Force"],
  ["Physics", "Work, Energy and Power"],
  ["Physics", "Simple Machines"],
  ["Physics", "Heat and Temperature"],
  ["Physics", "Waves"],
  ["Physics", "Sound"],
  ["Physics", "Light"],
  ["Physics", "Electricity"],
  ["Physics", "Magnetism"],
  ["Physics", "Electromagnetic Induction"],
  ["Physics", "Modern Physics"],

  ["Chemistry", "Matter and Its Properties"],
  ["Chemistry", "Atomic Structure"],
  ["Chemistry", "Periodic Table"],
  ["Chemistry", "Chemical Bonding"],
  ["Chemistry", "Chemical Equations"],
  ["Chemistry", "Mole Concept"],
  ["Chemistry", "Acids, Bases and Salts"],
  ["Chemistry", "Oxidation and Reduction"],
  ["Chemistry", "Rates of Reaction"],
  ["Chemistry", "Chemical Equilibrium"],
  ["Chemistry", "Organic Chemistry"],
  ["Chemistry", "Electrolysis"],
  ["Chemistry", "Gas Laws"]
];

/* =========================================
   DATA MANAGEMENT
========================================= */

function createInitialData() {
  return {
    topics: STARTER_TOPICS.map((item, index) => ({
      id: index + 1,
      subject: item[0],
      name: item[1],
      status: "Not Started",
      revision: false
    })),
    studySessions: [],
    tests: [],
    nextTopicId: STARTER_TOPICS.length + 1
  };
}

function normalizeData(parsed) {
  if (
    !parsed ||
    typeof parsed !== "object" ||
    !Array.isArray(parsed.topics) ||
    !Array.isArray(parsed.studySessions) ||
    !Array.isArray(parsed.tests)
  ) {
    throw new Error("Invalid study data format.");
  }

  const validStatuses = [
    "Not Started",
    "In Progress",
    "Completed"
  ];

  const topics = parsed.topics.map(topic => {
    if (
      !topic ||
      !Number.isFinite(Number(topic.id)) ||
      !SUBJECTS[topic.subject] ||
      typeof topic.name !== "string" ||
      !validStatuses.includes(topic.status)
    ) {
      throw new Error("The backup contains an invalid topic.");
    }

    return {
      id: Number(topic.id),
      subject: topic.subject,
      name: topic.name,
      status: topic.status,
      revision: topic.revision === true
    };
  });

  const studySessions = parsed.studySessions.map(session => {
    if (
      !session ||
      !Number.isFinite(Number(session.id)) ||
      !SUBJECTS[session.subject] ||
      typeof session.topic !== "string" ||
      !Number.isInteger(Number(session.duration)) ||
      Number(session.duration) < 1 ||
      typeof session.date !== "string"
    ) {
      throw new Error("The backup contains an invalid study record.");
    }

    return {
      id: Number(session.id),
      subject: session.subject,
      topic: session.topic,
      duration: Number(session.duration),
      notes: String(session.notes || ""),
      date: session.date
    };
  });

  const tests = parsed.tests.map(test => {
    if (
      !test ||
      !Number.isFinite(Number(test.id)) ||
      !SUBJECTS[test.subject] ||
      typeof test.name !== "string" ||
      !Number.isFinite(Number(test.score)) ||
      !Number.isFinite(Number(test.total)) ||
      Number(test.total) <= 0 ||
      Number(test.score) < 0 ||
      Number(test.score) > Number(test.total) ||
      typeof test.date !== "string"
    ) {
      throw new Error("The backup contains an invalid test record.");
    }

    return {
      id: Number(test.id),
      subject: test.subject,
      name: test.name,
      score: Number(test.score),
      total: Number(test.total),
      percentage: Math.round(
        (Number(test.score) / Number(test.total)) * 100
      ),
      date: test.date
    };
  });

  const highestTopicId = topics.reduce(
    (highest, topic) => Math.max(highest, topic.id),
    0
  );

  return {
    topics,
    studySessions,
    tests,
    nextTopicId: Math.max(
      Number(parsed.nextTopicId) || 1,
      highestTopicId + 1
    )
  };
}

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return createInitialData();
    }

    return normalizeData(JSON.parse(saved));
  } catch (error) {
    console.error("Unable to load saved data:", error);
    alert(
      "Saved data could not be loaded. Please avoid clearing browser data and use a backup if available."
    );
    return createInitialData();
  }
}

let appData = loadData();
let progressChart = null;

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    return true;
  } catch (error) {
    console.error("Unable to save data:", error);
    alert(
      "Your browser could not save the changes. Export a backup and check available storage."
    );
    return false;
  }
}

/* =========================================
   BACKUP AND RESTORE
========================================= */

function exportBackup() {
  try {
    const backup = {
      app: "JAMB ACE 2027",
      version: BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      data: appData
    };

    const blob = new Blob(
      [JSON.stringify(backup, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    const date = new Date().toISOString().slice(0, 10);

    link.href = url;
    link.download = `JAMB-ACE-2027-Backup-${date}.json`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    alert("Your JAMB ACE backup has been downloaded successfully.");
  } catch (error) {
    console.error("Backup export failed:", error);
    alert("Unable to export your backup.");
  }
}

function importBackup(file) {
  if (!file) return;

  const reader = new FileReader();

  reader.onload = event => {
    try {
      const backup = JSON.parse(event.target.result);

      if (
        !backup ||
        backup.app !== "JAMB ACE 2027" ||
        backup.version !== BACKUP_VERSION ||
        !backup.data
      ) {
        throw new Error("This is not a valid JAMB ACE backup.");
      }

      const restoredData = normalizeData(backup.data);

      const confirmed = confirm(
        "Restore this backup? Your current study records will be replaced by the records in this backup. Export your current records first if you want to keep them."
      );

      if (!confirmed) return;

      const previousData = appData;

      appData = restoredData;

      if (!saveData()) {
        appData = previousData;
        return;
      }

      refreshApp();

      alert("Your JAMB ACE records have been restored successfully!");
    } catch (error) {
      console.error("Backup import failed:", error);
      alert(
        "Backup restoration failed: " + error.message
      );
    }
  };

  reader.onerror = () => {
    alert("Unable to read the selected backup file.");
  };

  reader.readAsText(file);
}

function setupBackupControls() {
  const exportButton = getElement("exportBackup");
  const importButton = getElement("importBackup");
  const fileInput = getElement("backupFile");

  exportButton?.addEventListener("click", exportBackup);

  importButton?.addEventListener("click", () => {
    fileInput?.click();
  });

  fileInput?.addEventListener("change", () => {
    const file = fileInput.files?.[0];

    if (file) {
      importBackup(file);
    }

    fileInput.value = "";
  });
}

/* =========================================
   GENERAL HELPERS
========================================= */

function getElement(id) {
  return document.getElementById(id);
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function formatDate(dateValue) {
  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return date.toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function getPercentage(completed, total) {
  return total === 0 ? 0 : Math.round((completed / total) * 100);
}

function showEmpty(container, message, icon = "fa-folder-open") {
  if (!container) return;

  container.innerHTML = `
    <div class="empty-state">
      <i class="fa-solid ${icon}"></i>
      ${escapeHTML(message)}
    </div>
  `;
}

/* =========================================
   DATE
========================================= */

function displayDate() {
  const dateElement = getElement("currentDate");

  if (!dateElement) return;

  dateElement.textContent = new Date().toLocaleDateString("en-NG", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

/* =========================================
   NAVIGATION
========================================= */

function navigateTo(sectionId) {
  const target = getElement(sectionId);

  if (!target || !target.classList.contains("page-section")) {
    return;
  }

  document.querySelectorAll(".page-section").forEach(section => {
    section.classList.remove("active");
  });

  target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.section === sectionId
    );
  });

  const activeLink = document.querySelector(
    `.nav-link[data-section="${sectionId}"]`
  );

  const pageTitle = getElement("pageTitle");

  if (pageTitle) {
    pageTitle.textContent = activeLink
      ? activeLink.querySelector("span").textContent
      : "Dashboard";
  }

  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setupNavigation() {
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      navigateTo(link.dataset.section);
    });
  });

  document.querySelectorAll(
    'a[href="#topics"], a[href="#study-log"]'
  ).forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      navigateTo(link.getAttribute("href").substring(1));
    });
  });

  getElement("menuButton")?.addEventListener("click", openSidebar);
  getElement("sidebarClose")?.addEventListener("click", closeSidebar);
  getElement("sidebarOverlay")?.addEventListener("click", closeSidebar);
}

function openSidebar() {
  getElement("sidebar")?.classList.add("open");
  getElement("sidebarOverlay")?.classList.add("show");
}

function closeSidebar() {
  getElement("sidebar")?.classList.remove("open");
  getElement("sidebarOverlay")?.classList.remove("show");
}

/* =========================================
   TOPIC STATISTICS
========================================= */

function getCompletedTopics() {
  return appData.topics.filter(topic =>
    topic.status === "Completed"
  ).length;
}

function getSubjectTopics(subject) {
  return appData.topics.filter(topic =>
    topic.subject === subject
  );
}

function getSubjectCompletion(subject) {
  const topics = getSubjectTopics(subject);

  return getPercentage(
    topics.filter(topic => topic.status === "Completed").length,
    topics.length
  );
}

/* =========================================
   DASHBOARD STATISTICS
========================================= */

function renderStatistics() {
  const total = appData.topics.length;
  const completed = getCompletedTopics();
  const sessions = appData.studySessions.length;

  const average = appData.tests.length
    ? Math.round(
        appData.tests.reduce((sum, test) =>
          sum + test.percentage, 0
        ) / appData.tests.length
      )
    : 0;

  if (getElement("totalTopics")) {
    getElement("totalTopics").textContent = total;
  }

  if (getElement("completedTopics")) {
    getElement("completedTopics").textContent = completed;
  }

  if (getElement("totalSessions")) {
    getElement("totalSessions").textContent = sessions;
  }

  if (getElement("averageScore")) {
    getElement("averageScore").textContent = `${average}%`;
  }
}

/* =========================================
   SUBJECT PROGRESS
========================================= */

function renderSubjectProgress() {
  const container = getElement("subjectProgressList");

  if (!container) return;

  container.innerHTML = Object.entries(SUBJECTS).map(([key, subject]) => {
    const topics = getSubjectTopics(key);

    const completed = topics.filter(topic =>
      topic.status === "Completed"
    ).length;

    const percentage = getPercentage(completed, topics.length);

    return `
      <div class="subject-progress-item">
        <div class="progress-info">
          <span>${escapeHTML(subject.name)}</span>
          <span>${percentage}%</span>
        </div>

        <div class="progress-track">
          <div
            class="progress-fill"
            style="width:${percentage}%;background:${subject.color}"
          ></div>
        </div>
      </div>
    `;
  }).join("");
}

/* =========================================
   DASHBOARD CHART
========================================= */

function renderProgressChart() {
  const canvas = getElement("progressChart");

  if (!canvas || typeof Chart === "undefined") {
    return;
  }

  const completed = getCompletedTopics();
  const remaining = Math.max(appData.topics.length - completed, 0);

  if (progressChart) {
    progressChart.destroy();
  }

  progressChart = new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: ["Completed", "Remaining"],
      datasets: [{
        data: [completed, remaining],
        backgroundColor: ["#4263eb", "#e9edf5"],
        borderWidth: 0,
        hoverOffset: 5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "74%",
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            usePointStyle: true,
            padding: 18,
            font: {
              family: "DM Sans",
              size: 10
            }
          }
        }
      }
    }
  });
}

/* =========================================
   SUBJECT CARDS
========================================= */

function renderSubjectCards() {
  const container = getElement("subjectCards");

  if (!container) return;

  container.innerHTML = Object.entries(SUBJECTS).map(([key, subject]) => {
    const topics = getSubjectTopics(key);

    const completed = topics.filter(topic =>
      topic.status === "Completed"
    ).length;

    const percentage = getPercentage(completed, topics.length);

    return `
      <article class="subject-card">
        <div class="subject-card-top">
          <span
            class="subject-card-icon"
            style="color:${subject.color};background:${subject.background}"
          >
            <i class="fa-solid ${subject.icon}"></i>
          </span>

          <span class="status-badge ${
            percentage === 100 ? "completed" : "in-progress"
          }">${percentage}% completed</span>
        </div>

        <h3>${escapeHTML(subject.name)}</h3>
        <p>${escapeHTML(subject.description)}</p>

        <div class="progress-track">
          <div
            class="progress-fill"
            style="width:${percentage}%;background:${subject.color}"
          ></div>
        </div>

        <div class="subject-card-bottom">
          <span>${completed} of ${topics.length} topics</span>
          <strong>${percentage}%</strong>
        </div>
      </article>
    `;
  }).join("");
}

/* =========================================
   TOPIC TRACKER
========================================= */

function renderTopics() {
  const container = getElement("topicList");

  if (!container) return;

  const subjectFilter =
    getElement("topicSubjectFilter")?.value || "All";

  const statusFilter =
    getElement("topicStatusFilter")?.value || "All";

  const filteredTopics = appData.topics.filter(topic => {
    const subjectMatches =
      subjectFilter === "All" || topic.subject === subjectFilter;

    const statusMatches =
      statusFilter === "All" || topic.status === statusFilter;

    return subjectMatches && statusMatches;
  });

  if (!filteredTopics.length) {
    showEmpty(container, "No topics match your selected filters.");
    return;
  }

  container.innerHTML = filteredTopics.map(topic => {
    const subject = SUBJECTS[topic.subject];

    const statusClass = topic.status
      .toLowerCase()
      .replace(/\s+/g, "-");

    return `
      <div class="topic-item">
        <div>
          <h4>${escapeHTML(topic.name)}</h4>
          <p>${escapeHTML(subject?.name || topic.subject)}</p>

          <span class="status-badge ${statusClass}">
            ${escapeHTML(topic.status)}
          </span>
        </div>

        <select
          aria-label="Change status for ${escapeHTML(topic.name)}"
          data-topic-id="${topic.id}"
        >
          <option value="Not Started" ${
            topic.status === "Not Started" ? "selected" : ""
          }>Not Started</option>

          <option value="In Progress" ${
            topic.status === "In Progress" ? "selected" : ""
          }>In Progress</option>

          <option value="Completed" ${
            topic.status === "Completed" ? "selected" : ""
          }>Completed</option>
        </select>
      </div>
    `;
  }).join("");

  container.querySelectorAll("[data-topic-id]").forEach(select => {
    select.addEventListener("change", () => {
      updateTopicStatus(
        Number(select.dataset.topicId),
        select.value
      );
    });
  });
}

function updateTopicStatus(topicId, newStatus) {
  const validStatuses = [
    "Not Started",
    "In Progress",
    "Completed"
  ];

  if (!validStatuses.includes(newStatus)) return;

  const topic = appData.topics.find(item => item.id === topicId);

  if (!topic) return;

  topic.status = newStatus;

  if (saveData()) {
    refreshApp();
  }
}

/* =========================================
   STUDY SESSION FORM
========================================= */

function setupStudyForm() {
  const form = getElement("studyForm");

  if (!form) return;

  form.addEventListener("submit", event => {
    event.preventDefault();

    const subject = getElement("studySubject").value;
    const topic = getElement("studyTopic").value.trim();
    const duration = Number(getElement("studyDuration").value);
    const notes = getElement("studyNotes").value.trim();

    if (
      !SUBJECTS[subject] ||
      !topic ||
      !Number.isInteger(duration) ||
      duration < 1
    ) {
      alert("Please enter valid study session details.");
      return;
    }

    appData.studySessions.unshift({
      id: Date.now(),
      subject,
      topic,
      duration,
      notes,
      date: new Date().toISOString()
    });

    if (!saveData()) return;

    form.reset();
    refreshApp();

    alert("Your study session has been saved successfully!");
  });
}

/* =========================================
   STUDY HISTORY
========================================= */

function renderStudyHistory() {
  const container = getElement("studyHistory");

  if (!container) return;

  if (!appData.studySessions.length) {
    showEmpty(
      container,
      "Your study records will appear here.",
      "fa-clock"
    );
    return;
  }

  container.innerHTML = appData.studySessions.map(session => `
    <div class="history-item">
      <div>
        <h4>${escapeHTML(session.topic)}</h4>

        <p>
          ${escapeHTML(
            SUBJECTS[session.subject]?.name || session.subject
          )}
          · ${formatDate(session.date)}
        </p>

        ${session.notes
          ? `<p>${escapeHTML(session.notes)}</p>`
          : ""}
      </div>

      <span class="record-value">${session.duration} min</span>
    </div>
  `).join("");
}

/* =========================================
   RECENT ACTIVITY
========================================= */

function renderRecentActivity() {
  const container = getElement("recentActivity");

  if (!container) return;

  const sessions = appData.studySessions.slice(0, 5);

  if (!sessions.length) {
    showEmpty(
      container,
      "Start studying and your recent activity will appear here.",
      "fa-calendar-check"
    );
    return;
  }

  container.innerHTML = sessions.map(session => `
    <div class="activity-item">
      <div>
        <h4>${escapeHTML(session.topic)}</h4>

        <p>
          ${escapeHTML(
            SUBJECTS[session.subject]?.name || session.subject
          )}
          · ${formatDate(session.date)}
        </p>
      </div>

      <span class="record-value">${session.duration} min</span>
    </div>
  `).join("");
}

/* =========================================
   MOCK TEST FORM
========================================= */

function setupTestForm() {
  const form = getElement("testForm");

  if (!form) return;

  form.addEventListener("submit", event => {
    event.preventDefault();

    const subject = getElement("testSubject").value;
    const name = getElement("testName").value.trim();
    const score = Number(getElement("testScore").value);
    const total = Number(getElement("testTotal").value);

    if (
      !SUBJECTS[subject] ||
      !name ||
      !Number.isFinite(score) ||
      !Number.isFinite(total) ||
      total <= 0 ||
      score < 0 ||
      score > total
    ) {
      alert(
        "Enter a valid test score. Your score cannot exceed the total marks."
      );
      return;
    }

    const percentage = Math.round((score / total) * 100);

    appData.tests.unshift({
      id: Date.now(),
      subject,
      name,
      score,
      total,
      percentage,
      date: new Date().toISOString()
    });

    if (!saveData()) return;

    form.reset();
    refreshApp();

    alert(`Test result saved! You scored ${percentage}%.`);
  });
}

/* =========================================
   MOCK TEST HISTORY
========================================= */

function renderTestHistory() {
  const container = getElement("testHistory");

  if (!container) return;

  if (!appData.tests.length) {
    showEmpty(
      container,
      "Your mock test results will appear here.",
      "fa-file-circle-check"
    );
    return;
  }

  container.innerHTML = appData.tests.map(test => `
    <div class="history-item">
      <div>
        <h4>${escapeHTML(test.name)}</h4>

        <p>
          ${escapeHTML(
            SUBJECTS[test.subject]?.name || test.subject
          )}
          · ${formatDate(test.date)}
        </p>

        <p>${test.score} out of ${test.total}</p>
      </div>

      <span class="record-value">${test.percentage}%</span>
    </div>
  `).join("");
}

/* =========================================
   REVISION CENTRE
========================================= */

function renderRevision() {
  const container = getElement("revisionList");

  if (!container) return;

  const topics = appData.topics.filter(topic =>
    topic.status !== "Completed" || topic.revision === true
  );

  if (!topics.length) {
    showEmpty(
      container,
      "Excellent! All your topics are completed. Keep revising regularly.",
      "fa-trophy"
    );
    return;
  }

  container.innerHTML = topics.map(topic => `
    <div class="revision-item">
      <div>
        <h4>${escapeHTML(topic.name)}</h4>

        <p>
          ${escapeHTML(
            SUBJECTS[topic.subject]?.name || topic.subject
          )}
          · ${escapeHTML(topic.status)}
        </p>
      </div>

      <button
        type="button"
        class="revision-toggle"
        data-revision-id="${topic.id}"
      >
        ${topic.revision ? "Remove revision" : "Mark for revision"}
      </button>
    </div>
  `).join("");

  container.querySelectorAll("[data-revision-id]").forEach(button => {
    button.addEventListener("click", () => {
      const topic = appData.topics.find(item =>
        item.id === Number(button.dataset.revisionId)
      );

      if (!topic) return;

      topic.revision = !topic.revision;

      if (saveData()) {
        refreshApp();
      }
    });
  });
}

/* =========================================
   FILTER EVENTS
========================================= */

function setupFilters() {
  getElement("topicSubjectFilter")?.addEventListener(
    "change",
    renderTopics
  );

  getElement("topicStatusFilter")?.addEventListener(
    "change",
    renderTopics
  );
}

/* =========================================
   REFRESH EVERYTHING
========================================= */

function refreshApp() {
  renderStatistics();
  renderSubjectProgress();
  renderProgressChart();
  renderSubjectCards();
  renderTopics();
  renderStudyHistory();
  renderRecentActivity();
  renderTestHistory();
  renderRevision();
}

/* =========================================
   START APPLICATION
========================================= */

function initializeApp() {
  displayDate();
  setupNavigation();
  setupStudyForm();
  setupTestForm();
  setupFilters();
  setupBackupControls();

  refreshApp();
}

document.addEventListener("DOMContentLoaded", initializeApp);
