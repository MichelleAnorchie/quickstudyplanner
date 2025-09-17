let sessions = [];
let totalPlannedTime = 0;
let completedTime = 0;

document.getElementById('current-date').innerText = new Date().toLocaleDateString();

function addSession() {
    const subject = document.getElementById('subject').value;
    const startTime = document.getElementById('start-time').value;
    const duration = parseInt(document.getElementById('duration').value);
    const color = document.getElementById('color-picker').value;

    if (subject && startTime && duration) {
        const session = { subject, startTime, duration, color, completed: false };
        sessions.push(session);
        totalPlannedTime += duration;
        updateTotalStudyTime();
        renderSchedule();
    }
}

function renderSchedule() {
    const scheduleList = document.getElementById('schedule-list');
    scheduleList.innerHTML = '';

    sessions.forEach((session, index) => {
        const sessionDiv = document.createElement('div');
        sessionDiv.style.backgroundColor = session.color;

        const sessionInfo = document.createElement('span');
        sessionInfo.innerText = `${session.subject} | ${session.startTime} | ${session.duration}h`;

        const controls = document.createElement('div');
        const completeBtn = document.createElement('button');
        completeBtn.innerText = session.completed ? 'Completed' : 'Mark Complete';
        completeBtn.style.backgroundColor = session.completed ? '#66bb6a' : '#ffca28';
        completeBtn.onclick = () => toggleComplete(index);

        const deleteBtn = document.createElement('button');
        deleteBtn.innerText = 'Delete';
        deleteBtn.onclick = () => deleteSession(index);

        controls.appendChild(completeBtn);
        controls.appendChild(deleteBtn);

        sessionDiv.appendChild(sessionInfo);
        sessionDiv.appendChild(controls);
        scheduleList.appendChild(sessionDiv);
    });

    updateProgressBar();
}

function toggleComplete(index) {
    sessions[index].completed = !sessions[index].completed;
    completedTime = sessions.filter(s => s.completed).reduce((sum, s) => sum + s.duration, 0);
    renderSchedule();
}

function deleteSession(index) {
    if (sessions[index].completed) {
        completedTime -= sessions[index].duration;
    }
    totalPlannedTime -= sessions[index].duration;
    sessions.splice(index, 1);
    updateTotalStudyTime();
    renderSchedule();
}

function updateTotalStudyTime() {
    document.getElementById('total-study-time').innerText = `TOTAL STUDY TIME: ${totalPlannedTime}h`;
}

function updateProgressBar() {
    const progress = totalPlannedTime ? (completedTime / totalPlannedTime) * 100 : 0;
    document.getElementById('progress-bar').style.width = `${progress}%`;
    document.getElementById('progress-text').innerText = `Progress: ${Math.round(progress)}%`;
}

function savePlan() {
    localStorage.setItem('studyPlan', JSON.stringify(sessions));
    alert('Plan saved!');
}

function resetDay() {
    if (confirm('Are you sure you want to reset the day?')) {
        sessions = [];
        totalPlannedTime = 0;
        completedTime = 0;
        updateTotalStudyTime();
        renderSchedule();
    }
}

window.onload = () => {
    const savedPlan = JSON.parse(localStorage.getItem('studyPlan')) || [];
    sessions = savedPlan;
    totalPlannedTime = sessions.reduce((sum, s) => sum + s.duration, 0);
    completedTime = sessions.filter(s => s.completed).reduce((sum, s) => sum + s.duration, 0);
    updateTotalStudyTime();
    renderSchedule();
};
