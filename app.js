/**
 * Study Tracker Application Logic
 */

// --- State Management ---
const STORAGE_KEY = 'study_tracker_data';

const initialState = {
    topics: [
        { id: '1', name: 'Core Java', description: 'Basics, OOP, Exception Handling', status: 'In Progress', estimatedHours: 40 },
        { id: '2', name: 'Oracle SQL', description: 'Queries, Joins, PL/SQL', status: 'In Progress', estimatedHours: 30 },
        { id: '3', name: 'Spring Boot', description: 'Dependency Injection, REST APIs', status: 'Not Started', estimatedHours: 50 }
    ],
    sessions: [],
    goals: {
        dailyStudyMinutes: 120 // 2 hours default
    }
};

let store = { ...initialState };

// --- Storage ---
function loadData() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
        store = JSON.parse(data);
    } else {
        saveData(); // Save defaults if empty
    }
}

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

// --- Routing ---
function navigateTo(pageId) {
    // Update active nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageId) {
            link.classList.add('active');
        }
    });

    // Render content
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = ''; // Clear current content

    switch (pageId) {
        case 'dashboard':
            renderDashboard(mainContent);
            break;
        case 'topics':
            renderTopics(mainContent);
            break;
        case 'sessions':
            renderSessions(mainContent);
            break;
        case 'goals':
            renderGoals(mainContent);
            break;
        default:
            renderDashboard(mainContent);
    }
}

// --- Actions ---
function addTopic(name, description, estimatedHours) {
    const newTopic = {
        id: Date.now().toString(),
        name,
        description,
        status: 'Not Started',
        estimatedHours: parseInt(estimatedHours) || 0
    };
    store.topics.push(newTopic);
    saveData();
    renderTopics(document.getElementById('main-content'));
}

function deleteTopic(id) {
    if (confirm('Are you sure you want to delete this topic?')) {
        store.topics = store.topics.filter(t => t.id !== id);
        saveData();
        renderTopics(document.getElementById('main-content'));
    }
}

function updateTopicStatus(id, newStatus) {
    const topic = store.topics.find(t => t.id === id);
    if (topic) {
        topic.status = newStatus;
        saveData();
        renderTopics(document.getElementById('main-content'));
    }
}

// --- Render Functions ---
function renderDashboard(container) {
    const totalStudyTime = store.sessions.reduce((acc, s) => acc + s.durationMinutes, 0);
    const totalHours = (totalStudyTime / 60).toFixed(1);

    // Calculate progress per topic
    const topicProgress = store.topics.map(topic => {
        const topicMinutes = store.sessions
            .filter(s => s.topicId === topic.id)
            .reduce((acc, s) => acc + s.durationMinutes, 0);
        const topicHours = (topicMinutes / 60).toFixed(1);
        const percent = topic.estimatedHours > 0
            ? Math.min(100, Math.round((topicHours / topic.estimatedHours) * 100))
            : 0;
        return { ...topic, topicHours, percent };
    });

    container.innerHTML = `
        <div class="dashboard-header">
            <h1>Dashboard</h1>
            <div class="summary-cards">
                <div class="card summary-card">
                    <h3>Total Study Time</h3>
                    <div class="big-number">${totalHours} <span class="unit">hours</span></div>
                </div>
                <div class="card summary-card">
                    <h3>Active Topics</h3>
                    <div class="big-number">${store.topics.filter(t => t.status === 'In Progress').length}</div>
                </div>
            </div>
        </div>

        <div class="card">
            <h2>Topic Progress</h2>
            <div class="progress-list">
                ${topicProgress.map(t => `
                    <div class="progress-item">
                        <div class="progress-info">
                            <span class="topic-name">${t.name}</span>
                            <span class="topic-stats">${t.topicHours} / ${t.estimatedHours} hrs (${t.percent}%)</span>
                        </div>
                        <div class="progress-bar-bg">
                            <div class="progress-bar-fill" style="width: ${t.percent}%"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderTopics(container) {
    container.innerHTML = `
        <div class="page-header">
            <h1>Manage Topics</h1>
            <button id="btn-add-topic" class="btn btn-primary">Add New Topic</button>
        </div>

        <div id="add-topic-form" class="card hidden">
            <h2>Add New Topic</h2>
            <form id="form-topic">
                <div class="form-group">
                    <label class="form-label">Topic Name</label>
                    <input type="text" name="name" class="form-input" required placeholder="e.g. Core Java">
                </div>
                <div class="form-group">
                    <label class="form-label">Description</label>
                    <textarea name="description" class="form-textarea" placeholder="Short description..."></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Estimated Hours</label>
                    <input type="number" name="estimatedHours" class="form-input" placeholder="e.g. 20">
                </div>
                <div class="form-actions">
                    <button type="submit" class="btn btn-primary">Save Topic</button>
                    <button type="button" id="btn-cancel-topic" class="btn">Cancel</button>
                </div>
            </form>
        </div>

        <div class="topics-grid">
            ${store.topics.map(topic => `
                <div class="card topic-card">
                    <div class="topic-header">
                        <h3>${topic.name}</h3>
                        <span class="badge badge-${topic.status.toLowerCase().replace(' ', '-')}">${topic.status}</span>
                    </div>
                    <p class="topic-desc">${topic.description}</p>
                    <div class="topic-meta">
                        <span>Est. ${topic.estimatedHours} hrs</span>
                    </div>
                    <div class="topic-actions">
                        <select onchange="updateTopicStatus('${topic.id}', this.value)" class="form-select sm">
                            <option value="Not Started" ${topic.status === 'Not Started' ? 'selected' : ''}>Not Started</option>
                            <option value="In Progress" ${topic.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                            <option value="Completed" ${topic.status === 'Completed' ? 'selected' : ''}>Completed</option>
                        </select>
                        <button onclick="deleteTopic('${topic.id}')" class="btn btn-danger btn-sm">Delete</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    // Event Listeners for this view
    document.getElementById('btn-add-topic').addEventListener('click', () => {
        document.getElementById('add-topic-form').classList.remove('hidden');
    });

    document.getElementById('btn-cancel-topic').addEventListener('click', () => {
        document.getElementById('add-topic-form').classList.add('hidden');
    });

    document.getElementById('form-topic').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        addTopic(
            formData.get('name'),
            formData.get('description'),
            formData.get('estimatedHours')
        );
    });
}

// --- Session Actions ---
function addSession(topicId, date, durationMinutes, notes, difficulty) {
    const newSession = {
        id: Date.now().toString(),
        topicId,
        date,
        durationMinutes: parseInt(durationMinutes),
        notes,
        difficulty
    };
    store.sessions.unshift(newSession); // Add to top
    saveData();
    renderSessions(document.getElementById('main-content'));
}

function deleteSession(id) {
    if (confirm('Delete this session log?')) {
        store.sessions = store.sessions.filter(s => s.id !== id);
        saveData();
        renderSessions(document.getElementById('main-content'));
    }
}

function renderSessions(container) {
    // Sort sessions by date (newest first)
    const sortedSessions = [...store.sessions].sort((a, b) => new Date(b.date) - new Date(a.date));

    container.innerHTML = `
        <div class="page-header">
            <h1>Study Sessions</h1>
            <button id="btn-log-session" class="btn btn-primary">Log Session</button>
        </div>

        <div id="log-session-form" class="card hidden">
            <h2>Log Study Session</h2>
            <form id="form-session">
                <div class="form-group">
                    <label class="form-label">Topic</label>
                    <select name="topicId" class="form-select" required>
                        <option value="">Select a topic...</option>
                        ${store.topics.map(t => `<option value="${t.id}">${t.name}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Date</label>
                    <input type="date" name="date" class="form-input" required value="${new Date().toISOString().split('T')[0]}">
                </div>
                <div class="form-group">
                    <label class="form-label">Duration (minutes)</label>
                    <input type="number" name="durationMinutes" class="form-input" required min="1" placeholder="e.g. 60">
                </div>
                <div class="form-group">
                    <label class="form-label">Difficulty</label>
                    <select name="difficulty" class="form-select">
                        <option value="Easy">Easy</option>
                        <option value="Medium" selected>Medium</option>
                        <option value="Hard">Hard</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Notes</label>
                    <textarea name="notes" class="form-textarea" placeholder="What did you learn?"></textarea>
                </div>
                <div class="form-actions">
                    <button type="submit" class="btn btn-primary">Save Log</button>
                    <button type="button" id="btn-cancel-session" class="btn">Cancel</button>
                </div>
            </form>
        </div>

        <div class="sessions-list">
            ${sortedSessions.length === 0 ? '<p class="text-muted">No sessions logged yet.</p>' : ''}
            ${sortedSessions.map(session => {
        const topic = store.topics.find(t => t.id === session.topicId);
        return `
                    <div class="card session-card">
                        <div class="session-header">
                            <div class="session-meta">
                                <span class="session-date">${session.date}</span>
                                <span class="badge badge-difficulty-${session.difficulty.toLowerCase()}">${session.difficulty}</span>
                            </div>
                            <button onclick="deleteSession('${session.id}')" class="btn-icon text-danger">&times;</button>
                        </div>
                        <h3 class="session-topic">${topic ? topic.name : 'Unknown Topic'}</h3>
                        <p class="session-notes">${session.notes}</p>
                        <div class="session-footer">
                            <span class="session-duration">⏱ ${session.durationMinutes} min</span>
                        </div>
                    </div>
                `;
    }).join('')}
        </div>
    `;

    // Event Listeners
    document.getElementById('btn-log-session').addEventListener('click', () => {
        document.getElementById('log-session-form').classList.remove('hidden');
    });

    document.getElementById('btn-cancel-session').addEventListener('click', () => {
        document.getElementById('log-session-form').classList.add('hidden');
    });

    document.getElementById('form-session').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        addSession(
            formData.get('topicId'),
            formData.get('date'),
            formData.get('durationMinutes'),
            formData.get('notes'),
            formData.get('difficulty')
        );
    });
}

// --- Goal Actions ---
function updateDailyGoal(minutes) {
    store.goals.dailyStudyMinutes = parseInt(minutes);
    saveData();
    renderGoals(document.getElementById('main-content'));
}

function renderGoals(container) {
    const todayStr = new Date().toISOString().split('T')[0];
    const todaySessions = store.sessions.filter(s => s.date === todayStr);
    const todayMinutes = todaySessions.reduce((acc, s) => acc + s.durationMinutes, 0);
    const goalMinutes = store.goals.dailyStudyMinutes;
    const progressPercent = Math.min(100, Math.round((todayMinutes / goalMinutes) * 100));

    container.innerHTML = `
        <div class="page-header">
            <h1>Goals & Progress</h1>
        </div>

        <div class="card">
            <h2>Daily Study Goal</h2>
            <p class="text-muted">Target: ${goalMinutes / 60} hours per day</p>
            
            <div class="goal-progress-container" style="margin: 2rem 0;">
                <div class="progress-info">
                    <span>Today's Progress</span>
                    <span>${todayMinutes} / ${goalMinutes} min</span>
                </div>
                <div class="progress-bar-bg" style="height: 1.5rem;">
                    <div class="progress-bar-fill" style="width: ${progressPercent}%; background-color: ${progressPercent >= 100 ? 'var(--success-color)' : 'var(--primary-color)'}"></div>
                </div>
                <p style="margin-top: 0.5rem; text-align: center; font-weight: 500;">
                    ${progressPercent >= 100 ? '🎉 Goal Achieved! Great job!' : `${goalMinutes - todayMinutes} minutes to go!`}
                </p>
            </div>

            <form id="form-goal" style="margin-top: 2rem; border-top: 1px solid var(--border-color); padding-top: 1rem;">
                <div class="form-group">
                    <label class="form-label">Update Daily Goal (minutes)</label>
                    <div style="display: flex; gap: 1rem;">
                        <input type="number" name="dailyMinutes" class="form-input" value="${goalMinutes}" min="10" step="10">
                        <button type="submit" class="btn btn-primary">Update Goal</button>
                    </div>
                </div>
            </form>
        </div>

        <div class="card">
            <h2>Overall Statistics</h2>
            <div class="stats-grid">
                <div class="stat-item">
                    <span class="stat-label">Total Sessions</span>
                    <span class="stat-value">${store.sessions.length}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Topics Started</span>
                    <span class="stat-value">${store.topics.filter(t => t.status !== 'Not Started').length}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Topics Completed</span>
                    <span class="stat-value">${store.topics.filter(t => t.status === 'Completed').length}</span>
                </div>
            </div>
        </div>
    `;

    document.getElementById('form-goal').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        updateDailyGoal(formData.get('dailyMinutes'));
    });
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    loadData();

    // Navigation Event Listeners
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.target.dataset.page;
            navigateTo(page);
        });
    });

    // Initial Render
    navigateTo('dashboard');
});
