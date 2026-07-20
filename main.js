window.onload = function () {
    updateDashboard();
    renderTables();
    populateSelectMenus();
    document.getElementById('attendanceDate').valueAsDate = new Date();
};

function addStudent() {
    const name = document.getElementById('studentName').value.trim();
    const email = document.getElementById('studentEmail').value.trim();
    const sClass = document.getElementById('studentClass').value.trim();

    if (!name || !email || !sClass) { alert('Please fill out all student fields.'); return; }

    let students = JSON.parse(localStorage.getItem('students')) || [];
    students.push({ id: Date.now(), name, email, sClass });
    localStorage.setItem('students', JSON.stringify(students));

    document.getElementById('studentName').value = '';
    document.getElementById('studentEmail').value = '';
    document.getElementById('studentClass').value = '';

    updateDashboard();
    renderTables();
    populateSelectMenus();
}

function addTeacher() {
    const name = document.getElementById('teacherName').value.trim();
    const email = document.getElementById('teacherEmail').value.trim();
    const dept = document.getElementById('teacherDept').value.trim();

    if (!name || !email || !dept) { alert('Please fill out all faculty fields.'); return; }

    let teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    teachers.push({ id: Date.now(), name, email, dept });
    localStorage.setItem('teachers', JSON.stringify(teachers));

    document.getElementById('teacherName').value = '';
    document.getElementById('teacherEmail').value = '';
    document.getElementById('teacherDept').value = '';

    updateDashboard();
    renderTables();
}

function addGrade() {
    const studentName = document.getElementById('marksStudentSelect').value;
    const subject = document.getElementById('subjectName').value.trim();
    const score = document.getElementById('examScore').value;

    if (!studentName || !subject || !score) { alert('Please fill out all grade fields.'); return; }

    let grades = JSON.parse(localStorage.getItem('grades')) || [];
    grades.push({ id: Date.now(), studentName, subject, score });
    localStorage.setItem('grades', JSON.stringify(grades));

    document.getElementById('subjectName').value = '';
    document.getElementById('examScore').value = '';

    renderTables();
}

function addAttendance() {
    const studentName = document.getElementById('attendanceStudentSelect').value;
    const date = document.getElementById('attendanceDate').value;
    const status = document.getElementById('attendanceStatus').value;

    if (!studentName || !date) { alert('Please select a student and date.'); return; }

    let attendance = JSON.parse(localStorage.getItem('attendance')) || [];
    attendance.push({ id: Date.now(), studentName, date, status });
    localStorage.setItem('attendance', JSON.stringify(attendance));

    renderTables();
}

function addFee() {
    const studentName = document.getElementById('feesStudentSelect').value;
    const amount = document.getElementById('feesAmount').value;
    const status = document.getElementById('feesStatus').value;

    if (!studentName || !amount) { alert('Please select a student and specify the amount.'); return; }

    let fees = JSON.parse(localStorage.getItem('fees')) || [];
    fees.push({ id: Date.now(), studentName, amount, status });
    localStorage.setItem('fees', JSON.stringify(fees));

    document.getElementById('feesAmount').value = '';

    renderTables();
}

function deleteItem(key, id) {
    if (confirm("Are you sure you want to delete this record?")) {
        let items = JSON.parse(localStorage.getItem(key)) || [];
        items = items.filter(item => item.id !== id);
        localStorage.setItem(key, JSON.stringify(items));
        updateDashboard();
        renderTables();
        if (key === 'students') populateSelectMenus();
    }
}

function clearAllData() {
    if (confirm("🚨 WARNING: This will delete all students, faculty, grades, and records. Proceed?")) {
        localStorage.clear();
        updateDashboard();
        renderTables();
        populateSelectMenus();
    }
}

function updateDashboard() {
    let students = JSON.parse(localStorage.getItem('students')) || [];
    let teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    document.getElementById('totalStudents').innerText = students.length;
    document.getElementById('totalTeachers').innerText = teachers.length;
}

function populateSelectMenus() {
    let students = JSON.parse(localStorage.getItem('students')) || [];
    const menus = [
        document.getElementById('marksStudentSelect'),
        document.getElementById('attendanceStudentSelect'),
        document.getElementById('feesStudentSelect')
    ];

    menus.forEach(menu => {
        if (menu) {
            menu.innerHTML = '<option value="">Select Student</option>';
            students.forEach(student => {
                let option = document.createElement('option');
                option.value = student.name;
                option.text = student.name;
                menu.add(option);
            });
        }
    });
}

function renderTables() {
    // Students
    let students = JSON.parse(localStorage.getItem('students')) || [];
    let studentRows = '';
    students.forEach(s => { studentRows += `<tr><td>${s.name}</td><td>${s.email}</td><td>${s.sClass}</td><td><button class="btn-danger" style="padding:4px 8px;font-size:12px;" onclick="deleteItem('students', ${s.id})">Delete</button></td></tr>`; });
    document.getElementById('studentTableBody').innerHTML = studentRows;

    // Teachers
    let teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    let teacherRows = '';
    teachers.forEach(t => { teacherRows += `<tr><td>${t.name}</td><td>${t.email}</td><td>${t.dept}</td><td><button class="btn-danger" style="padding:4px 8px;font-size:12px;" onclick="deleteItem('teachers', ${t.id})">Delete</button></td></tr>`; });
    document.getElementById('teacherTableBody').innerHTML = teacherRows;

    // Grades
    let grades = JSON.parse(localStorage.getItem('grades')) || [];
    let gradeRows = '';
    grades.forEach(g => { gradeRows += `<tr><td>${g.studentName}</td><td>${g.subject}</td><td>${g.score}/100</td><td><button class="btn-danger" style="padding:4px 8px;font-size:12px;" onclick="deleteItem('grades', ${g.id})">Delete</button></td></tr>`; });
    document.getElementById('gradesTableBody').innerHTML = gradeRows;

    // Attendance
    let attendance = JSON.parse(localStorage.getItem('attendance')) || [];
    let attendanceRows = '';
    attendance.forEach(a => { attendanceRows += `<tr><td>${a.studentName}</td><td>${a.date}</td><td><strong>${a.status}</strong></td><td><button class="btn-danger" style="padding:4px 8px;font-size:12px;" onclick="deleteItem('attendance', ${a.id})">Delete</button></td></tr>`; });
    document.getElementById('attendanceTableBody').innerHTML = attendanceRows;

    // Fees
    let fees = JSON.parse(localStorage.getItem('fees')) || [];
    let feesRows = '';
    fees.forEach(f => { feesRows += `<tr><td>${f.studentName}</td><td>$${f.amount}</td><td><strong>${f.status}</strong></td><td><button class="btn-danger" style="padding:4px 8px;font-size:12px;" onclick="deleteItem('fees', ${f.id})">Delete</button></td></tr>`; });
    document.getElementById('feesTableBody').innerHTML = feesRows;
}

function filterTables() {
    let filter = document.getElementById('globalSearch').value.toUpperCase();
    let rows = document.querySelectorAll("tbody tr");
    rows.forEach(row => {
        let text = row.cells[0] ? row.cells[0].innerText || row.cells[0].textContent : "";
        if (text.toUpperCase().indexOf(filter) > -1) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}

function exportTableToCSV(tbodyId, filename) {
    let csv = [];
    let rows = document.querySelectorAll(`#${tbodyId} tr`);
    if (rows.length === 0) { alert("No data to export!"); return; }

    // Add custom header depending on type
    if (tbodyId === 'studentTableBody') csv.push("Name,Email,Class");

    for (let i = 0; i < rows.length; i++) {
        let row = [], cols = rows[i].querySelectorAll("td");
        for (let j = 0; j < cols.length - 1; j++) row.push(`"${cols[j].innerText}"`);
        csv.push(row.join(","));
    }
    let csvFile = new Blob([csv.join("\n")], { type: "text/csv" });
    let downloadLink = document.createElement("a");
    downloadLink.download = filename;
    downloadLink.href = window.URL.createObjectURL(csvFile);
    downloadLink.style.display = "none";
    document.body.appendChild(downloadLink);
    downloadLink.click();
}
