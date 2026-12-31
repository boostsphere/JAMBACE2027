
/* =========================================
   JAMB ACE 2027 - STUDY TRACKER
========================================= */

const subjects = [
    {
        name: "English",
        fullName: "Use of English",
        description: "Grammar, comprehension, vocabulary and oral English."
    },
    {
        name: "Mathematics",
        fullName: "Mathematics",
        description: "Algebra, geometry, statistics and calculations."
    },
    {
        name: "Physics",
        fullName: "Physics",
        description: "Mechanics, heat, waves, electricity and modern physics."
    },
    {
        name: "Chemistry",
        fullName: "Chemistry",
        description: "Atomic structure, bonding, reactions and organic chemistry."
    }
];

/* INITIAL TOPICS */

const initialTopics = [
    // ENGLISH
    { id: 1, subject: "English", name: "Parts of Speech", status: "Not Started" },
    { id: 2, subject: "English", name: "Nouns and Pronouns", status: "Not Started" },
    { id: 3, subject: "English", name: "Verbs and Tenses", status: "Not Started" },
    { id: 4, subject: "English", name: "Concord", status: "Not Started" },
    { id: 5, subject: "English", name: "Sentence Structure", status: "Not Started" },
    { id: 6, subject: "English", name: "Comprehension", status: "Not Started" },
    { id: 7, subject: "English", name: "Summary", status: "Not Started" },
    { id: 8, subject: "English", name: "Vocabulary Development", status: "Not Started" },
    { id: 9, subject: "English", name: "Oral English", status: "Not Started" },
    { id: 10, subject: "English", name: "Figures of Speech", status: "Not Started" },

    // MATHEMATICS
    { id: 11, subject: "Mathematics", name: "Number Systems", status: "Not Started" },
    { id: 12, subject: "Mathematics", name: "Fractions, Decimals and Percentages", status: "Not Started" },
    { id: 13, subject: "Mathematics", name: "Indices and Logarithms", status: "Not Started" },
    { id: 14, subject: "Mathematics", name: "Sets", status: "Not Started" },
    { id: 15, subject: "Mathematics", name: "Algebraic Expressions", status: "Not Started" },
    { id: 16, subject: "Mathematics", name: "Equations and Inequalities", status: "Not Started" },
    { id: 17, subject: "Mathematics", name: "Quadratic Equations", status: "Not Started" },
    { id: 18, subject: "Mathematics", name: "Sequences and Series", status: "Not Started" },
    { id: 19, subject: "Mathematics", name: "Geometry", status: "Not Started" },
    { id: 20, subject: "Mathematics", name: "Trigonometry", status: "Not Started" },
    { id: 21, subject: "Mathematics", name: "Statistics", status: "Not Started" },
    { id: 22, subject: "Mathematics", name: "Probability", status: "Not Started" },

    // PHYSICS
    { id: 23, subject: "Physics", name: "Measurements and Units", status: "Not Started" },
    { id: 24, subject: "Physics", name: "Motion", status: "Not Started" },
    { id: 25, subject: "Physics", name: "Scalars and Vectors", status: "Not Started" },
    { id: 26, subject: "Physics", name: "Force and Equilibrium", status: "Not Started" },
    { id: 27, subject: "Physics", name: "Work, Energy and Power", status: "Not Started" },
    { id: 28, subject: "Physics", name: "Heat and Temperature", status: "Not Started" },
    { id: 29, subject: "Physics", name: "Waves", status: "Not Started" },
    { id: 30, subject: "Physics", name: "Sound", status: "Not Started" },
    { id: 31, subject: "Physics", name: "Light and Optics", status: "Not Started" },
    { id: 32, subject: "Physics", name: "Electricity", status: "Not Started" },
    { id: 33, subject: "Physics", name: "Magnetism", status: "Not Started" },
    { id: 34, subject: "Physics", name: "Modern Physics", status: "Not Started" },

    // CHEMISTRY
    { id: 35, subject: "Chemistry", name: "Separation of Mixtures", status: "Not Started" },
    { id: 36, subject: "Chemistry", name: "Atomic Structure", status: "Not Started" },
    { id: 37, subject: "Chemistry", name: "Periodic Table", status: "Not Started" },
    { id: 38, subject: "Chemistry", name: "Chemical Bonding", status: "Not Started" },
    { id: 39, subject: "Chemistry", name: "Mole Concept", status: "Not Started" },
    { id: 40, subject: "Chemistry", name: "Chemical Reactions", status: "Not Started" },
    { id: 41, subject: "Chemistry", name: "Acids, Bases and Salts", status: "Not Started" },
    { id: 42, subject: "Chemistry", name: "Oxidation and Reduction", status: "Not Started" },
    { id: 43, subject: "Chemistry", name: "Chemical Equilibrium", status: "Not Started" },
    { id: 44, subject: "Chemistry", name: "Organic Chemistry", status: "Not Started" },
    { id: 45, subject: "Chemistry", name: "Electrochemistry", status: "Not Started" }
];

/* SAVE AND LOAD DATA */

function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        console.error("Could not load saved data:", error);
        return fallback;
    }
}

let topics = loadData("jambAceTopics", initialTopics);
let studyRecords = loadData("jambAceStudyRecords", []);
let testRecords = loadData("jambAceTestRecords", []);

function saveAll() {
    localStorage.setItem("jambAceTopics", JSON.stringify(topics));
    localStorage.setItem("jambAceStudyRecords", JSON.stringify(studyRecords));
    localStorage.setItem("jambAceTestRecords", JSON.stringify(testRecords));
}

/* DATE */

const dateElement = document.getElementById("currentDate");

if (dateElement) {
    dateElement.textContent = new Date().toLocaleDateString("en-NG", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

/* NAVIGATION */

const navLinks = document.querySelectorAll(".nav-link");
const pageSections = document.querySelectorAll(".page-section");
const pageTitle = document.getElementById("pageTitle");
const sidebar = document.getElementById("sidebar");

function navigateTo(sectionName) {
    pageSections.forEach(section => {
        section.classList.toggle("active", section.id === sectionName);
    });

    navLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.section === sectionName
        );
    });

    const selectedLink = document.querySelector(
        `.nav-link[data-section="${sectionName}"]`
    );

    if (pageTitle) {
        pageTitle.textContent = selectedLink
            ? selectedLink.textContent.trim()
            : "Dashboard";
    }

    if (sidebar) sidebar.classList.remove("open");

    renderPage(sectionName);
}

navLinks.forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        const sectionName = link.dataset.section;

        history.replaceState(null, "", "#" + sectionName);
        navigateTo(sectionName);
    });
});

document.getElementById("menuButton")?.addEventListener("click", () => {
    sidebar.classList.toggle("open");
});

/* PROGRESS CALCULATIONS */

function getSubjectTopics(subject) {
    return topics.filter(topic => topic.subject === subject);
}

function getCompletedTopics(subject) {
    return getSubjectTopics(subject).filter(
        topic => topic.status === "Completed"
    ).length;
}

function getSubjectPercentage(subject) {
    const subjectTopics = getSubjectTopics(subject);

    if (subjectTopics.length === 0) return 0;

    return Math.round(
        getCompletedTopics(subject) / subjectTopics.length * 100
    );
}

function getOverallPercentage() {
    if (topics.length === 0) return 0;

    const completed = topics.filter(
        topic => topic.status === "Completed"
    ).length;

    return Math.round(completed / topics.length * 100);
}

function getAverageScore() {
    if (testRecords.length === 0) return 0;

    const total = testRecords.reduce(
        (sum, test) => sum + test.percentage,
        0
    );

    return Math.round(total / testRecords.length);
}

/* DASHBOARD */

function renderDashboard() {
    document.getElementById("totalTopics").textContent = topics.length;

    document.getElementById("completedTopics").textContent =
        topics.filter(t => t.status === "Completed").length;

    document.getElementById("totalSessions").textContent =
        studyRecords.length;

    document.getElementById("averageScore").textContent =
        getAverageScore() + "%";

    const progressList = document.getElementById("subjectProgressList");

    progressList.innerHTML = subjects.map(subject => {
        const percentage = getSubjectPercentage(subject.name);

        return `
            <div class="progress-item">
                <div class="progress-info">
                    <span>${subject.fullName}</span>
                    <span>${percentage}%</span>
                </div>
                <div class="progress-track">
                    <div class="progress-fill"
                         style="width:${percentage}%"></div>
                </div>
            </div>
        `;
    }).join("");

    renderChart();
    renderRecentActivity();
}

let progressChart = null;

function renderChart() {
    const canvas = document.getElementById("progressChart");

    if (!canvas || typeof Chart === "undefined") return;

    const completed = topics.filter(
        topic => topic.status === "Completed"
    ).length;

    const inProgress = topics.filter(
        topic => topic.status === "In Progress"
    ).length;

    const notStarted = topics.filter(
        topic => topic.status === "Not Started"
    ).length;

    if (progressChart) progressChart.destroy();

    progressChart = new Chart(canvas, {
        type: "doughnut",
        data: {
            labels: ["Completed", "In Progress", "Not Started"],
            datasets: [{
                data: [completed, inProgress, notStarted],
                backgroundColor: ["#16a36a", "#f59e0b", "#dce3ee"],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            cutout: "68%",
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        padding: 18,
                        font: { size: 11 }
                    }
                }
            }
        }
    });
}

function renderRecentActivity() {
    const container = document.getElementById("recentActivity");

    if (!studyRecords.length) {
        container.innerHTML =
            "<p>No study sessions recorded yet. Start studying and save your first session.</p>";
        return;
    }

    container.innerHTML = [...studyRecords]
        .reverse()
        .slice(0, 5)
        .map(record => `
            <div class="history-item">
                <div>
                    <h4>${escapeHTML(record.topic)}</h4>
                    <p>${record.subject} · ${record.date}</p>
                </div>
                <strong>${record.duration} mins</strong>
            </div>
        `).join("");
}

/* SUBJECT CARDS */

function renderSubjects() {
    const container = document.getElementById("subjectCards");

    container.innerHTML = subjects.map(subject => {
        const subjectTopics = getSubjectTopics(subject.name);
        const completed = getCompletedTopics(subject.name);
        const percentage = getSubjectPercentage(subject.name);

        return `
            <div class="subject-card">
                <h3>${subject.fullName}</h3>
                <p>${subject.description}</p>

                <div class="progress-info">
                    <span>${completed} of ${subjectTopics.length} completed</span>
                    <span>${percentage}%</span>
                </div>

                <div class="progress-track">
                    <div class="progress-fill"
                         style="width:${percentage}%"></div>
                </div>

                <br>
                <button class="primary-button"
                    onclick="openSubjectTopics('${subject.name}')">
                    View Topics →
                </button>
            </div>
        `;
    }).join("");
}

function openSubjectTopics(subject) {
    document.getElementById("topicSubjectFilter").value = subject;
    history.replaceState(null, "", "#topics");
    navigateTo("topics");
}

/* TOPIC TRACKER */

function renderTopics() {
    const container = document.getElementById("topicList");

    const subjectFilter =
        document.getElementById("topicSubjectFilter").value;

    const statusFilter =
        document.getElementById("topicStatusFilter").value;

    const filtered = topics.filter(topic => {
        const matchesSubject =
            subjectFilter === "All" || topic.subject === subjectFilter;

        const matchesStatus =
            statusFilter === "All" || topic.status === statusFilter;

        return matchesSubject && matchesStatus;
    });

    if (!filtered.length) {
        container.innerHTML = "<p>No topics match these filters.</p>";
        return;
    }

    container.innerHTML = filtered.map(topic => `
        <div class="topic-item">
            <div>
                <h4>${escapeHTML(topic.name)}</h4>
                <p>${topic.subject}</p>
                <span class="status-badge ${getStatusClass(topic.status)}">
                    ${topic.status}
                </span>
            </div>

            <select aria-label="Update ${escapeHTML(topic.name)} status"
                onchange="updateTopicStatus(${topic.id}, this.value)">
                <option value="Not Started"
                    ${topic.status === "Not Started" ? "selected" : ""}>
                    Not Started
                </option>

                <option value="In Progress"
                    ${topic.status === "In Progress" ? "selected" : ""}>
                    In Progress
                </option>

                <option value="Completed"
                    ${topic.status === "Completed" ? "selected" : ""}>
                    Completed
                </option>
            </select>
        </div>
    `).join("");
}

function getStatusClass(status) {
    if (status === "Completed") return "status-completed";
    if (status === "In Progress") return "status-progress";
    return "status-not-started";
}

function updateTopicStatus(id, newStatus) {
    const topic = topics.find(item => item.id === id);

    if (!topic) return;

    topic.status = newStatus;

    saveAll();
    renderTopics();
    refreshDashboard();
    renderSubjects();
    renderRevision();
}

/* STUDY RECORDS */

document.getElementById("studyForm").addEventListener("submit", event => {
    event.preventDefault();

    const subject = document.getElementById("studySubject").value;
    const topic = document.getElementById("studyTopic").value.trim();
    const duration = Number(
        document.getElementById("studyDuration").value
    );
    const notes = document.getElementById("studyNotes").value.trim();

    if (!subject || !topic || !Number.isFinite(duration) || duration <= 0) {
        alert("Please enter valid study information.");
        return;
    }

    studyRecords.push({
        id: Date.now(),
        subject,
        topic,
        duration,
        notes,
        date: new Date().toLocaleDateString("en-NG")
    });

    const matchingTopic = topics.find(item =>
        item.subject === subject &&
        item.name.toLowerCase() === topic.toLowerCase()
    );

    if (matchingTopic && matchingTopic.status === "Not Started") {
        matchingTopic.status = "In Progress";
    }

    saveAll();

    event.target.reset();

    renderStudyHistory();
    renderTopics();
    refreshDashboard();
    renderSubjects();
    renderRevision();

    alert("Your study session has been saved!");
});

function renderStudyHistory() {
    const container = document.getElementById("studyHistory");

    if (!studyRecords.length) {
        container.innerHTML = "<p>No study records yet.</p>";
        return;
    }

    container.innerHTML = [...studyRecords].reverse().map(record => `
        <div class="history-item">
            <div>
                <h4>${escapeHTML(record.topic)}</h4>
                <p>${record.subject} · ${record.date}</p>
                ${record.notes
                    ? `<p>${escapeHTML(record.notes)}</p>`
                    : ""}
            </div>
            <strong>${record.duration} mins</strong>
        </div>
    `).join("");
}

/* MOCK TESTS */

document.getElementById("testForm").addEventListener("submit", event => {
    event.preventDefault();

    const subject = document.getElementById("testSubject").value;
    const name = document.getElementById("testName").value.trim();
    const score = Number(document.getElementById("testScore").value);
    const total = Number(document.getElementById("testTotal").value);

    if (
        !subject ||
        !name ||
        !Number.isFinite(score) ||
        !Number.isFinite(total) ||
        total <= 0 ||
        score < 0 ||
        score > total
    ) {
        alert("Please enter a valid score. Your score cannot exceed the total.");
        return;
    }

    const percentage = Math.round(score / total * 100);

    testRecords.push({
        id: Date.now(),
        subject,
        name,
        score,
        total,
        percentage,
        date: new Date().toLocaleDateString("en-NG")
    });

    saveAll();

    event.target.reset();

    renderTestHistory();
    refreshDashboard();

    alert("Your test result has been saved!");
});

function renderTestHistory() {
    const container = document.getElementById("testHistory");

    if (!testRecords.length) {
        container.innerHTML = "<p>No test results recorded yet.</p>";
        return;
    }

    container.innerHTML = [...testRecords].reverse().map(test => `
        <div class="history-item">
            <div>
                <h4>${escapeHTML(test.name)}</h4>
                <p>${test.subject} · ${test.date}</p>
                <p>Score: ${test.score} / ${test.total}</p>
            </div>
            <strong>${test.percentage}%</strong>
        </div>
    `).join("");
}

/* REVISION CENTRE */

function renderRevision() {
    const container = document.getElementById("revisionList");

    const revisionTopics = topics.filter(
        topic => topic.status !== "Completed"
    );

    if (!revisionTopics.length) {
        container.innerHTML =
            "<p>Excellent! All tracked topics are completed. Keep revising.</p>";
        return;
    }

    container.innerHTML = revisionTopics.map(topic => `
        <div class="history-item">
            <div>
                <h4>${escapeHTML(topic.name)}</h4>
                <p>${topic.subject}</p>
            </div>
            <span class="status-badge ${getStatusClass(topic.status)}">
                ${topic.status}
            </span>
        </div>
    `).join("");
}

/* SAFE TEXT DISPLAY */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

/* UPDATE DASHBOARD */

function refreshDashboard() {
    renderDashboard();
}

/* PAGE RENDERING */

function renderPage(sectionName) {
    switch (sectionName) {
        case "dashboard":
            renderDashboard();
            break;

        case "subjects":
            renderSubjects();
            break;

        case "topics":
            renderTopics();
            break;

        case "study-log":
            renderStudyHistory();
            break;

        case "mock-tests":
            renderTestHistory();
            break;

        case "revision":
            renderRevision();
            break;
    }
}

/* FILTER EVENTS */

document.getElementById("topicSubjectFilter")
    .addEventListener("change", renderTopics);

document.getElementById("topicStatusFilter")
    .addEventListener("change", renderTopics);

/* START APPLICATION */

saveAll();

const initialSection = window.location.hash.replace("#", "");

const validSections = [
    "dashboard",
    "subjects",
    "topics",
    "study-log",
    "mock-tests",
    "revision"
];

navigateTo(
    validSections.includes(initialSection)
        ? initialSection
        : "dashboard"
);

